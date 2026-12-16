# Project rules
- Keep the AI checkup's report data and offer quantities in a dedicated data module with focused tests so business rules can be validated independently of presentation.
- Register standard pages inside AppLayout so the existing header, navigation, footer, and shared integrations remain consistent; keep the standalone KDP page outside it.- Zain's own books (titles, prices, Amazon IDs) live in src/data/myBooks.ts and are shared by the homepage and /books, so they never drift apart.
- Import landing-critical tool pages (OwnerStressTest, Investing, Prompts, and the /resources tool pages) statically in src/App.tsx, not with lazy: a lazy route shows the Loading skeleton on a cold visit.
- Page titles, descriptions, and noindex flags live only in src/data/pageMeta.ts and are rendered by SiteDefaults; page components must not set their own title, description, canonical, or social tags, so tags never drift or duplicate.
- Use `h2 className="sub-heading"` when a card title sits directly under the page h1; it keeps the h3 look while heading levels stay in order.
- Keep the homepage scroll stack isolated in BuildScrollSection with scoped styles and frame-scheduled transform updates, so scrolling does not rerender the rest of the homepage.
- Keep Playground experiments in their own page and scoped styles with frame-scheduled scroll updates, so experimental changes cannot affect the homepage animation.
- ReviewsPhone and MissedCallPhone (src/components/playground) are shared by /services and /playground, so a change to either shows on both pages.
- Public AI functions never forward caller-supplied assistant turns: zain-chat uses earlier turns only when its own signature (zain-chat/history.ts) matches, and claude-proxy accepts one user message, so visitors cannot invent assistant replies.
