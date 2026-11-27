import { isRouteErrorResponse, Link, useRouteError } from "react-router";

export default function RouteErrorBoundary() {
  const error = useRouteError();
  const status = isRouteErrorResponse(error) ? error.status : undefined;

  return (
    <main className="app-container" role="main">
      <h1 data-aos="fade-up" data-aos-duration="550">{status ? `Request failed (${status})` : "Something went wrong"}</h1>
      <p data-aos="fade-up" data-aos-duration="550" data-aos-delay="50">The page could not be loaded.</p>
      <Link to="/">Return home</Link>
    </main>
  );
}
