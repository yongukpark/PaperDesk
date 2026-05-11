import { getAllPapers } from '@/lib/papers'
import { readTags } from '@/lib/tags'
import PaperGrid from '@/components/PaperGrid'

export default function PapersPage() {
  const papers = getAllPapers()
  const tagsMap = readTags()

  return (
    <div style={{ padding: '44px 56px 80px', maxWidth: 1080, margin: '0 auto' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'baseline',
          gap: 14,
          marginBottom: 32,
        }}
      >
        <h1
          style={{
            fontFamily: 'var(--serif)',
            fontWeight: 400,
            fontSize: 40,
            fontStyle: 'italic',
            margin: 0,
            color: 'var(--ink)',
          }}
        >
          papers.
        </h1>
        <span className="mono" style={{ color: 'var(--muted)' }}>
          {papers.length} entries
        </span>
      </div>
      <PaperGrid papers={papers} initialTagsMap={tagsMap} />
    </div>
  )
}
