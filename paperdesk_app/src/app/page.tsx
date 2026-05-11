import Link from 'next/link'
import { getAllPapers } from '@/lib/papers'
import { readTags } from '@/lib/tags'
import PaperCard from '@/components/PaperCard'
import RecentCommandsWidget from '@/components/RecentCommandsWidget'

export default function Home() {
  const papers = getAllPapers().slice(0, 3)
  const tagsMap = readTags()

  return (
    <div style={{ padding: '44px 56px 80px', maxWidth: 1100, margin: '0 auto' }}>
      <h1 style={{
        fontFamily: 'var(--serif)',
        fontWeight: 400,
        fontSize: 40,
        fontStyle: 'italic',
        margin: '0 0 6px',
        color: 'var(--ink)',
      }}>
        home.
      </h1>
      <p className="mono" style={{ color: 'var(--muted)', margin: '0 0 40px' }}>
        local-first research paper dashboard
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 320px',
        gap: 40,
        alignItems: 'start',
      }}>
        {/* 최근 논문 */}
        <div>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 16,
          }}>
            <div className="kicker">최근 논문</div>
            <Link href="/papers" className="mono" style={{ color: 'var(--muted)', fontSize: 11 }}>
              전체 보기 →
            </Link>
          </div>

          {papers.length === 0 ? (
            <div style={{
              background: 'var(--card)',
              border: '1px solid var(--rule)',
              borderRadius: 12,
              padding: '40px 24px',
              textAlign: 'center',
            }}>
              <div style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: 16, color: 'var(--muted)', marginBottom: 8 }}>
                논문이 없습니다.
              </div>
              <div className="mono" style={{ color: 'var(--muted)', fontSize: 11 }}>
                paper/output/*.md 파일을 추가하면 여기 표시됩니다.
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {papers.map(p => (
                <PaperCard key={p.slug} paper={p} tagsMap={tagsMap} />
              ))}
            </div>
          )}
        </div>

        {/* 최근 명령 */}
        <RecentCommandsWidget />
      </div>
    </div>
  )
}
