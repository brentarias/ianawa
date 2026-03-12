## Why

The IANÄWA website (a WordPress site for a touring musical group) is offline with no recovery path. The only source material is a Wayback Machine snapshot from December 2024. The site needs to be rebuilt before the archive becomes unavailable, and the client has chosen Astro.js as the replacement framework. Stage 1 delivers a proof-of-concept static site that faithfully reproduces the recovered content, establishes bilingual support (EN/ES), and provides the structural foundation for a future CMS integration (Stage 2).

## What Changes

- **New Astro.js project**: Replace the former WordPress site with a static Astro.js build, using Tailwind CSS for styling and modern best practices (CSS scroll-snap video carousel, YouTube facade pattern, responsive/mobile-first design).
- **Homepage rebuild**: Recreate the full long-scroll homepage with all recovered sections — header, hero, about, album, video carousel, footer with social links, and contact form stub.
- **Bilingual routing**: Configure Astro's built-in i18n with English as default (`/`) and Spanish at `/es/`, using YAML-based Content Collections for translatable strings.
- **Content Collections**: Define collections for site copy (per-locale YAML), videos (YouTube entries), and music (album/streaming links). Include blog collection infrastructure (empty, ready for Stage 2).
- **Inner pages**: Create Offerings, Music, Gallery, and Events pages. Offerings page rebuilt with 6 recovered service/ceremony sections (Special Events, Temazcal, Concerts, Water Prayer, Sound Journey, Cacao Circles). Music/Gallery as placeholders. Events with Bandsintown widget embed (or fallback placeholder).
- **Asset recovery**: Download all images from the Wayback Machine CDN and integrate them into the Astro asset pipeline.
- **Contact form stub**: Render the contact form visually. On submit, show a "Thank you" message without actual delivery (wired in Stage 2).
- **SEO & accessibility**: Add meta descriptions, OG tags, favicon, descriptive image alt text, and correct the errors found in the original site (wrong alt text, missing hrefs, missing meta).
- **RSS feed**: Provide an RSS endpoint.
- **Static deployment**: Output a fully static build ready for hosting on Netlify, Vercel, or Cloudflare Pages.

## Capabilities

### New Capabilities
- `site-layout`: Base layout, header with sticky navigation, footer with social icons, and responsive mobile-first shell.
- `i18n-routing`: Bilingual (EN/ES) routing with Astro's built-in i18n, language switcher component, and YAML content per locale.
- `homepage`: Long-scroll homepage with hero, about section, album section with streaming links, and video carousel using YouTube facade pattern.
- `offerings-page`: Full Offerings page with 6 recovered service/ceremony sections (Special Events, Temazcal, Concerts, Water Prayer, Sound Journey, Cacao Circles), each as a card/content block.
- `inner-pages`: Placeholder pages for Music and Gallery; Events page with Bandsintown widget or static fallback.
- `content-collections`: Astro Content Collections for site copy, videos, music, events, and blog (infrastructure only).
- `contact-form`: Visual contact form with stubbed submission (client-side "Thank you" response, no backend).
- `asset-pipeline`: Downloaded Wayback Machine images integrated into Astro's optimized image pipeline.
- `seo-metadata`: Meta descriptions, Open Graph tags, favicon, structured alt text, and RSS feed.

### Modified Capabilities
<!-- No existing capabilities to modify — this is a greenfield project. -->

## Impact

- **Codebase**: Replaces the current Astro blog starter scaffolding entirely with a purpose-built site structure (new layouts, components, pages, content collections, styles). Adds an `OfferingCard` component for the recovered service sections.
- **Dependencies**: Adds Tailwind CSS, Astro Icon (or inline SVGs), and potentially a lightweight carousel utility. Removes unused blog starter assets and placeholder content.
- **Content**: Requires all images downloaded from `web.archive.org` before they become unavailable. English copy is recovered (homepage from Wayback Machine, Offerings from Grok report); Spanish translations are a customer responsibility. Customer should confirm accuracy of Grok-recovered Offerings content.
- **Deployment**: Build output changes from a generic blog to the IANÄWA site. Hosting target to be confirmed by customer.
