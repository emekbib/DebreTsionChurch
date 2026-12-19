# Project memory

## Product intent & audience

- Custom website for Debre Tsiyon Church (Ethiopian Orthodox Tigrayan parish) to share information with its congregation and the surrounding community.
- Serves existing members and first-time visitors; includes visitor-oriented guidance (what to expect at Kidase / Divine Liturgy).
- Bilingual: English/Tigrinya (ትግርኛ) language switcher covers nav, hero, headings, worship details, visitor guidance, faith content, ministries, giving, form labels, and gallery captions.
- Single-page site so far.

## Brand personality & voice

- Natural, authentic church tone — handcrafted, not templated or AI-generated.
- Warm and welcoming while remaining professional and production-quality.

## Visual design & UX direction

- Palette has evolved: wine/gold/deep-green → warm clay/terracotta/sand/cream/sage; hero now uses deep forest-green overlay — expect further experimentation.
- Hero: centered editorial layout, "Welcome to Debre Tsion Church" headline with church-name subtitle, gold solid "Worship Schedule" button plus outlined "Get Directions" and "Contact Us"; actual church photography as backgrounds (uploaded screenshots are composition references only).
- Ethiopic font loaded for Tigrinya content.
- Stack: Vite + React, Tailwind CSS, Lucide React icons; `@/` path alias for imports.

## Decisions, constraints & rationale

- Our Faith section replicates the reference page's (debre-tsion-church-demo.hintsa-beyene.chatgpt.site/faith) structure and styling exactly, not just its text: dedicated faith hero (with church photography instead of the reference image), topic navigation strip with direct links, split two-column sections, expandable Five Pillars rows, Seven Sacraments card grid, Scripture section, Living the Faith cards, Further Reading links. Content covers Ethiopian Orthodox Tewahedo teaching, sacraments, Scripture and Apostolic Tradition, St. Mary and the saints — all bilingual, kept on the single page rather than a separate page.
- Nav: Our Parish, Our Faith, Worship Schedule, Feasts & Events, Ministries, Photo Gallery, Contact Us; green "Donate Online" button plus a "Give" link.
- Expandable Q&A rows cover church history, mission/vision, and visitor questions (What is Kidase? Holy Communion? Sunday School?).
- Plan your first visit (Kidase = Divine Liturgy, speak with a priest before Holy Communion, Sunday School at 9:00 AM). Giving section: Membership Fee, General Offering, Building Fund, Special Campaigns — each "Coming soon"; email link.
- Schedule: Morning Prayers & Matins 5:00 AM ET; visit section shows 5:00 AM and 6:30 AM; visitors confirm Kidase start time with the church office (varies on feast days). Services in Tigrinya and English, Eastern Time.
- Bilingual approach: reference site's Tigrinya page was unavailable, so translations were built in; English content preserved.
- Contact form persists messages to the church's Supabase database; keep this backend integration.
- Reference site's admin demo and demo-form notice excluded as demo-only features.
- Footer social icons currently link to the contact section pending real page URLs.
- Global design constraints from `.bolt/prompt` apply.

## Open questions & assumptions

- Palette direction still in flux (forest-green hero overlay is newest); further changes likely.
- Missing real details awaited: spiritual father's name, social media links, church phone number.
- Tigrinya translations (including faith content) are assistant-provided, not native-reviewed; user validation pending.
- Additional pages beyond the single page remain unconfirmed.
- Giving is informational only until online giving is available.