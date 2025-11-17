# Univent Platform Design Guidelines

## Design Approach

**Selected Framework:** Material Design-inspired system with custom adaptations
- **Rationale:** Platform requires clear information hierarchy, data visualization, and professional credibility for university administrators
- **Key Principles:** Clarity over decoration, actionable information density, instant visual feedback

## Typography System

**Font Stack:** Inter (via Google Fonts CDN)
- **Hero/Headers:** 32px-48px, font-weight: 700
- **Section Titles:** 24px-28px, font-weight: 600  
- **Body Text:** 16px, font-weight: 400, line-height: 1.6
- **Small/Meta:** 14px, font-weight: 500
- **Buttons:** 16px, font-weight: 600, uppercase tracking

## Layout & Spacing

**Tailwind Units:** Consistent use of 4, 6, 8, 12, 16, 20, 24 for spacing
- **Container Max-Width:** max-w-7xl for dashboards, max-w-4xl for forms
- **Card Padding:** p-6 for mobile, p-8 for desktop
- **Section Spacing:** py-12 mobile, py-20 desktop
- **Grid Gaps:** gap-4 (cards), gap-8 (major sections)

## Color Application Strategy

**Primary Blue (#2563EB):**
- Navigation headers, primary buttons, active tabs
- Links, selected filter chips
- Progress indicators, chart accents

**Accent Green (#10B981):**
- Success states ("Registered" buttons, confirmation messages)
- Positive metrics, upward trends in charts
- Call-to-action buttons for key actions

**Neutrals:**
- Background: #F9FAFB
- Cards/Panels: #FFFFFF with subtle shadow
- Text: #1F2937 (primary), #6B7280 (secondary)
- Borders: #E5E7EB

## Welcome Experience (Critical for Judges)

**Landing Page:**
- **Hero Section (60vh):** Centered logo + tagline "Единая платформа студенческой жизни" with gradient background overlay
- **Problem/Solution Cards:** 2-column grid showing "До Univent" vs "С Univent" with icons
- **Role Selector:** Large, colorful cards (300px width) with icons:
  - Student: 📚 gradient blue
  - Organizer: 🎯 gradient purple  
  - Admin: 📊 gradient green
- **Quick Demo Stats:** Animated counter showing "156 мероприятий • 3,247 студентов • 12,430 посещений"

**Interactive Tour Overlay:**
- Semi-transparent dark backdrop (rgba(0,0,0,0.7))
- Spotlight effect on active element with pulsing border
- Tooltip boxes with arrows, white background, drop shadow
- "Далее" / "Пропустить тур" buttons at bottom right

## Student Interface Components

**Event Calendar:**
- **Sidebar Filters (20% width):** Sticky position, white background, vertical filter groups with checkboxes
- **Event Grid (80% width):** 3-column grid (lg), 2-column (md), 1-column (mobile)
- **Event Cards:** Aspect ratio 4:3, white background, hover lift effect (translate-y-1), category badge top-left, bottom CTA button full-width

**My Events Page:**
- **Tabs:** Pill-style with blue active state, underline animation
- **Event Items:** Row layout with left image (120px), middle info section, right QR code placeholder (100px square)

**Portfolio Page:**
- **Stats Grid:** 2x2 large number cards with icons, gradient backgrounds
- **Achievement List:** Timeline style with left date marker, right certificate preview cards
- **Export Button:** Fixed bottom-right, floating action button style with shadow

## Organizer Interface Components

**Event Creation Form:**
- **Single Column Layout:** max-w-2xl centered
- **Input Groups:** Label above, input below with focus ring effect
- **Template Selector:** Modal with 3 large cards in horizontal scroll, preview on hover
- **Publish Button:** Prominent, full-width, green gradient with icon

**Participant Management:**
- **Data Table:** Zebra striping, sortable headers with caret icons
- **Status Indicators:** Colored dots (green/red) before names
- **Action Bar:** Sticky top with export/notify/certificate buttons in row

**QR Scanner Simulation:**
- **Camera View:** 400px square with rounded corners, mock viewfinder overlay
- **Scan Animation:** Horizontal scanning line with green glow
- **Result Card:** Slide-up from bottom with student photo placeholder, name, confirm/cancel buttons

## Administrator Dashboard Components

**Stat Cards (Top Row):**
- **4-Column Grid:** Equal width, gradient backgrounds (blue/purple/green/orange)
- **Icon + Number + Label:** Large numbers (48px), icons (32px) in circles

**Charts Section:**
- **Engagement Donut:** 300px diameter, center text showing total percentage, legend right-aligned
- **Category Bar Chart:** Horizontal bars with rounded ends, values at end of bars
- **Chart Colors:** Use color scale from #2563EB to #10B981

**Risk Students Table:**
- **Warning Theme:** Amber header background
- **Row Hover:** Light amber highlight
- **Export Button:** Icon + text, amber accent

## Universal Navigation

**Top Header (All Roles):**
- Height: h-16, white background, border-bottom
- **Left:** Logo + platform name (20% width)
- **Center:** Horizontal nav links with hover underline (60% width)
- **Right:** Notification bell icon + profile avatar dropdown (20% width)

## Notification System

**Toast Notifications:**
- Slide-in from top-right
- White background, colored left border (blue/green/red for info/success/error)
- Auto-dismiss after 4 seconds with progress bar at bottom
- Icon + message + close button

## Interactive Elements

**Buttons:**
- Primary: Blue background, white text, rounded-lg, px-6 py-3, hover darken
- Success: Green background, white text, same sizing
- Ghost: Transparent, blue text, blue border, hover blue background

**Form Inputs:**
- Border: 2px solid #E5E7EB
- Focus: Border blue, ring-2 ring-blue-200
- Height: h-12 for consistency
- Border-radius: rounded-lg

**Cards:**
- Background: white
- Border-radius: rounded-xl  
- Shadow: shadow-sm, hover:shadow-lg transition
- Padding: p-6

## Images

**Welcome Page Hero:** Abstract illustration of university students collaborating (colorful, modern, flat design style) - 1200x600px, centered background

**Event Card Placeholders:** Category-specific icons/illustrations (64x64px) - science beakers, sports equipment, music notes, volunteer hands

**Profile Avatars:** Circular placeholder images (40x40px in header, 80x80px in profiles)

**Dashboard Charts:** Use Chart.js or similar library for data visualization - no static images

## Mobile Adaptations

- Stack all grids to single column below md breakpoint
- Navigation becomes hamburger menu
- Stats cards remain 2-column on mobile for readability
- Tables scroll horizontally with sticky first column
- Reduce padding by 50% on mobile (p-3 instead of p-6)