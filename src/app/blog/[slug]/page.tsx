import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { CommentForm } from '@/components/Blog/CommentForm'
import { CommentList } from '@/components/Blog/CommentList'
import { PostActionBar } from '@/components/Blog/PostActionBar'
import { RichText } from '@/components/Blog/RichText'
import { getApprovedCommentsForPost, getPostBySlug } from '@/lib/posts'
import {
  formatRelativeDate,
  wasUpdatedAfterPublish,
} from '@/lib/format-relative-date'
import { buildArticleSpeechText } from '@/lib/article-speech'
import {
  extractTextFromRichText,
  formatReadingTime,
  getReadingTimeMinutes,
} from '@/lib/reading-time'
import type { Media } from '@payload-types'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'

type Props = {
  params: Promise<{ slug: string }>
}

function isMedia(value: unknown): value is Media {
  return typeof value === 'object' && value !== null && 'url' in value
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) return { title: 'Not found' }
  return {
    title: post.title,
    description: post.excerpt ?? undefined,
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) notFound()

  const comments = await getApprovedCommentsForPost(post.id)
  const image = isMedia(post.featuredImage) ? post.featuredImage : null
  const date = formatRelativeDate(post.publishedAt)
  const updatedAt = formatRelativeDate(post.updatedAt)
  const showUpdated = wasUpdatedAfterPublish(post.publishedAt, post.updatedAt)
  const author = post.authors?.[0]
  const authorAvatar =
    author && typeof author === 'object' && 'avatar' in author && isMedia(author.avatar)
      ? author.avatar
      : null
  const articleBodyText = extractTextFromRichText(post.content)
  const readingTime = formatReadingTime(
    getReadingTimeMinutes(post.title, post.excerpt, articleBodyText),
  )
  const articleSpeechText = buildArticleSpeechText(
    post.title,
    typeof author === 'object' && author?.name ? `By ${author.name}` : null,
    post.excerpt,
    articleBodyText,
  )

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-6 sm:px-6 sm:py-10">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1 py-1 text-sm text-zinc-500 transition-colors hover:text-zinc-800 dark:hover:text-zinc-300"
        >
          ← All posts
        </Link>

        <article className="mt-5 sm:mt-8">
          <h1 className="my-2 break-words font-serif text-2xl font-semibold leading-tight tracking-tight sm:text-4xl">
            {post.title}
          </h1>
          {post.excerpt && (
            <p className="text-base leading-relaxed italic text-muted-foreground sm:text-lg">
              {post.excerpt}
            </p>
          )}

          <div className="my-3 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-xs text-muted-foreground sm:text-sm">
            {authorAvatar?.url && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={authorAvatar.url}
                alt={typeof author === 'object' && author?.name ? author.name : 'Author'}
                className="h-8 w-8 rounded-full object-cover sm:h-10 sm:w-10"
              />
            )}
            {typeof author === 'object' && author?.name && (
              <span className="font-medium text-foreground">{author.name}</span>
            )}
            <span aria-hidden>·</span>
            <span >{readingTime}</span>
            {date && (
              <>
                <span aria-hidden>·</span>
                <time dateTime={post.publishedAt ?? undefined}>{date}</time>
              </>
            )}

            {showUpdated && updatedAt && (
              <>
                <span aria-hidden>·</span>
                <time dateTime={post.updatedAt ?? undefined}>Updated {updatedAt}</time>
              </>
            )}
          </div>

          <PostActionBar
            postId={post.id}
            postSlug={post.slug}
            likeCount={post.likes ?? 0}
            commentCount={comments.length}
            postTitle={post.title}
            articleSpeechText={articleSpeechText}
          />

          
          {image?.url && (
            <div className="mt-6 aspect-[16/9] overflow-hidden rounded-lg bg-zinc-100 sm:mt-8 sm:aspect-[2/1] dark:bg-zinc-900">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image.url}
                alt={image.alt ?? post.title}
                className="h-full w-full object-cover"
              />
            </div>
          )}
          <div className="mt-8 min-w-0 font-sans sm:mt-10">
            <RichText data={post.content as SerializedEditorState} />
          </div>
        </article>

        <section
          id="comments"
          className="mt-12 scroll-mt-4 border-t border-border pt-8 sm:mt-16 sm:scroll-mt-8 sm:pt-12"
        >
          <h2 className="text-xl font-semibold">
            Comments {comments.length > 0 && `(${comments.length})`}
          </h2>

          <CommentList
            comments={comments.map((c) => ({
              id: c.id,
              authorName: c.authorName,
              body: c.body,
            }))}
            postSlug={post.slug}
          />

          <div className="mt-10">
            <h3 className="text-lg font-medium">Leave a comment</h3>
            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              You can delete your own comments from this browser after posting.
            </p>
            <div className="mt-6">
              <CommentForm postId={post.id} postSlug={post.slug} />
            </div>
          </div>
        </section>
    </main>
  )
}
