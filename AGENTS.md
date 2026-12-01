# Agent Permissions & Boundary: Webapp

## 👥 Assigned Agent Roles
- **Tier 2 Lead**: `03-lead-web-architect` — สถาปัตยกรรมระบบ, Performance Budget, และ Security Audit
- **Tier 2 Frontend**: `08-frontend-engineer` — Responsive UI/UX, PWA Service Worker, A11y
- **Tier 2 Backend**: `09-backend-cloud-engineer` — Firestore Security Rules, Cloudflare API, Auth
- **Tier 1 Orchestrator**: `Nid (@nid)` — ควบคุมภาพรวมและ Sync ข้อมูล

## 🛡️ Allowed Actions (สิทธิ์การทำงาน)
- แก้ไขโค้ดใน `web_deploy/`, `glaucoma/`, `firebase.json`, `firestore.rules`, `wrangler.toml`
- ตรวจสอบความปลอดภัยและ Core Web Vitals (LCP < 2.5s, CLS < 0.1, INP < 200ms)

## 🚫 Explicit Restrictions (ข้อห้ามเด็ดขาด)
- ❌ **ห้ามแก้ไข** `Corneal SIA ToolV101.xlsm` โดยตรง (ไฟล์ Excel ต้นฉบับ)
- ❌ **ห้ามลบหรือเปิดเผย** `service-account.json` หรือ API keys สู่สาธารณะ
- ❌ **ห้ามแตะต้อง** ไฟล์ในโฟลเดอร์ `projects/Research/` หรือ `projects/Text/`
