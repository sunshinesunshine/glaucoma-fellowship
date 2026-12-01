# UX Specifications & Acceptance Criteria: Webapp

## 🎨 Design System & Theme
- **Theme**: Premium Slate Dark Mode (`#0f172a` background, `#1e293b` surface cards, `#38bdf8` clinical cyan accents)
- **Typography**: Inter / System UI sans-serif, high contrast (WCAG AA $\ge 4.5:1$)
- **Card Styling**: Border radius $\le 16\text{px}$, subtle glassmorphism overlay

## 📱 Mobile & Clinic Usability
- Touch targets $\ge 48\times 48\text{px}$ for one-handed operation in outpatient clinics
- High glare visibility with non-muted text colors
- Zero layout shift (CLS $< 0.1$) on dynamic data loading
- Offline banner indicator when internet connection drops

## 📋 Acceptance Criteria
- [x] Responsive on iPhone/iPad and Desktop viewports without horizontal scroll
- [x] Surgical log entry saved in $< 3$ seconds
- [x] SIA Calculator outputs double-checked against master Excel algorithm
