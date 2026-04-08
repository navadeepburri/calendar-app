# Interactive Wall Calendar

A Next.js 16 wall calendar that recreates the original single-file HTML design in a component-based app-router setup.

## Setup

This project is already bootstrapped with `create-next-app` and uses:

- Next.js 16 App Router
- React 19
- Tailwind CSS v4 imported globally
- A client component at `components/WallCalendar.jsx`
- Scoped styles in `components/WallCalendar.module.css`

Run it locally with:

```bash
npm run dev
```

## Structure

- `app/page.tsx` renders the calendar
- `components/WallCalendar.jsx` contains the interactive calendar logic
- `components/WallCalendar.module.css` keeps the visual treatment close to the original HTML/CSS
- `components/holidayMap.json` provides static holiday markers

## Key Implementation Decisions

### Date range state

The calendar uses a two-click model:

1. First click sets `rangeStart`
2. Second click sets `rangeEnd`
3. A third click resets the selection flow and starts a brand-new range

If the user clicks an earlier end date than the start date, the range is normalized before rendering and note-key generation.

### Notes persistence

Notes are stored in `localStorage` under the `wall_calendar_notes` object.

- Month-level notes use `YYYY-MM`
- Completed range notes use `YYYY-MM-DD_YYYY-MM-DD`

That means a plain month note can coexist with a note for a specific selected date range.

### Hero images

The hero image uses Unsplash Source with one seasonal keyword set per month:

```txt
https://source.unsplash.com/featured/?keyword
```

The component builds a month-specific URL from the current month name plus a matching seasonal theme string. If the remote image fails, the calendar falls back to the gradient hero background.

### Responsive layout

The layout preserves the original split-card design on larger screens, then collapses naturally on smaller widths.

The notes and grid section uses CSS Grid with:

```css
grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
```

This gives the desktop-to-mobile transition without maintaining separate layout codepaths.

## Bonus Features Included

- Animated page-flip transition between months using CSS `perspective` and `rotateY`
- Today highlight with a dot indicator
- Holiday markers driven by a static JSON map
- Print stylesheet for a cleaner hard-copy version
- Hover preview while selecting a range
- Range-specific notes when a full selection is active

## Notes

The calendar is intentionally implemented as a client component because it relies on:

- React state and event handlers
- `localStorage`
- interactive date-range previews
- image fallback behavior in the browser
