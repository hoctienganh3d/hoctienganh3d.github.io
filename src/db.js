// Lớp kết nối đồng bộ dữ liệu hai chiều với Supabase Cloud (dùng anon key công khai + RLS) — fallback offline 100%
export const CLOUD_CONFIG = {
  enabled: true,
  url: 'https://nqtstjbqumjdjekongno.supabase.co',
  anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5xdHN0amJxdW1qZGpla29uZ25vIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYxMTg2MjAsImV4cCI6MjExMTY5NDYyMH0.xECJoWoqryfs8ov6ZH2yneICFw3xrZ6GE9ND2SF5A5U',
};

let cloudState = {
  status: CLOUD_CONFIG.enabled ? 'idle' : 'local',
  msg: CLOUD_CONFIG.enabled ? 'Đang kiểm tra Cloud...' : 'Lưu cục bộ trên máy (Sẵn sàng bật Cloud khi xuất bản)',
  at: '',
};
const listeners = new Set();

function setCloud(status, msg) {
  cloudState = { status, msg, at: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }) };
  listeners.forEach((fn) => { try { fn(cloudState); } catch (e) { /* bỏ qua */ } });
}

export const getCloudStatus = () => cloudState;
export function onCloudStatus(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

async function sbFetch(path, opts = {}) {
  if (!CLOUD_CONFIG.enabled || !CLOUD_CONFIG.url || !CLOUD_CONFIG.anonKey) return null;
  const { method = 'GET', body, prefer, timeoutMs = 7000 } = opts;
  const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = ctrl ? setTimeout(() => ctrl.abort(), timeoutMs) : null;
  try {
    const headers = {
      apikey: CLOUD_CONFIG.anonKey,
      Authorization: `Bearer ${CLOUD_CONFIG.anonKey}`,
      Accept: 'application/json',
    };
    if (body !== undefined) headers['Content-Type'] = 'application/json';
    if (prefer) headers.Prefer = prefer;
    const res = await fetch(`${CLOUD_CONFIG.url}/rest/v1/${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: ctrl?.signal,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    setCloud('ok', 'Cloud Supabase sẵn sàng');
    const txt = await res.text();
    return txt ? JSON.parse(txt) : null;
  } catch (err) {
    setCloud('offline', 'Đang lưu cục bộ (Offline)');
    throw err;
  } finally {
    if (timer) clearTimeout(timer);
  }
}

export async function pingCloud() {
  if (!CLOUD_CONFIG.enabled) {
    setCloud('local', 'Đang chạy cục bộ (Offline-first 100%)');
    return false;
  }
  try {
    setCloud('syncing', 'Đang kết nối Supabase...');
    await sbFetch('en_exams?select=id&limit=1', { timeoutMs: 5000 });
    return true;
  } catch (e) {
    return false;
  }
}

export async function upsertCloudStudent(acc) {
  if (!CLOUD_CONFIG.enabled || !acc?.id || acc.guest) return null;
  try {
    return await sbFetch('en_students?on_conflict=uid', {
      method: 'POST',
      prefer: 'resolution=merge-duplicates,return=representation',
      body: { uid: acc.id, name: acc.name, grade: Number(acc.grade) || 8, pin: acc.pin || '', updated_at: new Date().toISOString() },
    });
  } catch (e) { return null; }
}

export async function findCloudStudents(name) {
  if (!CLOUD_CONFIG.enabled) return [];
  const q = String(name || '').trim();
  if (!q) return [];
  try {
    const rows = await sbFetch(`en_students?name=ilike.${encodeURIComponent(`*${q}*`)}&select=uid,name,grade,pin,created_at&order=updated_at.desc&limit=10`);
    return Array.isArray(rows) ? rows : [];
  } catch (e) { return []; }
}

export async function pushCloudLog(uid, entry) {
  if (!CLOUD_CONFIG.enabled || !uid || uid === 'guest' || !entry) return null;
  try {
    return await sbFetch('en_study_logs', {
      method: 'POST',
      prefer: 'return=minimal',
      body: { uid, log_type: entry.type || 'lesson', title: entry.title || '', detail: entry.detail || '', score: String(entry.score || '') },
    });
  } catch (e) { return null; }
}

export async function pushCloudTopicMeta(uid, meta, topicRow = null) {
  if (!CLOUD_CONFIG.enabled || !uid || uid === 'guest') return null;
  try {
    const payload = [{ uid, topic_id: '_meta', unlocked_level: Number(meta?.solved || 0), done_lessons: meta || {}, updated_at: new Date().toISOString() }];
    if (topicRow?.topic_id) {
      payload.push({ uid, topic_id: topicRow.topic_id, unlocked_level: Number(topicRow.unlocked_level || 0), done_lessons: topicRow.done_lessons || {}, updated_at: new Date().toISOString() });
    }
    return await sbFetch('en_topic_progress?on_conflict=uid,topic_id', {
      method: 'POST',
      prefer: 'resolution=merge-duplicates,return=minimal',
      body: payload,
    });
  } catch (e) { return null; }
}

export async function fetchCloudAccountData(uid) {
  if (!CLOUD_CONFIG.enabled || !uid || uid === 'guest') return null;
  try {
    const [progRows, logRows] = await Promise.all([
      sbFetch(`en_topic_progress?uid=eq.${encodeURIComponent(uid)}&select=topic_id,unlocked_level,done_lessons`),
      sbFetch(`en_study_logs?uid=eq.${encodeURIComponent(uid)}&select=log_type,title,detail,score,created_at&order=id.desc&limit=80`),
    ]);
    return { progress: Array.isArray(progRows) ? progRows : [], logs: Array.isArray(logRows) ? logRows : [] };
  } catch (e) { return null; }
}

export async function fetchCloudExams() {
  if (!CLOUD_CONFIG.enabled) return null;
  try {
    const rows = await sbFetch('en_exams?select=id,cat,grade,title,source,year,minutes,score_scale,tags,parts,quiz,source_url&order=year.desc');
    return Array.isArray(rows) && rows.length ? rows : null;
  } catch (e) { return null; }
}