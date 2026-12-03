Implement this Figma design using **Angular and TypeScript**, following the existing architecture and conventions of the project.

### Context
This design represents a standalone registration form that will be displayed within a page of the application. It is an independent interface and does not need to receive input parameters, arguments, or data from a parent component.

### Technical requirements
- Use Angular standalone components.
- Use TypeScript for all component logic.
- Use Angular Signals where appropriate for reactive state management.
- Use SCSS for component styling.
- Use Angular Material v22.3.0 components when they are suitable for the design.
- Do not use React, JSX, or introduce unnecessary dependencies.

### Implementation requirements
1. Reproduce the Figma design as accurately as possible, including layout, spacing, typography, colors, borders, shadows, and responsive behavior.
2. Keep the component self-contained and independent of external input parameters (`@Input`).
3. Implement the form fields and interactive elements shown in the design.
4. Use Angular Reactive Forms for form state management and validation where appropriate.
5. Keep the component logic, template, and styles properly separated.
6. Follow the existing project folder structure and naming conventions.
7. Make the interface responsive and ensure it works correctly on different screen sizes.
8. Avoid modifying unrelated components, existing routes, or global application styles.

### Important
This component is intended to be embedded into a page of the application. Do not create an entirely new application or replace the existing home page.

Before implementing anything, inspect the existing project structure and identify the most appropriate location for this component. Reuse existing utilities and components whenever possible.