import { Helmet } from '@dr.pogodin/react-helmet';
import { Link } from '../router';

/**
 * 404 Not Found page component
 *
 * Displays a user-friendly error page when a route is not found.
 * The layout (header/footer) is handled by RootLayout in App.tsx.
 */
export default function NotFoundPage() {
  return (
    <>
      <Helmet>
        <title>Page Not Found — Maison Elara</title>
        <meta name="description" content="The page you were looking for could not be found. Return to the Maison Elara homepage." />
        <meta name="robots" content="noindex" />
      </Helmet>
      <main
        id="main-content"
        tabIndex={-1}
        className="min-h-[70vh] flex items-center justify-center px-4"
        aria-labelledby="not-found-heading"
      >
        <div className="max-w-lg text-center space-y-8">
          <div className="space-y-4">
            <p
              className="text-8xl font-heading text-primary/30 leading-none select-none"
              aria-hidden="true"
            >
              404
            </p>
            <h1
              id="not-found-heading"
              className="text-2xl font-heading text-foreground"
            >
              Page not found
            </h1>
            <p className="text-foreground/65 leading-relaxed">
              Sorry, the page you're looking for doesn't exist or has been moved.
            </p>
          </div>

          <div className="flex justify-center gap-4 flex-wrap">
            <Link to="/">
              <button
                type="button"
                className="px-8 py-3 bg-primary text-white text-sm font-medium tracking-wide hover:bg-primary/90 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Go to homepage
              </button>
            </Link>
            <button
              type="button"
              className="px-8 py-3 border border-border text-foreground text-sm font-medium tracking-wide hover:bg-muted transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              onClick={() => window.history.back()}
            >
              Go back
            </button>
          </div>
        </div>
      </main>
    </>
  );
}
