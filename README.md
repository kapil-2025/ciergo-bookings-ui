# Ciergo · Finance › Bookings

Five screens from the Ciergo Figma file ("Finance – Bookings"), built in **React + TypeScript** on **Next.js (App Router)**.
No UI kits or Figma-to-code plugins. Everything is laid out with hand-written CSS Modules. Icons are inline SVG components that use the vector paths from the design.

**Live:** https://ciergo-bookings-ui.vercel.app/bookings

| Route | Figma frame |
| --- | --- |
| `/bookings` | Finance – Bookings |
| `/bookings/select` | Finance – Bookings select |
| `/bookings/selected` | Finance – Bookings selected |
| `/bookings/pay-in` | Finance – Bookings (PayIn) |
| `/bookings/pay-out` | Finance – Bookings (PayOut) |

All screens are built for a **1920 × 1080** viewport.

## Running locally

```bash
npm install
npm run dev        # http://localhost:3000/bookings
npm run build && npm start
```

## Structure

```
app/
  layout.tsx            fonts (Poppins + Roboto via next/font) and global CSS
  bookings/…/page.tsx   one route per frame; each renders <BookingsScreen> with a mode
components/
  layout/               AppShell, Sidebar, TopBar
  bookings/             BookingsScreen (state + routing), SummaryBar, StatCard, BookingsToolbar,
                        FiltersCard, BookingsCard, BookingsTable, Pagination
  payments/             SidePanel (shared drawer), PayInPanel, PayOutPanel, FormParts
  ui/                   Button, Checkbox, Toggle, RadioGroup, Tabs, Menu, SelectField,
                        DateRangeInput, StatusBadge, OwnerAvatar
  icons.tsx             SVG icons (paths from the design, coloured with currentColor)
data/bookings.ts        mock bookings + summary values
```

### Reusable pieces

- **Sidebar** and **TopBar**: shared by all five routes through `AppShell`.
- **Button**: variants `outline`, `primary`, `accent` (blue "See all Currencies"), `icon`.
- **Inputs**: `DateRangeInput`, `SelectField` (custom listbox), search input, and the amount, date and text fields in `FormParts`.
- **BookingsTable**: one component for both the normal and the selection mode.
- **SidePanel**: the drawer (backdrop, header with the booking chip, scroll area, footer) is shared. `PayInPanel` and `PayOutPanel` only supply their own form content.

### Interactions

- **More Actions** opens a menu: *Select bookings* goes to `/bookings/select`; *Record Pay In* and *Record Pay Out* open the panels.
- **Selection mode:** row checkboxes, the header checkbox and **Select all / Deselect all** all toggle selection. *Cancel* returns to `/bookings`. `/bookings/selected` starts with every row selected.
- **Row actions:** the **₹** button opens Pay In for that booking. The **⋯** menu opens Pay In or Pay Out.
- **Panels** close from the ✕, a click on the backdrop, the `Esc` key, or *Save Details*.
- Tabs, the *Show Incomplete Bookings* toggle, the dropdowns, the date inputs (they switch to a native date picker on focus), the party-type radios, the payment-type pills, the checkboxes, the notes toolbar, the file picker, pagination and the sidebar collapse all respond to input.

## Assumptions

- **Different states, not different data.** In the default frame, `OS-ABC13` is *Paid* and highlighted yellow. In the selection frames the same row is *Partially Paid* with no highlight. I treated the default frame as "a payment was just recorded for this booking": its status shows *Paid* and the row is highlighted as recently updated.
- **Small frame-to-frame differences are kept.** The selection frames have no `Ctrl` key hint in the command search and no filter icon on *Payment Status*. These are reproduced through props, not separate components.
- **Backend actions are not wired up.** Save and Export are not connected to an API. The mock data lives in `data/bookings.ts`.
- **Fonts.** The design uses Poppins (400/500/600, italic 500). The file-upload helper text uses Roboto, so it is loaded only for that text.

## One trade-off

I chose **exact fixed values** (column widths, a few fixed pill and button widths, fractional offsets) over a fully fluid layout. This matches the 1920 × 1080 frames closely, because browser text metrics differ from Figma's by fractions of a pixel. The cost is that the layout is tuned for 1920 px and is not responsive below that. With a real design system I would move these numbers into tokens and use fluid grids at the other breakpoints.

## With more time

- Responsive behaviour for smaller screens, and a collapsed sidebar that matches a real design.
- Real data flow: React Query or server actions for bookings, URL-synced filters, sorting and pagination.
- Form validation for the payment panels (required fields, amount format) with react-hook-form + zod.
- Visual regression tests (Playwright screenshots diffed against the Figma exports) and unit tests for selection logic.
- A focus trap and better keyboard navigation for the menus and the drawer.
