'use client'

interface Props {
  value: string
  onChange: (v: string) => void
  onSubmit: () => void
  onStop: () => void
  running: boolean
}

export default function CommandInput({ value, onChange, onSubmit, onStop, running }: Props) {
  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      if (!running) onSubmit()
    }
  }

  return (
    <div style={{
      display: 'flex',
      gap: 10,
      alignItems: 'flex-start',
      background: 'var(--card)',
      border: '1px solid var(--rule-strong)',
      borderRadius: 10,
      padding: '12px 14px',
    }}>
      <span className="mono" style={{ color: 'var(--muted)', paddingTop: 2, userSelect: 'none' }}>$</span>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKey}
        placeholder="논문 URL이나 질문을 입력하세요...  (↵ 실행 / Shift+↵ 줄바꿈)"
        disabled={running}
        rows={3}
        style={{
          flex: 1,
          background: 'transparent',
          border: 'none',
          outline: 'none',
          resize: 'none',
          fontFamily: 'var(--mono)',
          fontSize: 13,
          color: 'var(--ink)',
          lineHeight: 1.6,
          opacity: running ? 0.6 : 1,
        }}
      />
      {running ? (
        <button
          onClick={onStop}
          style={{
            appearance: 'none',
            border: 'none',
            background: '#c0614a',
            color: '#fff',
            padding: '7px 16px',
            borderRadius: 7,
            fontFamily: 'var(--mono)',
            fontSize: 12,
            cursor: 'pointer',
            letterSpacing: '0.06em',
            flexShrink: 0,
            transition: 'background .15s',
            whiteSpace: 'nowrap',
          }}
        >
          ■ 정지
        </button>
      ) : (
        <button
          onClick={onSubmit}
          disabled={!value.trim()}
          style={{
            appearance: 'none',
            border: 'none',
            background: !value.trim() ? 'var(--paper-2)' : 'var(--accent)',
            color: !value.trim() ? 'var(--muted)' : '#fff',
            padding: '7px 16px',
            borderRadius: 7,
            fontFamily: 'var(--mono)',
            fontSize: 12,
            cursor: !value.trim() ? 'not-allowed' : 'pointer',
            letterSpacing: '0.06em',
            flexShrink: 0,
            transition: 'background .15s',
            whiteSpace: 'nowrap',
          }}
        >
          ▶ 실행
        </button>
      )}
    </div>
  )
}
