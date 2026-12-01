# Project Scope: Glaucoma Fellow Clinical Tracker PWA & SIA Calculator

## 🎯 In-Scope (สิ่งที่โครงการนี้ทำ)
- Web Application & PWA สำหรับ Glaucoma Fellows (SS, MN) และคณาจารย์ รพ.เมตตาประชารักษ์ (วัดไร่ขิง)
- ฟังก์ชัน Surgical Logbook, Quota Tracker, Duty On-call, Case Presentation Center
- Corneal Surgically Induced Astigmatism (SIA) Calculator Tool
- Offline-ready PWA, Firebase Firestore/Auth backend และ Cloudflare Worker routing

## ⛔ Out-of-Scope (อะไรไม่ใช่/ห้ามทำในงานนี้)
- ❌ ห้ามดึงข้อมูล PII ของคนไข้จริงขึ้นเซิร์ฟเวอร์สาธารณะ (ต้อง de-identify หรือ local-only)
- ❌ ห้ามสร้าง Backend dependency นอกเหนือจาก Firebase และ Cloudflare Worker
- ❌ ห้ามใช้ Third-party CSS framework ที่บวม/หนัก (เน้น Vanilla CSS, Responsive Grid/Flexbox)
- ❌ ห้ามแก้ไขไฟล์ข้อมูลสถิติหรือ clinical proposal ของ sub-projects อื่น
