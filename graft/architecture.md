# Codebase & Architecture Graph: Webapp

## 🌲 File Map & Connections

```mermaid
graph TD
    A["web_deploy/index.html (PWA Client Entry)"] --> B["web_deploy/app.js (UI Logic)"]
    A --> C["web_deploy/styles.css (Design System)"]
    A --> D["web_deploy/sw.js (Service Worker Offline)"]
    B --> E["Firebase Firestore (Cloud DB)"]
    B --> F["Firebase Auth (User Identity)"]
    B --> G["SIA Vector Calculator Engine"]
    H["Corneal SIA ToolV101.xlsm"] -.->|Algorithm Source| G
    I["firestore.rules"] -->|Security Gate| E
```

### 🔗 Component Dependencies
- `web_deploy/` $\rightarrow$ Production-ready client assets deployed via Firebase Hosting
- `glaucoma/` $\rightarrow$ Legacy/modular prototype components
- `firebase.json` $\rightarrow$ Hosting & Firestore deployment rules
- `service-account.json` $\rightarrow$ Local admin deployment token (strictly ignored from git)
