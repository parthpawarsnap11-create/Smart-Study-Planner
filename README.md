# Smart Study Planner

<a href="https://smart-study-planner-xi-seven.vercel.app"><img src="https://img.shields.io/badge/%E2%96%B6%20Live%20demo-smart--study--planner--xi--seven.vercel.app-3861fb?style=for-the-badge&logo=vercel&logoColor=white" alt="Live demo"></a>

**Try it live:** https://smart-study-planner-xi-seven.vercel.app


A study planner that helps students balance several subjects before exams: add subjects with exam dates and priorities, set daily study hours and break length, and generate a study schedule. Progress per subject is tracked on a dashboard, a weekly calendar and a progress page.

## Why

Students lose time deciding what to study next, and unplanned schedules lead to procrastination and last-minute cramming. The planner turns subjects, deadlines and available hours into a clear daily plan.

## Features

- Dashboard with total study hours, active subjects, average progress and upcoming exams
- Subjects with priority, exam date and hours studied vs target
- Schedule generator (daily study hours, break duration, start time)
- Weekly calendar and progress charts
- Light and dark theme

## Run locally

```bash
npm ci
npx vite        # dev server
npx vite build  # static build in dist/public
```

Built with React, TypeScript, Vite, Tailwind CSS and Radix UI. The planner runs entirely in the browser; the `server/` folder is the original Replit scaffold and is not needed for the demo.

*Parth N Pawar · student project*
