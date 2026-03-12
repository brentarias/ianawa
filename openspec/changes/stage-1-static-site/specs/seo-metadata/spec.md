## ADDED Requirements

### Requirement: Meta description on every page
The system SHALL include a `<meta name="description">` tag in the `<head>` of every page. The description SHALL be specific to each page's content and sourced from the page's Content Collection entry or a page-level prop.

#### Scenario: Homepage has a meta description
- **WHEN** the homepage HTML is inspected
- **THEN** the `<head>` SHALL contain a `<meta name="description">` tag with a meaningful description of IANÄWA

#### Scenario: Inner pages have unique meta descriptions
- **WHEN** the Music page HTML is inspected
- **THEN** the `<meta name="description">` content SHALL differ from the homepage description

### Requirement: Open Graph tags for social sharing
The system SHALL include Open Graph meta tags (`og:title`, `og:description`, `og:image`, `og:url`, `og:type`) in the `<head>` of every page. The `og:image` SHALL reference a branded IANÄWA image (e.g., the logo or a concert photo).

#### Scenario: OG tags present on homepage
- **WHEN** the homepage HTML is inspected
- **THEN** the `<head>` SHALL contain `og:title`, `og:description`, `og:image`, and `og:url` meta tags

#### Scenario: OG image is a valid URL
- **WHEN** the `og:image` tag is inspected
- **THEN** the value SHALL be an absolute URL pointing to a valid image file

### Requirement: Canonical URL per page
The system SHALL include a `<link rel="canonical">` tag on every page pointing to the canonical URL for that page (English version for both EN and ES pages, or locale-specific as appropriate).

#### Scenario: Canonical URL on English page
- **WHEN** the English homepage HTML is inspected
- **THEN** the `<head>` SHALL contain `<link rel="canonical" href="https://www.ianawa.com/">`

### Requirement: HTML lang attribute matches locale
The system SHALL set the `<html lang>` attribute to match the current page locale (`en` for English, `es` for Spanish).

#### Scenario: English page has lang="en"
- **WHEN** the English homepage is rendered
- **THEN** the `<html>` tag SHALL have `lang="en"`

#### Scenario: Spanish page has lang="es"
- **WHEN** the Spanish homepage is rendered at `/es/`
- **THEN** the `<html>` tag SHALL have `lang="es"`

### Requirement: RSS feed endpoint
The system SHALL provide an RSS feed at `/rss.xml` that lists site content. In Stage 1 with no blog posts, the feed SHALL be valid XML with the site metadata (title, description, link) even if the items list is empty.

#### Scenario: RSS feed returns valid XML
- **WHEN** a client requests `/rss.xml`
- **THEN** the response SHALL be a valid RSS 2.0 XML document with the IANÄWA site title and description

### Requirement: Favicon and site icons
The system SHALL include favicon references in the `<head>` of every page: `<link rel="icon" type="image/x-icon" href="/favicon.ico">` and `<link rel="icon" type="image/svg+xml" href="/favicon.svg">`.

#### Scenario: Favicon links present in head
- **WHEN** any page's HTML is inspected
- **THEN** the `<head>` SHALL contain both `.ico` and `.svg` favicon link tags
