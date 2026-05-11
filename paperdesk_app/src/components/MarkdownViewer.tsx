'use client'

import React from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeHighlight from 'rehype-highlight'
import type { Components } from 'react-markdown'

type Props = { content: string; slug?: string }

function resolveImageSrc(src: string, slug: string): string {
  if (src.startsWith('figures/')) {
    return `/api/papers/${slug}/figures/${src.slice('figures/'.length)}`
  }
  if (src.includes('/figures/')) {
    const afterFigures = src.split('/figures/').pop() ?? ''
    const segments = afterFigures.split('/')
    const figSlug = segments.length > 1 ? segments.slice(0, -1).join('/') : slug
    const filename = segments[segments.length - 1]
    return `/api/papers/${figSlug}/figures/${filename}`
  }
  return src
}

export default function MarkdownViewer({ content, slug }: Props) {
  const components: Components = slug
    ? {
        // Prevent <p><figure> invalid nesting (HTML spec violation) that causes
        // React hydration mismatch and broken image rendering.
        // node is hast Element, so images appear as { type:'element', tagName:'img' }
        p({ node, children }) {
          type HastChild = { type: string; tagName?: string; value?: string }
          const significant = (node?.children as HastChild[] | undefined)?.filter(
            c => !(c.type === 'text' && c.value?.trim() === '')
          ) ?? []
          const onlyImages =
            significant.length > 0 &&
            significant.every(c => c.type === 'element' && c.tagName === 'img')
          if (onlyImages) return <>{children}</>
          return <p>{children}</p>
        },
        img({ src, alt }) {
          const resolvedSrc = src && typeof src === 'string' ? resolveImageSrc(src, slug) : src
          return (
            <figure className="md-figure">
              <img src={resolvedSrc} alt={alt ?? ''} loading="lazy" />
              {alt && <figcaption>{alt}</figcaption>}
            </figure>
          )
        },
      }
    : {}

  return (
    <div className="md-body">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight]}
        components={components}
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}
