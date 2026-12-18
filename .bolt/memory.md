# Project memory

## Product intent & audience

- Custom website for Debre Tsiyon Church (Ethiopian Orthodox Tigrayan parish) to share information with its congregation and the surrounding community.
- Serves existing members and first-time visitors; includes visitor-oriented guidance (what to expect at Kidase / Divine Liturgy).

## Brand personality & voice

- Natural, authentic church tone — handcrafted, not templated or AI-generated.
- Warm and welcoming while remaining professional and production-quality.

## Visual design & UX direction

- Reference site (debre-tsion-church-demo…chatgpt.site) is the layout/formatting model: light card-based design with white header (nav under a divider), photo hero with light overlay, gold announcement strip, hairline-separated sections, white cards with gold top edges, expandable Q&A rows, captioned gallery figures, tinted giving section, numbered sections 01–09.
- Hero has been restyled to an editorial full-photo layout: large editorial headline ("Come as you are. Worship with us."), full-width church photo background, two-action composition, cream button with gold accents, responsive on mobile.
- Hero overlay color history: wine overlay originally, swapped to a deep-green overlay per latest request — user iterates on hero overlay color while keeping layout.
- Palette: wine, gold, cream, with lighter green accents; bright, airy, warm feel.
- Ethiopic font loaded to support future Tigrinya text.
- Keep understated section labeling; plain numbers, no dashes/decorative lines; prefer clean, organic patterns over rigid decorated grids.
- Stack: Vite + React, Tailwind CSS, Lucide React icons; `@/` path alias for imports.

## Decisions, constraints & rationale

- Site replicated from the reference site's structure and wording: nav (Our Parish, Our Faith, Worship Schedule, Feasts & Events, Ministries, Photo Gallery, Contact Us) plus a green "Donate Online" button; hero actions now "Plan your first visit" and "Learn our story."
- Expandable Q&A rows cover church history, mission/vision, and visitor questions (What is Kidase? Holy Communion? Sunday School?).
- Content retained: Plan your first visit (Kidase = Divine Liturgy, speak with a priest before Holy Communion, Sunday School at 9:00 AM), worship languages/timezone, Giving section (Membership Fee, General Offering, Building Fund, Special Campaigns; each fund marked "Coming soon"; email link), Give link in nav.
- Schedule: Morning Prayers & Matins at 5:00 AM ET; visit section shows 5:00 AM and 6:30 AM; visitors asked to confirm Kidase start time with the church office (varies on feast days). Services in Tigrinya and English, Eastern Time.
- Contact form persists messages to the church's Supabase database; keep this backend integration.
- Reference site's admin demo and demo-form notice excluded as demo-only features.
- Footer social icons currently link to the contact section pending real page URLs.
- Global design constraints from `.bolt/prompt` apply (beautiful, non-cookie-cutter, production-worthy; no extra UI/icon packages unless necessary).

## Open questions & assumptions

- Missing real details still awaited: spiritual father's name, social media links, church phone number.
- Tigrinya text content not yet supplied (font support is in place).
- Additional pages beyond the current single page remain unconfirmed.
- Giving is informational only until online giving is available.