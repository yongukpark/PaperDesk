import type { Metadata } from 'next'
import './globals.css'
import Sidebar from '@/components/Sidebar'
import Header from '@/components/Header'

export const metadata: Metadata = {
  title: 'PaperDesk',
  description: 'Local-first research paper dashboard',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <head>
        <script dangerouslySetInnerHTML={{ __html: `try{if(localStorage.getItem('paperdesk_theme')==='dark')document.documentElement.classList.add('dark')}catch{}` }} />
      </head>
      <body>
        <div style={{ display: 'flex', minHeight: '100vh', alignItems: 'stretch' }}>
          <Sidebar />
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
            <Header />
            <main style={{ flex: 1 }}>{children}</main>
          </div>
        </div>
      </body>
    </html>
  )
}
