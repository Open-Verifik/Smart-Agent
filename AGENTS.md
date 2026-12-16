# Smart-Agent UI & Frontend Guidelines

## Alert & Banner Visual System
- **Never use flat yellowish/amber alert backgrounds** (`bg-amber-50`, `bg-amber-50/90`, `bg-yellow-50`, `border-amber-200`, `text-amber-950`, `.promo-banner-amber`, or plain solid yellow/amber warning boxes) for alerts, banners, or notices.
- **Always use layered gradient alerts** consistent with `.home-banner` / `.gov-check-banner` and Smart-Agent's stone/obsidian + Verifik brand-blue palette:
  - **Info / Low-balance / Notice / Dev Helper**: subtle layered indigo/blue/violet gradient (`bg-gradient-to-r from-indigo-50/95 via-blue-50/85 to-violet-50/90 border-indigo-200/90 text-indigo-950` and dark mode `dark:from-indigo-950/60 dark:via-blue-950/40 dark:to-violet-950/45 dark:border-indigo-800/60 dark:text-indigo-100`) with a gradient icon badge (`bg-gradient-to-br from-blue-600 to-indigo-600 text-white`) and optional soft radial glow.
  - **Error / Blocked / Billing Guard**: layered rose-to-indigo gradient (`bg-gradient-to-r from-rose-50 via-white to-indigo-50/70 border-rose-200/90 text-rose-950` and dark mode `dark:from-rose-950/55 dark:via-gray-900/90 dark:to-indigo-950/40 dark:border-rose-900/60 dark:text-rose-100`).
  - **Success / Connected**: layered emerald/teal-to-white gradient (`bg-gradient-to-r from-emerald-50 via-teal-50/60 to-white border-emerald-200/85`).
- **No duplicate credit/billing banners**: On pages that render `<unified-credit-chip>`, integrate depleted-balance notices and billing guard alerts directly inside `<unified-credit-chip>` instead of stacking a second alert bar with duplicate wallet icons or `+ Add credits` buttons beneath it.
- **No off-brand cyan (`sky-*`) gradients** on billing/credits/banner cards, **no competitor names** in customer-facing UI or docs, and **no** `"No product subscription required"` copy.
