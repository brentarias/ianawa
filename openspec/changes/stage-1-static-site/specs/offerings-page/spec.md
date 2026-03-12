## ADDED Requirements

### Requirement: Offerings page with 6 service sections
The system SHALL render an Offerings page at `/offerings/` (and `/es/offerings/`) displaying 6 service/ceremony sections recovered from the Grok report: Special Events, Temazcal, Concerts, Water Prayer, Sound Journey, and Cacao Circles. Each section SHALL be rendered as a distinct content block (card or section) with a heading and description text.

#### Scenario: Offerings page displays all 6 sections
- **WHEN** the user navigates to `/offerings/`
- **THEN** the page SHALL display 6 service sections: Special Events, Temazcal, Concerts, Water Prayer, Sound Journey, Cacao Circles

#### Scenario: Offerings page renders in Spanish
- **WHEN** the user navigates to `/es/offerings/`
- **THEN** all 6 section headings and descriptions SHALL be rendered in Spanish from the ES YAML content

### Requirement: Special Events section
The system SHALL render a "Special Events" section describing performances available for weddings, birthdays, meetings, and life moments. The section SHALL include a heading and descriptive text sourced from the `site` Content Collection.

#### Scenario: Special Events content displays
- **WHEN** the Offerings page is loaded
- **THEN** the Special Events section SHALL display a heading and description mentioning weddings, birthdays, meetings, and life moments

### Requirement: Temazcal section
The system SHALL render a "Temazcal" section describing the Temazcalli (sweat lodge) as an ancient practice for detoxification, emotional balance, connecting with elements and directions, and sharing Earth's medicine.

#### Scenario: Temazcal content displays
- **WHEN** the Offerings page is loaded
- **THEN** the Temazcal section SHALL display a heading and description of the sweat lodge ceremony

### Requirement: Concerts section
The system SHALL render a "Concerts" section describing the sonic journey experience for celebration and reconnection.

#### Scenario: Concerts content displays
- **WHEN** the Offerings page is loaded
- **THEN** the Concerts section SHALL display a heading and description of the live performance offering

### Requirement: Water Prayer section
The system SHALL render a "Water Prayer" section describing collective circles with singing, dance, offerings, and rituals to honor sacred water and strengthen bonds.

#### Scenario: Water Prayer content displays
- **WHEN** the Offerings page is loaded
- **THEN** the Water Prayer section SHALL display a heading and description of the water ceremony

### Requirement: Sound Journey section
The system SHALL render a "Sound Journey" section describing immersive relaxation with healing frequencies from instruments and voice, balancing emotional, physical, mental, and spiritual bodies.

#### Scenario: Sound Journey content displays
- **WHEN** the Offerings page is loaded
- **THEN** the Sound Journey section SHALL display a heading and description of the therapeutic sound experience

### Requirement: Cacao Circles section
The system SHALL render a "Cacao Circles" section describing group meetings with songs, prayers, dances, and rituals around cacao's energy for presence, joy, love, and balance.

#### Scenario: Cacao Circles content displays
- **WHEN** the Offerings page is loaded
- **THEN** the Cacao Circles section SHALL display a heading and description of the cacao ceremony

### Requirement: OfferingCard component
The system SHALL provide a reusable `OfferingCard.astro` component that renders a single offering section with a heading, description text, and an optional image. All 6 offerings SHALL use this component for consistent styling.

#### Scenario: Offering cards have consistent styling
- **WHEN** the Offerings page is loaded
- **THEN** all 6 offering sections SHALL use the same card/block layout with consistent typography, spacing, and styling

### Requirement: Offerings content sourced from Content Collection
The system SHALL source all Offerings page content (section headings and descriptions) from the `site` Content Collection YAML file (`offerings.yaml`), enabling bilingual support and easy content updates.

#### Scenario: Offerings content loaded from YAML
- **WHEN** the English Offerings page is rendered
- **THEN** all section content SHALL be sourced from `src/content/site/en/offerings.yaml`
