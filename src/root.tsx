import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";
import "./index.css"; // Your global styles

// The Layout function prevents the Navbar from re-mounting 
// when you switch pages (smooth navigation)
export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function Root() {
  return <Outlet />; // This is where HomePage, AboutPage, etc. render
}