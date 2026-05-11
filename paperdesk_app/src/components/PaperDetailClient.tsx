'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import MarkdownViewer from './MarkdownViewer'
import type { PaperMeta } from '@/lib/papers'
import type { TagsMap } from '@/lib/tags'

type Props = {
  meta: PaperMeta
  content: string
  tagsMap: TagsMap
}

function resolveEmbedUrl(source: string): string {
  try {
    const url = new URL(source)
    if (url.hostname === 'arxiv.org' || url.hostname === 'www.arxiv.org') {
      const pdfPath = url.pathname.replace(/^\/abs\//, '/pdf/')
      return `https://arxiv.org${pdfPath}`
    }
  } catch {
    // not a valid URL, return as-is
  }
  return source
}

function TagEditor({
  slug,
  tags,
  tagsMap,
  onChange,
}: {
  slug: string
  tags: string[]
  tagsMap: TagsMap
  onChange: (tags: string[]) => void
}) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState<string[]>(tags)
  const [query, setQuery] = useState('')
  const [saving, setSaving] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (editing) inputRef.current?.focus()
  }, [editing])

  const suggestions = Object.entries(tagsMap).filter(([key]) =>
    !draft.includes(key) && key.includes(query)
  )

  function add(key: string) {
    setDraft(prev => [...prev, key])
    setQuery('')
    inputRef.current?.focus()
  }

  function remove(key: string) {
    setDraft(prev => prev.filter(k => k !== key))
  }

  async function save() {
    setSaving(true)
    await fetch(`/api/papers/${slug}/tags`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tags: draft }),
    })
    onChange(draft)
    setSaving(false)
    setEditing(false)
    setQuery('')
  }

  function cancel() {
    setDraft(tags)
    setEditing(false)
    setQuery('')
  }

  if (!editing) {
    return (
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, alignItems: 'center' }}>
        {tags.length === 0 && (
          <span style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--muted)' }}>태그 없음</span>
        )}
        {tags.map(key => {
          const def = tagsMap[key]
          if (!def) return null
          return (
            <span
              key={key}
              style={{
                fontSize: 11,
                background: `${def.color}15`,
                color: def.color,
                padding: '2px 8px',
                borderRadius: 4,
                fontFamily: 'var(--mono)',
              }}
            >
              {key}
            </span>
          )
        })}
        <button
          onClick={() => { setDraft(tags); setEditing(true) }}
          style={{
            fontFamily: 'var(--mono)',
            fontSize: 10,
            padding: '2px 7px',
            borderRadius: 4,
            border: '1px solid var(--rule)',
            background: 'transparent',
            color: 'var(--muted)',
            cursor: 'pointer',
          }}
        >
          편집
        </button>
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      {/* 현재 태그 chips */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, minHeight: 24 }}>
        {draft.length === 0 && (
          <span style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--muted)', alignSelf: 'center' }}>태그 없음</span>
        )}
        {draft.map(key => {
          const def = tagsMap[key]
          if (!def) return null
          return (
            <span
              key={key}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
                fontSize: 11,
                background: `${def.color}15`,
                color: def.color,
                padding: '2px 6px 2px 8px',
                borderRadius: 4,
                fontFamily: 'var(--mono)',
              }}
            >
              {key}
              <button
                onClick={() => remove(key)}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: def.color,
                  fontSize: 12,
                  lineHeight: 1,
                  padding: 0,
                  opacity: 0.7,
                }}
              >
                ×
              </button>
            </span>
          )
        })}
      </div>

      {/* 검색 입력 + 저장/취소 */}
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <div style={{ position: 'relative', width: 200 }}>
          <input
            ref={inputRef}
            value={query}
            onChange={e => setQuery(e.target.value)}
            onBlur={() => setTimeout(() => setQuery(''), 150)}
            placeholder="태그 검색..."
            style={{
              fontFamily: 'var(--mono)',
              fontSize: 11,
              padding: '5px 10px',
              borderRadius: 6,
              border: '1px solid var(--rule)',
              background: 'transparent',
              color: 'var(--ink)',
              outline: 'none',
              width: '100%',
              boxSizing: 'border-box',
            }}
          />
          {suggestions.length > 0 && (
            <div
              style={{
                position: 'absolute',
                top: 'calc(100% + 4px)',
                left: 0,
                width: '100%',
                background: 'var(--card)',
                border: '1px solid var(--rule)',
                borderRadius: 6,
                overflow: 'hidden',
                zIndex: 20,
                boxShadow: '0 4px 16px rgba(0,0,0,.1)',
              }}
            >
              {suggestions.map(([key, def]) => (
                <button
                  key={key}
                  onMouseDown={e => { e.preventDefault(); add(key) }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    width: '100%',
                    padding: '7px 12px',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    textAlign: 'left',
                    fontFamily: 'var(--mono)',
                    fontSize: 11,
                    color: 'var(--ink)',
                  }}
                  onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = 'var(--rule)' }}
                  onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = 'none' }}
                >
                  <span style={{ width: 8, height: 8, borderRadius: '50%', background: def.color, flexShrink: 0 }} />
                  {key}
                </button>
              ))}
            </div>
          )}
        </div>

        <button
          onClick={save}
          disabled={saving}
          style={{
            fontFamily: 'var(--mono)',
            fontSize: 10.5,
            padding: '3px 12px',
            borderRadius: 5,
            border: '1px solid #059669',
            background: 'transparent',
            color: '#059669',
            cursor: 'pointer',
            whiteSpace: 'nowrap',
          }}
        >
          {saving ? '저장 중...' : '저장'}
        </button>
        <button
          onClick={cancel}
          style={{
            fontFamily: 'var(--mono)',
            fontSize: 10.5,
            padding: '3px 12px',
            borderRadius: 5,
            border: '1px solid var(--rule)',
            background: 'transparent',
            color: 'var(--muted)',
            cursor: 'pointer',
            whiteSpace: 'nowrap',
          }}
        >
          취소
        </button>
      </div>
    </div>
  )
}

function MetaRow({ meta, tagsMap, onTagsChange }: { meta: PaperMeta; tagsMap: TagsMap; onTagsChange: (tags: string[]) => void }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div
        className="mono"
        style={{
          color: 'var(--muted)',
          display: 'flex',
          gap: 16,
          flexWrap: 'wrap',
          alignItems: 'center',
        }}
      >
        {meta.authors && <span>{meta.authors}</span>}
        {meta.year && <span>{meta.year}</span>}
        {meta.date && <span>{meta.date.slice(0, 10)}</span>}
        <span
          style={{
            color: 'var(--accent)',
            background: 'rgba(181,74,43,.08)',
            padding: '2px 8px',
            borderRadius: 4,
          }}
        >
          {meta.mode}
        </span>
        {meta.source && (
          <a
            href={meta.source}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'var(--muted)', textDecoration: 'underline', textUnderlineOffset: 3 }}
          >
            source ↗
          </a>
        )}
      </div>
      <TagEditor
        slug={meta.slug}
        tags={meta.tags}
        tagsMap={tagsMap}
        onChange={onTagsChange}
      />
    </div>
  )
}

function SplitToggleButton({
  active,
  disabled,
  onClick,
}: {
  active: boolean
  disabled: boolean
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      title={disabled ? 'source URL이 없어 원문을 불러올 수 없습니다' : active ? '단일 뷰로 전환' : '원문과 나란히 보기'}
      className="mono"
      style={{
        appearance: 'none',
        border: '1px solid var(--rule)',
        background: active ? 'var(--paper-2)' : 'transparent',
        color: disabled ? 'var(--rule-strong)' : active ? 'var(--ink)' : 'var(--muted)',
        padding: '3px 10px',
        borderRadius: 6,
        cursor: disabled ? 'not-allowed' : 'pointer',
        fontSize: 11,
        letterSpacing: '0.04em',
        display: 'flex',
        alignItems: 'center',
        gap: 5,
        transition: 'color .15s, border-color .15s, background .15s',
        flexShrink: 0,
      }}
    >
      <span style={{ fontSize: 13, lineHeight: 1 }}>{active ? '⊟' : '⊞'}</span>
      {active ? 'single' : 'split'}
    </button>
  )
}

export default function PaperDetailClient({ meta, content, tagsMap }: Props) {
  const [split, setSplit] = useState(false)
  const [currentTags, setCurrentTags] = useState(meta.tags)
  const embedUrl = meta.source ? resolveEmbedUrl(meta.source) : null

  const metaWithTags = { ...meta, tags: currentTags }

  if (split && embedUrl) {
    return (
      <div
        style={{
          display: 'flex',
          height: 'calc(100vh - 57px)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            flex: '0 0 50%',
            overflowY: 'auto',
            borderRight: '1px solid var(--rule)',
            padding: '36px 48px 80px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
            <Link href="/papers">
              <span className="mono" style={{ color: 'var(--muted)', fontSize: 11 }}>← papers</span>
            </Link>
            <SplitToggleButton active onClick={() => setSplit(false)} disabled={false} />
          </div>

          <div style={{ marginBottom: 32 }}>
            <h1
              style={{
                fontFamily: 'var(--serif)',
                fontStyle: 'italic',
                fontWeight: 400,
                fontSize: 28,
                lineHeight: 1.25,
                margin: '0 0 14px',
                color: 'var(--ink)',
              }}
            >
              {meta.title}
            </h1>
            <MetaRow meta={metaWithTags} tagsMap={tagsMap} onTagsChange={setCurrentTags} />
          </div>

          <hr style={{ border: 'none', borderTop: '1px solid var(--rule)', marginBottom: 36 }} />
          <MarkdownViewer content={content} slug={meta.slug} />
        </div>

        <div style={{ flex: '0 0 50%', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <div
            className="mono"
            style={{
              padding: '8px 20px',
              borderBottom: '1px solid var(--rule)',
              color: 'var(--muted)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexShrink: 0,
            }}
          >
            <span>원문</span>
            <a
              href={meta.source}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'var(--muted)', textDecoration: 'underline', textUnderlineOffset: 3 }}
            >
              새 탭에서 열기 ↗
            </a>
          </div>
          <iframe
            src={embedUrl}
            style={{ flex: 1, border: 'none', width: '100%' }}
            title="원문 논문"
          />
        </div>
      </div>
    )
  }

  return (
    <div style={{ padding: '44px 56px 80px', maxWidth: 780, margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link href="/papers">
          <span className="mono" style={{ color: 'var(--muted)', fontSize: 11 }}>← papers</span>
        </Link>
        <SplitToggleButton
          active={false}
          disabled={!embedUrl}
          onClick={() => setSplit(true)}
        />
      </div>

      <div style={{ marginTop: 28, marginBottom: 32 }}>
        <h1
          style={{
            fontFamily: 'var(--serif)',
            fontStyle: 'italic',
            fontWeight: 400,
            fontSize: 30,
            lineHeight: 1.25,
            margin: '0 0 14px',
            color: 'var(--ink)',
          }}
        >
          {meta.title}
        </h1>
        <MetaRow meta={metaWithTags} tagsMap={tagsMap} onTagsChange={setCurrentTags} />
      </div>

      <hr style={{ border: 'none', borderTop: '1px solid var(--rule)', marginBottom: 36 }} />
      <MarkdownViewer content={content} slug={meta.slug} />
    </div>
  )
}
