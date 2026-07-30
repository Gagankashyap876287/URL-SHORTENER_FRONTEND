# URL Shortener Frontend

A React + Vite frontend for a URL shortener application. Enter a long URL, generate a short link, and view analytics for your shortened links.

## Features

- Create short URLs from long links
- Show a list of generated URLs
- Display click analytics and link status
- Edit or delete saved URLs
- Responsive UI built with React

## Prerequisites

- Node.js 18 or newer
- npm 9 or newer (or pnpm/yarn if preferred)

## Getting Started

1. Open a terminal in the project folder:

   ```bash
   cd c:/Users/HP/url-frontend/url-shortener-frontend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open the app in your browser:

   ```text
   http://localhost:5173
   ```

## Available Scripts

- `npm run dev` - Start the development server with hot module replacement.
- `npm run build` - Build the production-ready app into the `dist` folder.
- `npm run preview` - Preview the production build locally.
- `npm test` - Run the unit test suite with Vitest.

## Testing

This project uses Vitest with React Testing Library for unit tests.

### Run tests locally

```bash
npm test
```

### CI workflow

GitHub Actions is configured to run the unit test suite automatically on pushes and pull requests.
The workflow lives in `.github/workflows/ci.yml`.

## Project Structure

- `src/` - React source files
- `src/components/` - UI components
- `src/hooks/` - custom React hooks
- `src/services/` - API request helpers
- `public/` - static assets

## Add Screenshots

You can add screenshots below to show the app UI. Use Markdown image syntax and place screenshot files inside the `public/` folder or another assets location.

Example:

```markdown
![Homepage screenshot](public/screenshots/homepage.png)
![Analytics panel](public/screenshots/analytics.png)
```

## Notes

- If your app depends on a backend API, make sure the backend is running and configured with the correct API URL.
- Update any environment variables or API endpoints before building for production.

## License

This project is available under the terms of your choice.
