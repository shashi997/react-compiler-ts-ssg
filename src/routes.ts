// src/routes.ts
import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  // index() defines the "/" route
  index("pages/HomePage.tsx"), 
  
  // route(path, file) defines other routes
  route("test", "pages/TestPage.tsx"),
  route("about", "pages/AboutPage.tsx"),
  route("dashboard", "pages/DashboardPage.tsx"),
] satisfies RouteConfig;