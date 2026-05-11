import { getAllPapers, getPaperBySlug } from '@/lib/papers'
import { readTags } from '@/lib/tags'
import PaperDetailClient from '@/components/PaperDetailClient'
import { notFound } from 'next/navigation'

export function generateStaticParams() {
  return getAllPapers().map(p => ({ slug: p.slug }))
}

export default async function PaperDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const paper = getPaperBySlug(slug)
  if (!paper) notFound()

  const tagsMap = readTags()
  return <PaperDetailClient meta={paper.meta} content={paper.content} tagsMap={tagsMap} />
}
