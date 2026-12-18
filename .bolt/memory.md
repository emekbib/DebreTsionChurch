# Project memory

## Product intent & audience

- Custom website for Debre Tsiyon Church (Ethiopian Orthodox Tigrayan parish) to share information with its congregation and the surrounding community.
- Serves existing members and first-time visitors; includes visitor-oriented guidance (what to expect at Kidase / Divine Liturgy).
- Now bilingual: English/Tigrinya (ትግርኛ) language switcher at the top of the page covers nav, hero, headings, worship details, visitor guidance, ministries, giving, form labels, and gallery captions.

## Brand personality & voice

- Natural, authentic church tone — handcrafted, not templated or AI-generated.
- Warm and welcoming while remaining professional and production-quality.

## Visual design & UX direction

- User iterates frequently on overall color treatment; newest direction replaces the earlier wine/gold/deep-green palette with warm clay, terracotta, sand, cream, and soft sage. Full-photo hero retained with a richer clay overlay and warmer feel.
- Prior reference layout still informs structure: white card-based design, photo hero with light overlay, announcement strip, hairline-separated sections, cards with gold top edges, expandable Q&A rows, captioned gallery figures, tinted giving section, numbered sections 01–09.
- Hero is an editorial full-photo layout: large headline ("Come as you are. Worship with us."), full-width background photo, two-action composition, responsive on mobile.
- Keep understated section labeling; plain numbers, no dashes/decorative lines; prefer clean, organic patterns over rigid decorated grids.
- Ethiopic font loaded and in use for Tigrinya content.
- Stack: Vite + React, Tailwind CSS, Lucide React icons; `@/` path alias for imports.

## Decisions, constraints & rationale

- Nav: Our Parish, Our Faith, Worship Schedule, Feasts & Events, Ministries, Photo Gallery, Contact Us; green "Donate Online" button plus a "Give" link; hero actions "Plan your first visit" and "Learn our story."
- Expandable Q&A rows cover church history, mission/vision, and visitor questions (What is Kidase? Holy Communion? Sunday School?).
- Content retained: Plan your first visit (Kidase = Divine Liturgy, speak with a priest before Holy Communion, Sunday School at 9:00 AM), Giving section (Membership Fee, General Offering, Building Fund, Special Campaigns; each marked "Coming soon"; email link).
- Schedule: Morning Prayers & Matins at 5:00 AM ET; visit section shows 5:00 AM and 6:30 AM; visitors asked to confirm Kidase start time with the church office (varies on feast days). Services in Tigrinya and English, Eastern Time.
- Bilingual approach: reference site's Tigrinya page was unavailable, so a built-in translation was created rather than linking out; English content preserved.
- Contact form persists messages to the church's Supabase database; keep this backend integration.
- Reference site's admin demo and demo-form notice excluded as demo-only features.
- Footer social icons currently link to the contact section pending real page URLs.
- Global design constraints from `.bolt/prompt` apply (beautiful, non-cookie-cutter, production-worthy; no extra UI/icon packages unless necessary).

## Open questions & assumptions

- User is still evaluating the new color direction; further palette changes are likely.
- Missing real details still awaited: spiritual father's name, social media links, church phone number.
- Tigrinya translations are assistant-provided, not reviewed by a native speaker; user validation pending.
- Additional pages beyond the current single page remain unconfirmed.
- Giving is informational only until online giving is available.