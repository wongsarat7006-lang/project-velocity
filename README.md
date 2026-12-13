# Project Velocity — Task & Workflow Management

[![Deploy to GitHub Pages](https://github.com/wongsarat7006-lang/todo-list/actions/workflows/deploy.yml/badge.svg)](https://github.com/wongsarat7006-lang/todo-list/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

เว็บแอป Kanban-style task manager ฝั่ง client ล้วน (vanilla HTML/CSS/JS + Tailwind CDN)
ไม่มี backend — ข้อมูลเก็บในเบราว์เซอร์ของผู้ใช้เอง

## ฟีเจอร์

- บอร์ด Kanban หลายสถานะ (Backlog / To Do / …) ลากวางการ์ดงานระหว่างคอลัมน์ได้
- การ์ดงานมีหมวดหมู่ ระดับความสำคัญ กำหนดส่ง ความคืบหน้า และ estimate ชั่วโมง
- เก็บงานที่เสร็จ/ไม่ใช้แล้วไว้ในคลังเก็บถาวร (archive)
- ข้อมูลตัวอย่าง (mock data) มีให้ตอนเริ่มใช้งานครั้งแรก

## เริ่มต้นใช้งาน

ไม่ต้องติดตั้งอะไรเพิ่ม เปิด `index.html` ในเบราว์เซอร์ได้เลย หรือเสิร์ฟด้วย static server เช่น:

```bash
npx serve .
```

## โครงสร้างไฟล์

| ไฟล์/โฟลเดอร์ | หน้าที่ |
|---|---|
| `index.html` | โครง UI ของบอร์ด (ใช้ Tailwind CSS ผ่าน CDN) |
| `style.css` | สไตล์เพิ่มเติมนอกเหนือจาก Tailwind |
| `app.js` | logic ของบอร์ด: state ของงาน, การ์ด, ลากวาง, archive |
| `design/` | มอคอัพ/ธีมสีที่ export จาก [Stitch](https://stitch.withgoogle.com) ใช้เป็นข้อมูลอ้างอิงตอนออกแบบ UI (ไม่ได้ใช้รันจริง) |

## License

โปรเจคนี้เผยแพร่ภายใต้ [MIT License](LICENSE)
