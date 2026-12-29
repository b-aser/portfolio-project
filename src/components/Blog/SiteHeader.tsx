'use client'

import Link from 'next/link'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import { ArrowLeftIcon } from '@phosphor-icons/react'
import { ModeToggle } from '@/components/Blog/mode-toggle'
import { Input } from '../ui/input'

export function SiteHeader() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const urlQuery = pathname === '/blog' ? (searchParams.get('q') ?? '') : ''
  const [query, setQuery] = useState(urlQuery)

  useEffect(() => {
    if (pathname === '/blog') {
      setQuery(searchParams.get('q') ?? '')
    }
  }, [pathname, searchParams])

  useEffect(() => {
    if (pathname !== '/blog') return

    const params = new URLSearchParams(searchParams.toString())
    if (query.trim()) params.set('q', query.trim())
    else params.delete('q')

    const next = params.toString()
    if (next === searchParams.toString()) return
    router.replace(next ? `/blog?${next}` : '/blog', { scroll: false })
  }, [query, pathname, router, searchParams])

  const handleSubmit = () => {
    if (pathname === '/blog') return

    const params = new URLSearchParams()
    if (query.trim()) params.set('q', query.trim())
    const next = params.toString()
    router.push(next ? `/blog?${next}` : '/blog')
  }

  return (
    <header className="border-b border-border">
      <div className="mx-auto max-w-3xl px-4 py-4 sm:px-6 sm:py-6">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <Link
              href="/"
              aria-label="Back to portfolio"
              className="-ml-2 inline-flex size-9 shrink-0 items-center justify-center rounded-md text-zinc-600 transition-colors hover:bg-accent hover:text-foreground dark:text-zinc-400"
            >
              <ArrowLeftIcon className="h-4 w-4" />
            </Link>
            <Link
              href="/blog"
              className="truncate text-base font-semibold tracking-tight sm:text-lg"
            >
              Aser&apos;s Blog
            </Link>
          </div>

          <nav className="flex shrink-0 items-center gap-2 text-sm text-zinc-600 sm:gap-4 dark:text-zinc-400">
            <Input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter') handleSubmit()
              }}
              placeholder="Title, author, date, or tag…"
              className="hidden w-52 text-sm sm:block"
              aria-label="Search posts"
            />
            <Link
              href="/blog"
              className="inline-flex h-9 items-center rounded-md px-2 whitespace-nowrap transition-colors hover:bg-accent hover:text-foreground"
            >
              Posts
            </Link>
            <ModeToggle />
          </nav>
        </div>

        <div className="mt-3 sm:hidden">
          <Input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') handleSubmit()
            }}
            placeholder="Search title, author, date, or tag…"
            className="h-10 w-full text-base"
            aria-label="Search posts"
          />
        </div>
      </div>
    </header>
  )
}

export function SiteHeaderFallback() {
  return (
    <header className="border-b border-border">
      <div className="mx-auto max-w-3xl px-4 py-4 sm:px-6 sm:py-6">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <Link
              href="/"
              aria-label="Back to portfolio"
              className="-ml-2 inline-flex size-9 shrink-0 items-center justify-center rounded-md text-zinc-600 transition-colors hover:bg-accent hover:text-foreground dark:text-zinc-400"
            >
              <ArrowLeftIcon className="h-4 w-4" />
            </Link>
            <Link
              href="/blog"
              className="truncate text-base font-semibold tracking-tight sm:text-lg"
            >
              Aser&apos;s Blog
            </Link>
          </div>
          <nav className="flex shrink-0 items-center gap-2 text-sm text-zinc-600 sm:gap-4 dark:text-zinc-400">
            <div className="hidden h-8 w-52 rounded-lg border border-input sm:block" />
            <Link
              href="/blog"
              className="inline-flex h-9 items-center rounded-md px-2 whitespace-nowrap transition-colors hover:bg-accent hover:text-foreground"
            >
              Posts
            </Link>
            <ModeToggle />
          </nav>
        </div>
        <div className="mt-3 sm:hidden">
          <div className="h-10 w-full rounded-lg border border-input" />
        </div>
      </div>
    </header>
  )
}
