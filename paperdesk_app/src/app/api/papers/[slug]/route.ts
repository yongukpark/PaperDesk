import { NextResponse } from 'next/server'
import { getPaperBySlug } from '@/lib/papers'

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params
  const paper = getPaperBySlug(slug)
  if (!paper) return NextResponse.json({ error: 'not found' }, { status: 404 })
  return NextResponse.json(paper)
}
