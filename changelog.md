# Changelog

## [2026-01-21] Privacy Policy & Terms of Service Page
### Added
- **NEW** `privacy-policy.html` - Combined Privacy Policy and Terms of Service page:
  - Privacy Policy with 10 sections covering GDPR compliance, data handling, user rights
  - Terms of Service with 11 sections covering service terms, medical disclaimers, liability
  - Blue glass card design matching the website's premium glassmorphism aesthetic
  - Responsive layout with mobile-optimized styling
- Added "Privacy Policy" link to footer navigation on all pages (`index.html`, `security.html`, `our-partners.html`)

### Updated
- Added data ownership clarification: "GP practices using our service retain full ownership of their patient data at all times"
- Added support hours to Terms of Service: 9:00am - 5:00pm GMT/BST weekdays
- Removed incorrect MHRA registration claim (GP Triage uses Infermedica's registered module, not directly registered)

## [2026-01-21] Security Page Mobile Visibility Fix
- Fixed an issue where glass cards on the `security.html` page were invisible on mobile devices.
- Forced `opacity: 1 !important` on `.services-security_item` to override lingering animation styles.
- Added background color fallbacks for `backdrop-filter` compatibility on mobile browsers.
- Optimized performance by adding `will-change: opacity` to relevant cards.

All notable changes to this project will be documented in this file.

## [2026-01-20] Visual Refinements & Polish
### Improved
- **Hero Text Animation**: Smoothed out the "End the 8am rush. Forever." typewriter animation.
  - Reduced typing speed from 70ms to 40ms for better fluidity.
  - Added smooth CSS transitions with expo easing to text elements.
  - Added `<br>` tag before "Forever" to ensure it always starts on a new line, eliminating jerky wrapping.
- **CTA Section**: 
  - Increased "Book a Demo" button size (padding: 1.5rem 4rem, font-size: 1.25rem) for better proportionality.
  - Fixed scrolling text animation clipping by enforcing explicit line-height and overflow hidden.
- **Navigation**: Updated Tab bubbles to use Glassmorphism styling (gradient background, blur, borders) matching the CTA card design.

### Fixed
- **Mobile Layout**: Fixed Hero Video overlapping the CTA button on mobile breakpoints (<991px) by resetting its negative top margin.
- **FAQ Content**: Fixed a typo in the pricing FAQ (removed redundant "is").

## [2026-01-20] Infrastructure & Verification
### Added
- Verified local deployment on `localhost:8000` using Python HTTP server.
- Confirmed all assets (CSS, JS, Images) load correctly without errors.
- Validated landing page content and responsive layout in a local environment.

## [2026-01-12] Design Guide Documentation
### Added
- **NEW** `design_guide.md` - Comprehensive design system documentation (1000+ lines) including:
  - Complete color palette with hex codes and usage guidelines
  - Typography specifications (font stack, sizes, weights, line heights)
  - CSS variables for consistent theming
  - Glassmorphism effects (standard, premium, navigation)
  - Button styles (primary coral, secondary blue)
  - Card components (feature cards, testimonial cards, blue glass cards)
  - Hero section design with mesh gradients and morphing blobs
  - CTA section design ("Ready to Transform Your Practice?" style)
  - Blue glass bento cards (Security page style)
  - Floating decorative shapes with animations
  - Animation easing curves and scroll reveal effects
  - Shadow and glow specifications
  - Responsive breakpoints and mobile adjustments
  - Accessibility considerations (reduced motion, focus states)
  - Quick start HTML/CSS template

## [2026-01-07] V5 - Final Polish & Critical Fixes
### Visual Polish
- **Security Page**: Refined cards to "Blue Glass" aesthetic with consistent spacing and solid stroke icons (V16).
- **Hero Section**: Added 6 custom floating geometric shapes (`.hero-shape`) for visual depth.
- **Mobile Optimization**: Configured decorative shapes to hide on mobile (<768px) to reduce crowding.

### Optimization
- **Performance (Speed)**:
  - **LCP Optimization**: Added `fetchpriority="high"` and `srcset` to Hero Video Thumbnail for faster paint.
  - **Render Blocking**: Deferred `webfont.js` and `tab-rotation.min.js` to unblock initial rendering.
  - **Payload Reduction**: Changed Video preload to `none` (saving ~6MB).
  - **Image Sizing**: Optimized `sizes` attribute for partner logos to serve smaller images on mobile.
- **Accessibility**:
  - Added `lang="en"` to HTML tag and `aria-label` to social links.

### Bug Fixes
- **Card Corners**: Fixed "grey square corners" artifact on Tabs and Testimonials by enforcing transparency and matching border-radius on all parent containers.
- **Partner Logos**: Removed greyscale filter to restore full color branding for partners.
- **Broken Assets**: Fixed missing ISO 27001 logo by correcting file path and committing the missing asset to Git.
- **Visual Glitches**: Resolved card-within-card transparency issues and text readability in CTA.

### Code
- Updated `css/radical-v4.css` with mobile media queries and clipper fixes.
- Updated `js/radical-v4.js` to handle icon visibility reliably.

## [2026-01-07] V4 - Radical Award-Winning Redesign
### Added
- **NEW** `css/radical-v4.css` (750+ lines) - Complete radical redesign:
  - Morphing blob animations (3 blobs with CSS animations)
  - Animated gradient mesh background
  - 8rem massive hero typography
  - 3D perspective transforms on video card
  - Shimmer animation on headline text
  - Premium button glow effects
  - Bento-style feature cards with 3D tilt on hover
  - Enhanced stats section with glowing numbers
  - Testimonial cards with quote styling
  - FAQ cards with hover lift
  - Premium footer with gradient border

- **NEW** `js/radical-v4.js` (260+ lines) - Interactive effects:
  - Dynamic blob injection for hero
  - Mouse parallax on hero elements
  - 3D tilt effect on cards
  - Magnetic button effect
  - Scroll reveal animations (Intersection Observer)
  - Animated number counters
  - Smooth scroll for anchor links
  - Navbar shadow on scroll

### Changed
- Updated `index.html` with radical-v4 CSS/JS
- Updated `our-partners.html` with radical-v4 CSS/JS
- Updated `security.html` with radical-v4 CSS/JS

---

## [2026-01-07] V2 - Premium Enhancement Layer
### Added
- **NEW** `css/premium-enhancements.css` - Premium visual layer on top of Webflow:
  - Floating animated orbs (light blue, french blue, salmon)
  - Mesh gradient hero background
  - Glassmorphism video card with elevated shadows
  - Premium button hover effects with glow
  - Enhanced partner logos (grayscale → color on hover)
  - Floating service image cards with parallax
  - Stats section with gradient text
  - Testimonial card hover effects
  - CTA section with brand colors (no purple!)
  - Enhanced FAQ accordion
  - Premium footer styling
  - Reduced motion accessibility support
  
- **NEW** `js/premium-animations.js` - Interactive enhancements:
  - Scroll-triggered reveal animations
  - Parallax floating orbs
  - Magnetic button effects
  - Smooth anchor scrolling
  - Navbar scroll shadow
  - Lazy image load animation

### Changed
- Linked `premium-enhancements.css` and `premium-animations.js` to `index.html`
- Preserved all original Webflow structure, content, and product screenshots

---

## [2026-01-07]
### Fixed
- Initialized Git repository.
- Added remote origin: `https://github.com/HChaudery/GP-Triage-Test-Website.git`.
- Created `.gitignore` and `changelog.md`.


### Added
- Pushed baseline website files (index.html, our-partners.html, security.html, style-guide.html, etc.) as v0.
- Set up localhost:3000 dev server.

### Redesign - Award-Winning Website Overhaul
- **NEW** `css/redesign.css` - Complete premium design system with:
  - CSS custom properties for consistent theming
  - Mesh gradient backgrounds with floating animated orbs
  - Glassmorphism card effects
  - Premium button styles with glow effects
  - Bento grid layout for features
  - Scroll reveal animations
  - Mobile-first responsive design
  - Reduced motion accessibility support
  
- **NEW** `js/animations.js` - Premium interaction system with:
  - Intersection Observer scroll reveals
  - Animated number counters
  - FAQ accordion with smooth transitions
  - Magnetic button effects
  - Parallax orb effects
  - Smooth anchor scrolling
  - Video play/pause handling

- **REDESIGNED** `index.html` - Complete restructure with:
  - Premium hero section with floating orbs and staggered word animations
  - Trust badge with pulsing indicator
  - Video in elevated glassmorphism card
  - Partner logos section
  - Bento grid feature cards (For Patients, For Clinicians, For Practices, Safety, Languages, Integrations)
  - Dark stats section with animated counters
  - Testimonial cards with avatars
  - Clean CTA section using brand colors (no generic gradients)
  - Modern FAQ accordion
  - Minimal footer with social links
