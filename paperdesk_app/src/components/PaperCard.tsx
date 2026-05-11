'use client'

import Link from 'next/link'
import type { PaperMeta } from '@/lib/papers'
import type { TagsMap } from '@/lib/tags'

const MODE_COLORS: Record<string, string> = {
  A: '#b54a2b',
  B: '#3b6e8a',
  C: '#5a7a3a',
  D: '#7a5a8a',
}

export default function PaperCard({ paper, tagsMap }: { paper: PaperMeta; tagsMap: TagsMap }) {
  const color = MODE_COLORS[paper.modeCode] ?? 'var(--muted)'

  return (
    <Link href={`/papers/${paper.slug}`} style={{ display: 'block', height: '100%' }}>
      <div
        style={{
          background: 'var(--card)',
          border: '1px solid var(--rule)',
          borderRadius: 12,
          padding: '20px 22px 18px',
          cursor: 'pointer',
          transition: 'border-color .15s, box-shadow .15s',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
        onMouseEnter={e => {
          const el = e.currentTarget as HTMLDivElement
          el.style.borderColor = 'var(--rule-strong)'
          el.style.boxShadow = '0 2px 12px rgba(28,24,20,.08)'
        }}
        onMouseLeave={e => {
          const el = e.currentTarget as HTMLDivElement
          el.style.borderColor = 'var(--rule)'
          el.style.boxShadow = 'none'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span className="mono" style={{ color, fontWeight: 500, fontSize: 12 }}>
            {paper.modeCode || '·'}
          </span>
          {paper.year && (
            <span className="mono" style={{ color: 'var(--muted)' }}>
              {paper.year}
            </span>
          )}
        </div>

        <h3
          style={{
            fontFamily: 'var(--serif)',
            fontStyle: 'italic',
            fontWeight: 400,
            fontSize: 15,
            lineHeight: 1.35,
            margin: 0,
            color: 'var(--ink)',
            flex: 1,
          }}
        >
          {paper.title}
        </h3>

        <p
          style={{
            fontSize: 12,
            color: 'var(--ink-2)',
            margin: 0,
            lineHeight: 1.5,
            overflow: 'hidden',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
          }}
        >
          {paper.previewText}
        </p>

        {paper.tags.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
            {paper.tags.map(tag => {
              const def = tagsMap[tag]
              if (!def) return null
              return (
                <span
                  key={tag}
                  style={{
                    fontSize: 10,
                    background: `${def.color}15`,
                    color: def.color,
                    padding: '2px 7px',
                    borderRadius: 3,
                    fontFamily: 'var(--mono)',
                  }}
                >
                  {tag}
                </span>
              )
            })}
          </div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 2 }}>
          <span
            style={{
              fontSize: 10.5,
              background: `${color}18`,
              color,
              padding: '3px 8px',
              borderRadius: 4,
              fontFamily: 'var(--mono)',
            }}
          >
            {paper.mode}
          </span>
          {paper.date && (
            <span className="mono" style={{ color: 'var(--muted)' }}>
              {paper.date.slice(0, 10)}
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}
