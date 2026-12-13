# Multi-page portfolio redesign

## Repository comparison

The existing Varsha site serves all content in a single document with anchor navigation, a binary theme toggle, and decorative project graphics. Projects have no direct case-study URL, and the resume links expose the source PDF with personal contact details.

The supplied reference uses a Next.js static export with trailing-slash routes under /portfolio/. Its content modules feed reusable navigation, projects, timeline, and diagram components. Case studies have independent metadata and direct links. Native disclosure controls and explicit appearance preferences support keyboard navigation. SiteMotion uses Intersection Observer and short entrance transitions that respect reduced motion. Its rendered homepage gives recruiters a short introduction, summary statistics, selected work, an experience preview, and a contact path.

Use the reference's route structure, shared layouts, data-driven case studies, and progressive motion. The Varsha repository can provide those features with a dependency-free static generator and native browser APIs. Each page will render independently with JavaScript disabled. Use a midnight navy and emerald design with editorial serif headings, an original mesh background, and the uncropped source portrait.

## Implementation sequence

1. Audit the two checkouts, reference site, complete resume, and source photo.
2. Build shared templates and seven recruiter-facing routes plus four case studies.
3. Add original conceptual SVGs, public resume, semantic navigation, persistent appearance, and accessible motion.
4. Generate and test the eleven pages under /portfolio/. Check rendered screenshots, browser console, accessibility, reduced motion, and PDF behavior.
5. Document public files and repeatable preview/export steps. Keep all work local pending approval.
