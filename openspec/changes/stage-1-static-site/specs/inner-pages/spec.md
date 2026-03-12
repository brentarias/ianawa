## ADDED Requirements

### Requirement: Music placeholder page
The system SHALL render a Music page at `/music/` (and `/es/music/`) with the site layout. The page MAY optionally display the album section (title, description, streaming links) from the homepage in an expanded form, or a placeholder message.

#### Scenario: Music page renders
- **WHEN** the user navigates to `/music/`
- **THEN** the page SHALL display either the album content or a placeholder message within the site layout

### Requirement: Gallery placeholder page
The system SHALL render a Gallery page at `/gallery/` (and `/es/gallery/`) with the site layout. The page MAY optionally display recovered photos in a responsive grid layout, or a placeholder message.

#### Scenario: Gallery page renders
- **WHEN** the user navigates to `/gallery/`
- **THEN** the page SHALL display either a photo grid or a placeholder message within the site layout

### Requirement: Events page with Bandsintown widget
The system SHALL render an Events page at `/events/` (and `/es/events/`) that embeds the Bandsintown JavaScript widget. The widget's `data-language` attribute SHALL match the current locale (`en` or `es`). If the widget fails to load or no events are available, the page SHALL display a fallback message.

#### Scenario: Events page renders Bandsintown widget
- **WHEN** the user navigates to `/events/`
- **THEN** the page SHALL embed and display the Bandsintown widget for IANÄWA

#### Scenario: Events page locale matches widget language
- **WHEN** the user navigates to `/es/events/`
- **THEN** the Bandsintown widget SHALL have `data-language="es"`

#### Scenario: Events page shows fallback when widget unavailable
- **WHEN** the Bandsintown widget fails to load or the artist has no profile
- **THEN** the page SHALL display a "Events coming soon" fallback message

### Requirement: All inner pages accessible from navigation
The system SHALL include links to Offerings, Music, Gallery, and Events in both the header navigation and footer navigation. Each link SHALL resolve to the correct locale-prefixed URL.

#### Scenario: Navigation links to inner pages
- **WHEN** the user is on the homepage and clicks "Gallery" in the header
- **THEN** the browser SHALL navigate to `/gallery/`

#### Scenario: Spanish navigation links resolve correctly
- **WHEN** the user is on `/es/` and clicks "Gallery" in the header
- **THEN** the browser SHALL navigate to `/es/gallery/`
