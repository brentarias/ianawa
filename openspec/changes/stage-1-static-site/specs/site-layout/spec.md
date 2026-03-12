## ADDED Requirements

### Requirement: Base layout wraps all pages
The system SHALL provide a `BaseLayout.astro` component that wraps every page with a consistent HTML structure including `<head>` (charset, viewport, fonts, global styles), `<Header>`, page content slot, and `<Footer>`.

#### Scenario: Page renders with base layout
- **WHEN** any page is loaded
- **THEN** the page SHALL include the HTML head, sticky header, main content area, and footer

### Requirement: Sticky header with logo and navigation
The system SHALL render a header component that is fixed/sticky at the top of the viewport. The header SHALL display the IANÄWA logo image (`Frame-19.webp`) linking to the homepage, and a navigation menu with links to Home, Offerings, Events, Music, and Gallery.

#### Scenario: Header visible on scroll
- **WHEN** the user scrolls down the page
- **THEN** the header SHALL remain fixed at the top of the viewport

#### Scenario: Navigation links resolve correctly
- **WHEN** the user clicks a navigation link (e.g., "Events")
- **THEN** the browser SHALL navigate to the corresponding page (`/events/`)

### Requirement: Mobile hamburger menu
The system SHALL render a hamburger menu icon on viewports below the mobile breakpoint (768px). Tapping the icon SHALL toggle a mobile navigation overlay or drawer with all navigation links.

#### Scenario: Hamburger menu on mobile
- **WHEN** the viewport width is below 768px
- **THEN** the navigation links SHALL be hidden and a hamburger icon SHALL be displayed

#### Scenario: Hamburger toggle opens menu
- **WHEN** the user taps the hamburger icon
- **THEN** a mobile navigation panel SHALL appear with all navigation links

### Requirement: Footer with three columns
The system SHALL render a footer with three columns: (1) IANÄWA logo and social media icon links (YouTube, Instagram, Facebook, SoundCloud, Spotify), (2) navigation links (Home, Offerings, Events, Music, Gallery), and (3) the contact form.

#### Scenario: Footer social icons link correctly
- **WHEN** the user clicks a social media icon in the footer
- **THEN** a new tab SHALL open to the correct external URL (e.g., `https://www.instagram.com/ianawa_/`)

#### Scenario: Footer renders all three columns
- **WHEN** the footer is visible
- **THEN** it SHALL display the logo + social icons column, navigation column, and contact form column

### Requirement: Responsive mobile-first design
The system SHALL use a mobile-first responsive approach. All components SHALL render correctly on mobile (≥320px), tablet (≥768px), and desktop (≥1024px) viewports.

#### Scenario: Layout adapts to mobile viewport
- **WHEN** the viewport width is 375px
- **THEN** the footer columns SHALL stack vertically and the header SHALL show the hamburger menu

#### Scenario: Layout adapts to desktop viewport
- **WHEN** the viewport width is 1280px
- **THEN** the footer columns SHALL display side by side and the header SHALL show inline navigation links
