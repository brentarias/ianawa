# Project Specification: Recreation of Ianawa Medicine Music Band Website

## Overview
This document serves as the starting point for an AI agent (or agentic coding system) to design and implement a recreation of the Ianawa website, which appears to have gone offline (likely due to hosting costs). The original site, captured via the Wayback Machine in December 2024, was a simple, single-page design focused on promoting the medicine music band Ianawa—a collaborative project between musicians Uttama (Mexico/Colombia) and Aiyana (Lithuania). The recreation aims to preserve the original content, structure, and spirit while modernizing it for better performance, maintainability, and cost-efficiency.

The target tech stack is AstroJS, chosen for its strengths in building fast, static websites with excellent SEO, partial hydration for interactivity where needed, and seamless integration with modern web tools. This will result in a Jamstack site that can be hosted for free or at low cost (e.g., on Netlify, Vercel, or GitHub Pages). As a gift to the band, the site should be easy to update via markdown or simple file edits, without requiring a CMS like WordPress.

Key goals:
- Faithfully recreate the content and layout based on the archived version.
- Ensure mobile responsiveness and accessibility.
- Optimize for media (e.g., audio embeds, video links) since it's a music-focused site.
- Keep it lightweight to minimize hosting costs.

## Tech Stack Recommendations
- **Core Framework**: AstroJS (latest stable version, e.g., 4.x). Use it to generate a static site with islands of interactivity if needed (e.g., for audio players or contact forms). Astro's component-based architecture allows importing React/Vue/Svelte components for dynamic parts, but aim for mostly static to keep it simple.
- **Styling**: Tailwind CSS (integrated via Astro's plugin) for rapid, utility-first styling. This mirrors the clean, modern aesthetic of the original (likely built with a visual builder like Bricks). Include a global theme with earthy colors (e.g., greens, browns, blues) to evoke nature and medicine music themes—assume a palette of #2E5E4E (forest green), #D4A373 (earth tone), #F5F5F5 (light background), and accents like #E07A5F (warm orange) unless custom assets are provided.
- **Media Handling**: Embed YouTube/Vimeo for videos (using Astro embeds). For audio, integrate Spotify/SoundCloud players or self-hosted MP3s with HTML5 audio tags. Use Astro's image optimization for any band photos or album art.
- **Interactivity**: Minimal—use vanilla JS or Alpine.js (via Astro integration) for any toggles or smooth scrolling between sections. If a contact form is added (not in original), use Formspree or Netlify Forms for serverless submission.
- **Build & Deployment**: Use npm/yarn for dependencies. Include a Git repository structure for easy handoff. Deploy to a free static host; enable CI/CD for automatic builds on content updates.
- **Additional Tools**:
  - Markdown for content sections (Astro supports .mdx for rich text).
  - Icon library: Heroicons or Font Awesome for any UI elements.
  - SEO: Astro's built-in meta tags, sitemap generation, and Open Graph for social sharing.
  - Performance: Lazy loading for media, critical CSS extraction.
- **Development Patterns**:
  - Component-driven: Break the site into reusable Astro components (e.g., HeroSection.astro, AboutSection.astro).
  - Static-First: Generate HTML at build time; hydrate only if dynamic features are added later.
  - Accessibility: Follow ARIA standards, ensure keyboard navigation, and alt text for images.
  - Testing: Basic linting with ESLint/Prettier; optional snapshot tests for components.

## UX Patterns
The original site was a single-page application (SPA)-like experience with sequential sections, emphasizing immersive, spiritual content. Recreate this with:
- **Layout**: Vertical scrolling with full-width sections. Start with a hero header featuring the band name and tagline. Use grid/flexbox for content blocks (e.g., text alongside images/media).
- **Navigation**: Since it's single-page, use a sticky header with anchor links to sections (e.g., #about, #album, #videos). Add a "Back to Top" button for long scrolls.
- **Visual Style**: Clean and minimalist to focus on content. Responsive breakpoints for mobile (stack sections vertically), tablet, and desktop. Use smooth transitions (CSS animations) for section reveals or hover effects on links.
- **Color & Typography**: Earthy, calming palette as noted above. Sans-serif fonts (e.g., system fonts or Google Fonts like Roboto or Montserrat) for readability. Headings in bold, larger sizes (e.g., h1: 3rem, h3: 1.5rem).
- **Interactivity & Engagement**: Embed media players that autoplay on scroll (with user consent). Parallax scrolling for background images if assets are available. Ensure fast load times (<2s) to maintain immersion.
- **Accessibility & Inclusivity**: High contrast ratios, semantic HTML, and screen-reader friendly (e.g., descriptive alt text for spiritual/cultural elements).
- **Mobile Optimization**: Hamburger menu if navigation grows; touch-friendly buttons.
- **Edge Cases**: Handle no-JS fallback (static content still renders). Internationalization if needed (content in English/Spanish based on original).

## Site Map & Page Commentary
The original site was entirely single-page, with no subpages—all content loaded on the homepage (www.ianawa.com). The recreation should mirror this as a single index.astro file, divided into logical sections via HTML anchors. Below is a hierarchical map with commentary on each section's original content, purpose, and recreation notes.

- **Homepage (Root: / or index.html)**
  - **Hero/Header Section (#hero)**:
    - Original Content: Main title "IANÄWA – Intertwining the vibrant sounds of Earth with medicine chants." Likely included a background image or visual (not captured in text summary).
    - Purpose: Immediate introduction to the band's essence, setting a spiritual, nature-inspired tone.
    - Recreation Notes: Full-viewport hero with overlay text. Add band logo if available; use Astro Image for optimized background.

  - **About Section (#about)**:
    - Original Content: Description of the project as a collaboration between Uttama and Aiyana, blending earth sounds, medicine songs, global instruments, native influences, Andean music, trance, and progressive rock. Emphasizes high-vibration celebration, reconnection with the present, and immersive experiences with dance/joy.
    - Purpose: Introduce the artists and musical philosophy.
    - Recreation Notes: Two-column layout (text + photo of artists). Use markdown for easy updates.

  - **Album Section (#album)**:
    - Original Content: Details on first album "Con Plumas Vienen Los Abuelos" (2023), weaving earth vibrations and sounds to honor elders, nature guardians, and the universe. Expresses gratitude to plants, beings, family, ancestors.
    - Purpose: Promote the music release as a "joyous prayer."
    - Recreation Notes: Embed album art and streaming links (e.g., Spotify iframe). List tracks if details are provided later.

  - **Videos Section (#videos)**:
    - Original Content: List of video titles: En Lo Alto, Maita Ukana, Danza de la Montana, Wani Wachiyelo, Kakaneie (likely music videos or performances).
    - Purpose: Showcase visual media to engage fans.
    - Recreation Notes: Grid of embedded YouTube players or thumbnails linking to videos. Lazy-load for performance.

  - **Special Events Section (#events)**:
    - Original Content: Offers performances for weddings, birthdays, meetings, and life moments.
    - Purpose: Promote booking for custom events.
    - Recreation Notes: Simple call-to-action (CTA) with contact info. Add a form if expanding beyond original.

  - **Temazcal Section (#temazcal)**:
    - Original Content: Description of Temazcalli (sweat lodge) as an ancient practice for detoxification, emotional balance, connecting with elements/directions, and sharing Earth's medicine.
    - Purpose: Highlight ceremonial offerings beyond music.
    - Recreation Notes: Descriptive text with potential image of a temazcal setup.

  - **Concerts Section (#concerts)**:
    - Original Content: Reiterates the sonic journey for celebration and reconnection (similar to About).
    - Purpose: Promote live performances.
    - Recreation Notes: List upcoming dates if added; otherwise, general description with booking CTA.

  - **Water Prayer Section (#water-prayer)**:
    - Original Content: Collective circles with singing, dance, offerings, and rituals to honor sacred water and strengthen bonds.
    - Purpose: Offer community-building rituals.
    - Recreation Notes: Emphasize interactive, healing aspects.

  - **Sound Journey Section (#sound-journey)**:
    - Original Content: Immersive relaxation with healing frequencies from instruments and voice, balancing emotional/physical/mental/spiritual bodies.
    - Purpose: Promote therapeutic sound experiences.
    - Recreation Notes: Could include an audio sample embed.

  - **Cacao Circles Section (#cacao-circles)**:
    - Original Content: Group meetings with songs, prayers, dances, and rituals around cacao's energy for presence, joy, love, and balance.
    - Purpose: Highlight cacao-based ceremonies.
    - Recreation Notes: End with inspirational note; add footer link to contact.

  - **Footer (#footer)**:
    - Original Content: Not explicitly described, but likely included contact info, social links, or copyright.
    - Purpose: Provide closing navigation and credits.
    - Recreation Notes: Add social media icons (e.g., Instagram, YouTube for band), email, and legal notice.

## Next Steps for Agent
1. **Setup**: Initialize Astro project (`npm create astro@latest`), add Tailwind integration.
2. **Design Phase**: Create wireframes based on this map (e.g., using Figma export or CSS sketches).
3. **Coding Phase**: Build sections as components; populate with content from this doc.
4. **Testing**: Check responsiveness, media embeds, and accessibility.
5. **Deployment**: Push to repo and deploy; provide handoff instructions.

If additional assets (images, media links) or expansions (e.g., multi-page) are needed, query for them. This spec ensures a quick, high-quality result via agentic coding.