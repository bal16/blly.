import { Link } from '@tanstack/react-router';

export default function NotFound() {
  return (
    <section className="flex min-h-svh flex-col items-center justify-center px-6 text-center">
      <p className="text-sm text-muted-foreground">404</p>
      <h1 className="mt-2 text-2xl font-semibold text-foreground">
        This page doesn't exist.
      </h1>
      <p className="mt-2 max-w-[60ch] text-muted-foreground">
        The address may be mistyped, or the page hasn't been built yet.
      </p>
      <Link
        to="/"
        className="mt-6 rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground transition hover:bg-accent"
      >
        Back to home
      </Link>
    </section>
  );
}
