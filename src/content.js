// Gộp toàn bộ 48 Units Tiếng Anh lớp 6–9 (Global Success – Kết nối tri thức)
import { UNITS_6 } from './content-6.js';
import { UNITS_7 } from './content-7.js';
import { UNITS_8 } from './content-8.js';
import { UNITS_9 } from './content-9.js';

// Mạch kiến thức & màu nhận diện tương ứng
export const MACH = {
  nguphap: ['Ngữ pháp trọng tâm', '#4f8cff'],
  tuvung: ['Từ vựng & Phát âm', '#2bb673'],
  giaotiep: ['Giao tiếp & Ngữ cảnh', '#ff8c42'],
  docviet: ['Đọc hiểu & Viết câu', '#9b6cff'],
};

// Chuẩn hóa danh sách 4 bài chi tiết cố định cho mỗi Unit (48 × 4 = 192 bài học)
function enrichUnits(list) {
  return list.map((u) => ({
    ...u,
    l: [
      `Từ vựng & Phát âm (${u.ipa})`,
      u.gram.title,
      'Giao tiếp & Vận dụng ngữ cảnh',
      'Lỗi hay mắc & Viết câu chuẩn',
    ],
  }));
}

export const GRADES = [
  { g: 6, list: enrichUnits(UNITS_6) },
  { g: 7, list: enrichUnits(UNITS_7) },
  { g: 8, list: enrichUnits(UNITS_8) },
  { g: 9, list: enrichUnits(UNITS_9) },
];

export const ALL = GRADES.flatMap((x) => x.list);
export const byId = (id) => ALL.find((u) => u.id === id);