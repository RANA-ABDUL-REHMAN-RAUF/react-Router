# React Router Project

This project is a modern web application built with React and Vite, showcasing client-side routing using `react-router-dom` and styling with Tailwind CSS.

## Features

- **React Router 6:** Demonstrates modern routing practices, including nested routes and layout structures.
- **Data Loaders:** Utilizes `loader` functions and the `useLoaderData` hook to fetch data (like GitHub API data) before rendering components (seen in `Github` and `About` components).
- **Responsive UI:** Styled completely with Tailwind CSS for a highly responsive, custom design.
- **Navigation:** Uses `NavLink` for active route highlights in the `Header`.

## Setup & Installation

To run this project locally:

1. **Clone the repository.**
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Start the development server:**
   ```bash
   npm run dev
   ```

## Project Structure

- `src/main.jsx`: Entry point and router configuration.
- `src/layout.jsx`: Defines the common page layout (Header, Outlet, Footer).
- `src/components/`: Contains all page components (`Home`, `About`, `Contact`, `Github`, `Header`, `Footer`).
