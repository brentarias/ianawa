## ADDED Requirements

### Requirement: Site copy collection (per-locale YAML)
The system SHALL define a `site` Content Collection with YAML files organized by locale (`src/content/site/en/`, `src/content/site/es/`). Each locale SHALL have files for `home`, `offerings`, `music`, and `gallery`. The collection schema SHALL validate required fields (title, section headings, body text). The `offerings.yaml` files SHALL include structured data for 6 service sections (Special Events, Temazcal, Concerts, Water Prayer, Sound Journey, Cacao Circles), each with a `title` and `description` field.

#### Scenario: English home content loads from collection
- **WHEN** the English homepage is rendered
- **THEN** the system SHALL load and render content from the `site` collection entry `en/home.yaml`

#### Scenario: Spanish home content loads from collection
- **WHEN** the Spanish homepage is rendered
- **THEN** the system SHALL load and render content from the `site` collection entry `es/home.yaml`

#### Scenario: Collection enforces schema
- **WHEN** a YAML file is missing a required field (e.g., `title`)
- **THEN** the Astro build SHALL produce a validation error

### Requirement: Videos collection
The system SHALL define a `videos` Content Collection with one YAML entry per video. Each entry SHALL include `title` (string), `youtubeId` (string), and `order` (number). The collection SHALL be language-agnostic (video IDs are universal).

#### Scenario: Videos loaded in order
- **WHEN** the homepage video carousel is rendered
- **THEN** videos SHALL be sorted by their `order` field and displayed in that sequence

#### Scenario: Video entry contains YouTube ID
- **WHEN** a video entry is loaded (e.g., `en-lo-alto.yaml`)
- **THEN** the entry SHALL provide the `youtubeId` value `sEBlrptt36k`

### Requirement: Music collection
The system SHALL define a `music` Content Collection for album/release entries. Each entry SHALL include `title` (string), `description` (string), `coverImage` (optional string path), and `links` (array of objects with `platform` and `url`).

#### Scenario: Album entry provides streaming links
- **WHEN** the album "Con Plumas Vienen Los Abuelos" entry is loaded
- **THEN** the entry SHALL provide links for Spotify, Apple Music, YouTube, and BandCamp with correct URLs

### Requirement: Blog collection infrastructure
The system SHALL define a `blog` Content Collection with a schema including `title` (string), `date` (date), `author` (optional string), `description` (string), and markdown body content. The collection SHALL be empty in Stage 1 (no blog posts) but structurally ready for Stage 2.

#### Scenario: Blog collection schema is defined
- **WHEN** the Astro build runs
- **THEN** the `blog` Content Collection SHALL be registered with a valid schema even though it contains no entries

### Requirement: Content Collection config file
The system SHALL define all Content Collection schemas in `src/content/config.ts` (or `src/content.config.ts` per Astro conventions). Every collection (`site`, `videos`, `music`, `blog`) SHALL have a Zod-based schema definition.

#### Scenario: Config exports all collections
- **WHEN** the content config is loaded by Astro
- **THEN** it SHALL export collection definitions for `site`, `videos`, `music`, and `blog`
