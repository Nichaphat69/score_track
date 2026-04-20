# ScoreTrack

Academic performance tracking system for students and instructors.
Role-based login · Grading & feedback · At-risk detection · Auto performance dashboard.

---

## 📁 โครงสร้างโฟลเดอร์

```
ScoreTrack/
├── index.html              ← หน้า Sign In (entry point)
├── README.md               ← คู่มือนี้
│
├── pages/
│   ├── student.html        ← Dashboard นักศึกษา
│   └── teacher.html        ← Dashboard อาจารย์
│
├── css/
│   ├── main.css            ← CSS หลัก (shared ทุกหน้า)
│   └── login.css           ← CSS เฉพาะหน้า Sign In
│
└── js/
    ├── db.js               ← Database layer (localStorage + seed data)
    ├── auth.js             ← Login / logout / role redirect
    ├── student.js          ← Logic ฝั่งนักศึกษา
    └── teacher.js          ← Logic ฝั่งอาจารย์
```

---

## 🚀 วิธีเปิดใช้งานใน VS Code

### วิธีที่ 1 — Live Server (แนะนำ)

1. เปิด VS Code → ติดตั้ง extension **"Live Server"** (ritwickdey.LiveServer)
2. เปิดโฟลเดอร์ `edutrack-pro/` ใน VS Code (`File > Open Folder`)
3. คลิกขวาที่ `index.html` → **"Open with Live Server"**
4. เบราว์เซอร์จะเปิดที่ `http://127.0.0.1:5500/`
5. เสร็จ! ใช้งานได้ทันที

### วิธีที่ 2 — เปิดตรงจาก file system

1. ดับเบิลคลิก `index.html` → เปิดใน browser โดยตรง
2. ⚠️ **หมายเหตุ:** บาง browser อาจบล็อก localStorage เมื่อเปิดผ่าน `file://`
   แนะนำใช้ Live Server แทน

---

## 🌐 วิธี Deploy ฟรี (ใช้งานออนไลน์)

### Option A — Netlify Drop (เร็วที่สุด, 30 วินาที)
1. ไปที่ [https://app.netlify.com/drop](https://app.netlify.com/drop)
2. ลากโฟลเดอร์ `edutrack-pro/` ทั้งโฟลเดอร์วางลงไป
3. ได้ URL ทันที เช่น `https://amazing-name-123.netlify.app`
4. แชร์ URL ให้คนอื่นใช้ได้เลย ✅

### Option B — GitHub Pages
1. สร้าง repository ใหม่ใน GitHub
2. Upload ไฟล์ทั้งหมดขึ้น GitHub
3. ไปที่ **Settings > Pages**
4. เลือก Source: `Deploy from a branch` → branch: `main` → folder: `/ (root)`
5. กด Save → ได้ URL: `https://username.github.io/repo-name/`

### Option C — Vercel (มี CLI)
```bash
npm install -g vercel
cd ScoreTrack
vercel
```
ทำตามขั้นตอน → ได้ URL production พร้อม HTTPS

---

## 🔐 Demo Accounts

| Role       | Login ID              | Password   |
|------------|-----------------------|------------|
| Student    | `65010001`            | `password` |
| Instructor | `teacher@uni.ac.th`   | `password` |

---

## 💾 ระบบฐานข้อมูล

ปัจจุบันใช้ **localStorage** เพื่อให้ Deploy ได้ทันทีโดยไม่ต้องมี server

### ข้อมูลที่เก็บ
| Key                  | เก็บอะไร                          |
|----------------------|-----------------------------------|
| `etp_users`          | Users ทั้งหมด (student + teacher) |
| `etp_assignments`    | รายการงาน/การสอบ                 |
| `etp_grades`         | คะแนนและ feedback                |
| `etp_current_user`   | User ที่ login อยู่              |
| `etp_seeded`         | Flag ว่า seed data แล้วหรือยัง   |

### ต้องการ backend จริง?
แทนที่ฟังก์ชันใน `js/db.js` ด้วย `fetch()` calls ไปยัง:
- **Supabase** (PostgreSQL ฟรี) — แนะนำที่สุด
- **Firebase Firestore** (NoSQL ฟรี)
- **REST API** ที่คุณสร้างเอง (Node.js / Python / PHP)

---

## ✨ Features

### นักศึกษา
- ✅ Dashboard: สถิติ, กราฟคะแนน, งานที่รอส่ง
- ✅ รายการงานทุกชิ้นพร้อมสถานะ (ส่งแล้ว / รอส่ง / เกินกำหนด)
- ✅ ดู feedback จากอาจารย์
- ✅ เพิ่ม personal note สำหรับแต่ละงาน
- ✅ เกรดแยกตามวิชา + GPA อัตโนมัติ
- ✅ System flow diagram

### อาจารย์
- ✅ Dashboard: สรุปทั้งคลาส, กราฟ score distribution
- ✅ ระบบ at-risk detection (avg < 60%)
- ✅ เพิ่ม/จัดการ assignment
- ✅ ให้คะแนนและ feedback นักศึกษาแต่ละคน
- ✅ Filter นักศึกษา (all / at-risk / excellent)
- ✅ บันทึกข้อมูลทันที

---

## 🛠️ Tech Stack

- **HTML5** — โครงสร้าง
- **CSS3** — จัดรูปแบบ (CSS Variables, Grid, Flexbox)
- **Vanilla JavaScript** — logic ทั้งหมด (ไม่มี framework)
- **localStorage** — database (client-side)
- **Google Fonts** — Plus Jakarta Sans

ไม่ต้องติดตั้ง npm, node_modules, หรือ build tools ใดๆ เปิดได้เลย 🎉

---

## 📝 การปรับแต่ง

### เพิ่มนักศึกษา/อาจารย์
แก้ไข `SEED_USERS` ใน `js/db.js` แล้วลบ `localStorage.removeItem('etp_seeded')` ในเบราว์เซอร์ และ reload

### เปลี่ยนสีธีม
แก้ไข CSS variables ใน `css/main.css` ส่วน `:root { ... }`

### เชื่อมต่อ Backend
แทนที่ฟังก์ชันใน `js/db.js` ด้วย async fetch calls

---

Nichaphat — ScoreTrack
