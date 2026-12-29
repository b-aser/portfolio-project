import Link from "next/link";

export default function BlogNotFound() {
  return (
    <main className="mx-auto flex max-w-3xl flex-1 flex-col items-center justify-center gap-4 px-6 py-24 text-center">
      <p className="text-sm font-medium text-muted-foreground">404</p>
      <h1 className="font-serif text-3xl font-semibold tracking-tight">
        Post not found
      </h1>
      <p className="text-sm text-muted-foreground">
        The post you&apos;re looking for doesn&apos;t exist or may have been removed.
      </p>
      <Link
        href="/blog"
        className="mt-2 rounded-md border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-accent"
      >
        ← All posts
      </Link>
    </main>
  );
}
