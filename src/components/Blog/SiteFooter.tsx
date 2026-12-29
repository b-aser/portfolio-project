import { RssIcon } from 'lucide-react'
import Link from 'next/link'

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="mt-auto border-t border-border">
      <div className="mx-auto flex max-w-3xl flex-col items-start gap-4 px-4 py-6 sm:flex-row sm:items-end sm:justify-between sm:px-6 sm:py-8">
        <div className="flex flex-col gap-1.5">
          <Link
            href="/blog/"
            className="text-sm font-semibold tracking-tight hover:text-foreground"
          >
            Aser&apos;s Blog
          </Link>
          <p className="text-xs text-muted-foreground">
            Thoughts, notes, and writing.
          </p>
          <Link
            href="/blog/rss"
            className="inline-flex items-center gap-1.5 py-1 text-xs tracking-tight text-muted-foreground transition-colors hover:text-foreground"
          >
            <span>RSS Feed</span>
            <RssIcon className="size-3" />
          </Link>
        </div>
        <div className="text-left text-xs text-muted-foreground sm:text-right">
          © {year} Aser. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
