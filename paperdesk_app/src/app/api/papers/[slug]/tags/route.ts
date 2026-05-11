import { NextResponse } from 'next/server'
import fs from 'fs'
import matter from 'gray-matter'
import { resolvePaperPath } from '@/lib/paths'
import { isSafeTagKey, readTags } from '@/lib/tags'

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params
  const body = await req.json().catch(() => null) as { tags?: unknown } | null
  if (!Array.isArray(body?.tags)) {
    return NextResponse.json({ error: 'tags must be an array' }, { status: 400 })
  }
  const knownTags = new Set(Object.keys(readTags()))
  const tags = body.tags
    .filter((tag): tag is string => typeof tag === 'string')
    .map(tag => tag.trim())
    .filter(tag => isSafeTagKey(tag) && knownTags.has(tag))

  const filePath = resolvePaperPath(slug)
  if (!filePath) {
    return NextResponse.json({ error: 'invalid slug' }, { status: 400 })
  }
  if (!fs.existsSync(filePath)) {
    return NextResponse.json({ error: 'not found' }, { status: 404 })
  }

  const parsed = matter(fs.readFileSync(filePath, 'utf-8'))
  const uniqueTags = Array.from(new Set(tags))
  parsed.data.tags = uniqueTags
  fs.writeFileSync(filePath, matter.stringify(parsed.content, parsed.data))
  return NextResponse.json({ tags: uniqueTags })
}
