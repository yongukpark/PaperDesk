'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

const navItems = [
  { href: '/papers',  label: 'Papers',    icon: '◌', hint: 'library' },
  { href: '/command', label: 'Assistant', icon: '✦', hint: 'local'   },
  { href: '/docs',    label: 'Docs',    icon: '▤', hint: 'reference'    },
]

const shortcuts = [
  { k: 'N',   t: 'new note'  },
  { k: '/',   t: 'search'    },
  { k: 'G P', t: 'go papers' },
]

export default function Sidebar() {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside style={{
      width: collapsed ? 64 : 220,
      transition: 'width .25s cubic-bezier(.2,.7,.2,1)',
      borderRight: '1px solid var(--rule)',
      padding: collapsed ? '20px 12px' : '20px 18px',
      display: 'flex',
      flexDirection: 'column',
      gap: 24,
      position: 'sticky',
      top: 0,
      height: '100vh',
      background: 'var(--paper)',
      flexShrink: 0,
      overflow: 'hidden',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        {!collapsed && (
          <Link href="/" style={{ flexShrink: 1, minWidth: 0 }}>
            <div style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: 18, lineHeight: 1.1, whiteSpace: 'nowrap' }}>
              PaperDesk<span style={{ color: 'var(--accent)' }}>.</span>
            </div>
            <div className="mono" style={{ color: 'var(--muted)', marginTop: 4, whiteSpace: 'nowrap' }}>
              research workspace
            </div>
          </Link>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          title={collapsed ? 'Expand' : 'Collapse'}
          style={{
            appearance: 'none',
            border: '1px solid var(--rule)',
            background: 'transparent',
            color: 'var(--muted)',
            width: 26,
            height: 26,
            borderRadius: 6,
            cursor: 'pointer',
            fontFamily: 'var(--mono)',
            fontSize: 12,
            lineHeight: 1,
            flexShrink: 0,
          }}
        >
          {collapsed ? '›' : '‹'}
        </button>
      </div>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {!collapsed && (
          <div className="kicker" style={{ marginBottom: 8 }}>workspace</div>
        )}
        {navItems.map((item) => {
          const active = pathname === item.href || pathname.startsWith(item.href + '/')
          return (
            <Link key={item.href} href={item.href} title={collapsed ? item.label : ''}>
              <div style={{
                background: active ? 'var(--paper-2)' : 'transparent',
                color: active ? 'var(--ink)' : 'var(--ink-2)',
                padding: collapsed ? '10px 0' : '9px 12px',
                borderRadius: 8,
                display: 'flex',
                alignItems: 'center',
                justifyContent: collapsed ? 'center' : 'flex-start',
                gap: 12,
                fontSize: 13.5,
                fontWeight: active ? 500 : 400,
                transition: 'background .15s',
              }}>
                <span style={{
                  color: active ? 'var(--accent)' : 'var(--muted)',
                  fontFamily: 'var(--mono)',
                  fontSize: 13,
                  width: 14,
                  textAlign: 'center',
                  flexShrink: 0,
                }}>
                  {item.icon}
                </span>
                {!collapsed && (
                  <>
                    <span>{item.label}</span>
                    <span className="mono" style={{
                      marginLeft: 'auto',
                      color: 'var(--muted)',
                      opacity: active ? 1 : 0,
                      transition: 'opacity .2s',
                    }}>↵</span>
                  </>
                )}
              </div>
            </Link>
          )
        })}
      </nav>

      {!collapsed && (
        <div style={{ marginTop: 'auto' }}>
          <div className="kicker" style={{ marginBottom: 10 }}>shortcuts</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {shortcuts.map((s) => (
              <div key={s.k} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 12.5, color: 'var(--ink-2)' }}>{s.t}</span>
                <kbd style={{
                  fontFamily: 'var(--mono)',
                  fontSize: 10,
                  background: 'var(--paper-2)',
                  border: '1px solid var(--rule)',
                  padding: '2px 6px',
                  borderRadius: 4,
                  color: 'var(--muted)',
                }}>
                  {s.k}
                </kbd>
              </div>
            ))}
          </div>
        </div>
      )}
    </aside>
  )
}
