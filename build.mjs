// Đóng gói dự án thành dist/app.bundle.js (cho index.html mở file://) và dist/hoc-tieng-anh-v*.html (1 file offline)
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs';
import { pathToFileURL } from 'url';
import { resolve } from 'path';

let esbuildMod;
if (existsSync('node_modules/esbuild/lib/main.js')) {
  esbuildMod = await import('esbuild');
} else if (existsSync('../hoc-toan-thcs/node_modules/esbuild/lib/main.js')) {
  esbuildMod = await import(pathToFileURL(resolve('../hoc-toan-thcs/node_modules/esbuild/lib/main.js')).href);
} else {
  throw new Error('Không tìm thấy esbuild trong node_modules hoặc ../hoc-toan-thcs/node_modules');
}

const ver = process.argv[2] || '1.2.0';
const r = await esbuildMod.build({
  entryPoints: ['src/main.js'],
  bundle: true,
  minify: true,
  format: 'iife',
  write: false,
  target: 'es2020',
  legalComments: 'none',
});
const js = r.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
const css = readFileSync('src/styles.css', 'utf8');
const icon = "data:image/svg+xml," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#2f6be0"/><path d="M16 20h32v6H23v5h22v6H23v7h25v6H16z" fill="#fff"/></svg>'
);
const html = `<!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Học Tiếng Anh 3D – Tiếng Anh THCS lớp 6–9</title><meta name="description" content="Học Tiếng Anh lớp 6, 7, 8, 9 (Global Success): Lấy lại gốc, Luyện đề kiểm tra, Kho 14 đề thi thật & Chuyên Anh, Ôn thi vào lớp 10, Phòng IPA & Flashcard 3D.">
<link rel="icon" href="${icon}"><style>${css}</style></head>
<body><div id="app"></div>
<script>${js}</script></body></html>`;

mkdirSync('dist', { recursive: true });
writeFileSync('dist/app.bundle.js', r.outputFiles[0].text);
writeFileSync(`dist/hoc-tieng-anh-v${ver}.html`, html);
console.log('OK', 'dist/app.bundle.js', (r.outputFiles[0].text.length / 1024).toFixed(0) + ' KB', '|', `dist/hoc-tieng-anh-v${ver}.html`, (html.length / 1024).toFixed(0) + ' KB');