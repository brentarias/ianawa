## ADDED Requirements

### Requirement: Download all images from Wayback Machine
The system SHALL include all recoverable images from the Wayback Machine CDN (`https://web.archive.org/web/*/https://www.ianawa.com/wp-content/uploads/2024/11/*`) stored locally in `src/assets/`. For each image, the largest available resolution SHALL be downloaded. At minimum, the following images MUST be recovered: the logo (`Frame-19.webp`), the favicon source (`cropped-Ianawa-Logo-270x270.png`), the hero/concert photo, and all gallery photos listed in the roadmap.

#### Scenario: Logo image is available locally
- **WHEN** the build runs
- **THEN** the file `src/assets/Frame-19.webp` (or equivalent renamed file) SHALL exist and be usable by the Astro image pipeline

#### Scenario: All listed gallery images are downloaded
- **WHEN** the asset download task completes
- **THEN** at least 18 image files (as catalogued in the roadmap section 2.4) SHALL be present in `src/assets/`

### Requirement: Images served through Astro Image optimization
The system SHALL use Astro's `<Image>` component (from `astro:assets`) to render all content images. Images stored in `src/assets/` SHALL be automatically optimized (format conversion to WebP/AVIF, responsive `srcset` generation, lazy loading).

#### Scenario: Image renders with optimization
- **WHEN** the hero section image is rendered on the homepage
- **THEN** the output HTML SHALL include optimized image attributes (`srcset`, `loading="lazy"`, modern format)

#### Scenario: Images not served from public directory
- **WHEN** a content image is referenced in a component
- **THEN** it SHALL be imported from `src/assets/` (not `public/`) to enable Astro's image optimization

### Requirement: Descriptive alt text on all images
The system SHALL provide descriptive `alt` attributes on every content image. The alt text SHALL describe the image content (e.g., "IANÄWA performing live at a concert") rather than using empty strings or developer names as found in the original site.

#### Scenario: Hero image has descriptive alt text
- **WHEN** the hero image is rendered
- **THEN** the `alt` attribute SHALL contain a meaningful description of the image

#### Scenario: Logo alt text is correct
- **WHEN** the logo image is rendered in the header or footer
- **THEN** the `alt` attribute SHALL be "IANÄWA" (not "Ahsan Vency" as in the original site)

### Requirement: Favicon from recovered assets
The system SHALL use the recovered IANÄWA logo image (`cropped-Ianawa-Logo-270x270.png`) to generate the site favicon. The favicon SHALL be available in both `.ico` and `.svg` formats in the `public/` directory.

#### Scenario: Favicon is the IANÄWA logo
- **WHEN** the site is loaded in a browser
- **THEN** the browser tab SHALL display the IANÄWA logo as the favicon
