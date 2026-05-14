# Design System Inspired by Chowdeck

## 1. Visual Theme & Atmosphere

Chowdeck's design system embodies a vibrant, modern, and energetic approach to food and delivery services. The visual language combines warm, inviting tones with a clean, contemporary aesthetic that feels approachable yet professional. Bold typography, generous whitespace, and strategic use of deep greens and vibrant accents create a sense of trust and reliability. The illustrated hero imagery and playful geometric patterns reinforce a local, community-focused brand identity. The overall atmosphere is optimistic, fast-paced, and consumer-friendly—designed to make ordering food and essentials feel effortless and enjoyable.

**Key Characteristics**
- Bold, sans-serif typography with generous hierarchy
- Deep emerald green as the primary trust and action color
- Clean, minimal interface with strategic accent colors
- Warm, cream-colored backgrounds paired with vibrant supporting palette
- Rounded buttons and soft borders for approachability
- High contrast black text on light backgrounds for clarity
- Illustrative, playful tone in hero and marketing imagery
- Fast-action design language emphasizing speed and convenience

## 2. Color Palette & Roles

### Primary
- **Forest Green** (`#0C513F`): Primary brand color; used for main CTAs, navigation highlights, and key interactive elements
- **Deep Forest Green** (`#038B5C`): Secondary primary shade; used for active states and accent variations

### Accent Colors
- **Electric Purple** (`#8C77EC`): Premium/special offers; highlights and interactive hover states
- **Deep Indigo** (`#271386`): Alternative accent for special promotions and secondary actions
- **Soft Teal** (`#68B99D`): Tertiary accent; secondary UI elements and supporting highlights
- **Royal Blue** (`#004699`): Supporting accent; used for specific information architecture and interactive secondary states
- **Sky Blue** (`#99C8FF`): Light accent; backgrounds for information blocks and featured sections

### Interactive
- **Warning Yellow** (`#FFC501`): Warning states, alerts, and caution indicators; used for notifications and critical messages

### Neutral Scale
- **Pure Black** (`#000000`): Primary text color; headings, body copy, and high-contrast elements
- **Charcoal Gray** (`#333333`): Secondary text; supporting copy and less prominent information
- **Pure White** (`#FFFFFF`): Primary background and card surfaces; default text background
- **Light Gray** (`#F2F2F2`): Subtle backgrounds; section dividers and light container fills
- **Border Gray** (`#E5E7EB`): Default borders, dividers, and subtle separations
- **Soft Border Gray** (`#E2E8F0`): Alternative border shade; form inputs and soft UI boundaries

### Surface & Borders
- **Subtle Lavender** (`#E8E4FB`): Light background overlay; subtle premium feature backgrounds
- **Faint Purple** (`#F3F1FD`): Lightest background tint; minimal visual separation for secondary sections

## 3. Typography Rules

### Font Family
**Primary:** Plus Jakarta Display, sans-serif, system fallback: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial

**Secondary:** Plus Jakarta Display (same as primary; no secondary font stack specified)

### Hierarchy

| Role | Font | Size | Weight | Line Height | Letter Spacing | Notes |
|------|------|------|--------|-------------|----------------|-------|
| Display / H1 | Plus Jakarta Display | 112px | 700 | 112px | 0px | Hero headlines; page title |
| Heading / H2 | Plus Jakarta Display | 60px | 700 | 60px | 0px | Section headlines; large titles |
| Subheading / H3 | Plus Jakarta Display | 28px | 600 | 42px | 0px | Section subheadings; featured content |
| Body Standard | Plus Jakarta Display | 12px | 400 | 16px | 0px | Default body text; small labels |
| Body Large | Plus Jakarta Display | 16px | 400 | 24px | 0px | Standard body copy; descriptions |
| Button | Plus Jakarta Display | 16px | 600 | 24px | 0px | Button text; call-to-action labels |

### Principles
- Use **Plus Jakarta Display** exclusively across all text layers for a cohesive, modern aesthetic
- Maintain strict hierarchy: H1 (112px) > H2 (60px) > H3 (28px) > Body (16px) > Small (12px)
- Weight progression: Display (700), Headings (600–700), Body (400); never use weights outside these ranges
- Line heights scale proportionally with font size; maintain breathing room in dense layouts
- Letter spacing remains tight (`0px`) to preserve the bold, confident brand voice
- Use 12px body text for captions, metadata, and secondary information only
- Prefer 16px body text for main copy and instructions to maximize readability

## 4. Component Stylings

### Buttons

#### Primary Button
- **Background:** `#0C513F` (Forest Green)
- **Text Color:** `#FFFFFF` (Pure White)
- **Font Size:** `16px`
- **Font Weight:** `600`
- **Padding:** `12px 24px`
- **Border Radius:** `9999px`
- **Border:** None (`0px solid transparent`)
- **Box Shadow:** `rgba(163, 163, 163, 0.32) 0px 10px 25px 0px`
- **Height:** `48px`
- **Line Height:** `24px`
- **Hover State:** Background darkens to `#043B2D`; shadow increases slightly
- **Active State:** Background becomes `#031F19`; shadow reduces
- **Disabled State:** Background becomes `#D1D5DB`; text color becomes `#9CA3AF`; shadow removed

#### Secondary Button
- **Background:** `#FFFFFF` (Pure White)
- **Text Color:** `#000000` (Pure Black)
- **Font Size:** `16px`
- **Font Weight:** `600`
- **Padding:** `12px 24px`
- **Border Radius:** `9999px`
- **Border:** `1px solid #E2E8F0` (Soft Border Gray)
- **Box Shadow:** None
- **Height:** `auto` (minimum 48px)
- **Line Height:** `24px`
- **Hover State:** Background becomes `#F9FAFB`; border color becomes `#D1D5DB`
- **Active State:** Background becomes `#F3F4F6`; border color becomes `#9CA3AF`
- **Disabled State:** Background becomes `#F9FAFB`; text color becomes `#D1D5DB`; border becomes `1px solid #E5E7EB`

#### Ghost Button (Icon Only)
- **Background:** `#0C513F` (Forest Green) or transparent on hover
- **Text/Icon Color:** `#FFFFFF` (Pure White)
- **Font Size:** `16px`
- **Padding:** `0px` (icon-only)
- **Border Radius:** `9999px`
- **Border:** None
- **Box Shadow:** `rgba(163, 163, 163, 0.32) 0px 10px 25px 0px`
- **Height:** `48px`
- **Width:** `48px`
- **Line Height:** `24px`
- **Hover State:** Background becomes `#043B2D`; shadow increases

### Cards & Containers

#### Standard Card
- **Background:** `#FFFFFF` (Pure White)
- **Text Color:** `#000000` (Pure Black)
- **Font Size:** `16px`
- **Font Weight:** `400`
- **Padding:** `24px` (default; varies by context)
- **Border Radius:** `12px` (inferred from brand pattern)
- **Border:** `1px solid #E5E7EB` (Border Gray)
- **Box Shadow:** `rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px`
- **Line Height:** `24px`

#### Featured/Elevated Card
- **Background:** `#F3F1FD` (Faint Purple) or `#E8E4FB` (Subtle Lavender)
- **Text Color:** `#000000` (Pure Black)
- **Font Size:** `16px`
- **Font Weight:** `400`
- **Padding:** `32px`
- **Border Radius:** `12px`
- **Border:** None
- **Box Shadow:** `rgba(0, 0, 0, 0.1) 0px 10px 15px -3px`
- **Line Height:** `24px`

### Inputs & Forms

#### Text Input
- **Background:** `rgba(255, 255, 255, 1)` (Pure White) or transparent
- **Text Color:** `#1F2937` (Dark Gray)
- **Font Size:** `16px`
- **Font Weight:** `400`
- **Padding:** `12px 16px`
- **Border Radius:** `8px` (inferred; input-specific)
- **Border:** `1px solid #E2E8F0` (Soft Border Gray)
- **Box Shadow:** None (default); `0px 0px 0px 3px rgba(12, 81, 63, 0.1)` on focus
- **Height:** `48px`
- **Line Height:** `24px`
- **Placeholder Color:** `rgba(0, 0, 0, 0.4)` (semi-transparent black)
- **Focus State:** Border becomes `1px solid #0C513F`; box shadow adds depth

#### Large Input
- **Background:** `transparent`
- **Text Color:** `rgba(255, 255, 255, 0.4)` (semi-transparent white on dark background)
- **Font Size:** `20px`
- **Font Weight:** `700`
- **Padding:** `0px 40px 0px 0px` (right-aligned padding)
- **Border Radius:** `0px`
- **Border:** None
- **Box Shadow:** None
- **Height:** `28px`
- **Line Height:** `28px`
- **Placeholder Color:** `rgba(255, 255, 255, 0.4)`

### Navigation

#### Primary Navigation Bar
- **Background:** `#FFFFFF` (Pure White) or `transparent`
- **Text Color:** `#000000` (Pure Black)
- **Font Size:** `16px`
- **Font Weight:** `400`
- **Padding:** `0px 80px` (horizontal)
- **Border Radius:** `0px`
- **Border:** None; subtle bottom border `1px solid #E5E7EB` (optional)
- **Box Shadow:** None
- **Height:** `80px`
- **Line Height:** `24px`
- **Nav Items:** Flex layout; centered vertically within `80px` height
- **Active Link:** Text color becomes `#0C513F`; underline or background highlight applied
- **Hover State:** Text color becomes `#0C513F`; subtle background fade to `#F9FAFB`

### Badges & Chips

#### Status Badge (Informational)
- **Background:** `#E8E4FB` (Subtle Lavender)
- **Text Color:** `#271386` (Deep Indigo)
- **Font Size:** `12px`
- **Font Weight:** `600`
- **Padding:** `6px 12px`
- **Border Radius:** `9999px`
- **Border:** None
- **Height:** `auto`
- **Line Height:** `16px`

#### Success Badge
- **Background:** `#D1FAE5` (inferred light green)
- **Text Color:** `#038B5C` (Deep Forest Green)
- **Font Size:** `12px`
- **Font Weight:** `600`
- **Padding:** `6px 12px`
- **Border Radius:** `9999px`

#### Warning Badge
- **Background:** `#FEF3C7` (inferred light yellow)
- **Text Color:** `#FFC501` (Warning Yellow)
- **Font Size:** `12px`
- **Font Weight:** `600`
- **Padding:** `6px 12px`
- **Border Radius:** `9999px`

## 5. Layout Principles

### Spacing System

**Base Unit:** `8px`

**Scale:**
- `8px` — Extra-small padding; micro interactions and icon spacing
- `12px` — Small padding; button text and form inputs
- `16px` — Standard padding; card content and section spacing
- `20px` — Medium padding; container spacing
- `24px` — Large padding; card interiors and major section divisions
- `32px` — Extra-large padding; section containers and featured blocks
- `40px` — Maximum padding; hero sections and full-width containers
- `48px` — Section margins; major layout divisions
- `56px` — Large section margin; hero to content transitions
- `64px` — Page-level margin; primary section separation
- `72px` — Extended margin; special layout patterns
- `80px` — Maximum margin; page top/bottom and navigation clearance

**Usage Contexts:**
- **Buttons & Controls:** `12px` horizontal padding; `8px` vertical buffer between elements
- **Cards & Containers:** `24px` standard; `32px` for featured content
- **Sections:** `64px` vertical margin between major content blocks
- **Navigation:** `80px` horizontal padding within navbar; `80px` height total

### Grid & Container

- **Max Width:** `1280px` (standard container max-width for content)
- **Page Width:** `1440px` (includes navigation and full-bleed backgrounds)
- **Column Strategy:** 12-column flexible grid; Flex-based for responsiveness
- **Gutter:** `16px` (gap between grid items)
- **Section Pattern:**
  - Hero section: Full-width background with centered `1280px` content container
  - Content sections: Alternating left/right layout with `64px` vertical spacing
  - Card grids: 3–4 columns on desktop; flexible wrapping on smaller screens

### Whitespace Philosophy

Generous whitespace is a core principle. Layouts employ liberal breathing room between sections, cards, and text blocks. This creates visual hierarchy, reduces cognitive load, and emphasizes the premium nature of the brand. Whitespace is not empty—it's intentional and strategic, guiding the eye and establishing rhythm. Dense layouts are avoided; instead, content is prioritized and secondary information is relegated to lower visual weight or secondary pages.

### Border Radius Scale

- `0px` — Hard edges; navigation bars, section dividers, and structural boundaries
- `8px` — Subtle rounding; form inputs and smaller components
- `12px` — Standard rounding; cards and mid-sized containers
- `16px` — Generous rounding; modals and elevated containers
- `9999px` — Full rounding; buttons, badges, and pill-shaped components

## 6. Depth & Elevation

| Level | Treatment | Use |
|-------|-----------|-----|
| Flat (Level 0) | No shadow; `box-shadow: none` | Form inputs, text areas, and non-interactive surfaces |
| Raised (Level 1) | `rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px` | Default cards, standard containers, and hover states |
| Elevated (Level 2) | `rgba(163, 163, 163, 0.32) 0px 10px 25px 0px` | Buttons, prominent CTAs, and interactive elements |
| Floating (Level 3) | `rgba(0, 0, 0, 0.15) 0px 20px 25px -5px, rgba(0, 0, 0, 0.1) 0px 10px 10px -5px` | Modals, dropdowns, and overlay components |

**Shadow Philosophy:** Shadows are used sparingly and intentionally to create visual separation and establish interactive affordance. Soft, naturalistic shadows (using `rgba(0, 0, 0, 0.1)` at various blur radii) create depth without harshness. Button shadows are slightly more pronounced to emphasize clickability. Shadows increase on hover and decrease on active states to provide tactile feedback. Flat, content-focused areas (forms, text inputs) avoid shadows to reduce visual noise.

## 7. Do's and Don'ts

### Do
- **Use `#0C513F` (Forest Green) for all primary CTAs** — Order buttons, main navigation actions, and confirmation dialogs should consistently use the primary green
- **Maintain 48px minimum touch target heights** on all interactive elements to ensure accessibility and mobile usability
- **Stack typography weights in strict progression:** 700 for display/headings, 600 for buttons/labels, 400 for body text—no in-between weights
- **Apply `9999px` border radius exclusively to buttons and badges** — Never round containers or cards to the same degree; reserve full rounding for interactive elements
- **Preserve generous whitespace between sections** — Minimum `64px` vertical margin between major content blocks; never compress below `48px`
- **Use `#FFC501` (Warning Yellow) sparingly for critical alerts and caution states** — Reserve it for warnings, timeouts, and important notifications only
- **Apply box shadows only to elevated interactive elements** — Buttons, cards, and modals use shadows; form inputs and flat content do not
- **Align form inputs and searches to the left within containers** — Maintain left alignment for accessibility and predictability
- **Use `#E5E7EB` (Border Gray) consistently for all UI dividers and subtle borders** — Never mix border colors without semantic intent
- **Ensure all text contrast ratios meet WCAG AA standards** — Minimum 4.5:1 for body text, 3:1 for large text

### Don't
- **Don't use secondary colors (#8C77EC, #004699) for primary actions** — Reserve these for secondary highlights, hover states, and special promotions only
- **Don't apply rounded borders to navigation bars or full-width sections** — Preserve structural clarity with `0px` radius for horizontal dividers and headers
- **Don't use centered alignment for navigation items on desktop** — Maintain left-aligned navigation menus; center only in mobile/compact views
- **Don't mix box shadow styles on the same component** — Use Level 1, Level 2, or Level 3 shadows consistently; don't combine multiple shadow treatments
- **Don't reduce padding below `12px` on buttons or interactive controls** — Minimum padding ensures adequate touch targets and visual comfort
- **Don't nest cards or containers with conflicting border radii** — Maintain visual consistency: parent containers use `12px`, nested elements use `8px` or `0px`
- **Don't use `#000000` text on colors darker than `#404040`** — Switch to `#FFFFFF` (Pure White) for sufficient contrast on dark backgrounds
- **Don't apply transparency to Primary Green (`#0C513F`) below `0.7` opacity** — Maintain visual clarity; use color variations instead of opacity for reduced states
- **Don't exceed 60px font size for body content** — Reserve 112px and 60px display sizes for hero headlines and section titles only
- **Don't disable form inputs without visual indication** — Use `background: #F9FAFB` and `color: #D1D5DB` to clearly signal disabled state

## 8. Responsive Behavior

### Breakpoints

| Name | Width | Key Changes |
|------|-------|-------------|
| Mobile | `320px–599px` | Single-column layout; `16px` horizontal padding; navigation collapses to hamburger menu; button widths expand to `100%` |
| Tablet | `600px–1023px` | Two-column grid; `24px` horizontal padding; navigation remains visible but compressed; reduced font sizes (`96px` → `72px` for H1) |
| Desktop | `1024px–1279px` | Three-column grid; full navigation visible; standard spacing applied; font sizes at full scale |
| Wide | `1280px+` | Four-column grid; `80px` horizontal padding; max-width container at `1280px` for content; full spacing scale |

### Touch Targets
- **Minimum size:** `48px × 48px` for all interactive elements (buttons, links, icon buttons)
- **Minimum spacing:** `8px` gap between adjacent touch targets to prevent accidental activation
- **Button text area:** Never compress below `44px` height on mobile; maintain `48px` on desktop
- **Form controls:** Inputs minimum `48px` height; checkboxes and radio buttons minimum `24px × 24px`

### Collapsing Strategy
- **Navigation:** Desktop shows horizontal menu (`80px` height); tablet/mobile switches to hamburger icon with side drawer
- **Layout:** Desktop `3–4` columns; tablet `2` columns; mobile `1` column (full-width stacking)
- **Spacing:** Desktop `64px` margins reduce to `48px` on tablet and `32px` on mobile between sections
- **Typography:** Desktop heading (60px H2) scales to `42px` on tablet and `28px` on mobile
- **Cards & Containers:** Padding remains `24px` minimum even on mobile; never compress below `16px` to maintain readability
- **Hero section:** Full-height on desktop; reduced to `60vh` on tablet; `50vh` on mobile with adjusted illustration scale
- **Form inputs:** Full-width on mobile (`100%`); constrained to `500px` on desktop within containers

## 9. Agent Prompt Guide

### Quick Color Reference
- **Primary CTA:** Forest Green (`#0C513F`) — All primary buttons, hero links, and main interactive actions
- **Secondary Action:** Pure White (`#FFFFFF`) — Outlined buttons and secondary CTAs
- **Accent (Premium/Alert):** Electric Purple (`#8C77EC`) — Special offers and promotional highlights
- **Warning State:** Warning Yellow (`#FFC501`) — Caution messages, alerts, and critical notifications
- **Background (Default):** Pure White (`#FFFFFF`) — Standard card and container fill
- **Text (Primary):** Pure Black (`#000000`) — All body text and headings
- **Borders & Dividers:** Border Gray (`#E5E7EB`) — All UI separators and subtle lines
- **Hover/Active:** Deep Forest Green (`#043B2D`) — Button states and interactive feedback
- **Disabled State:** Light Gray (`#D1D5DB`) — Disabled buttons and inactive controls

### Iteration Guide

1. **Always use `#0C513F` for primary CTAs** — Order now buttons, sign-up actions, and main navigation links must be Forest Green; apply `rgba(163, 163, 163, 0.32) 0px 10px 25px 0px` shadow and `9999px` border radius consistently

2. **Typography is Plus Jakarta Display only** — No font substitutions; use exact weights (700 for display, 600 for buttons, 400 for body); maintain 112px (H1), 60px (H2), 28px (H3), 16px (body), 12px (small) hierarchy strictly

3. **Spacing uses 8px base unit** — All margins and padding must be multiples of 8px (8, 12, 16, 20, 24, 32, 40, 48, 56, 64, 72, 80); sections separated by minimum 64px vertical spacing; horizontal padding 80px on desktop, 24px on tablet, 16px on mobile

4. **Buttons have 9999px border radius and 48px minimum height** — All button variants (primary, secondary, ghost) use full pill-shape rounding; maintain 12px horizontal padding for text buttons, 0px for icon buttons; apply Level 2 shadow (`rgba(163, 163, 163, 0.32) 0px 10px 25px 0px`) to primary buttons only

5. **Cards use 12px border radius with Level 1 shadow** — Standard cards apply `rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px` shadow; minimum 24px padding inside; use `#E5E7EB` for subtle borders

6. **Form inputs have 8px border radius, 1px solid border, and no shadow** — Inputs use `#E2E8F0` border on default state; apply `0px 0px 0px 3px rgba(12, 81, 63, 0.1)` focus shadow with `#0C513F` border change; placeholder text `rgba(0, 0, 0, 0.4)`

7. **Text contrast must meet WCAG AA** — All text 4.5:1 minimum contrast ratio; use `#000000` on light backgrounds (`#FFFFFF`, `#F9FAFB`); switch to `#FFFFFF` on dark backgrounds (`#0C513F`, `#043B2D`); never mix contrast levels on same component

8. **Accent colors are reserved for secondary features** — Electric Purple (`#8C77EC`) for premium/highlights, Royal Blue (`#004699`) for info states, Warning Yellow (`#FFC501`) for alerts only; never use accents for primary CTAs

9. **Navigation bar is 80px height with left-aligned items** — Horizontal padding 80px; text color `#000000` default to `#0C513F` on active; background `#FFFFFF` or transparent; no box shadow; bottom border `1px solid #E5E7EB` optional

10. **Responsive breakpoints: Mobile (320–599px), Tablet (600–1023px), Desktop (1024–1279px), Wide (1280px+)** — Mobile navigation uses hamburger drawer; layout collapses to 1 column; typography scales: H1 `112px` → `72px` → `52px`; spacing reduces 64px → 48px → 32px; touch targets maintain 48px minimum always