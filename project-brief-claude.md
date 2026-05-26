# Mario Riera Ironman Landing Page

## Project Overview

This is a frontend-first landing page for Mario Riera, a 2003 athlete from Barcelona, Spain, preparing for the Ironman in Agadir in 5 months. The site should present Mario's journey, training progress, and upcoming race countdown in an engaging and privacy-conscious way.

## Primary Goals

- Build a clean landing page that introduces Mario and his Ironman preparation.
- Display an interactive timeline showing:
  - Days remaining until the Ironman event.
  - Current training progress relative to the preparation plan.
- Connect to Mario's Strava account for live training statistics.
- Preserve athlete privacy by omitting training locations and sensitive route data.
- Provide an appealing frontend foundation for future funding / sponsorship features.

## Core Features

1. **Hero Section**
   - Name, origin, event, and countdown.
   - Brief introduction: Mario, Barcelona, Ironman Agadir.
   - Visual focus on training determination.

2. **Interactive Timeline / Progress Tracker**
   - Days remaining until the Ironman.
   - Progress bar or milestone chart for a 25-day training plan.
   - Ability to update progress dynamically as training advances.

3. **Strava Stats Section**
   - Live training statistics from Strava.
   - Only show aggregate metrics such as distance, duration, pace, calories, elevation gain, and workout type.
   - Exclude GPS maps, specific location details, and routes.

4. **Training Plan Summary**
   - Use the provided 25-day training plan sheet as a basis.
   - Display a simplified schedule with main training themes (swim, bike, run, recovery).
   - Highlight completed days vs remaining days.

5. **Nutrition Plan Preview**
   - Use the provided nutrition plan sheet for context.
   - Show a clean, inspirational nutrition section with goals: hydration, energy, recovery.
   - Keep it supportive and high-level, not a deep meal plan breakdown.

6. **Callout for Future Funding**
   - Placeholder section for future supporter / sponsor functionality.
   - Messaging around supporting Mario’s Ironman journey.

## Design Direction

- Modern, sporty aesthetic with Barcelona and triathlon-inspired colors.
- Use strong typography, clean cards, and subtle motion for timeline progress.
- Prioritize readability and emotional storytelling.
- Mobile-first responsive design.

## Technical Direction

### Recommended Frontend Stack
- HTML + CSS + modern JavaScript (Vanilla or lightweight framework).
- Consider React or Svelte if the interactive timeline and Strava feed need richer state management.
- Use a component-based approach for the timeline, stats cards, and hero section.

### Data / Integration Notes
- Strava integration should use the Strava API (OAuth flow) for live workout data.
- Only use aggregated statistics in the UI.
- Avoid showing maps or route-specific data.
- If live Strava connection is not available immediately, use mocked data or JSON fixtures to design the frontend.

### Privacy & Data Handling
- Never display locations, map images, GPX tracks, or street-level data.
- Show only workout totals and performance metrics.
- If using Strava summaries, keep them generic and athlete-focused.

## Project Scope for the First Phase

1. Create the landing page layout and responsive styling.
2. Build the countdown and interactive training timeline.
3. Add a Strava stats section with placeholder data.
4. Incorporate training plan and nutrition plan context.
5. Prepare the page for future funding / donation sections.

## Next Steps for Claude

- Start by creating the initial project structure and landing page design.
- Build the hero, countdown, timeline, and stats sections first.
- Use placeholder/mock data for Strava if the real account connection is not ready.
- Once the Excel sheets are available, extract the main training and nutrition highlights.
- Keep the implementation simple and polished; focus on frontend UX.

## Notes for Mario’s Story

- Mario Riera, born 2003, Barcelona.
- Training for Ironman Agadir in 5 months.
- Site should feel personal, aspirational, and supportive.
- Emphasize progress, consistency, and the path toward race day.

---

> This brief is intended to guide the first frontend build and keep the focus on progress, privacy, and future supporter engagement.
