# React 19: Compiler + Hybrid SSG/CSR Demo

[![Lighthouse Score](https://img.shields.io/badge/Lighthouse-100%2F100-brightgreen)](https://github.com/shashi997/react-compiler-ts-ssg)
> **Performance: 100** | **SEO: 100**

This repository is an reference for building modern React applications using the **React 19 Compiler** and **React Router 7 Framework Mode**. It demonstrates a hybrid rendering strategy: **SSG** (Static Site Generation) for marketing pages and **CSR** (Client-Side Rendering) for interactive dashboards.

## 📊 Performance Benchmark
![Lighthouse Score Screenshot](./public/screenshot.png)


## ✨ Key Features

- **React Compiler (Auto-Memoization):** Automatically optimizes re-renders without `useMemo` or `useCallback`.
- **Hybrid Routing:** - **SSG:** `/` and `/test` are pre-rendered to static HTML for instant load and SEO.
  - **CSR:** `/dashboard` and `/about` are handled as a dynamic Single Page App.
- **TypeScript:** Full type safety with auto-generated route types.
- **Vite Power:** Blazing fast development and optimized chunk-based production builds.

## 🛠️ Technical Stack

- **Framework:** React 19 (Beta/RC)
- **Router:** React Router v7 (Framework Mode)
- **Build Tool:** Vite 6
- **Compiler:** Babel-plugin-react-compiler
- **Runtime:** Node.js (for SSG pre-rendering)

## 📦 Project Structure

- `src/root.tsx`: The HTML shell and global layout.
- `src/routes.ts`: Centralized route configuration for code splitting.
- `react-router.config.ts`: Configures which paths are pre-rendered (SSG).
- `src/entry.server.tsx`: Handles the server-side rendering logic.
- `src/entry.client.tsx`: Handles client-side hydration.


## 🚀 Getting Started

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/shashi997/react-compiler-ts-ssg.git
    cd react-compiler-ts-ssg
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run in development mode:**
    ```bash
    npm run dev
    ```
    This will start the Vite development server. Open your browser to `http://localhost:5173` (or the port shown in your console).

4.  **Build & Pre-render:**
    ```bash
    npm run build
    ```
5.  **Preview Production Build:**
    ```bash
    npm run preview
    ```