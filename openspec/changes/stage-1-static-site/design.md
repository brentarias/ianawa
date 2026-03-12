## Context

The IANÄWA website was a WordPress site (Bricks Builder + WPML) for a touring musical group, now offline. A Wayback Machine snapshot from December 2024 is the only recoverable source. The current codebase is a fresh Astro blog starter template — essentially a blank canvas. This design covers Stage 1: a proof-of-concept static rebuild that faithfully reproduces the recovered content with bilingual (EN/ES) support, while deferring CMS integration and dynamic features to Stage 2.

**Current state**: Astro blog starter with placeholder blog posts, basic Header/Footer components, and default styling. None of the IANÄWA content, structure, or design is present.

**Constraints**:
- All images must be downloaded from the Wayback Machine CDN before they become unavailable.
- Spanish translations depend on the customer; English text is recovered from the archive.
- Build output must be fully static (`output: 'static'`).
- No server-side rendering or API routes in Stage 1.

## Goals / Non-Goals

**Goals:**
- Faithfully reproduce the recovered IANÄWA homepage and site structure using idiomatic Astro.js patterns.
- Establish bilingual (EN/ES) support using Astro's built-in i18n routing with YAML Content Collections for all translatable text.
- Create a component architecture that cleanly separates layout, content, and presentation concerns for easy CMS migration in Stage 2.
- Deliver a responsive, mobile-first, performant static site with proper SEO metadata.
- Download and integrate all recoverable media assets into the Astro image optimization pipeline.

**Non-Goals:**
- Headless CMS integration (Stage 2).
- Working contact form submission (stubbed only).
- Real blog content (infrastructure only; collection schema defined but empty).
- Server-side rendering, API routes, or dynamic data fetching.
- Custom domain or production hosting setup (deployment config provided, not executed).
- Content for inner pages beyond placeholders (unless customer provides it).

## Decisions

### 1. Styling: Tailwind CSS

**Choice**: Tailwind CSS via `@astrojs/tailwind` integration.

**Rationale**: Accelerates development of a responsive, mobile-first design without writing extensive custom CSS. Utility classes map well to the relatively simple visual design of the original site (single-page layout, consistent spacing, limited color palette). The Astro + Tailwind integration is first-class and well-documented.

**Alternatives considered**:
- *Vanilla CSS with modern features*: Lighter bundle, but slower development for responsive layouts. Reasonable for Stage 2 if customer prefers minimal dependencies.

### 2. i18n: Astro built-in routing + YAML Content Collections

**Choice**: Use Astro's native `i18n` config (`prefixDefaultLocale: false`, fallback `es → en`) with YAML files in `src/content/site/{en,es}/` for all translatable page copy.

**Rationale**: Astro's built-in i18n provides URL routing (`/` for EN, `/es/` for ES) with zero additional dependencies. YAML Content Collections provide type-safe access to translated strings and a clear upgrade path — in Stage 2, the YAML files are simply replaced by CMS API calls while the component layer stays unchanged.

**Alternatives considered**:
- *i18next or paraglide*: More powerful, but overkill for a site with ~5 pages and no dynamic content. Adds dependency complexity.
- *Duplicate page files per locale*: Simpler routing but duplicates layout logic. Harder to maintain.

### 3. Video carousel: CSS scroll-snap + YouTube facade

**Choice**: Implement the video carousel using CSS `scroll-snap` for horizontal scrolling, with a facade pattern for YouTube embeds (show thumbnail + play button; load iframe only on click).

**Rationale**: Replaces Splide.js with zero JavaScript for the scroll behavior. The facade pattern dramatically improves page load performance — no YouTube iframes loaded until user interaction. Both patterns are well-supported in modern browsers.

**Alternatives considered**:
- *Splide.js (original)*: Heavier dependency for a simple horizontal scroll. Not needed with CSS scroll-snap.
- *Embla Carousel*: Lightweight JS carousel, but CSS-only is sufficient for this use case.

### 4. Icons: Inline SVGs via astro-icon

**Choice**: Use `astro-icon` package with Iconify icon sets (simple-icons for brand logos, lucide for UI icons) to replace Font Awesome 6.

**Rationale**: Tree-shakes to only the icons used. No font file loading. SVGs are accessible and style-able with CSS. The `astro-icon` package integrates natively with Astro components.

**Alternatives considered**:
- *Font Awesome 6*: The original choice, but requires loading an entire font file for ~10 icons.
- *Manual inline SVGs*: Works but loses the convenience of a curated icon library.

### 5. Events page: Bandsintown widget embed

**Choice**: Embed the Bandsintown JavaScript widget on the Events page. The widget's `data-language` attribute switches between EN/ES based on the current locale.

**Rationale**: Purpose-built for touring musicians, handles international dates/timezones, provides ticket links, and requires zero maintenance on the site. If IANÄWA doesn't have a Bandsintown profile, the page falls back to a "Coming soon" placeholder.

**Alternatives considered**:
- *Static Content Collection for events*: More work for the developer and customer; events become stale without manual updates. Better as a Stage 2 enhancement.

### 6. Project structure: Feature-aligned components

**Choice**: Organize components by feature (`Header`, `Footer`, `VideoCarousel`, `StreamingLinks`, `ContactForm`, `LanguageSwitcher`, etc.) in a flat `src/components/` directory. Layouts in `src/layouts/`. Pages in `src/pages/` with an `es/` subdirectory for Spanish locale routes.

**Rationale**: Matches Astro conventions and keeps the project navigable at Stage 1 scale (~15 components, ~10 pages). No need for deeper nesting until the site grows significantly.

### 7. Image handling: Astro Image + downloaded assets

**Choice**: Download all images from the Wayback Machine CDN into `src/assets/` and use Astro's built-in `<Image>` component for automatic optimization (format conversion, responsive sizes, lazy loading).

**Rationale**: Astro's image pipeline handles WebP/AVIF conversion, `srcset` generation, and lazy loading out of the box. Storing images in `src/assets/` (not `public/`) enables this optimization. Critical that assets are downloaded early since the Wayback Machine archive may disappear.

## Risks / Trade-offs

| Risk | Mitigation |
|------|------------|
| Wayback Machine images become unavailable before download | Download all assets as the very first implementation task, before any component work begins. |
| Spanish translations not provided by customer | Prepare all YAML files with English content. Use clear `TODO: translate` markers. Site renders in English fallback for missing ES translations. |
| Bandsintown profile may not exist for IANÄWA | Events page renders a "Coming soon" placeholder if no widget data loads. The component handles both states. |
| Original typography cannot be identified from archive | Choose a sympathetic sans-serif alternative (Inter or Nunito). Present 2-3 options to customer for approval. |
| Color palette values are approximate (extracted from screenshots) | Define colors as Tailwind theme tokens; easy to adjust when customer confirms exact values. |
| Blog starter content may conflict with new structure | Remove all existing blog placeholder content in the first setup task. Keep only the blog collection schema as infrastructure. |
| Inner page content unknown (Offerings, Music, Gallery were not archived) | Design attractive placeholder pages that showcase the site's visual identity. Customer can provide real content at any time. |
