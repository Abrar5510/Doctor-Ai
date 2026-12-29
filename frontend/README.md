# Doctor AI Frontend

React frontend for the Doctor AI symptom search prototype.

## Tech Stack

- React 18 with Vite
- React Router for navigation
- Axios for API calls

## Setup

```bash
# Install dependencies
npm install

# Configure API URL (optional)
cp .env.example .env
# Edit VITE_API_URL if needed (default: http://localhost:8000)

# Start development server
npm run dev
# Runs at http://localhost:3000

# Build for production
npm run build
```

## Project Structure

- `src/App.jsx`: routes for `/`, `/diagnose` and `/dashboard`
- `src/components/`: one file per page or shared piece
- `src/services/api.js`: the API client
- `src/styles/index.css`: all styles, with light and dark colours at the top
