# Portfolio Design Direction

## Approach options

### Theme Name: Signal & Structure
Very Brief Intro: An editorial, research-notebook portfolio that turns a student data-science journey into a clear visual narrative. Warm paper, deep ink, and an acid-lime signal color create a thoughtful but energetic presence.
Probability: 0.047

### Theme Name: Quiet Systems
Very Brief Intro: A calm, monochrome portfolio built around soft gray planes, precise typographic hierarchy, and subtle data-grid references. The feeling is observant, trustworthy, and quietly technical.
Probability: 0.081

### Theme Name: Field Notes in Motion
Very Brief Intro: A brighter, more expressive portfolio that pairs cobalt, coral, and cream with scrapbook-like annotation details. It feels approachable and exploratory while still communicating technical direction.
Probability: 0.019

## Selected approach: Signal & Structure

### Design Movement
Contemporary editorial design with a field-notes sensibility: asymmetric composition, oversized typographic anchors, margin annotations, and quiet information architecture inspired by research journals and data dashboards.

### Core Principles
1. Make the learning journey legible: every section should answer what Vivek is learning, building, or aiming toward.
2. Use contrast with intent: dense ink panels hold the strongest statements while warm surfaces make the site feel human and approachable.
3. Prefer evidence over decoration: project cards, skill clusters, and compact proof points should feel useful rather than ornamental.
4. Keep the signal color scarce and ownable: acid lime marks focus, action, and active learning rather than becoming a generic gradient.

### Color Philosophy
Warm parchment (#F2EEE5) is the base, giving the page the tactility of a printed notebook. Carbon ink (#171A18) creates authority and high contrast. Moss gray (#677268) supports reading without introducing visual noise. Signal lime (#C7F36B) is the signature color: optimistic, electric, and reserved for moments that say “this is where to look.” A muted clay accent (#C97D62) softens the system when a second note is needed.

### Layout Paradigm
A left-anchored editorial frame replaces a generic centered marketing page. A compact vertical rail carries identity and navigation; the main content shifts between wide evidence sections and narrow annotation columns. Hero copy sits opposite a structured “working profile” panel, so the first viewport reads like a statement paired with a tangible snapshot.

### Signature Elements
- A vertical “VG / DS” identity rail that makes the page feel like a personal dossier.
- Lime signal ticks, ruled lines, and annotation labels that echo data markers without looking like a dashboard template.
- Oversized serif numerals and italic emphasis used as visual pauses between technical sections.

### Interaction Philosophy
Interactions should behave like turning a page in a well-designed notebook: direct, tactile, and quickly legible. Links reveal a lime underline, cards lift only a few pixels, and focus states remain visible. No interaction should feel like a surprise animation or hide information behind a hover-only state.

### Animation
Use brief opacity-and-translate reveals with 40–60ms staggered delays for grouped content. Hover transitions stay under 220ms and only animate transform, color, border, or opacity. The hero status marker has a slow, low-amplitude pulse; it must be disabled for reduced-motion users. Buttons compress to 97% on press. Avoid parallax, looping decorative motion, and layout-shifting effects.

### Typography System
Display: Fraunces, with large editorial weights for hero statements and section numerals. Body and labels: IBM Plex Sans, with medium weights for navigation and compact metadata. Use uppercase labels with generous tracking, 14–16px body copy for reading, 52–80px responsive display headlines, and italic Fraunces for reflective phrases. Never use Inter.

### Brand Essence
A student data-science portfolio for teams and mentors who value clear thinking, practical experiments, and honest momentum—different because it shows the path to capability, not just a list of tools.

Personality adjectives: observant, practical, forward-looking.

### Brand Voice
Headlines are declarative and specific. CTAs are invitations to inspect the work rather than generic conversion language. Microcopy is candid about what is being learned and what is already built.

Example lines:
- “Turning raw questions into useful systems.”
- “Follow the work as it becomes more rigorous.”

### Wordmark & Logo
The mark is a compact monogram built from two offset brackets that form a subtle “V” and “G” when read together, paired with a small lime signal dot. It should appear as a bold graphic symbol without relying on default text treatment.

### Signature Brand Color
Signal Lime — #C7F36B. It owns the active state of the brand: curiosity that has become action.

## Implementation guardrails

- Keep the website static and client-only; do not add API endpoints, Vite endpoints, API keys, or backend functionality.
- Avoid writing or modifying `server/index.ts` even though the scaffold contains it for compatibility.
- Provide `vercel.json` with the exact user-specified build, dev, install, framework, output directory, and production `NODE_ENV` environment configuration.
- Use only verified resume details. If a professional URL is absent, omit that link rather than inventing it.
- The supplied PDF is the only local upload currently available; no additional image files were provided. The site therefore uses generated, brand-consistent abstract visuals rather than fabricated personal photos.
- All generated visual assets must be stored outside the project and referenced via the provided web-development storage URLs.
