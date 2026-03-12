# IANÄWA Website Rebuild — Project Roadmap

> **Purpose**: This document captures the project intent, site analysis, architectural decisions, and staged plan for rebuilding the IANÄWA website. It serves as the canonical reference for creating OpenSpec proposals (Stage 1 and Stage 2) and any future proposals.

---

## 1. Project Intent

Replace/duplicate the former IANÄWA WordPress website — now offline — using **Astro.js** as the core framework. IANÄWA is a medicine music project — a collaboration between **Uttama** (Mexico/Colombia) and **Aiyana** (Lithuania) — blending earth sounds, medicine songs, global instruments, native influences, Andean music, trance, and progressive rock. The site tagline is: *"Intertwining the vibrant sounds of Earth with medicine chants."*

The only recoverable source material is a Wayback Machine snapshot, supplemented by additional content recovered via AI analysis of cached/training data:

- **Primary archive**: `https://web.archive.org/web/20241216070029/https://www.ianawa.com/`
- **URL index (154 captured URLs)**: `https://web.archive.org/web/*/https://www.ianawa.com/*`
- **Supplementary source**: Grok AI report (`site-report.md`) — recovered Offerings page content and richer section descriptions not visible in the Wayback Machine snapshot

The project advances in two stages:

| Stage | Goal | Scope |
|-------|------|-------|
| **Stage 1** | Proof of concept | Re-create the site with static content using Astro.js idiom. Forms and interactive features are stubbed. Content is hardcoded or in Content Collections. Bilingual (EN/ES). Media content formerly hosted by WordPress is downloaded (photos, videos); no need to download youtube videos |
| **Stage 2** | Production-ready | Integrate a headless CMS. All content managed through the CMS. Contact form and event system fully wired. CMS choice based on customer preference. |

---

## 2. Original Site Analysis

### 2.1 Tech Stack (Original)

| Component | Technology |
|-----------|-----------|
| CMS | WordPress 6.7.1 |
| Page builder | Bricks Builder (with child theme) |
| i18n | WPML 4.6.13 (English + Spanish) |
| Carousel | Splide.js |
| Icons | Font Awesome 6 |
| Also installed | Elementor 3.25.11 |

### 2.2 Site Structure

```mermaid
graph TD
    subgraph Archived
        HOME["/ — Homepage ✅ Fully recovered"]
        FEED["/feed/ — RSS ✅ Only default WP post"]
    end
    subgraph "Recovered via AI (Grok)"
        OFF["/offerings/ — ✅ Content recovered (6 service sections)"]
    end
    subgraph "Not Archived"
        MUS["/music/ — ❌ Content unknown"]
        GAL["/gallery/ — ❌ Content unknown"]
        ES["/es/ — ❌ Shows WP maintenance page"]
    end
    subgraph "Never Implemented"
        EVT["/events/ — Dead link, empty href"]
    end
    HOME --> OFF
    HOME --> MUS
    HOME --> GAL
    HOME --> EVT
    HOME --> ES
```

### 2.3 Homepage Content Map

The homepage is a single long-scroll page with these sections:

| # | Section | Content | Notes |
|---|---------|---------|-------|
| 1 | **Header** | Logo image (`Frame-19.webp`) + hamburger nav (mobile) | Sticky/fixed navigation |
| 2 | **Hero** | Full-width concert photograph + tagline: *"Intertwining the vibrant sounds of Earth with medicine chants"* | Large background image with overlay text |
| 3 | **About IANÄWA** | 4-paragraph bio: collaboration between Uttama & Aiyana, blending earth sounds, medicine songs, global instruments, native influences, Andean music, trance, and progressive rock. Emphasizes high-vibration celebration, reconnection with the present, immersive experiences with dance/joy. | Fully recovered (enriched via Grok) |
| 4 | **Con Plumas Vienen Los Abuelos** | Album (2023): weaving earth vibrations and sounds to honor elders, nature guardians, and the universe. Described as a "joyous prayer." Streaming links. | Links to Spotify, Apple Music, YouTube, BandCamp |
| 5 | **Videos** | Carousel of 5 YouTube embeds | Splide.js carousel, lazy-loaded iframes |
| 6 | **Footer Col 1** | Logo + 5 social media icons | YouTube, Instagram, Facebook, SoundCloud, Spotify |
| 7 | **Footer Col 2** | Navigation links | Home, Offerings, Events, Music, Gallery |
| 8 | **Footer Col 3** | Contact Us form | Name, Email, Message fields + Send button |
| 9 | **Language Switcher** | EN / ES toggle with flag icons | At page bottom |

### 2.3a Offerings Page Content Map (Recovered via Grok)

> ⚠️ **Source**: This content was recovered via Grok AI analysis and may reflect training data from the live site. Customer should confirm accuracy.

The Offerings page contained the band's service/ceremony offerings, each as a distinct section:

| # | Section | Content | Notes |
|---|---------|---------|-------|
| 1 | **Special Events** | Performances for weddings, birthdays, meetings, and life moments | Booking/hire CTA |
| 2 | **Temazcal** | Temazcalli (sweat lodge) — ancient practice for detoxification, emotional balance, connecting with elements/directions, sharing Earth's medicine | Ceremonial offering |
| 3 | **Concerts** | Sonic journey for celebration and reconnection (similar theme to About) | Live performance promo |
| 4 | **Water Prayer** | Collective circles with singing, dance, offerings, and rituals to honor sacred water and strengthen bonds | Community ritual |
| 5 | **Sound Journey** | Immersive relaxation with healing frequencies from instruments and voice, balancing emotional/physical/mental/spiritual bodies | Therapeutic offering |
| 6 | **Cacao Circles** | Group meetings with songs, prayers, dances, and rituals around cacao's energy for presence, joy, love, and balance | Cacao ceremony |

### 2.4 Recovered Assets

#### Videos (YouTube embed IDs)

| Title | YouTube ID | Embed URL |
|-------|-----------|-----------|
| En Lo Alto | `sEBlrptt36k` | `youtube.com/embed/sEBlrptt36k` |
| Maita Ukana | `oYN26A4Y8iM` | `youtube.com/embed/oYN26A4Y8iM` |
| Danza de la Montana | `Ts4ch-RyRDk` | `youtube.com/embed/Ts4ch-RyRDk` |
| Wani Wachiyelo | `Claxcq8gZ2U` | `youtube.com/embed/Claxcq8gZ2U` |
| Kakaneie | `lhR81gswIdA` | `youtube.com/embed/lhR81gswIdA` |

#### External Music Links

| Platform | URL |
|----------|-----|
| Spotify (album) | `https://open.spotify.com/album/4l9wSJ7FjOw5mZXh1cLf34` |
| Apple Music | `https://music.apple.com/us/album/con-plumas-vienen-los-abuelos/1712549933` |
| YouTube (playlist) | `https://www.youtube.com/watch?v=jhwe-vG_0Ew&list=OLAK5uy_myfqjEXljcLm6KCLrsFZTkfhu6slWjRys` |
| BandCamp | `https://ianawa.bandcamp.com/album/con-plumas-vienen-los-abuelos` |

#### Social Media Links

| Platform | URL |
|----------|-----|
| YouTube | `https://www.youtube.com/@ianawamusic` |
| Instagram | `https://www.instagram.com/ianawa_/` |
| Facebook | `https://www.facebook.com/ianawamusic/` |
| SoundCloud | `https://soundcloud.com/ianawa` |
| Spotify (artist) | `https://open.spotify.com/artist/6dYY4VaUM4OF184hL4qxc7` |

#### Images (from Wayback Machine CDN)

All under `https://www.ianawa.com/wp-content/uploads/2024/11/`:

| Image | Role |
|-------|------|
| `Frame-19.webp` | Logo (header + footer) |
| `cropped-Ianawa-Logo-270x270.png` | Favicon / tile image |
| `581A7285_20211009180358462-1-*.webp` | Hero/gallery photo |
| `A7303281-1-*.webp` | Gallery photo |
| `A7309538-1-*.webp` | Gallery photo |
| `1969-12-31-06.00.00-3-1-*.webp` | Gallery photo |
| `ianawa_kakaneie_1.111.1-1-*.webp` | Video thumbnail |
| `IMG_20220701_133731_402-1-*.webp` | Gallery photo |
| `IMG_20220914_102735_442-1-*.webp` | Gallery photo |
| `IMG_20221130_154335_089-1-*.webp` | Gallery photo |
| `IMG_20220801_124017_239-1-*.webp` | Gallery photo |
| `FB_IMG_1640838817725-1-*.webp` | Gallery photo |
| `IMG_20230815_104811_944-1-*.webp` | Gallery photo |
| `IMG-20211223-WA0008.webp` | Gallery photo |
| `A7E9DDE3-2FFC-4565-8E43-E4A7993EC56C-*.webp` | Gallery photo |
| `IMG_20220105_090849_383-2-*.webp` | Gallery photo |
| `D6862251-BE46-4664-90BE-B013199B3236.webp` | Gallery photo |
| `IMG_20211130_114122_060-2.webp` | Gallery photo |
| `IMG_4741-*.png` | Gallery photo |
| `Screenshot_2022-05-20-*-786_com.google.android.apps_.photos.jpg` | Gallery photo |
| `Screenshot-2024-11-20-at-3.10.06*.png` | Gallery photo |

> ⚠️ **Action required**: Download all images from the Wayback Machine early — archive availability is not guaranteed. Multiple sizes exist for each image (300px, 768px, 1024px, 1536px, original); download at least the largest available.

### 2.5 Color Palette (Approximate, from screenshot)

| Element | Color | Value |
|---------|-------|-------|
| Headings | Dark teal | `#203C40` / `rgb(32, 60, 64)` |
| Footer background | Dark teal | ~`#203C40` |
| Body text | Dark gray/charcoal | ~`#333` |
| Main background | White/cream | ~`#FFFFFF` |
| Accent/links | Teal variant | To be refined with customer |

### 2.6 Typography

The original CSS did not fully load in the Wayback Machine archive. From visual inspection, the site appears to use a clean sans-serif or semi-serif font. Customer confirmation is needed, or a sympathetic replacement should be chosen (e.g., Inter, Nunito, or similar).

### 2.7 What Did NOT Exist

- **Blog**: The RSS feed contained only the default WordPress "Hello world!" post. No real blog content existed.
- **Events page**: The "Events" nav link had an empty `href=""` — never implemented.
- **E-commerce / shop**: None detected.
- **Newsletter / email collection**: None detected (the footer form is a contact form, not a signup).

---

## 3. Architectural Decisions

### 3.1 Framework & Styling

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Framework | **Astro.js** (latest stable) | Client requirement; excellent for content-focused static sites |
| Styling | **Tailwind CSS** or **Vanilla CSS with modern features** | Either is acceptable; Tailwind accelerates development, vanilla CSS is lighter |
| Icons | **Astro Icon** or inline SVGs | Replaces Font Awesome 6; no heavy font dependency |
| Video carousel | **CSS scroll-snap** or lightweight Astro component | Replaces Splide.js; minimal JS |
| YouTube embeds | **Facade pattern** (thumbnail + click-to-load) | Performance optimization; load iframe only on interaction |
| Build output | **Static** (`output: 'static'`) | No SSR needed for Stage 1 |

### 3.2 Internationalization (i18n)

**Approach**: Astro's built-in i18n routing + YAML-based Content Collections for translatable strings.

**URL structure** (mirrors original):
- English: `ianawa.com/` (no prefix, default locale)
- Spanish: `ianawa.com/es/`

**Configuration**:

```js
// astro.config.mjs
export default defineConfig({
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es'],
    routing: {
      prefixDefaultLocale: false,
    },
    fallback: {
      es: 'en',
    },
  },
});
```

**Content structure**:

```
src/content/
  site/          ← Translatable page copy (YAML)
    en/
      home.yaml
      offerings.yaml
      music.yaml
      gallery.yaml
    es/
      home.yaml
      offerings.yaml
      music.yaml
      gallery.yaml
  videos/        ← Video entries (shared, language-agnostic)
    en-lo-alto.yaml
    maita-ukana.yaml
    ...
```

**Language switcher**: Built with Astro's `getRelativeLocaleUrl()` helper.

**Stage 2 upgrade path**: The YAML content files are replaced by headless CMS API calls. Page structure, layouts, and components remain unchanged.

> ⚠️ **Customer action required**: Provide all Spanish translation text. The English text is recovered from the archived site. YAML files will be prepared in English for the customer to translate.

### 3.3 Events Calendar

**Stage 1 recommendation**: **Bandsintown widget embed**.

**Why Bandsintown**:
- Purpose-built for touring musicians (industry standard)
- IANÄWA tours Mexico and Europe — Bandsintown handles international dates and timezones automatically
- Provides an embeddable JavaScript widget with ticket links
- Events managed on Bandsintown's platform — zero maintenance on the website
- Free tier available for artists
- `data-language` attribute supports EN/ES switching to match the i18n locale
- Syncs with Spotify, Apple Music, and social platforms

**Alternative** (if customer prefers no external dependencies): Static Content Collection for events with date, venue, city, country, and ticket URL fields.

**Stage 2 upgrade path**: Switch to Bandsintown REST API for full design control, or migrate events into the headless CMS.

### 3.4 Contact Form

| Stage | Behavior |
|-------|----------|
| Stage 1 | Form renders visually. On submit, shows a "Thank you" message / toast. Does not actually send. |
| Stage 2 | Wired to a backend (e.g., Netlify Forms, Resend, or CMS-integrated form handler). |

### 3.5 Content Collections Schema

| Collection | Purpose | Fields |
|------------|---------|--------|
| `site` | Page copy (translatable) | Title, sections of text (YAML) |
| `videos` | YouTube video entries | `title`, `youtubeId`, `order` |
| `music` | Album/release entries | `title`, `description`, `coverImage`, `links[]` |
| `events` | (if not using Bandsintown) | `title`, `date`, `venue`, `city`, `country`, `ticketUrl` |
| `blog` | (infrastructure only in Stage 1) | `title`, `date`, `author`, `description`, `content` |

### 3.6 Inner Pages Strategy

The four inner pages referenced in the original navigation (Offerings, Music, Gallery, Events) will be handled as follows in Stage 1:

| Page | Strategy |
|------|----------|
| **Home** (`/`) | Fully rebuilt with recovered content |
| **Offerings** (`/offerings/`) | **Full content page** with 6 service/ceremony sections recovered via Grok: Special Events, Temazcal, Concerts, Water Prayer, Sound Journey, Cacao Circles. Each section rendered as a card or content block with heading, description, and optional image. Customer to confirm/refine descriptions. |
| **Music** (`/music/`) | Placeholder page. Could optionally display the album section (already on homepage) in expanded form. Menu item present. |
| **Gallery** (`/gallery/`) | Placeholder page. Could optionally display the recovered photos in a grid layout. Menu item present. |
| **Events** (`/events/`) | Bandsintown widget embed (functional even in Stage 1 if artist has a Bandsintown profile). Menu item present. |

---

## 4. Staged Delivery Plan

### Stage 1 — Proof of Concept (Static Astro Site)

```mermaid
graph LR
    subgraph "Stage 1 Deliverables"
        A[Project setup: Astro + Tailwind + i18n config]
        B[Asset recovery: download all images from Wayback Machine]
        C[Layout: Header / Footer / Language Switcher]
        D[Homepage: all sections rebuilt]
        E[Inner pages: Offerings with recovered content / Music / Gallery placeholders]
        F[Events page: Bandsintown widget]
        G[Contact form: visual stub]
        H[Spanish locale: page structure + translated YAML]
        I[Content Collections: videos, music, site copy]
        J[SEO: meta tags, OG tags, favicon]
        K[Responsive design: mobile-first]
        L[Deployment: static output to chosen host]
    end
    A --> B --> C --> D --> E --> F --> G --> H --> I --> J --> K --> L
```

**Key deliverables**:
- Astro project with clean, idiomatic structure
- Bilingual support (EN/ES) using built-in i18n routing
- All recovered homepage content faithfully reproduced
- Video carousel with YouTube facade pattern
- Streaming platform links (Spotify, Apple Music, YouTube, BandCamp)
- Social media icon links in footer
- Contact form (visual only, stubbed submission)
- Events page with Bandsintown widget (or placeholder)
- Offerings page with 6 recovered service/ceremony sections (Special Events, Temazcal, Concerts, Water Prayer, Sound Journey, Cacao Circles)
- Placeholder pages for Music, Gallery
- Responsive/mobile-first design
- Blog Content Collection infrastructure (empty, ready for Stage 2)
- RSS feed endpoint
- Static deployment

**Customer responsibilities (Stage 1)**:
- Provide or approve Spanish translations for all page copy
- Confirm or refine recovered Offerings page content (6 service sections from Grok report)
- Confirm or provide content for Music and Gallery pages (or approve placeholders)
- Set up Bandsintown artist profile (if not already active)
- Confirm color palette and typography preferences
- Confirm deployment target (Netlify, Vercel, Cloudflare Pages, etc.)

### Stage 2 — CMS Integration (Future Proposal)

```mermaid
graph LR
    subgraph "Stage 2 Scope"
        A[Choose headless CMS]
        B[Migrate content from YAML to CMS]
        C[Wire contact form to backend]
        D[Full inner page content via CMS]
        E[Blog authoring workflow]
        F[Event management via CMS or Bandsintown API]
        G["i18n via CMS translation features"]
        H[Image optimization pipeline]
        I[Preview / draft workflow]
    end
    A --> B --> C --> D --> E --> F --> G --> H --> I
```

**Candidate CMS options** (to be evaluated with customer):
- **Sanity** — Flexible, excellent i18n support, generous free tier
- **Storyblok** — Visual editor, built-in i18n, Astro integration
- **Strapi** — Open-source, self-hosted option
- **Decap CMS** (formerly Netlify CMS) — Git-based, lightweight
- **Keystatic** — New, Astro-native, git-based

---

## 5. Known Risks & Mitigations

| Risk | Impact | Mitigation |
|------|--------|-----------|
| Wayback Machine images become unavailable | Cannot reproduce visual design | Download all assets immediately at project start |
| Customer cannot provide Spanish translations | i18n incomplete | Use machine translation (e.g., DeepL) as starting draft, customer reviews |
| Grok-recovered Offerings content may be inaccurate | Incorrect service descriptions | Customer reviews and confirms all Offerings page content before launch |
| Customer cannot provide Music/Gallery page content | Empty pages reduce demo value | Design attractive placeholder pages that communicate the site's aesthetic |
| Bandsintown profile doesn't exist for IANÄWA | Events page has no content | Fall back to a Content Collection for events, or show "Events coming soon" |
| Original font/typography cannot be identified | Visual fidelity reduced | Choose a sympathetic alternative; present 2-3 options to customer |
| Color palette is approximate | Minor visual differences | Extract colors from downloaded images; confirm with customer |

---

## 6. Corrections from Original Site

| Item | Original | Correction |
|------|----------|-----------|
| Footer logo alt text | "Ahsan Vency" (developer name) | Should be "IANÄWA" |
| Image alt text | Empty on all content images | Add descriptive alt text (accessibility) |
| Events link | Empty `href=""` | Point to `/events/` page |
| SEO meta description | Not set | Add proper meta description |
| OG image | Not set | Add branded OG image |

---

## 7. File Structure Target (Stage 1)

```
src/
  assets/              ← Downloaded images from Wayback Machine
  components/
    Header.astro
    Footer.astro
    LanguageSwitcher.astro
    VideoCarousel.astro
    StreamingLinks.astro
    SocialIcons.astro
    ContactForm.astro
    EventCalendar.astro
    OfferingCard.astro
    PlaceholderPage.astro
  content/
    config.ts
    site/
      en/
        home.yaml
        offerings.yaml
        music.yaml
        gallery.yaml
      es/
        home.yaml
        offerings.yaml
        music.yaml
        gallery.yaml
    videos/
      en-lo-alto.yaml
      maita-ukana.yaml
      danza-de-la-montana.yaml
      wani-wachiyelo.yaml
      kakaneie.yaml
    blog/             ← Empty, infrastructure only
  layouts/
    BaseLayout.astro
    PageLayout.astro
  pages/
    index.astro
    offerings.astro
    music.astro
    gallery.astro
    events.astro
    rss.xml.js
    es/
      index.astro
      offerings.astro
      music.astro
      gallery.astro
      events.astro
  styles/
    global.css
public/
  fonts/
  favicon.ico
  favicon.svg
```

---

*Last updated: 2026-03-12*
*Reference archive snapshot: December 16, 2024*
*Supplementary source: Grok AI report (site-report.md) — recovered Offerings content and richer section descriptions*
