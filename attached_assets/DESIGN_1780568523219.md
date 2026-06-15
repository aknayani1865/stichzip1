---
name: Ethical Brilliance
colors:
  surface: '#141315'
  surface-dim: '#141315'
  surface-bright: '#3a393b'
  surface-container-lowest: '#0e0e10'
  surface-container-low: '#1c1b1e'
  surface-container: '#201f22'
  surface-container-high: '#2b292c'
  surface-container-highest: '#353437'
  on-surface: '#e5e1e5'
  on-surface-variant: '#c9c5ce'
  inverse-surface: '#e5e1e5'
  inverse-on-surface: '#313033'
  outline: '#928f98'
  outline-variant: '#48464d'
  surface-tint: '#c8c1eb'
  primary: '#c8c1eb'
  on-primary: '#312c4d'
  primary-container: '#070322'
  on-primary-container: '#797499'
  inverse-primary: '#5f5a7e'
  secondary: '#e9c176'
  on-secondary: '#412d00'
  secondary-container: '#604403'
  on-secondary-container: '#dab36a'
  tertiary: '#b9c8de'
  on-tertiary: '#233143'
  tertiary-container: '#000815'
  on-tertiary-container: '#6b7a8d'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e5deff'
  primary-fixed-dim: '#c8c1eb'
  on-primary-fixed: '#1b1737'
  on-primary-fixed-variant: '#474265'
  secondary-fixed: '#ffdea5'
  secondary-fixed-dim: '#e9c176'
  on-secondary-fixed: '#261900'
  on-secondary-fixed-variant: '#5d4201'
  tertiary-fixed: '#d4e4fa'
  tertiary-fixed-dim: '#b9c8de'
  on-tertiary-fixed: '#0d1c2d'
  on-tertiary-fixed-variant: '#39485a'
  background: '#141315'
  on-background: '#e5e1e5'
  surface-variant: '#353437'
  platinum: '#E5E4E2'
  midnight-surface: '#0D092D'
  diamond-white: '#FFFFFF'
  accent-gold: '#D4AF37'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 72px
    fontWeight: '600'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 44px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '500'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '500'
    lineHeight: '1.3'
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '400'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-caps:
    fontFamily: Hanken Grotesk
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1.0'
    letterSpacing: 0.15em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  container-max-width: 1280px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
  section-padding: 120px
---

## Brand & Style

This design system is defined by a sense of **Technological Luxury**. It marries the ancient, high-value nature of diamonds with the precision of modern ethical sourcing and lab-grown excellence. The personality is elite, understated, and profoundly trustworthy. 

The visual style is a hybrid of **Minimalism** and **Glassmorphism**. It utilizes expansive "darkspace" to evoke the depth of a vault or the midnight sky, allowing high-resolution diamond imagery to appear as if floating in three-dimensional space. Subtle translucent layers and micro-interactions provide a tactile, high-tech feel that reflects the precision instruments used in gemology.

## Colors

The palette is anchored in **Midnight Navy (#070322)**, a color that provides more depth and sophistication than pure black. This serves as the primary canvas, creating a high-contrast environment where photography can shine. 

**Refined Gold** and **Platinum Silver** are used sparingly as accents for critical calls to action, borders, and iconography, signifying value and craftsmanship. **Diamond White** is reserved for primary typography to ensure maximum legibility against the dark background. Tonal variations of the navy are used for "Surface" and "Container" levels to create subtle depth without breaking the monochromatic elegance.

## Typography

The typography strategy relies on the tension between the traditional and the modern. 

**Playfair Display** provides the editorial, high-end feel required for headlines. Its high-contrast serifs evoke the precision facets of a diamond. It should be used for large display text and section titles.

**Hanken Grotesk** is used for all functional and body text. Its contemporary, geometric construction conveys "Technological Excellence." It is highly legible at small sizes and provides a clean, neutral counterpoint to the expressive serif headlines. **Label-caps** should be used for sub-headers and eyebrows to add a structured, catalog-like feel to the interface.

## Layout & Spacing

The design system utilizes a **Fixed Grid** approach for desktop environments to maintain a sense of curated, gallery-like stability. A 12-column grid with a maximum container width of 1280px is the standard.

Spacing is intentionally generous. Luxurious "whitespace" (or in this case, "darkspace") is a core component of the luxury aesthetic. Sections should be separated by at least 120px to allow the eye to rest and focus on individual product highlights. On mobile, margins tighten to 20px, but vertical rhythm remains expansive to maintain the premium feel.

## Elevation & Depth

Hierarchy is achieved through **Tonal Layering** and **Glassmorphism** rather than traditional heavy shadows.

- **Level 0 (Base):** Midnight Navy (#070322).
- **Level 1 (Cards/Containers):** Midnight Surface (#0D092D) with a subtle 1px stroke in #FFFFFF at 10% opacity.
- **Level 2 (Modals/Overlays):** Backdrop-blur (20px) with a semi-transparent Midnight Surface background. 

Shadows, when used, are "Ambient Shadows"—extremely soft, large-radius blurs with very low opacity (5-8%) and a slight navy tint to prevent them from looking "dirty" on the dark background.

## Shapes

The shape language is **Soft (0.25rem)**. 

Luxury is often associated with sharp, architectural lines, but the slight rounding provides a modern, "tech-soft" feel that is more approachable and professional. This subtle radius should be applied to buttons, input fields, and image containers. Large decorative elements or hero sections may retain sharp edges (0px) to emphasize the precision of a diamond cut.

## Components

### Buttons
Primary buttons use a "Platinum" outline or a solid "Accent Gold" fill with dark text. They feature a subtle shimmer hover effect—a linear gradient that moves across the surface—to mimic light hitting a diamond.

### Cards
Cards are designed as glassmorphic containers. They use a 1px border with a top-down linear gradient (White at 15% to White at 5%) to create a "lit from above" effect. Content within cards is heavily inset to maintain a sense of preciousness.

### Input Fields
Inputs are minimalist, consisting of a bottom border in Platinum that glows slightly when focused. Labels use the `label-caps` style for a technical, precise appearance.

### Progress & Loading
Loading states should use a "refractive" animation—a prism-like light sweep—rather than standard spinners, reinforcing the diamond industry theme.

### Lists
Lists in product specifications should be separated by thin, low-opacity silver dividers. Data points should be aligned to a strict vertical axis to emphasize the "Calibrated Layout" mentioned in the brand assets.