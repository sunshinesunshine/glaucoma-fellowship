# Single Source of Truth: Webapp

## 💎 Verified Project Truth & Parameters
- **Target Institution**: รพ.เมตตาประชารักษ์ (วัดไร่ขิง) — Glaucoma Fellowship Program
- **Active Fellows**: SS, MN (ปีการศึกษา 2568-2569)
- **Tech Stack**:
  - Frontend: Vanilla HTML5 / Modern CSS / ES6+ JavaScript (PWA / `sw.js`)
  - Cloud: Firebase Hosting (`web_deploy/`), Firestore Database, Cloudflare Worker Edge Proxy
- **Firebase Config**:
  - Security Rules: Production-locked with authenticated role checks (`firestore.rules`)
  - Indexes: Composite queries configured for surgical log filtering
- **SIA Math Logic**: Vector decomposition (Polar to Cartesian $x, y$ coordinates) verified against `Corneal SIA ToolV101.xlsm`.
