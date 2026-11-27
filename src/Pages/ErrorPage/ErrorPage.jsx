import { isRouteErrorResponse, Link, useRouteError } from "react-router";

export default function ErrorPage() {
  const error = useRouteError();
  const status = isRouteErrorResponse(error) ? error.status : undefined;
  const isNotFound = error === undefined || status === 404;

  return (
    <main className="app-container" role="main">
      <h1 data-aos="fade-up" data-aos-duration="550">{isNotFound ? "Page not found" : "Something went wrong"}</h1>
      <p data-aos="fade-up" data-aos-duration="550" data-aos-delay="50">{isNotFound ? "The requested page could not be found." : "Please try again."}</p>
      <Link to="/">Return home</Link>
    </main>
  );
}
