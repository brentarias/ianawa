## ADDED Requirements

### Requirement: Hero section with full-width concert photograph and tagline
The system SHALL render a hero section at the top of the homepage displaying a full-width concert photograph as a background image with the tagline *"Intertwining the vibrant sounds of Earth with medicine chants"* as overlay text. The hero image SHALL be optimized through Astro's image pipeline.

#### Scenario: Hero renders on homepage
- **WHEN** the homepage is loaded
- **THEN** a full-width hero section SHALL be visible with the concert photograph as the background and the tagline as overlay text

### Requirement: About IANÄWA section
The system SHALL render an "About IANÄWA" section containing the recovered biography text describing IANÄWA as a collaboration between Uttama (Mexico/Colombia) and Aiyana (Lithuania), blending earth sounds, medicine songs, global instruments, native influences, Andean music, trance, and progressive rock — emphasizing high-vibration celebration, reconnection with the present, and immersive experiences with dance and joy. The content SHALL be sourced from the locale-specific YAML Content Collection.

#### Scenario: About section displays biography
- **WHEN** the homepage is loaded
- **THEN** the about section SHALL display the heading and all four paragraphs of the biography text

#### Scenario: About section renders in Spanish
- **WHEN** the Spanish homepage (`/es/`) is loaded
- **THEN** the about section SHALL display the Spanish translation of the biography text from the ES YAML file

### Requirement: Album section with streaming links
The system SHALL render a section for the album "Con Plumas Vienen Los Abuelos" with a description and links to Spotify, Apple Music, YouTube, and BandCamp. Each link SHALL open in a new tab. The streaming links data SHALL be sourced from the music Content Collection.

#### Scenario: Album section displays streaming links
- **WHEN** the homepage is loaded
- **THEN** the album section SHALL display the album title, description text, and four streaming platform links

#### Scenario: Streaming link opens in new tab
- **WHEN** the user clicks the Spotify streaming link
- **THEN** a new browser tab SHALL open to `https://open.spotify.com/album/4l9wSJ7FjOw5mZXh1cLf34`

### Requirement: Video carousel with YouTube facade pattern
The system SHALL render a horizontally-scrollable video carousel using CSS `scroll-snap`. The carousel SHALL display 5 YouTube videos (En Lo Alto, Maita Ukana, Danza de la Montana, Wani Wachiyelo, Kakaneie). Each video SHALL use a facade pattern: display a thumbnail image and play button; load the YouTube iframe only when the user clicks.

#### Scenario: Carousel displays video thumbnails
- **WHEN** the homepage is loaded
- **THEN** the video carousel SHALL display thumbnail images for all 5 videos without loading any YouTube iframes

#### Scenario: Clicking a video facade loads the iframe
- **WHEN** the user clicks a video thumbnail/play button
- **THEN** the facade SHALL be replaced by a YouTube iframe embed for that video's ID (e.g., `sEBlrptt36k`)

#### Scenario: Carousel scrolls horizontally with snap
- **WHEN** the user swipes or scrolls the carousel horizontally
- **THEN** the carousel SHALL snap to the nearest video card boundary

### Requirement: Homepage sections render in correct order
The system SHALL render homepage sections in this order: Header → Hero → About IANÄWA → Album (Con Plumas Vienen Los Abuelos) → Videos → Footer.

#### Scenario: Section order on homepage
- **WHEN** the homepage is loaded and the user scrolls from top to bottom
- **THEN** the sections SHALL appear in the order: hero, about, album, videos, footer
