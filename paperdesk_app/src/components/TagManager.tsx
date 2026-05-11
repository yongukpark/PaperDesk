'use client'

import { useState, useRef } from 'react'
import type { TagsMap } from '@/lib/tags'

type Props = {
  tagsMap: TagsMap
  onUpdate: (updated: TagsMap) => void
  onClose: () => void
}

const PRESET_COLORS = [
  '#6366f1', '#0891b2', '#059669', '#d97706',
  '#db2777', '#7c3aed', '#b54a2b', '#16a34a',
  '#0369a1', '#9333ea', '#0f766e', '#dc2626',
  '#64748b', '#f59e0b', '#10b981',
]

function pickNextColor(usedTagsMap: TagsMap): string {
  const used = new Set(Object.values(usedTagsMap).map(d => d.color))
  return PRESET_COLORS.find(c => !used.has(c)) ?? PRESET_COLORS[0]
}

export default function TagManager({ tagsMap, onUpdate, onClose }: Props) {
  const [editingColor, setEditingColor] = useState<Record<string, string>>({})
  const [newKey, setNewKey] = useState('')
  const [newColor, setNewColor] = useState(() => pickNextColor(tagsMap))
  const [error, setError] = useState('')

  async function saveColor(key: string) {
    const color = editingColor[key]
    const res = await fetch(`/api/tags/${encodeURIComponent(key)}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ color }),
    })
    if (!res.ok) { setError('태그 색상을 저장하지 못했습니다'); return }
    const updated = await res.json() as TagsMap
    onUpdate(updated)
    setEditingColor(prev => { const next = { ...prev }; delete next[key]; return next })
  }

  async function deleteTag(key: string) {
    const res = await fetch(`/api/tags/${encodeURIComponent(key)}`, { method: 'DELETE' })
    if (!res.ok) { setError('태그를 삭제하지 못했습니다'); return }
    const updated = await res.json() as TagsMap
    onUpdate(updated)
  }

  async function addTag() {
    setError('')
    const key = newKey.trim()
    if (!key) { setError('태그 이름을 입력하세요'); return }
    const res = await fetch('/api/tags', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ key, color: newColor }),
    })
    if (res.status === 409) { setError('이미 존재하는 태그입니다'); return }
    if (!res.ok) { setError('태그 이름은 40자 이내, 색상은 #RRGGBB 형식이어야 합니다'); return }
    const updated = await res.json() as TagsMap
    onUpdate(updated)
    setNewKey('')
    setNewColor(pickNextColor(updated))
  }

  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 100,
        background: 'rgba(0,0,0,.45)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}
      onClick={e => { if (e.target === e.currentTarget) onClose() }}
    >
      <div
        style={{
          background: 'var(--card)',
          border: '1px solid var(--rule)',
          borderRadius: 14,
          width: 400,
          maxHeight: '80vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        <div style={{ padding: '18px 22px 14px', borderBottom: '1px solid var(--rule)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontFamily: 'var(--mono)', fontSize: 13, color: 'var(--ink)' }}>태그 관리</span>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--muted)', fontSize: 18, lineHeight: 1 }}>×</button>
        </div>

        <div style={{ overflowY: 'auto', flex: 1, padding: '12px 22px' }}>
          {Object.keys(tagsMap).length === 0 && (
            <p style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--muted)', margin: '8px 0' }}>태그 없음</p>
          )}
          {Object.entries(tagsMap).map(([key, def]) => {
            const isEditing = key in editingColor
            const color = isEditing ? editingColor[key] : def.color

            return (
              <div key={key} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '7px 0', borderBottom: '1px solid var(--rule)' }}>
                <ColorPicker
                  value={color}
                  onChange={c => setEditingColor(p => ({ ...p, [key]: c }))}
                />
                <span style={{ fontFamily: 'var(--mono)', fontSize: 11, color, background: `${color}15`, padding: '2px 8px', borderRadius: 3, flex: 1 }}>
                  {key}
                </span>
                {isEditing && (
                  <>
                    <button onClick={() => saveColor(key)} style={btnStyle('#059669')}>저장</button>
                    <button onClick={() => setEditingColor(p => { const n = { ...p }; delete n[key]; return n })} style={btnStyle('var(--muted)')}>취소</button>
                  </>
                )}
                <button onClick={() => deleteTag(key)} style={btnStyle('#dc2626')}>삭제</button>
              </div>
            )
          })}
        </div>

        <div style={{ padding: '14px 22px 18px', borderTop: '1px solid var(--rule)' }}>
          <p style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--muted)', margin: '0 0 8px' }}>새 태그 추가</p>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <input
              value={newKey}
              onChange={e => setNewKey(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') addTag() }}
              placeholder="태그 이름"
              style={{ ...inputStyle, flex: 1 }}
            />
            <ColorPicker value={newColor} onChange={setNewColor} />
            <button onClick={addTag} style={btnStyle('var(--accent)')}>추가</button>
          </div>
          {error && <p style={{ fontFamily: 'var(--mono)', fontSize: 11, color: '#dc2626', margin: '6px 0 0' }}>{error}</p>}
        </div>
      </div>
    </div>
  )
}

function ColorPicker({ value, onChange }: { value: string; onChange: (c: string) => void }) {
  const [open, setOpen] = useState(false)
  const [pos, setPos] = useState({ top: 0, left: 0 })
  const btnRef = useRef<HTMLButtonElement>(null)

  function toggle() {
    if (!open && btnRef.current) {
      const rect = btnRef.current.getBoundingClientRect()
      setPos({ top: rect.bottom + 4, left: rect.left })
    }
    setOpen(p => !p)
  }

  return (
    <div style={{ position: 'relative' }}>
      <button
        ref={btnRef}
        onClick={toggle}
        style={{ width: 22, height: 22, borderRadius: 5, background: value, border: '2px solid var(--rule)', cursor: 'pointer', flexShrink: 0 }}
      />
      {open && (
        <div
          style={{
            position: 'fixed', top: pos.top, left: pos.left, zIndex: 200,
            background: 'var(--card)', border: '1px solid var(--rule)',
            borderRadius: 8, padding: 8,
            display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 4,
          }}
        >
          {PRESET_COLORS.map(c => (
            <button
              key={c}
              onClick={() => { onChange(c); setOpen(false) }}
              style={{
                width: 22, height: 22, borderRadius: 4, background: c, border: 'none', cursor: 'pointer',
                outline: value === c ? '2px solid var(--ink)' : 'none',
              }}
            />
          ))}
          <input
            type="color"
            value={value}
            onChange={e => { onChange(e.target.value) }}
            style={{ width: 22, height: 22, padding: 0, border: 'none', borderRadius: 4, cursor: 'pointer', background: 'none' }}
          />
        </div>
      )}
    </div>
  )
}

const inputStyle: React.CSSProperties = {
  fontFamily: 'var(--mono)',
  fontSize: 11,
  padding: '5px 8px',
  borderRadius: 6,
  border: '1px solid var(--rule)',
  background: 'transparent',
  color: 'var(--ink)',
  outline: 'none',
  width: 0,
  minWidth: 80,
}

function btnStyle(color: string): React.CSSProperties {
  return {
    fontFamily: 'var(--mono)',
    fontSize: 10.5,
    padding: '4px 10px',
    borderRadius: 5,
    border: `1px solid ${color}`,
    background: 'transparent',
    color,
    cursor: 'pointer',
    whiteSpace: 'nowrap',
  }
}
