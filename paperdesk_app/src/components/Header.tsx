'use client'

import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'

const pageInfo: Record<string, { label: string; hint: string }> = {
  '/':        { label: 'Home',    hint: 'dashboard'    },
  '/papers':  { label: 'Papers',  hint: 'open threads' },
  '/command': { label: 'Assistant', hint: 'local console' },
  '/docs':    { label: 'Docs',    hint: 'reference'    },
}

function getPageInfo(pathname: string) {
  if (pathname.startsWith('/papers/')) return { label: 'Paper', hint: 'reading' }
  return pageInfo[pathname] ?? { label: 'PaperDesk', hint: '' }
}

function fmtDate() {
  return new Date().toLocaleDateString(undefined, {
    weekday: 'long', month: 'long', day: 'numeric',
  }).toLowerCase()
}

function fmtTime() {
  return new Date().toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })
}

export default function Header() {
  const pathname = usePathname()
  const { label, hint } = getPageInfo(pathname)
  const [clock, setClock] = useState('')
  const [dateStr, setDateStr] = useState('')
  const [dark, setDark] = useState(false)

  useEffect(() => {
    setClock(fmtTime())
    setDateStr(fmtDate())
    const id = setInterval(() => setClock(fmtTime()), 30000)

    const stored = localStorage.getItem('paperdesk_theme')
    setDark(stored === 'dark' || (!stored && window.matchMedia('(prefers-color-scheme: dark)').matches))

    return () => clearInterval(id)
  }, [])

  const toggleDark = () => {
    const next = !dark
    setDark(next)
    if (next) {
      document.documentElement.classList.add('dark')
      localStorage.setItem('paperdesk_theme', 'dark')
    } else {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('paperdesk_theme', 'light')
    }
  }

  return (
    <header style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '16px 32px',
      borderBottom: '1px solid var(--rule)',
      background: 'var(--paper)',
      position: 'sticky',
      top: 0,
      zIndex: 5,
      gap: 16,
    }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 14 }}>
        <span className="kicker">{hint}</span>
        <span style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: 17, color: 'var(--ink)' }}>
          {label}
        </span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
        {(dateStr || clock) && (
          <>
            <div className="mono" style={{ color: 'var(--muted)' }}>{dateStr}</div>
            <span style={{ width: 4, height: 4, borderRadius: '50%', background: 'var(--rule-strong)', display: 'inline-block' }} />
            <div className="mono" style={{ color: 'var(--ink-2)', fontVariantNumeric: 'tabular-nums' }}>{clock}</div>
          </>
        )}
        <button
          onClick={toggleDark}
          title={dark ? '라이트 모드' : '다크 모드'}
          style={{
            appearance: 'none',
            border: '1px solid var(--rule)',
            background: 'transparent',
            color: 'var(--muted)',
            width: 28,
            height: 28,
            borderRadius: 6,
            cursor: 'pointer',
            fontFamily: 'var(--mono)',
            fontSize: 13,
            lineHeight: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'color .15s, border-color .15s',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.color = 'var(--ink)'
            e.currentTarget.style.borderColor = 'var(--rule-strong)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.color = 'var(--muted)'
            e.currentTarget.style.borderColor = 'var(--rule)'
          }}
        >
          {dark ? '○' : '●'}
        </button>
      </div>
    </header>
  )
}
