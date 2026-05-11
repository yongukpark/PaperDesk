'use client'

import { useEffect, useRef } from 'react'
import type { LogEntry } from '@/lib/agent'

interface Props {
  command: string
  entries: LogEntry[]
  elapsedMs: number | null
}

export default function ExecutionLog({ command, entries, elapsedMs }: Props) {
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [entries])

  if (!command && entries.length === 0) return null

  const done = entries.find((e) => e.type === 'done')
  const exitCode = done && done.type === 'done' ? done.exitCode : undefined

  return (
    <div style={{ marginTop: 20 }}>
      <div className="kicker" style={{ marginBottom: 10 }}>실행 로그</div>
      <div style={{
        background: '#1a1714',
        border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: 10,
        padding: '14px 16px',
        fontFamily: 'var(--mono)',
        fontSize: 12.5,
        lineHeight: 1.7,
        color: '#c9b99a',
        maxHeight: 420,
        overflowY: 'auto',
      }}>
        {command && (
          <div style={{ color: '#6c9e6c', marginBottom: 6 }}>
            $ assistant &quot;{command}&quot;
          </div>
        )}

        {entries.map((entry, i) => {
          if (entry.type === 'done') {
            const ok = entry.exitCode === 0
            const elapsed = elapsedMs != null ? (elapsedMs / 1000).toFixed(1) : '?'
            return (
              <div key={i} style={{ marginTop: 6, color: ok ? '#6c9e6c' : '#c0614a' }}>
                {ok ? '✓' : '✗'} 완료 ({elapsed}s){entry.exitCode !== 0 ? ` — exit ${entry.exitCode}` : ''}
              </div>
            )
          }

          if (entry.type === 'status') {
            return (
              <div key={i} style={{ color: '#888', fontStyle: 'italic' }}>
                {entry.content}
              </div>
            )
          }

          const lines = entry.content.split('\n')
          const color = entry.type === 'stderr' ? '#a07070' : '#c9b99a'
          return lines
            .filter((l) => l.length > 0)
            .map((line, j) => (
              <div key={`${i}-${j}`} style={{ color }}>
                {entry.type === 'stderr' ? '⚠ ' : ''}{line}
              </div>
            ))
        })}

        {!done && command && (
          <span style={{ color: 'var(--muted)', animation: 'blink 1s step-end infinite' }}>▌</span>
        )}

        <div ref={bottomRef} />
      </div>

      {done && elapsedMs != null && (
        <div className="mono" style={{ color: 'var(--muted)', marginTop: 6, textAlign: 'right' }}>
          {exitCode === 0 ? '완료' : '실패'} · {(elapsedMs / 1000).toFixed(1)}s
        </div>
      )}
    </div>
  )
}
