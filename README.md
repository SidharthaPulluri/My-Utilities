# Sidhartha Utilities

A multi-tool web hub with responsive utility apps, deployed on Vercel.

## Live App

- Home: https://sidhartha-utilities.vercel.app
- Gym Timer: https://sidhartha-utilities.vercel.app/gym-timer
- Random Number Generator: https://sidhartha-utilities.vercel.app/random-number
- Todo: https://sidhartha-utilities.vercel.app/todo

## Included Utilities

1. Gym Interval Timer
- Dual-phase workout timer (activity/rest)
- Configurable cycles and durations
- Mobile-friendly responsive UI

2. Random Number Generator
- Inclusive min/max random integer generation
- Auto-roll mode support
- Input validation and clean visual feedback

3. Todo Project
- Integrated from the current Todo source under `todo/todo-fullstack/client`
- Frontend is built and published under `/todo-app/`
- API calls are served through a Vercel function endpoint (`/api/todos`)

## Project Structure

- `index.html`: Utilities landing page
- `Gym_timer.html`: Gym timer utility page
- `Randomnum_Generator.html`: Random number utility page
- `todo/`: Main Todo source folder (keep this)
- `scripts/`: Build and shared backend logic
  - `prepare-todo-build.mjs`: Copies built Todo client output into `todo-app/`
  - `todos.js`: Main Todo API handler logic
- `api/`: Vercel function entry points
  - `todos.js`: Thin bridge that exports handler from `scripts/todos.js`
- `vercel.json`: Redirects/rewrites and deployment behavior

Note: `todo-app/` is generated build output and is ignored by Git.

## Local Development

### Static pages
Open these files directly in a browser:
- `index.html`
- `Gym_timer.html`
- `Randomnum_Generator.html`

### Todo source app (client)
From project root:

```bash
npm --prefix ./todo/todo-fullstack/client install
npm --prefix ./todo/todo-fullstack/client run dev
```

## Build and Deploy Flow

From project root:

```bash
npm run build
```

This will:
1. Install Todo client dependencies
2. Build Todo client
3. Generate `todo-app/` from Todo build output

Deploy with Vercel:

```bash
vercel --prod --yes
```

## Why `api/` Still Exists

Vercel serverless routes are discovered under `api/`. To keep the repository clean, business logic is in `scripts/todos.js`, while `api/todos.js` is only a minimal entrypoint.

## Tech Stack

- HTML/CSS/JavaScript
- React + Vite (Todo client)
- Vercel (hosting + serverless function routing)

## Maintainer

Sidhartha Utilities by VySri Services.
