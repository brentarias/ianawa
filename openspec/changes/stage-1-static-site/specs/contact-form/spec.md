## ADDED Requirements

### Requirement: Contact form renders with three fields
The system SHALL render a `ContactForm.astro` component in the footer's third column. The form SHALL include three fields: Name (text input, required), Email (email input, required), and Message (textarea, required), plus a "Send" submit button.

#### Scenario: Form displays all fields
- **WHEN** the footer is visible on any page
- **THEN** the contact form SHALL display Name, Email, and Message fields with a Send button

### Requirement: Form validation on required fields
The system SHALL use HTML5 `required` attributes on all three fields. The form SHALL NOT submit if any field is empty.

#### Scenario: Empty field prevents submission
- **WHEN** the user clicks Send with the Name field empty
- **THEN** the browser SHALL display a validation error and the form SHALL NOT submit

### Requirement: Stubbed form submission with thank-you message
The system SHALL handle form submission client-side only. On successful submit, the form SHALL display a "Thank you for your message" confirmation (inline text or toast notification) without sending data to any backend. The form fields SHALL be cleared after submission.

#### Scenario: Successful stubbed submission
- **WHEN** the user fills in all fields and clicks Send
- **THEN** the form SHALL display a "Thank you" confirmation message and clear the input fields

#### Scenario: No network request on submission
- **WHEN** the form is submitted
- **THEN** no HTTP request SHALL be made to any server endpoint

### Requirement: Form labels are translatable
The system SHALL source form field labels, placeholder text, and the submit button label from the current locale's content. The "Thank you" confirmation message SHALL also be locale-aware.

#### Scenario: Spanish form labels
- **WHEN** the form is rendered on a Spanish locale page (`/es/`)
- **THEN** the field labels and button text SHALL be in Spanish
