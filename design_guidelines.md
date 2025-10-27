# Design Guidelines: Geometric Area Calculator Web Application

## Design Approach
**Selected Framework:** Material Design System
**Rationale:** Educational utility application requiring clear information hierarchy, intuitive interactions, and consistent component behavior. Material Design's emphasis on clarity, grid systems, and elevation creates an ideal learning environment.

**Core Principles:**
- Clarity over decoration - every element serves educational purpose
- Predictable interactions - standard form patterns and tab behavior
- Visual feedback - calculations and shape diagrams respond to user input
- Accessible learning - high contrast, readable typography, clear labels

---

## Typography System

**Font Family:** Roboto (via Google Fonts CDN)
- Primary: Roboto (400, 500, 700 weights)
- Fallback: system-ui, sans-serif

**Type Scale:**
- Page Title: text-2xl font-bold (app header)
- Section Headers: text-xl font-medium (tab titles, formula categories)
- Formula Text: text-lg font-normal (mathematical expressions)
- Body Text: text-base font-normal (descriptions, examples)
- Input Labels: text-sm font-medium (form field labels)
- Results Display: text-xl font-bold (calculated area values)
- Helper Text: text-sm font-normal (error messages, hints)

**Text Hierarchy:**
- Mathematical formulas: Use monospace segments for equations (font-mono for formula parts)
- Spanish labels: Maintain consistent capitalization as per original app
- Results: Bold weight + larger size to emphasize calculated values

---

## Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, and 8
- Component padding: p-6
- Section spacing: space-y-4
- Input field gaps: gap-4
- Tab content padding: p-8
- Card padding: p-6
- Button spacing: px-6 py-2

**Grid Structure:**
- Container: max-w-4xl mx-auto (centers main calculator interface)
- Two-column layout for Practice tab: grid grid-cols-1 md:grid-cols-2 gap-8
  - Left column: Input form and controls
  - Right column: Visual shape diagram
- Theory tab: Single column, max-w-2xl for optimal reading width

**Responsive Breakpoints:**
- Mobile (base): Single column, stacked layout
- Tablet (md): Two-column practice interface
- Desktop (lg): Optimized spacing with larger shape diagrams

---

## Component Library

### Tab Navigation
- Material Design elevated tabs pattern
- Active tab: Subtle underline indicator (border-b-2)
- Tab labels: "Teoría" and "Práctica"
- Smooth content transitions between tabs
- Tabs horizontally aligned at top of calculator container

### Theory Section
**Structure:** Vertical stack of formula cards
- Each geometric shape gets dedicated card: shadow-md rounded-lg
- Card layout:
  - Shape name header (text-lg font-bold)
  - Formula equation (text-lg font-mono for mathematical notation)
  - Worked example with step-by-step breakdown
  - Visual reference icon (Heroicons geometric shapes)
- Card spacing: space-y-6 between cards
- Internal card padding: p-6

### Practice Section
**Left Column - Input Form:**
- Shape selector dropdown:
  - Label: "Selecciona una figura:"
  - Styled select element with custom arrow icon
  - Options: Círculo, Triángulo, Rectángulo
  - Full width with consistent height (h-12)
  
- Dynamic input fields:
  - Labels above inputs (text-sm font-medium)
  - Input styling: border rounded-md h-12 px-4
  - Placeholder text showing example values
  - Input fields appear/disappear smoothly based on shape selection
  - Field spacing: space-y-4

- Calculate button:
  - Primary action button styling
  - Full width on mobile, auto width on desktop
  - Height: h-12
  - Rounded: rounded-lg
  - Font: text-base font-medium

- Result display:
  - Distinct result card below button
  - Background surface treatment for emphasis
  - Large text for calculated value (text-xl font-bold)
  - Unit label (text-base)
  - Success/error state indicators

**Right Column - Visual Diagram:**
- SVG shape visualization:
  - Circle: Centered with labeled radius
  - Triangle: Right triangle with base and height dimensions
  - Rectangle: Labeled width and height
- Diagram container: aspect-square bg-surface rounded-lg p-8
- Dimension annotations with connecting lines
- Shapes scale proportionally with input values (within reasonable bounds)
- Measurement labels positioned outside shape with leader lines

### Form Validation & Feedback
- Error messages: Below invalid inputs in distinct treatment
- Error text: text-sm with warning indicator icon
- Success state: Subtle confirmation after successful calculation
- Input focus states: Distinct outline treatment
- Disabled states: Reduced opacity when calculation in progress

---

## Interaction Patterns

**Tab Switching:**
- Click to switch between Teoría and Práctica
- Content fades in when tab becomes active
- Active tab indicated by underline and typography weight

**Shape Selection:**
- Dropdown change triggers immediate input field update
- Smooth transition: Old fields fade out, new fields fade in
- Diagram updates to show selected shape
- Previous calculation clears when shape changes

**Calculation Flow:**
1. User selects shape from dropdown
2. Enters required dimensions in dynamic inputs
3. Clicks "Calcular Área" button
4. Result displays in dedicated result card
5. Visual diagram updates with entered dimensions

**Real-time Diagram Updates:**
- As user types valid numbers, diagram dimensions adjust
- Smooth transitions for dimension changes
- Maintains aspect ratio and proportions

---

## Page Structure

**Header:**
- App title: "Calculadora de Áreas Geométricas"
- Typography: text-2xl font-bold
- Centered with padding: py-6

**Main Container:**
- Elevated card surface containing tab interface
- Shadow: shadow-lg
- Rounded corners: rounded-xl
- Max width: max-w-4xl
- Margin: mx-auto my-8

**Tab Content Areas:**
- Theory: Single scrollable column with formula cards
- Practice: Two-column split (form left, diagram right on desktop)
- Minimum height to prevent layout shift between tabs

**Spacing Hierarchy:**
- Page margins: mx-4 md:mx-8
- Container padding: p-8
- Section spacing: space-y-8
- Element spacing: space-y-4

---

## Accessibility Implementation

- All form inputs have associated labels (not placeholder-only)
- Tab navigation keyboard accessible (arrow keys, tab key)
- Focus indicators on all interactive elements
- Sufficient contrast ratios for all text
- Error messages programmatically associated with inputs
- Semantic HTML: proper heading hierarchy, form structure, tab ARIA roles
- SVG diagrams include descriptive titles for screen readers

---

## Visual Enhancements

**Elevation & Depth:**
- Formula cards: shadow-md
- Main container: shadow-lg
- Input fields: border with subtle shadow on focus
- Result card: Slight elevation to emphasize output

**Icons:** Heroicons via CDN
- Shape selector: ChevronDown icon for dropdown
- Formula cards: Calculator, Triangle, Circle icons as headers
- Error states: ExclamationCircle icon
- Success states: CheckCircle icon

**No Animations:** Maintain focus on educational content with minimal motion

---

## Images
No hero images needed for this utility application. Focus remains on functional calculator interface with SVG shape diagrams generated in code.