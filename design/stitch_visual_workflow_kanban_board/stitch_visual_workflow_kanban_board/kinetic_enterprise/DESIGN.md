---
name: Kinetic Enterprise
colors:
  surface: '#fbf8fa'
  surface-dim: '#dcd9db'
  surface-bright: '#fbf8fa'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f3f4'
  surface-container: '#f0edef'
  surface-container-high: '#eae7e9'
  surface-container-highest: '#e4e2e3'
  on-surface: '#1b1b1d'
  on-surface-variant: '#45474c'
  inverse-surface: '#303032'
  inverse-on-surface: '#f3f0f2'
  outline: '#75777d'
  outline-variant: '#c5c6cd'
  surface-tint: '#545f73'
  primary: '#091426'
  on-primary: '#ffffff'
  primary-container: '#1e293b'
  on-primary-container: '#8590a6'
  inverse-primary: '#bcc7de'
  secondary: '#0058be'
  on-secondary: '#ffffff'
  secondary-container: '#2170e4'
  on-secondary-container: '#fefcff'
  tertiary: '#1e1200'
  on-tertiary: '#ffffff'
  tertiary-container: '#35260c'
  on-tertiary-container: '#a38c6a'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d8e3fb'
  primary-fixed-dim: '#bcc7de'
  on-primary-fixed: '#111c2d'
  on-primary-fixed-variant: '#3c475a'
  secondary-fixed: '#d8e2ff'
  secondary-fixed-dim: '#adc6ff'
  on-secondary-fixed: '#001a42'
  on-secondary-fixed-variant: '#004395'
  tertiary-fixed: '#fadfb8'
  tertiary-fixed-dim: '#ddc39d'
  on-tertiary-fixed: '#271902'
  on-tertiary-fixed-variant: '#564427'
  background: '#fbf8fa'
  on-background: '#1b1b1d'
  surface-variant: '#e4e2e3'
typography:
  display-sm:
    fontFamily: Inter
    fontSize: 30px
    fontWeight: '700'
    lineHeight: 38px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  title-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
  title-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 24px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 14px
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  gutter: 16px
  margin-page: 24px
  column-width-min: 280px
  column-width-max: 350px
---

## Brand & Style

This design system is built for high-performance project management where clarity and velocity are paramount. The brand personality is **reliable, systematic, and intentional**, catering to professional teams that require a tool that fades into the background while providing maximum utility. 

The aesthetic follows a **Modern Corporate** approach: a refined blend of functional minimalism and subtle depth. We prioritize high information density without visual clutter, utilizing a rigorous grid and purposeful color application to signal status and priority instantly. The emotional response should be one of "calm control"—the interface feels stable, responsive, and ready for complex orchestration.

## Colors

The palette is anchored by **Deep Navy (#1E293B)**, used for structural elements like the sidebar and top navigation to provide a sense of grounded authority. **Vibrant Blue (#3B82F6)** serves as the primary action color and indicates active progress.

Functional signaling is handled through a semantic spectrum:
- **Success (Green):** Reserved for completed milestones and "Done" columns.
- **Warning (Amber):** Used for "In Review" states or items nearing a deadline.
- **Danger (Rose):** Highlights blockers, overdue tasks, or critical bottlenecks.

Neutral tones are strictly managed: the **Light Gray (#F8FAFC)** background provides a soft canvas that reduces eye strain, while pure **White (#FFFFFF)** surfaces are reserved for the Kanban cards themselves, ensuring they "pop" against the board.

## Typography

The design system utilizes **Inter** exclusively to leverage its exceptional legibility in data-heavy environments. 

- **Headlines:** Use semi-bold weights with slight negative letter-spacing to maintain a compact, professional look.
- **Body Copy:** Standard 14px size is the workhorse for card descriptions and comments, balancing density with readability.
- **Labels:** Small, uppercase labels with increased letter-spacing are used for metadata (e.g., tags, IDs) to distinguish them from actionable text content.
- **Hierarchy:** Use color contrast (Navy for titles, Slate 500 for secondary info) rather than just size to establish order.

## Layout & Spacing

The layout employs a **Fluid Grid** for the board view, allowing columns to expand and contract based on the viewport, with a strictly defined horizontal scroll for smaller screens to maintain column integrity.

- **Board Layout:** Columns have a minimum width of 280px to ensure card content is never cramped. Gutters are fixed at 16px to maintain a rhythmic separation of work stages.
- **Spacing Scale:** A 4px baseline power-of-two scale is used. 16px (md) is the standard padding for containers and cards.
- **Mobile Adaptation:** On mobile devices, the layout switches to a single-column view or a tabbed navigation system to switch between board stages. Margins reduce to 16px to maximize screen real estate.

## Elevation & Depth

Visual hierarchy is achieved through **Tonal Layers** and **Ambient Shadows**:

1.  **Level 0 (Canvas):** The `background_color` (Light Gray) acts as the lowest layer.
2.  **Level 1 (Columns):** Transparent or very subtle light gray strokes define the column boundaries.
3.  **Level 2 (Cards):** White cards feature a low-opacity, diffused shadow (e.g., `0px 1px 3px rgba(0,0,0,0.1)`) to appear slightly lifted and draggable.
4.  **Level 3 (Modals/Active Drags):** When a card is being moved, its shadow increases in spread and blur to indicate a higher Z-index.

Avoid heavy borders; use subtle shifts in background color or light 1px strokes in Slate-200 to define zones.

## Shapes

The design system adopts a **Rounded** shape language to soften the density of the information.

- **Cards & Inputs:** Use the standard 8px (0.5rem) radius. This provides a modern, friendly feel while remaining professional.
- **Chips/Status Tags:** Utilize the `rounded-lg` (1rem) or full pill-shape to distinguish them as discrete meta-elements.
- **Avatars:** Always circular to contrast against the predominantly rectangular UI elements.

## Components

- **Cards:** The central component. Must include a title (Title-MD), optional description snippet (Body-MD), and a footer for metadata (tags, assignee avatars, and attachment counts).
- **Buttons:** 
    - *Primary:* Solid Vibrant Blue with white text.
    - *Secondary:* Ghost style with Navy text and light gray hover states.
- **Status Chips:** High-contrast background tints with darkened text (e.g., Success Green background at 10% opacity with solid Green text) for maximum readability.
- **Inputs:** 1px Slate-200 borders that transition to Vibrant Blue on focus. Labels should be positioned above the field using the `label-md` style.
- **Lists (Sidebar):** High-density, 40px height per item, using Navy for the active state background with a 4px left-accent border in Vibrant Blue.
- **Progress Bars:** Thin (4px) bars located at the top or bottom of cards to show sub-task completion without occupying vertical space.