import Link from 'next/link'
import { getAuthorNames } from '@/lib/blog-list'
import { formatRelativeDate } from '@/lib/format-relative-date'
import type { PostListItem } from '@/lib/posts'
import type { Media } from '@payload-types'

function isMedia(value: unknown): value is Media {
  return typeof value === 'object' && value !== null && 'url' in value
}

type Props = {
  post: PostListItem
  showMeta?: boolean
  variant?: 'featured' | 'grid'
}

export function PostCard({ post, showMeta = false, variant = 'featured' }: Props) {
  const date = formatRelativeDate(post.publishedAt)
  const image = isMedia(post.featuredImage) ? post.featuredImage : null
  const authors = getAuthorNames(post)
  const isFeatured = variant === 'featured'
  const tags =
    showMeta && post.tags
      ? post.tags
          .split(',')
          .map((tag) => tag.trim())
          .filter(Boolean)
      : []

  return (
    <article
      className={
        isFeatured
          ? 'group border-b border-zinc-200 pb-8 sm:pb-10 dark:border-zinc-800'
          : 'group flex h-full flex-col'
      }
    >
      {image?.url && (
        <Link
          href={`/blog/${post.slug}`}
          className={
            isFeatured
              ? 'mb-4 block aspect-[16/9] overflow-hidden rounded-lg bg-zinc-100 sm:mb-5 sm:aspect-[2/1] dark:bg-zinc-900'
              : 'mb-3 block aspect-[16/10] overflow-hidden rounded-lg bg-zinc-100 sm:mb-4 dark:bg-zinc-900'
          }
          aria-label={post.title}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image.url}
            alt={image.alt ?? post.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </Link>
      )}
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-500 sm:text-sm dark:text-zinc-400">
        {showMeta && authors.length > 0 && (
          <span className="font-medium text-zinc-700 dark:text-zinc-300">
            {authors.join(', ')}
          </span>
        )}
        {showMeta && authors.length > 0 && date && <span aria-hidden>·</span>}
        {date && (
          <time dateTime={post.publishedAt ?? undefined}>{date}</time>
        )}
      </div>
      {tags.length > 0 && (
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
      <h2
        className={
          isFeatured
            ? 'mt-2.5 text-xl font-semibold leading-snug tracking-tight sm:text-2xl'
            : 'mt-2.5 text-lg font-semibold leading-snug tracking-tight'
        }
      >
        <Link
          href={`/blog/${post.slug}`}
          className="text-zinc-900 hover:text-zinc-600 dark:text-zinc-50 dark:hover:text-zinc-300"
        >
          {post.title}
        </Link>
      </h2>
      {post.excerpt && (
        <p
          className={
            isFeatured
              ? 'mt-2.5 text-sm leading-relaxed text-zinc-600 sm:mt-3 sm:text-base dark:text-zinc-400'
              : 'mt-2 line-clamp-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400'
          }
        >
          {post.excerpt}
        </p>
      )}
      <Link
        href={`/blog/${post.slug}`}
        className={
          isFeatured
            ? 'mt-4 inline-flex items-center py-1 text-sm font-medium text-zinc-900 underline-offset-4 hover:underline dark:text-zinc-100'
            : 'mt-auto inline-flex items-center pt-4 pb-1 text-sm font-medium text-zinc-900 underline-offset-4 hover:underline dark:text-zinc-100'
        }
      >
        Read more →
      </Link>
    </article>
  )
}
