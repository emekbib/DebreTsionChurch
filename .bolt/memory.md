# Project memory

## Product intent & audience

- Custom website for Debre Tsiyon Church (Ethiopian Orthodox Tigrayan parish) to share information with its congregation and the surrounding community.
- Serves existing members and first-time visitors; includes visitor-oriented guidance (what to expect at Kidase / Divine Liturgy).
- Bilingual: English/Tigrinya (ትግርኛ) language switcher covers nav, hero, headings, worship details, visitor guidance, faith content, ministries, giving, form labels, and gallery captions.

## Brand personality & voice

- Natural, authentic church tone — handcrafted, not templated or AI-generated.
- Warm and welcoming while remaining professional and production-quality.

## Visual design & UX direction

- Palette has evolved through user iterations: earlier wine/gold/deep-green, then warm clay/terracotta/sand/cream/sage; the hero now uses a deep forest-green overlay — expect further color experimentation.
- Hero references a user-provided screenshot: centered editorial layout, "Welcome to Debre Tsion Church" headline with church-name subtitle, larger typography, three compact actions — gold solid "Worship Schedule" button plus outlined "Get Directions" and "Contact Us" buttons.
- Upload reference screenshots are composition references only; actual church photography is used as backgrounds instead.
- Structural patterns in use: card-based sections, hairline separators, cards with gold top edges, expandable Q&A/content rows, captioned gallery figures, tinted giving section, plain-number section labels.
- Ethiopic font loaded for Tigrinya content.
- Stack: Vite + React, Tailwind CSS, Lucide React icons; `@/` path alias for imports.

## Decisions, constraints & rationale

- Nav: Our Parish, Our Faith, Worship Schedule, Feasts & Events, Ministries, Photo Gallery, Contact Us; green "Donate Online" button plus a "Give" link.
- Our Faith section now adapts the full content from the user's reference site (debre-tsion-church-demo.hintsa-beyene.chatgpt.site/faith): Ethiopian Orthodox Tewahedo teaching, Five Pillars of Mystery, Seven Sacraments, Scripture and Apostolic Tradition, St. Mary and the saints, and Living the Faith — organized as grouped expandable card blocks with full bilingual (English/Tigrinya) content, kept on the single page rather than a separate page.
- Expandable Q&A rows also cover church history, mission/vision, and visitor questions (What is Kidase? Holy Communion? Sunday School?).
- Content retained: Plan your first visit (Kidase = Divine Liturgy, speak with a priest before Holy Communion, Sunday School at 9:00 AM), Giving section (Membership Fee, General Offering, Building Fund, Special Campaigns; each "Coming soon"; email link).
- Schedule: Morning Prayers & Matins at 5:00 AM ET; visit section shows 5:00 AM and 6:30 AM; visitors confirm Kidase start time with the church office (varies on feast days). Services in Tigrinya and English, Eastern Time.
- Bilingual approach: reference site's Tigrinya page was unavailable, so translations were built in rather than linking out; English content preserved.
- Contact form persists messages to the church's Supabase database; keep this backend integration.
- Reference site's admin demo and demo-form notice excluded as demo-only features.
- Footer social icons currently link to the contact section pending real page URLs.
- Global design constraints from `.bolt/prompt` apply.

## Open questions & assumptions

- Palette direction still in flux (forest-green hero overlay is newest); further changes likely.
- Missing real details still awaited: spiritual father's name, social media links, church phone number.
- Tigrinya translations (including new faith content) are assistant-provided, not reviewed by a native speaker; user validation pending.
- Additional pages beyond the current single page remain unconfirmed.
- Giving is informational only until online giving is available.