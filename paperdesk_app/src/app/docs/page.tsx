export default function DocsPage() {
  return (
    <div style={{ padding: '44px 56px 80px', maxWidth: 760, margin: '0 auto' }}>
      <h1 style={{
        fontFamily: 'var(--serif)',
        fontWeight: 400,
        fontSize: 40,
        fontStyle: 'italic',
        margin: '0 0 6px',
        color: 'var(--ink)',
      }}>
        docs.
      </h1>
      <p className="mono" style={{ color: 'var(--muted)', margin: '0 0 48px' }}>
        PaperDesk 사용법 가이드
      </p>

      <Section title="개요">
        <p>
          PaperDesk는 로컬 우선 연구 대시보드입니다. 논문 요약 파일을 읽고,
          태그와 그림, 로컬 assistant 결과를 한 곳에서 관리합니다.
        </p>
        <p>
          <code>npm run dev</code>로 실행하면 프론트엔드와 API가 동시에 구동됩니다.
          assistant 기능을 제외한 논문 뷰어와 태그 기능은 추가 설정 없이 동작합니다.
        </p>
      </Section>

      <Section title="Papers">
        <p>
          <code>paper/output/*.md</code> 파일을 자동으로 스캔해서 카드 그리드로 표시합니다.
          frontmatter의 <code>date</code> 기준으로 최신순 정렬됩니다.
        </p>
        <SubSection title="파일 형식">
          <pre>{`---
title: "논문 제목"
authors: "저자"
year: 2024
mode: "A (Research Paper)"
date: "2024-05-01"
source: "https://arxiv.org/abs/..."
---

본문 마크다운...`}</pre>
        </SubSection>
        <SubSection title="mode 코드">
          <table>
            <thead>
              <tr><th>코드</th><th>설명</th></tr>
            </thead>
            <tbody>
              <tr><td>A</td><td>Research Paper</td></tr>
              <tr><td>B</td><td>Survey / Review</td></tr>
              <tr><td>C</td><td>Blog / Article</td></tr>
              <tr><td>D</td><td>Other</td></tr>
            </tbody>
          </table>
        </SubSection>
        <p>
          카드를 클릭하면 마크다운 상세 뷰가 열립니다.
          figure 디렉토리(<code>paper/paper-summarizer/figures/slug/*.png</code>)의 이미지도 자동으로 표시됩니다.
        </p>
      </Section>

      <Section title="Assistant">
        <p>
          assistant는 기본적으로 비활성화되어 있습니다. 로컬 개발에서만
          <code>PAPERDESK_ENABLE_AGENT=true npm run dev</code>로 켜면
          <code>claude -p "..."</code> 실행 결과가 실시간으로 스트리밍됩니다.
        </p>
        <SubSection title="사용 예시">
          <pre>{`attention is all you need 요약해줘
https://arxiv.org/abs/2310.01234 분석해줘
RAG에 대해 설명해줘`}</pre>
        </SubSection>
        <p>
          실행 히스토리는 브라우저 localStorage에 저장되어 재사용할 수 있습니다.
          최대 20개 보관됩니다.
        </p>
        <p>
          assistant 또는 외부 요약기가 생성한 논문 요약 파일은 <code>paper/output/</code>에 저장되고
          Papers 탭에서 바로 확인할 수 있습니다.
        </p>
      </Section>

      <Section title="다크모드">
        <p>
          헤더 오른쪽의 <code>●</code> 버튼으로 다크/라이트 모드를 전환합니다.
          설정은 localStorage에 저장되어 다음 방문 시에도 유지됩니다.
        </p>
      </Section>

      <Section title="파일 구조">
        <pre>{`PaperDesk workspace/
├── paper/
│   └── output/          ← 논문 요약 마크다운
│       └── figures/     ← 논문 이미지
└── paperdesk_app/       ← Next.js 앱
    └── src/
        ├── app/         ← 페이지 & API
        ├── components/  ← UI 컴포넌트
        └── lib/         ← papers.ts, agent.ts, paths.ts`}</pre>
      </Section>
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section style={{ marginBottom: 48 }}>
      <h2 style={{
        fontFamily: 'var(--serif)',
        fontStyle: 'italic',
        fontWeight: 400,
        fontSize: 22,
        color: 'var(--ink)',
        margin: '0 0 16px',
        paddingBottom: 8,
        borderBottom: '1px solid var(--rule)',
      }}>
        {title}
      </h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }} className="docs-body">
        {children}
      </div>
    </section>
  )
}

function SubSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginTop: 4 }}>
      <div className="kicker" style={{ marginBottom: 8 }}>{title}</div>
      {children}
    </div>
  )
}
