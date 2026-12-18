# Project memory

## Product intent & audience

- Custom website for Debre Tsiyon Church (Ethiopian Orthodox Tigrayan parish) to share information with its congregation and the surrounding community.
- Serves both existing members and first-time visitors; includes visitor-oriented guidance (what to expect at Kidase / Divine Liturgy).

## Brand personality & voice

- Natural, authentic church tone — handcrafted, not templated or AI-generated.
- Warm and welcoming while remaining professional and production-quality.

## Visual design & UX direction

- Palette: wine, gold, and cream.
- Section labels 01–05 acceptable; plain numbers only, no dashes or decorative lines; understated so the page doesn't feel templated.
- Ministry cards may retain small item numbering for functional organization.
- Prefer clean, organic layout patterns over rigidly structured grids with heavy decoration.
- Stack: Vite + React, Tailwind CSS, Lucide React icons; `@/` path alias for imports.

## Decisions, constraints & rationale

- Content gap-fill from a reference site (debre-tsion-church-demo…chatgpt.site) added: "Plan your first visit" guidance (Kidase = Divine Liturgy, speak with a priest before Holy Communion, Sunday School at 9:00 AM), worship languages/timezone, a Giving section (Membership Fee, General Offering, Building Fund, Special Campaigns; online giving coming soon; email link), and a "Give" link in the top nav.
- Schedule disambiguation: Morning Prayers & Matins at 5:00 AM ET; visit section shows both 5:00 AM and 6:30 AM; visitors asked to confirm Kidase start time with the church office (times vary on feast days). Services in Tigrinya and English, Eastern Time.
- Reference site's admin demo and demo-form notice were excluded as demo-only features.
- Global design constraints from `.bolt/prompt` apply (beautiful, non-cookie-cutter, production-worthy; no extra UI/icon packages unless necessary).

## Open questions & assumptions

- Missing real details still awaited: spiritual father's name, social media links, church phone number.
- Additional pages beyond the current single page remain unconfirmed.
- Giving functionality is informational only until online giving is available.