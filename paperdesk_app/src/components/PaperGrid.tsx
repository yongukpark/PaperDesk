'use client'

import { useState, useMemo } from 'react'
import type { PaperMeta } from '@/lib/papers'
import type { TagsMap } from '@/lib/tags'
import PaperCard from './PaperCard'
import TagManager from './TagManager'

function formatDateLabel(dateStr: string): string {
  if (!dateStr) return '날짜 없음'
  return dateStr.slice(0, 10).replace(/-/g, '/')
}

export default function PaperGrid({ papers, initialTagsMap }: { papers: PaperMeta[]; initialTagsMap: TagsMap }) {
  const [tagsMap, setTagsMap] = useState<TagsMap>(initialTagsMap)
  const [filter, setFilter] = useState('전체')
  const [tagFilter, setTagFilter] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [showTagManager, setShowTagManager] = useState(false)

  const modes = useMemo(() => {
    const seen = new Set<string>()
    papers.forEach(p => seen.add(p.mode))
    return ['전체', ...Array.from(seen)]
  }, [papers])

  const activeTags = useMemo(() => {
    const seen = new Set<string>()
    papers.forEach(p => p.tags.forEach(t => seen.add(t)))
    return Array.from(seen).filter(t => t in tagsMap)
  }, [papers, tagsMap])

  const grouped = useMemo(() => {
    const filtered = papers.filter(p => {
      const matchMode = filter === '전체' || p.mode === filter
      const matchTag = tagFilter === null || p.tags.includes(tagFilter)
      const matchSearch = !search || p.title.toLowerCase().includes(search.toLowerCase())
      return matchMode && matchTag && matchSearch
    })

    const map = new Map<string, PaperMeta[]>()
    for (const p of filtered) {
      const key = p.date?.slice(0, 10) ?? ''
      if (!map.has(key)) map.set(key, [])
      map.get(key)!.push(p)
    }
    return Array.from(map.entries()).sort((a, b) => (b[0] > a[0] ? 1 : -1))
  }, [papers, filter, tagFilter, search])

  const totalFiltered = grouped.reduce((s, [, ps]) => s + ps.length, 0)

  return (
    <div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 28 }}>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', flex: 1 }}>
            {modes.map(m => (
              <button
                key={m}
                onClick={() => setFilter(m)}
                style={{
                  fontFamily: 'var(--mono)',
                  fontSize: 11,
                  padding: '5px 12px',
                  borderRadius: 20,
                  border: '1px solid',
                  borderColor: filter === m ? 'var(--accent)' : 'var(--rule)',
                  background: filter === m ? 'rgba(181,74,43,.08)' : 'transparent',
                  color: filter === m ? 'var(--accent)' : 'var(--ink-2)',
                  cursor: 'pointer',
                  transition: 'all .15s',
                }}
              >
                {m}
              </button>
            ))}
          </div>
          <input
            type="search"
            placeholder="검색..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{
              fontFamily: 'var(--mono)',
              fontSize: 12,
              padding: '5px 12px',
              borderRadius: 8,
              border: '1px solid var(--rule)',
              background: 'transparent',
              color: 'var(--ink)',
              outline: 'none',
              width: 160,
            }}
          />
        </div>

        <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', alignItems: 'center' }}>
            {activeTags.map(tag => {
              const def = tagsMap[tag]
              const active = tagFilter === tag
              return (
                <button
                  key={tag}
                  onClick={() => setTagFilter(active ? null : tag)}
                  style={{
                    fontFamily: 'var(--mono)',
                    fontSize: 10.5,
                    padding: '3px 10px',
                    borderRadius: 20,
                    border: `1px solid ${active ? def.color : 'var(--rule)'}`,
                    background: active ? `${def.color}18` : 'transparent',
                    color: active ? def.color : 'var(--ink-2)',
                    cursor: 'pointer',
                    transition: 'all .15s',
                  }}
                >
                  {tag}
                </button>
              )
            })}
            <button
              onClick={() => setShowTagManager(true)}
              style={{
                fontFamily: 'var(--mono)',
                fontSize: 10.5,
                padding: '3px 8px',
                borderRadius: 20,
                border: '1px solid var(--rule)',
                background: 'transparent',
                color: 'var(--muted)',
                cursor: 'pointer',
              }}
            >
              + 태그 관리
            </button>
          </div>
      </div>

      {totalFiltered === 0 ? (
        <p className="mono" style={{ color: 'var(--muted)' }}>결과 없음</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
          {grouped.map(([date, ps]) => (
            <div key={date}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  marginBottom: 16,
                }}
              >
                <span
                  className="mono"
                  style={{ fontSize: 12, color: 'var(--accent)', whiteSpace: 'nowrap' }}
                >
                  {formatDateLabel(date)}
                </span>
                <div style={{ flex: 1, height: 1, background: 'var(--rule)' }} />
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
                  gap: 16,
                }}
              >
                {ps.map(p => (
                  <PaperCard key={p.slug} paper={p} tagsMap={tagsMap} />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {showTagManager && (
        <TagManager
          tagsMap={tagsMap}
          onUpdate={updated => {
            setTagsMap(updated)
            if (tagFilter && !(tagFilter in updated)) setTagFilter(null)
          }}
          onClose={() => setShowTagManager(false)}
        />
      )}
    </div>
  )
}
