## 1. Project Setup & Asset Recovery

- [x] 1.1 Remove existing blog starter placeholder content (sample blog posts, placeholder images, default About page, existing Header/Footer/BlogPost components)
- [x] 1.2 Install Tailwind CSS via `@tailwindcss/vite` (Tailwind v4) and configure `src/styles/global.css` with IANÄWA color palette tokens (`dark-teal: #203C40`, `charcoal: #333`, etc.)
- [x] 1.3 Install `astro-icon` package and configure Iconify icon sets (simple-icons for brand logos, lucide for UI icons)
- [x] 1.4 Configure Astro i18n in `astro.config.mjs`: `defaultLocale: 'en'`, `locales: ['en', 'es']`, `prefixDefaultLocale: false`, `fallback: { es: 'en' }`
- [x] 1.5 Download all images from Wayback Machine CDN into `src/assets/` (logo, favicon source, hero photo, all gallery photos — 20 images downloaded at highest available resolution; `cropped-Ianawa-Logo-270x270.png` not available in archive)
- [ ] 1.6 Generate favicon files (`favicon.ico`, `favicon.svg`) from recovered IANÄWA logo and place in `public/`

## 2. Content Collections

- [x] 2.1 Define Content Collection schemas in `src/content.config.ts` for `site` (YAML, per-locale page copy), `videos` (YAML, YouTube entries), `music` (YAML, album entries with streaming links), and `blog` (Markdown, empty infrastructure)
- [x] 2.2 Create `src/content/site/en/home.yaml` with recovered English homepage copy (about section paragraphs, section headings)
- [x] 2.3 Create `src/content/site/en/offerings.yaml` with 6 service sections (Special Events, Temazcal, Concerts, Water Prayer, Sound Journey, Cacao Circles) — each with title and description recovered from Grok report
- [x] 2.3a Create `src/content/site/en/music.yaml`, `gallery.yaml` with placeholder page content
- [x] 2.4 Create `src/content/site/es/` YAML files mirroring EN structure with `TODO: translate` markers for all text
- [x] 2.5 Create `src/content/videos/` YAML entries for all 5 YouTube videos (en-lo-alto, maita-ukana, danza-de-la-montana, wani-wachiyelo, kakaneie) with `title`, `youtubeId`, `order`
- [x] 2.6 Create `src/content/music/` YAML entry for "Con Plumas Vienen Los Abuelos" with streaming links (Spotify, Apple Music, YouTube, BandCamp)

## 3. Layouts & Base Components

- [x] 3.1 Create `src/layouts/BaseLayout.astro` with HTML head (charset, viewport, font loading, global CSS, favicon links, SEO meta slot), `<Header>` component, `<main>` slot, and `<Footer>` component
- [x] 3.2 Create `src/components/Header.astro` with sticky positioning, logo image linking to homepage, desktop navigation links (Home, Offerings, Events, Music, Gallery), and mobile hamburger menu toggle
- [x] 3.3 Create `src/components/Footer.astro` with three-column layout: (1) logo + `SocialIcons`, (2) navigation links, (3) `ContactForm`
- [x] 3.4 Create `src/components/SocialIcons.astro` rendering icon links for YouTube, Instagram, Facebook, SoundCloud, Spotify with correct URLs opening in new tabs
- [x] 3.5 Create `src/components/LanguageSwitcher.astro` using `getRelativeLocaleUrl()` to toggle between EN and ES for the current page
- [x] 3.6 Create `src/components/BaseHead.astro` (or integrate into BaseLayout) with meta description, OG tags (`og:title`, `og:description`, `og:image`, `og:url`, `og:type`), canonical URL, and `html[lang]` attribute matching current locale

## 4. Homepage

- [x] 4.1 Create `src/pages/index.astro` loading English home content from the `site` collection and rendering all homepage sections in order via the BaseLayout
- [x] 4.2 Build hero section component with full-width concert photograph background using Astro `<Image>` optimization
- [x] 4.3 Build about section component displaying the 4-paragraph biography text sourced from the YAML content
- [x] 4.4 Create `src/components/StreamingLinks.astro` rendering album title, description, and platform links (Spotify, Apple Music, YouTube, BandCamp) from the `music` collection
- [x] 4.5 Create `src/components/VideoCarousel.astro` with CSS `scroll-snap` horizontal scrolling, loading video entries from the `videos` collection, rendering thumbnails with facade pattern (thumbnail + play button, iframe loads on click)
- [x] 4.6 Create `src/pages/es/index.astro` loading Spanish home content from the `site` collection

## 5. Offerings Page

- [x] 5.1 Create `src/components/OfferingCard.astro` — a reusable card component rendering a single offering section with heading, description text, and optional image
- [x] 5.2 Create `src/pages/offerings.astro` and `src/pages/es/offerings.astro` loading the 6 service sections from the `site` collection and rendering each with the OfferingCard component

## 6. Other Inner Pages

- [x] 6.1 Create `src/components/PlaceholderPage.astro` — a reusable component for pages with a heading and "Content coming soon" message, styled consistently with the site design
- [x] 6.2 Create `src/pages/music.astro` and `src/pages/es/music.astro` — placeholder or expanded album section with streaming links
- [x] 6.3 Create `src/pages/gallery.astro` and `src/pages/es/gallery.astro` — placeholder or responsive photo grid using recovered gallery images
- [x] 6.4 Create `src/components/EventCalendar.astro` embedding the Bandsintown JavaScript widget with `data-language` set from the current locale, plus fallback "Events coming soon" message
- [x] 6.5 Create `src/pages/events.astro` and `src/pages/es/events.astro` rendering the EventCalendar component

## 7. Contact Form

- [x] 7.1 Create `src/components/ContactForm.astro` with Name (text, required), Email (email, required), Message (textarea, required) fields and Send button, using HTML5 validation
- [x] 7.2 Add client-side JavaScript to intercept form submit, prevent default, display a locale-aware "Thank you" confirmation message, and clear the form fields (no network request)
- [x] 7.3 Source form labels, placeholder text, button text, and confirmation message from the current locale content

## 8. SEO, RSS & Final Polish

- [x] 8.1 Ensure every page passes meta description and OG tags through BaseHead/BaseLayout with page-specific values
- [x] 8.2 Add `<link rel="canonical">` to every page pointing to the correct canonical URL
- [x] 8.3 Set `<html lang="en">` or `<html lang="es">` dynamically based on the current page locale
- [x] 8.4 Update `src/pages/rss.xml.js` to generate a valid RSS 2.0 feed with IANÄWA site metadata (title, description, link)
- [x] 8.5 Verify all images have descriptive alt text (not empty, not developer names), logo alt text is "IANÄWA"
- [ ] 8.6 Test responsive layout at mobile (375px), tablet (768px), and desktop (1280px) breakpoints
- [x] 8.7 Run `astro build` to confirm static output with no errors
