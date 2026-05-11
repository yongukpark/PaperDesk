'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import CommandInput from '@/components/CommandInput'
import ExecutionLog from '@/components/ExecutionLog'
import type { LogEntry, HistoryItem } from '@/lib/agent'
import { HISTORY_KEY, HISTORY_MAX } from '@/lib/agent'

export default function CommandPage() {
  const [input, setInput] = useState('')
  const [running, setRunning] = useState(false)
  const [activeCommand, setActiveCommand] = useState('')
  const [entries, setEntries] = useState<LogEntry[]>([])
  const [startTime, setStartTime] = useState<number | null>(null)
  const [elapsedMs, setElapsedMs] = useState<number | null>(null)
  const [history, setHistory] = useState<HistoryItem[]>([])
  const abortRef = useRef<AbortController | null>(null)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(HISTORY_KEY)
      if (raw) setHistory(JSON.parse(raw))
    } catch {}
  }, [])

  const saveHistory = useCallback((item: HistoryItem) => {
    setHistory((prev) => {
      const next = [item, ...prev.filter((h) => h.command !== item.command)].slice(0, HISTORY_MAX)
      try { localStorage.setItem(HISTORY_KEY, JSON.stringify(next)) } catch {}
      return next
    })
  }, [])

  const run = useCallback(async () => {
    const command = input.trim()
    if (!command || running) return

    setRunning(true)
    setActiveCommand(command)
    setEntries([])
    setElapsedMs(null)
    const t0 = Date.now()
    setStartTime(t0)

    const abort = new AbortController()
    abortRef.current = abort

    try {
      const res = await fetch('/api/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ command }),
        signal: abort.signal,
      })

      if (!res.ok || !res.body) {
        setEntries([{ type: 'stderr', content: `HTTP ${res.status}` }, { type: 'done', exitCode: -1 }])
        setElapsedMs(Date.now() - t0)
        setRunning(false)
        return
      }

      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      let buffer = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        buffer += decoder.decode(value, { stream: true })
        const lines = buffer.split('\n')
        buffer = lines.pop() ?? ''

        for (const line of lines) {
          if (!line.startsWith('data: ')) continue
          try {
            const parsed: LogEntry = JSON.parse(line.slice(6))
            setEntries((prev) => [...prev, parsed])
            if (parsed.type === 'done') {
              const elapsed = Date.now() - t0
              setElapsedMs(elapsed)
              saveHistory({ command, date: new Date().toISOString(), exitCode: parsed.exitCode })
            }
          } catch {}
        }
      }
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        setEntries((prev) => [...prev, { type: 'stderr', content: '사용자가 실행을 중단했습니다.' }, { type: 'done', exitCode: -1 }])
      } else {
        const msg = err instanceof Error ? err.message : String(err)
        setEntries((prev) => [...prev, { type: 'stderr', content: msg }, { type: 'done', exitCode: -1 }])
      }
      setElapsedMs(Date.now() - t0)
    } finally {
      abortRef.current = null
      setRunning(false)
    }
  }, [input, running, saveHistory])

  const stop = useCallback(() => {
    abortRef.current?.abort()
  }, [])

  const loadHistory = (cmd: string) => {
    setInput(cmd)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const clearHistory = () => {
    setHistory([])
    try { localStorage.removeItem(HISTORY_KEY) } catch {}
  }

  return (
    <div style={{ padding: '44px 56px 80px', maxWidth: 900, margin: '0 auto' }}>
      <h1 style={{
        fontFamily: 'var(--serif)',
        fontWeight: 400,
        fontSize: 40,
        fontStyle: 'italic',
        margin: '0 0 6px',
        color: 'var(--ink)',
      }}>
        assistant.
      </h1>
      <p className="mono" style={{ color: 'var(--muted)', margin: '0 0 32px' }}>
        local research console · opt-in execution · track history
      </p>

      <CommandInput
        value={input}
        onChange={setInput}
        onSubmit={run}
        onStop={stop}
        running={running}
      />

      <ExecutionLog
        command={activeCommand}
        entries={entries}
        elapsedMs={elapsedMs}
      />

      {history.length > 0 && (
        <div style={{ marginTop: 40 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <div className="kicker">최근 명령</div>
            <button
              onClick={clearHistory}
              className="mono"
              style={{
                appearance: 'none',
                border: 'none',
                background: 'transparent',
                color: 'var(--muted)',
                cursor: 'pointer',
                fontSize: 11,
                padding: 0,
              }}
            >
              지우기
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {history.map((item, i) => {
              const date = new Date(item.date)
              const dateStr = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
              const ok = item.exitCode === 0

              return (
                <button
                  key={i}
                  onClick={() => loadHistory(item.command)}
                  style={{
                    appearance: 'none',
                    border: 'none',
                    background: 'transparent',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '9px 12px',
                    borderRadius: 8,
                    cursor: 'pointer',
                    textAlign: 'left',
                    width: '100%',
                    transition: 'background .12s',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--paper-2)')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                >
                  <span style={{
                    fontFamily: 'var(--mono)',
                    fontSize: 10,
                    color: ok ? '#6c9e6c' : '#c0614a',
                    flexShrink: 0,
                    width: 10,
                  }}>
                    {ok ? '✓' : '✗'}
                  </span>
                  <span style={{
                    flex: 1,
                    fontSize: 13.5,
                    color: 'var(--ink-2)',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}>
                    {item.command}
                  </span>
                  <span className="mono" style={{ color: 'var(--muted)', flexShrink: 0 }}>
                    {dateStr}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      )}

      {history.length === 0 && !activeCommand && (
        <div style={{ marginTop: 48, textAlign: 'center' }}>
          <div style={{
            fontFamily: 'var(--serif)',
            fontStyle: 'italic',
            fontSize: 22,
            color: 'var(--muted)',
            marginBottom: 8,
          }}>
            아직 실행한 명령이 없습니다.
          </div>
          <div className="mono" style={{ color: 'var(--muted)' }}>
        로컬 assistant를 활성화한 뒤 논문 URL이나 질문을 입력하세요.
          </div>
        </div>
      )}
    </div>
  )
}
