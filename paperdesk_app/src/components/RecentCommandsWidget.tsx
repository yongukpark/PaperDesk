'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { HISTORY_KEY } from '@/lib/agent'
import type { HistoryItem } from '@/lib/agent'

export default function RecentCommandsWidget() {
  const [history, setHistory] = useState<HistoryItem[]>([])

  useEffect(() => {
    try {
      const raw = localStorage.getItem(HISTORY_KEY)
      if (raw) setHistory(JSON.parse(raw).slice(0, 5))
    } catch {}
  }, [])

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div className="kicker">최근 assistant</div>
        <Link href="/command" className="mono" style={{ color: 'var(--muted)', fontSize: 11 }}>
          Assistant →
        </Link>
      </div>

      <div style={{
        background: 'var(--card)',
        border: '1px solid var(--rule)',
        borderRadius: 12,
        overflow: 'hidden',
      }}>
        {history.length === 0 ? (
          <div style={{ padding: '32px 20px', textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: 15, color: 'var(--muted)', marginBottom: 6 }}>
              아직 실행한 assistant 기록이 없습니다.
            </div>
            <Link href="/command" className="mono" style={{ color: 'var(--accent)', fontSize: 11 }}>
              Assistant 열기 →
            </Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {history.map((item, i) => {
              const date = new Date(item.date)
              const dateStr = `${date.getMonth() + 1}/${date.getDate()}`
              const ok = item.exitCode === 0
              return (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '11px 16px',
                    borderBottom: i < history.length - 1 ? '1px solid var(--rule)' : 'none',
                  }}
                >
                  <span style={{
                    fontFamily: 'var(--mono)',
                    fontSize: 10,
                    color: ok ? '#6c9e6c' : '#c0614a',
                    flexShrink: 0,
                  }}>
                    {ok ? '✓' : '✗'}
                  </span>
                  <span style={{
                    flex: 1,
                    fontSize: 13,
                    color: 'var(--ink-2)',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}>
                    {item.command}
                  </span>
                  <span className="mono" style={{ color: 'var(--muted)', flexShrink: 0, fontSize: 10 }}>
                    {dateStr}
                  </span>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
