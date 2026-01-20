# GP Triage Design System Guide

A comprehensive guide to reproduce the premium glassmorphism and modern design aesthetic used throughout this website. This document provides all the specifications needed to recreate this exact design system in a new project.

---

## Table of Contents

1. [Color Palette](#color-palette)
2. [Typography](#typography)
3. [CSS Variables](#css-variables)
4. [Glassmorphism Effects](#glassmorphism-effects)
5. [Buttons](#buttons)
6. [Cards & Components](#cards--components)
7. [Hero Section Design](#hero-section-design)
8. [CTA Section Design](#cta-section-design)
9. [Blue Glass Cards (Security Page)](#blue-glass-cards-security-page)
10. [Floating Decorative Shapes](#floating-decorative-shapes)
11. [Animations & Transitions](#animations--transitions)
12. [Shadows & Glows](#shadows--glows)
13. [Responsive Design](#responsive-design)
14. [Accessibility](#accessibility)

---

## Color Palette

### Primary Brand Colors

| Name | Hex Code | Usage |
|------|----------|-------|
| **Oxford Blue (Dark Navy)** | `#0b132b` | Primary headlines, dark text, footer background |
| **French Blue** | `#0e72b7` | Primary brand blue, interactive elements, accents |
| **French Blue Light** | `#3d9be0` | Gradient highlights, secondary blue |
| **French Blue Dark** | `#0a5a91` | Button hover states, darker backgrounds |
| **Light Blue (Cyan)** | `#9bd4e3` | Accents, glow effects, highlights |
| **Coral/Salmon** | `#fc8d71` | CTA buttons, accent color, emphasis text |

### Neutral Colors

| Name | Hex Code | Usage |
|------|----------|-------|
| **White** | `#ffffff` | Backgrounds, text on dark |
| **Off-White** | `#f8fafc` | Section backgrounds |
| **Gray 50** | `#f9fafb` | Light backgrounds |
| **Gray 100** | `#f3f4f6` | Card borders, dividers |
| **Gray 200** | `#e5e7eb` | Secondary borders |
| **Gray 500** | `#6b7280` | Body text, muted text |
| **Gray 700** | `#374151` | Dark body text, paragraphs |
| **Gray 900** | `#111827` | Near-black text |

### Gradient Combinations

```css
/* Hero Mesh Gradient Background */
background:
  radial-gradient(ellipse 100% 100% at 70% 20%, rgba(155, 212, 227, 0.4) 0%, transparent 50%),
  radial-gradient(ellipse 80% 80% at 10% 60%, rgba(14, 114, 183, 0.2) 0%, transparent 50%),
  radial-gradient(ellipse 60% 60% at 90% 80%, rgba(252, 141, 113, 0.15) 0%, transparent 50%);

/* CTA Section Gradient */
background: linear-gradient(135deg, #f0f9ff 0%, #e6f4f9 50%, #fef4f2 100%);

/* Blue Glass Card Gradient */
background: linear-gradient(145deg, rgba(255, 255, 255, 0.95) 0%, rgba(230, 242, 255, 0.7) 100%);

/* Text Gradient (Headlines) */
background: linear-gradient(135deg, #0b132b 0%, #1a3050 50%, #0e72b7 100%);
-webkit-background-clip: text;
-webkit-text-fill-color: transparent;

/* Footer Gradient */
background: linear-gradient(180deg, #0b132b 0%, #050810 100%);
```

---

## Typography

### Font Stack

```css
/* Primary Font */
font-family: 'Outfit', sans-serif;

/* Alternative Fallbacks (used in Webflow) */
font-family: 'Inter Tight', 'DM Sans', 'Manrope', 'Roboto', sans-serif;
```

### Base Typography

```css
body {
  font-size: 1rem; /* 16px */
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeLegibility;
}
```

### Heading Sizes

| Heading | Size | Weight | Line Height | Letter Spacing |
|---------|------|--------|-------------|----------------|
| **H1 (Hero)** | `clamp(4rem, 10vw, 8rem)` | 800 | 0.95 | `-0.05em` |
| **H1 (Regular)** | `4.5rem` | 600 | 1.1 | - |
| **H2** | `clamp(2.5rem, 5vw, 4rem)` | 700 | 1.1 | `-0.03em` |
| **H3** | `clamp(1.5rem, 3vw, 2rem)` | 600 | 1.2 | `-0.02em` |
| **H4** | `1.5rem` | 700 | 1.4 | - |
| **H5** | `1.25rem` | 700 | 1.5 | - |

### Body Text Sizes

| Size Class | Value |
|------------|-------|
| **Large** | `1.35rem` |
| **Medium** | `1.1rem` |
| **Regular** | `1rem` |
| **Small** | `0.95rem` |
| **Tiny** | `0.75rem` |

---

## CSS Variables

Set these at the `:root` level for consistent theming:

```css
:root {
  /* ===== Brand Colors ===== */
  --gp-blue: #0e72b7;
  --gp-blue-light: #3d9be0;
  --gp-blue-dark: #0a5a91;
  --gp-oxford: #0b132b;
  --gp-cyan: #9bd4e3;
  --gp-coral: #fc8d71;
  --gp-white: #ffffff;
  --gp-off-white: #f8fafc;
  --gp-gray-50: #f9fafb;
  --gp-gray-100: #f3f4f6;
  --gp-gray-200: #e5e7eb;
  --gp-gray-500: #6b7280;
  --gp-gray-700: #374151;
  --gp-gray-900: #111827;

  /* ===== Animation Curves ===== */
  --ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-out-quint: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
  --ease-elastic: cubic-bezier(0.68, -0.55, 0.265, 1.55);

  /* ===== Shadows ===== */
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.04);
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.07), 0 2px 4px -1px rgba(0, 0, 0, 0.04);
  --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.08), 0 4px 6px -2px rgba(0, 0, 0, 0.04);
  --shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
  --shadow-2xl: 0 25px 50px -12px rgba(0, 0, 0, 0.15);
  --shadow-glow-blue: 0 0 60px rgba(14, 114, 183, 0.25);
  --shadow-glow-cyan: 0 0 80px rgba(155, 212, 227, 0.3);
}
```

---

## Glassmorphism Effects

### Standard Glass Card

```css
.glass-card {
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  border: 1px solid rgba(255, 255, 255, 0.8);
  border-radius: 28px;
  box-shadow: 
    0 4px 24px rgba(0, 0, 0, 0.04), 
    inset 0 1px 0 rgba(255, 255, 255, 0.8);
}
```

### Premium Glass (Higher contrast)

```css
.glass-premium {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(30px) saturate(200%);
  -webkit-backdrop-filter: blur(30px) saturate(200%);
  border: 1px solid rgba(255, 255, 255, 0.8);
  border-radius: 24px;
  box-shadow:
    var(--shadow-2xl),
    var(--shadow-glow-cyan),
    0 0 0 1px rgba(0, 0, 0, 0.02),
    inset 0 1px 0 rgba(255, 255, 255, 0.6);
}
```

### Glass Navigation Bar

```css
.glass-navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 9999;
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  background: rgba(255, 255, 255, 0.95);
  border-bottom: 1px solid rgba(0, 0, 0, 0.04);
}
```

---

## Buttons

### Primary CTA Button (Coral/Salmon)

```css
.btn-primary {
  background: var(--gp-coral); /* #fc8d71 */
  color: white;
  border-radius: 100px;
  padding: 16px 32px;
  font-weight: 600;
  position: relative;
  overflow: hidden;
  box-shadow:
    0 4px 20px rgba(252, 141, 113, 0.35),
    inset 0 1px 0 rgba(255, 255, 255, 0.3);
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.btn-primary:hover {
  transform: translateY(-4px) scale(1.02);
  box-shadow:
    0 20px 40px rgba(252, 141, 113, 0.45),
    inset 0 1px 0 rgba(255, 255, 255, 0.4);
}

/* Glow effect on hover */
.btn-primary::after {
  content: '';
  position: absolute;
  inset: -2px;
  background: linear-gradient(135deg, var(--gp-coral), #ff9b80);
  border-radius: inherit;
  z-index: -1;
  opacity: 0;
  filter: blur(15px);
  transition: opacity 0.4s ease;
}

.btn-primary:hover::after {
  opacity: 0.5;
}
```

### Secondary Button (Blue)

```css
.btn-secondary {
  background: linear-gradient(135deg, var(--gp-blue) 0%, var(--gp-blue-light) 100%);
  color: white;
  border-radius: 100px;
  padding: 16px 32px;
  box-shadow: 0 4px 20px rgba(14, 114, 183, 0.35);
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.btn-secondary:hover {
  transform: translateY(-4px) scale(1.02);
  box-shadow:
    0 20px 40px rgba(14, 114, 183, 0.35),
    inset 0 1px 0 rgba(255, 255, 255, 0.4);
}
```

---

## Cards & Components

### Standard Feature Card

```css
.feature-card {
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  border-radius: 28px;
  border: 1px solid rgba(255, 255, 255, 0.9);
  padding: 40px;
  position: relative;
  overflow: hidden;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.04), inset 0 1px 0 rgba(255, 255, 255, 0.8);
  transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}

/* Gradient overlay on hover */
.feature-card::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(155, 212, 227, 0.08) 0%, transparent 50%);
  opacity: 0;
  transition: opacity 0.5s ease;
  border-radius: inherit;
}

.feature-card:hover {
  transform: translateY(-8px);
  box-shadow:
    0 16px 48px rgba(0, 0, 0, 0.08),
    0 0 0 1px rgba(14, 114, 183, 0.1),
    inset 0 1px 0 rgba(255, 255, 255, 0.9);
}

.feature-card:hover::before {
  opacity: 1;
}
```

### Testimonial Card

```css
.testimonial-card {
  background: var(--gp-white);
  border: 1px solid var(--gp-gray-100);
  border-radius: 28px;
  padding: 40px;
  box-shadow: var(--shadow-sm);
  transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
  overflow: hidden;
  position: relative;
}

/* Large decorative quote mark */
.testimonial-card::before {
  content: '"';
  position: absolute;
  top: 20px;
  left: 30px;
  font-size: 6rem;
  color: var(--gp-cyan);
  opacity: 0.2;
  font-family: Georgia, serif;
  line-height: 1;
}

.testimonial-card:hover {
  transform: translateY(-12px) scale(1.02);
  border-color: transparent;
  box-shadow: var(--shadow-2xl);
}
```

---

## Hero Section Design

### Background Structure

The hero section uses a layered approach with a mesh gradient background and animated morphing blobs:

```css
.hero-section {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  overflow: hidden;
  background: linear-gradient(180deg, var(--gp-white) 0%, var(--gp-off-white) 100%);
}

/* Animated Mesh Gradient */
.hero-section::before {
  content: '';
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 100% 100% at 70% 20%, rgba(155, 212, 227, 0.4) 0%, transparent 50%),
    radial-gradient(ellipse 80% 80% at 10% 60%, rgba(14, 114, 183, 0.2) 0%, transparent 50%),
    radial-gradient(ellipse 60% 60% at 90% 80%, rgba(252, 141, 113, 0.15) 0%, transparent 50%);
  animation: meshPulse 15s ease-in-out infinite;
  pointer-events: none;
}

@keyframes meshPulse {
  0%, 100% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.1);
    opacity: 0.8;
  }
}
```

### Hero Typography

```css
.hero-headline {
  font-size: clamp(4rem, 10vw, 8rem);
  font-weight: 800;
  line-height: 0.95;
  letter-spacing: -0.05em;
  color: var(--gp-oxford);
  text-shadow: 0 4px 30px rgba(11, 19, 43, 0.1);
}

/* Gradient text with shimmer animation */
.hero-text-gradient {
  display: inline-block;
  background: linear-gradient(135deg, var(--gp-oxford) 0%, #1a3050 50%, var(--gp-blue) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  background-size: 200% 200%;
  animation: textShimmer 8s ease-in-out infinite;
}

@keyframes textShimmer {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}

/* Accent word (e.g., "NHS" in coral) */
.text-color-orange {
  color: var(--gp-coral); /* #fc8d71 */
}
```

### Hero Subtitle

```css
.hero-subtitle {
  font-size: 1.35rem;
  color: var(--gp-gray-500);
  max-width: 500px;
  line-height: 1.7;
}
```

---

## CTA Section Design

This is the "Ready to Transform Your Practice?" section visible in Screenshot 1.

### Full Implementation

```css
.cta-section {
  position: relative;
  padding: 120px 0;
}

.cta-wrapper {
  background: linear-gradient(135deg, #f0f9ff 0%, #e6f4f9 50%, #fef4f2 100%);
  border-radius: 40px;
  padding: 80px;
  border: 1px solid rgba(155, 212, 227, 0.3);
  position: relative;
  overflow: hidden;
  box-shadow: var(--shadow-xl);
}

/* Floating radial gradient blobs */
.cta-wrapper::before {
  content: '';
  position: absolute;
  width: 500px;
  height: 500px;
  top: -200px;
  right: -150px;
  background: radial-gradient(circle, rgba(14, 114, 183, 0.15) 0%, transparent 60%);
  animation: ctaFloat 15s ease-in-out infinite;
}

.cta-wrapper::after {
  content: '';
  position: absolute;
  width: 400px;
  height: 400px;
  bottom: -150px;
  left: -100px;
  background: radial-gradient(circle, rgba(252, 141, 113, 0.1) 0%, transparent 60%);
  animation: ctaFloat 18s ease-in-out infinite reverse;
}

@keyframes ctaFloat {
  0%, 100% { transform: translate(0, 0); }
  50% { transform: translate(30px, -30px); }
}

/* CTA Headline with gradient */
.cta-headline {
  background: linear-gradient(135deg, var(--gp-oxford) 0%, var(--gp-blue) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* CTA paragraph text */
.cta-text {
  color: var(--gp-gray-700);
  font-size: 1.1rem;
}

.cta-content {
  position: relative;
  z-index: 10;
  text-align: center;
}
```

### Mobile Responsive

```css
@media (max-width: 767px) {
  .cta-wrapper {
    padding: 48px 24px;
    border-radius: 24px;
  }
}
```

---

## Blue Glass Cards (Security Page)

This is the card design visible in Screenshot 3 - the premium bento-style cards with blue glass aesthetic.

### Full Card Implementation

```css
.blue-glass-card {
  /* Blue Glass Gradient */
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.95) 0%, rgba(230, 242, 255, 0.7) 100%);
  
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  
  /* Subtle blue-tinted border */
  border: 1px solid rgba(59, 130, 246, 0.15);
  border-radius: 16px;
  padding: 32px;
  
  position: relative;
  overflow: hidden;
  
  /* Flex layout for icon + content */
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  gap: 16px;
  
  transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
  transform: translateZ(0);
  will-change: transform;
}

/* Interactive Spotlight Glow Effect */
.blue-glass-card::after {
  content: "";
  position: absolute;
  inset: 0;
  background: radial-gradient(
    600px circle at var(--mouse-x, 100px) var(--mouse-y, 100px),
    rgba(59, 130, 246, 0.1),
    transparent 40%
  );
  opacity: 0;
  transition: opacity 0.4s;
  pointer-events: none;
  z-index: -1;
}

.blue-glass-card:hover::after {
  opacity: 1;
}

/* Hover State */
.blue-glass-card:hover {
  transform: translateY(-4px);
  box-shadow: 
    0 12px 32px -8px rgba(59, 130, 246, 0.15), 
    0 4px 8px -4px rgba(0, 0, 0, 0.05);
  border-color: rgba(59, 130, 246, 0.5);
  background: linear-gradient(145deg, rgba(255, 255, 255, 1) 0%, rgba(240, 248, 255, 0.9) 100%);
}
```

### Card Icon Styling

```css
.card-icon {
  display: block;
  width: 40px;
  height: 40px;
  min-height: 40px;
  margin-bottom: 4px;
  filter: drop-shadow(0 4px 6px rgba(59, 130, 246, 0.25));
  transition: transform 0.3s ease;
  
  /* Icon color should be blue (#0e72b7 or similar) */
  color: var(--gp-blue);
}

.blue-glass-card:hover .card-icon {
  transform: scale(1.1) rotate(5deg);
}
```

### Card Typography

```css
.card-title {
  color: #111827;
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  margin: 0;
}

.card-description {
  color: #4b5563;
  font-size: 0.95rem;
  line-height: 1.6;
  margin: 0;
}
```

### Bento Grid Layout (Asymmetric)

```css
.card-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  width: 100%;
  perspective: 1000px;
}

/* Feature card spans full width */
.blue-glass-card:nth-child(1),
.blue-glass-card:nth-child(6),
.blue-glass-card:nth-child(11) {
  grid-column: span 2;
}

@media (max-width: 767px) {
  .card-grid {
    grid-template-columns: 1fr;
  }
  
  .blue-glass-card:nth-child(n) {
    grid-column: span 1;
  }
}
```

### JavaScript for Spotlight Effect

```javascript
// Track mouse position for spotlight glow on cards
document.querySelectorAll('.blue-glass-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  });
});
```

---

## Floating Decorative Shapes

The hero section includes animated floating geometric shapes for visual depth.

### Shape Types

| Shape | CSS Border/Style | Color | Size |
|-------|------------------|-------|------|
| **Circle** | `border: 3px solid` + `border-radius: 50%` | `--gp-cyan` | 80px |
| **Square/Diamond** | `border: 3px solid` + `border-radius: 8px` | `--gp-blue` | 60px |
| **Triangle** | CSS borders trick | `--gp-coral` | 70px |
| **Ring** | `border: 4px solid` + `border-radius: 50%` | rgba cyan | 120px |
| **Cross/Plus** | Pseudo-elements `::before`, `::after` | `--gp-cyan` | 40px |
| **Line/Dash** | `height: 4px` + gradient background | blue to cyan | 80px wide |

### Shape Implementation

```css
.hero-shape {
  position: absolute;
  pointer-events: none;
  z-index: 5;
}

/* Circle */
.hero-shape-circle {
  width: 80px;
  height: 80px;
  border: 3px solid var(--gp-cyan);
  border-radius: 50%;
  top: 20%;
  right: 15%;
  animation: floatShape1 8s ease-in-out infinite;
  opacity: 0.6;
}

/* Square */
.hero-shape-square {
  width: 60px;
  height: 60px;
  border: 3px solid var(--gp-blue);
  border-radius: 8px;
  top: 60%;
  right: 25%;
  animation: floatShape2 10s ease-in-out infinite;
  opacity: 0.5;
  transform-origin: center;
}

/* Cross/Plus */
.hero-shape-cross {
  width: 40px;
  height: 40px;
  position: absolute;
  top: 75%;
  right: 35%;
  animation: floatShape6 9s ease-in-out infinite;
  opacity: 0.5;
}

.hero-shape-cross::before,
.hero-shape-cross::after {
  content: '';
  position: absolute;
  background: var(--gp-cyan);
  border-radius: 2px;
}

.hero-shape-cross::before {
  width: 100%;
  height: 4px;
  top: 50%;
  transform: translateY(-50%);
}

.hero-shape-cross::after {
  width: 4px;
  height: 100%;
  left: 50%;
  transform: translateX(-50%);
}

/* Line/Dash */
.hero-shape-line {
  width: 80px;
  height: 4px;
  background: linear-gradient(90deg, var(--gp-blue), var(--gp-cyan));
  border-radius: 2px;
  bottom: 20%;
  left: 35%;
  animation: floatShape12 10s ease-in-out infinite;
  opacity: 0.5;
}
```

### Shape Animations

```css
@keyframes floatShape1 {
  0%, 100% { transform: translate(0, 0) rotate(0deg); }
  25% { transform: translate(-20px, 15px) rotate(90deg); }
  50% { transform: translate(10px, -10px) rotate(180deg); }
  75% { transform: translate(-10px, -20px) rotate(270deg); }
}

@keyframes floatShape2 {
  0%, 100% { transform: translate(0, 0) rotate(0deg) scale(1); }
  33% { transform: translate(25px, -20px) rotate(45deg) scale(1.1); }
  66% { transform: translate(-15px, 15px) rotate(-45deg) scale(0.9); }
}

@keyframes floatShape6 {
  0%, 100% { transform: translate(0, 0) rotate(0deg); }
  50% { transform: translate(-20px, 20px) rotate(180deg); }
}

@keyframes floatShape12 {
  0%, 100% { transform: translate(0, 0) rotate(0deg); opacity: 0.5; }
  50% { transform: translate(20px, -10px) rotate(15deg); opacity: 0.7; }
}
```

### Hide Shapes on Mobile

```css
@media screen and (max-width: 768px) {
  .hero-shape {
    display: none !important;
  }
}
```

---

## Animations & Transitions

### Easing Functions

```css
/* Recommended easing functions */
--ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);    /* Smooth deceleration */
--ease-out-quint: cubic-bezier(0.22, 1, 0.36, 1);  /* Slightly faster */
--ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);  /* Bouncy overshoot */
--ease-elastic: cubic-bezier(0.68, -0.55, 0.265, 1.55); /* Strong bounce */
```

### Scroll Reveal Animation

```css
.reveal-on-scroll {
  opacity: 0;
  transform: translateY(60px);
  transition:
    opacity 1s var(--ease-out-expo),
    transform 1s var(--ease-out-expo);
}

.reveal-on-scroll.is-visible {
  opacity: 1;
  transform: translateY(0);
}

/* Stagger effect for children */
.reveal-stagger > * {
  opacity: 0;
  transform: translateY(40px);
}

.reveal-stagger.is-visible > *:nth-child(1) {
  animation: revealUp 0.8s var(--ease-out-expo) 0ms forwards;
}

.reveal-stagger.is-visible > *:nth-child(2) {
  animation: revealUp 0.8s var(--ease-out-expo) 100ms forwards;
}

.reveal-stagger.is-visible > *:nth-child(3) {
  animation: revealUp 0.8s var(--ease-out-expo) 200ms forwards;
}

@keyframes revealUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

### JavaScript for Scroll Reveal

```javascript
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal-on-scroll, .reveal-stagger').forEach(el => {
  observer.observe(el);
});
```

### Morphing Blob Animation

```css
.hero-blob {
  position: absolute;
  width: 800px;
  height: 800px;
  background: linear-gradient(135deg, rgba(155, 212, 227, 0.6) 0%, rgba(14, 114, 183, 0.3) 100%);
  border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
  filter: blur(80px);
  animation: morphBlob 20s ease-in-out infinite;
  pointer-events: none;
}

@keyframes morphBlob {
  0%, 100% {
    border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
    transform: translate(0, 0) rotate(0deg);
  }
  25% {
    border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%;
    transform: translate(50px, 30px) rotate(90deg);
  }
  50% {
    border-radius: 50% 60% 30% 60% / 30% 60% 70% 40%;
    transform: translate(-30px, 50px) rotate(180deg);
  }
  75% {
    border-radius: 60% 40% 60% 30% / 70% 30% 50% 60%;
    transform: translate(20px, -20px) rotate(270deg);
  }
}
```

---

## Shadows & Glows

### Shadow Scale

```css
/* Small - subtle depth */
--shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.04);

/* Medium - cards at rest */
--shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.07), 0 2px 4px -1px rgba(0, 0, 0, 0.04);

/* Large - cards on hover or elevated */
--shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.08), 0 4px 6px -2px rgba(0, 0, 0, 0.04);

/* XL - modal or prominent elements */
--shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);

/* 2XL - hero elements, maximum depth */
--shadow-2xl: 0 25px 50px -12px rgba(0, 0, 0, 0.15);
```

### Glow Effects

```css
/* Blue glow for interactive elements */
--shadow-glow-blue: 0 0 60px rgba(14, 114, 183, 0.25);

/* Cyan glow for premium cards */
--shadow-glow-cyan: 0 0 80px rgba(155, 212, 227, 0.3);

/* Button glow on hover */
box-shadow: 0 20px 40px rgba(14, 114, 183, 0.35);
```

---

## Responsive Design

### Breakpoints

| Breakpoint | Max Width | Usage |
|------------|-----------|-------|
| **Tablet** | `991px` | Collapse grids |
| **Mobile Landscape** | `767px` | Stack layouts, hide shapes |
| **Mobile** | `479px` | Single column, smaller padding |

### Typography Scaling

```css
@media (max-width: 991px) {
  .heading-style-h1 {
    font-size: clamp(3rem, 10vw, 5rem);
  }
}

@media (max-width: 767px) {
  .heading-style-h1 {
    font-size: clamp(2.5rem, 12vw, 4rem);
  }
}
```

### Layout Adjustments

```css
@media (max-width: 767px) {
  .cta-wrapper {
    padding: 48px 24px;
    border-radius: 24px;
  }
  
  .feature-card {
    padding: 24px;
    border-radius: 20px;
  }
  
  .hero-blob {
    display: none;
  }
  
  .hero-shape {
    display: none;
  }
}
```

---

## Accessibility

### Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
  
  .hero-blob,
  .hero-shape {
    animation: none !important;
  }
}
```

### Focus States

```css
*[tabindex]:focus-visible,
input[type="file"]:focus-visible {
  outline: 0.125rem solid #4d65ff;
  outline-offset: 0.125rem;
}
```

### Text Rendering

```css
body {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeLegibility;
}
```

### Selection Color

```css
::selection {
  background: rgba(14, 114, 183, 0.15);
  color: inherit;
}
```

---

## Quick Start Template

Here's a minimal HTML structure to get started with this design system:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Your Project</title>
  
  <!-- Google Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
  
  <style>
    /* Paste CSS variables and base styles here */
  </style>
</head>
<body>
  <!-- Navigation -->
  <nav class="glass-navbar">...</nav>
  
  <!-- Hero Section -->
  <section class="hero-section">
    <div class="hero-blob blob-1"></div>
    <div class="hero-blob blob-2"></div>
    <div class="hero-shape hero-shape-circle"></div>
    <div class="hero-shape hero-shape-square"></div>
    <div class="hero-shape hero-shape-cross"></div>
    
    <div class="hero-content">
      <h1 class="hero-headline hero-text-gradient">Your Headline Here</h1>
      <p class="hero-subtitle">Your subtitle description goes here.</p>
      <a href="#" class="btn-primary">Primary CTA</a>
    </div>
  </section>
  
  <!-- Feature Cards -->
  <section class="features-section">
    <div class="card-grid">
      <div class="blue-glass-card">
        <div class="card-icon"><!-- SVG icon --></div>
        <h4 class="card-title">Feature Title</h4>
        <p class="card-description">Feature description text.</p>
      </div>
      <!-- More cards... -->
    </div>
  </section>
  
  <!-- CTA Section -->
  <section class="cta-section">
    <div class="cta-wrapper">
      <div class="cta-content">
        <h2 class="cta-headline">Ready to Get Started?</h2>
        <p class="cta-text">Your call to action description.</p>
        <a href="#" class="btn-primary">Take Action</a>
      </div>
    </div>
  </section>
  
  <script>
    // Paste reveal animations and spotlight effect JS here
  </script>
</body>
</html>
```

---

## Summary

This design system is characterized by:

1. **Light, airy aesthetic** - White and off-white backgrounds with subtle color accents
2. **Glassmorphism** - Frosted glass effects with `backdrop-filter: blur()`
3. **Soft gradients** - Blue-cyan-coral color combinations in backgrounds
4. **Generous spacing** - Large padding (40px+) and rounded corners (16-40px)
5. **Subtle animations** - Float, pulse, and reveal animations at 8-20s durations
6. **Premium shadows** - Multi-layered, low-opacity shadows for depth
7. **Bold typography** - Large headlines with gradient text effects
8. **Interactive hover states** - Lift, scale, and glow on interaction
9. **Decorative shapes** - Floating geometric elements for visual interest
10. **Blue-tinted cards** - The signature glass cards with blue gradient backgrounds

By following this guide, you can reproduce this exact premium design aesthetic in any new project.
