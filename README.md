# Ghofrane Ghouel — Portfolio

A responsive React + TypeScript portfolio built with Vite, Tailwind CSS and Framer Motion.

## Run locally
1. Install Node.js (LTS).
2. Open this folder in VS Code.
3. Open the terminal in this folder.
4. Run `npm install`
5. Run `npm run dev` and open the local URL printed in the terminal.

## Production build
Run `npm run build`. The deployable site is generated in `dist/`.

## Personalize before publishing
Open `src/App.tsx` and update the `PROFILE` object if any contact details change.
The portfolio has been populated from Ghofrane's CV with her three listed academic projects, internship dates and responsibilities, education, skills, volunteering and languages. Confirm that the content still matches the latest CV before publishing.

The current project cards intentionally use broad descriptions because exact academic project titles, datasets, methods, outcomes and screenshots have not yet been supplied.

## Contact form
The form validates fields in the browser and opens the visitor's default email application using a `mailto:` link. Replace this with a Formspree endpoint or your own backend before launch if you want messages submitted without relying on the visitor's email app.

## Accessibility and performance
- Semantic landmarks and headings
- Keyboard-operable navigation, filters, modal and form
- Reduced-motion preference support
- Responsive layout and optimized CSS-only decorative effects
- No external image dependency
