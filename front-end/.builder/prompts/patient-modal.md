Implement this Figma design as a reusable Angular modal component in the existing project.

### Component architecture

- Create a standalone Angular component named `PatientModalComponent`.
- Place it inside the shared components directory, following the project's existing folder structure and naming conventions.
- Keep its HTML template, SCSS styles, and TypeScript logic in separate files.
- Do not implement the modal directly inside any Page Component.

### Component inputs

The modal must receive exactly two patient-related inputs from its parent component:

- `nombrePaciente`: the patient's full name.
- `numeroExpediente`: the patient's medical record number.

Use appropriately typed Angular inputs.

The modal must not contain hardcoded patient information.

### Component behavior

- Allow the parent Page Component to control when the modal is displayed.
- Display the received patient's name and medical record number in the appropriate locations within the Figma design.
- Preserve the modal's intended functionality and button behavior.
- Emit appropriate events when the modal is closed or when its primary action is triggered.
- Do not implement patient-specific business logic inside the modal.

### Visual implementation

- Reproduce the Figma design as accurately as possible.
- Preserve its layout, spacing, typography, colors, borders, shadows, and button styles.
- Use the existing project's styling conventions and design tokens when available.
- Ensure the modal is responsive.
- Implement an overlay behind the modal.
- Ensure the modal appears above the page content and prevents unintended interactions with the underlying page while open.

### Angular implementation

- Use Angular standalone components.
- Use TypeScript with appropriate types.
- Use Angular Signals where appropriate and consistent with the existing project.
- Follow the project's existing Angular conventions.
- Avoid unnecessary dependencies and direct DOM manipulation.

### Integration

Demonstrate how to use `PatientModalComponent` from a parent Page Component.

The parent component must:

1. Provide the patient's name and medical record number.
2. Open the modal when the appropriate button is clicked.
3. Handle the modal's output events.

Ensure the modal can be reused in multiple Page Components by passing different patient data, without modifying its internal implementation.

Do not modify unrelated components or pages.