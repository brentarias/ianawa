## ADDED Requirements

### Requirement: Astro i18n routing configuration
The system SHALL configure Astro's built-in i18n with `defaultLocale: 'en'`, `locales: ['en', 'es']`, `prefixDefaultLocale: false`, and `fallback: { es: 'en' }`. English pages SHALL be served at `/` (no prefix) and Spanish pages at `/es/`.

#### Scenario: English pages served without prefix
- **WHEN** the user navigates to `/`
- **THEN** the English homepage SHALL be rendered

#### Scenario: Spanish pages served with /es/ prefix
- **WHEN** the user navigates to `/es/`
- **THEN** the Spanish homepage SHALL be rendered

#### Scenario: Missing Spanish translation falls back to English
- **WHEN** a Spanish translation is not available for a given page or content string
- **THEN** the system SHALL fall back to the English content

### Requirement: YAML Content Collections for translated strings
The system SHALL use YAML files in `src/content/site/en/` and `src/content/site/es/` to store all translatable page copy. Each page (home, offerings, music, gallery) SHALL have a corresponding YAML file per locale.

#### Scenario: English page copy loaded from YAML
- **WHEN** the English homepage is rendered
- **THEN** all text content SHALL be sourced from `src/content/site/en/home.yaml`

#### Scenario: Spanish page copy loaded from YAML
- **WHEN** the Spanish homepage is rendered at `/es/`
- **THEN** all text content SHALL be sourced from `src/content/site/es/home.yaml`

### Requirement: Language switcher component
The system SHALL provide a `LanguageSwitcher.astro` component that allows the user to toggle between English and Spanish. The switcher SHALL use Astro's `getRelativeLocaleUrl()` helper to generate the correct URL for the alternate locale of the current page.

#### Scenario: Switching from English to Spanish
- **WHEN** the user is on `/music/` and clicks the Spanish language option
- **THEN** the browser SHALL navigate to `/es/music/`

#### Scenario: Switching from Spanish to English
- **WHEN** the user is on `/es/gallery/` and clicks the English language option
- **THEN** the browser SHALL navigate to `/gallery/`

### Requirement: Locale-aware page generation
The system SHALL create page files in `src/pages/` for the English locale and `src/pages/es/` for the Spanish locale. Each locale page SHALL load content from the corresponding YAML Content Collection entry.

#### Scenario: Spanish events page exists
- **WHEN** the user navigates to `/es/events/`
- **THEN** the system SHALL render the events page with Spanish UI chrome (header, footer labels) and locale-appropriate content
