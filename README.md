# Cafe Finder ☕️🍵

A beautiful React + Vite web app to discover and save the best cafes near you, powered by the Google Places API.

## Features

- Find nearby cafes and restaurants using your location
- Save your favorite places with a heart icon
- Instantly get directions to any cafe via Google Maps
- View your saved places with a single click
- Modern, premium UI with responsive design

## Tech Stack

- React 19
- Vite
- Google Places API
- CSS (custom, responsive)

## How It Works

1. Click **Find Cafes Near Me** to discover cafes nearby.
2. Save your favorites by clicking the heart icon on any card.
3. Click the navigation arrow to open Google Maps directions.
4. View all your saved places by clicking **Saved Places**.

## Screenshots

![Homepage](src/assets/Cafe-Finder.png)

## Setup

1. Clone the repo
2. Add your Google Maps API key to `.env` as `VITE_GOOGLE_MAPS_API_KEY`
3. Run `npm install` and `npm run dev`

## License

MIT

---

Made with ❤️ for cafe lovers!

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
