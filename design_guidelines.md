# Smart Study Planner - Design Guidelines

## Design Approach

**Selected Approach:** Design System + Reference-Based Hybrid

Drawing inspiration from productivity leaders (Notion, Linear, Asana) while following Material Design principles for data-rich interfaces. This application prioritizes clarity, efficiency, and information density over visual flourish.

**Core Principles:**
- Information clarity above aesthetics
- Consistent, predictable interactions
- Scannable layouts with clear hierarchy
- Minimal cognitive load for students

---

## Typography System

**Font Stack:**
- Primary: Inter (via Google Fonts CDN)
- Fallback: system-ui, -apple-system, sans-serif

**Hierarchy:**
- Page Headers: text-3xl font-bold (30px)
- Section Headers: text-2xl font-semibold (24px)
- Card/Component Titles: text-lg font-semibold (18px)
- Body Text: text-base font-normal (16px)
- Secondary/Meta Text: text-sm font-normal (14px)
- Small Labels: text-xs font-medium (12px)

**Line Heights:**
- Headers: leading-tight
- Body: leading-relaxed
- Dense data: leading-normal

---

## Layout System

**Spacing Primitives:**
Core units: 2, 4, 6, 8, 12, 16, 20, 24 (Tailwind units)
- Micro spacing: 2, 4 (within components)
- Standard spacing: 6, 8 (between related elements)
- Section spacing: 12, 16, 20 (major separations)
- Page margins: 24 (outer containers)

**Container Strategy:**
- Main app wrapper: max-w-7xl mx-auto px-6
- Dashboard cards: grid with gap-6
- Forms: max-w-2xl
- Calendar view: full-width within container

**Grid Patterns:**
- Dashboard: 3-column grid on desktop (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- Schedule view: 2-column split (sidebar + calendar)
- Reports: 2-column metrics + single-column charts

---

## Component Library

### Navigation
**Top Navigation Bar:**
- Fixed header with app logo/name (left), navigation links (center), user profile/settings (right)
- Height: h-16
- Items: Dashboard, Schedule, Subjects, Progress, Reports
- Responsive: Hamburger menu on mobile

### Dashboard Components

**Input Form Card:**
- Bordered card with rounded corners (rounded-lg border)
- Padding: p-6
- Form fields vertically stacked with gap-4
- Input groups: Label (text-sm font-medium) + Input field (h-12)
- Sections: Subject input, Study hours slider, Deadline date picker, Break intervals
- Submit button: Full-width primary button at bottom

**Statistics Cards:**
- Grid layout showing key metrics
- Each card: p-6 rounded-lg border
- Structure: Icon (top), Large number (text-3xl font-bold), Label (text-sm)
- Metrics: Total study hours, Subjects tracked, Upcoming exams, Completion rate

**Schedule Generation Panel:**
- Prominent card with generated timetable
- Table layout with time slots (rows) × days (columns)
- Cell structure: Subject name + duration badge
- Includes action buttons: Regenerate, Edit, Export

### Calendar View

**Weekly Calendar:**
- Full-width table layout
- Column headers: Days of week (text-sm font-semibold)
- Time slots: 30-minute intervals on left sidebar
- Study blocks: Colored cells with subject name + time
- Empty slots: Subtle background
- Height blocks proportional to duration

**Day Detail View:**
- List format showing chronological study blocks
- Each block: Subject badge, time range, topic/chapter, checkbox for completion
- Spacing between blocks: gap-3

### Progress Tracking

**Progress Dashboard:**
- Top section: Weekly overview chart (bar chart showing hours per subject)
- Middle section: Completion checklist (study sessions marked complete/incomplete)
- Bottom section: Streak counter and motivational metrics

**Subject Cards:**
- Card per subject showing individual progress
- Structure: Subject header, Progress bar (w-full h-2 rounded-full), Percentage complete, Last studied timestamp
- Grid layout: 2-3 columns depending on viewport

### Weekly Summary Report

**Report Layout:**
- Header section: Week date range, total hours studied
- Charts section: Pie chart (time distribution), Line chart (daily study hours trend)
- Breakdown table: Subject-wise time allocation with percentage
- Insights panel: Text-based recommendations (e.g., "Focus more on Mathematics")

### Rescheduling Interface

**Missed Session Handler:**
- Modal/dialog overlay when session detected as missed
- Options presented as radio buttons: Reschedule to specific slot, Distribute to other days, Skip session
- Calendar picker for selecting new slot
- Confirmation button at bottom

---

## Form Elements

**Text Inputs:**
- Standard height: h-12
- Padding: px-4
- Border: border rounded-md
- Focus state: Ring indicator

**Select/Dropdown:**
- Same styling as text inputs
- Chevron icon on right

**Date Pickers:**
- Calendar popup interface
- Inline display for deadline selection

**Sliders:**
- For study hours input
- Track height: h-2
- Thumb: Circular, w-5 h-5

**Checkboxes:**
- Square with rounded corners (rounded)
- Size: w-5 h-5
- Used for completion tracking

**Buttons:**
- Primary: px-6 py-3 rounded-md font-semibold
- Secondary: Similar with border variant
- Icon buttons: Square, p-2
- Button sizes: Small (h-9), Medium (h-11), Large (h-12)

---

## Data Visualization

**Charts (using Chart.js via CDN):**
- Bar charts: For time comparison across subjects
- Line charts: For progress trends over time
- Pie/Donut charts: For time distribution
- Consistent spacing: Chart container with p-4, aspect-video ratio

**Progress Bars:**
- Full-width bars with rounded ends
- Height: h-2 for small, h-3 for prominent
- Percentage label positioned to right

**Tables:**
- Clean grid layout with border-collapse
- Header row: font-semibold with bottom border
- Row padding: py-3 px-4
- Alternating row backgrounds for readability

---

## Icons

**Library:** Heroicons (via CDN)
- Navigation icons: 24px
- Action icons: 20px
- Status indicators: 16px

**Icon Usage:**
- Subject icons in cards and calendar blocks
- Status icons for completion states (check, clock, alert)
- Navigation menu icons
- Action buttons (edit, delete, refresh)

---

## Layout Patterns

**Dashboard Layout:**
- Top: Statistics cards grid (3-column)
- Middle: Input form (left) + Generated schedule preview (right)
- Bottom: Recent activity feed

**Schedule Page:**
- Left sidebar (w-64): Subject list with quick filters
- Main area: Weekly calendar table (full remaining width)
- Right panel (optional toggle): Day detail view (w-80)

**Progress Page:**
- Top: Summary metrics row
- Middle: Charts in 2-column grid
- Bottom: Detailed subject progress cards

**Reports Page:**
- Header: Week selector + export button
- Body: Single column layout with charts stacked vertically
- Chart containers: Full width with max-w-4xl centering

---

## Responsive Behavior

**Breakpoints:**
- Mobile: Single column layouts, stacked cards
- Tablet (md:): 2-column grids, condensed navigation
- Desktop (lg:): 3-column grids, full sidebar visibility

**Mobile Optimizations:**
- Calendar switches to day view by default
- Navigation collapses to hamburger menu
- Form fields remain full-width
- Charts maintain readability with adjusted aspect ratios

---

## Accessibility

- All form inputs have associated labels (for/id pairing)
- Focus states clearly visible on all interactive elements
- Sufficient touch targets (minimum 44px height)
- Semantic HTML structure throughout
- ARIA labels for icon-only buttons
- Keyboard navigation support for calendar and date pickers

---

## Images

**Hero Section:** None (this is a web application, not a marketing site)

**Decorative Elements:**
- Empty state illustrations (when no subjects added yet, no schedule generated)
- Small subject-related icons/badges throughout interface
- Success state illustrations for completed milestones