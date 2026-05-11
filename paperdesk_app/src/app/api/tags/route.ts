import { NextResponse } from 'next/server'
import { isSafeTagColor, isSafeTagKey, readTags, writeTags } from '@/lib/tags'

export function GET() {
  return NextResponse.json(readTags())
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => null) as { key?: unknown; color?: unknown } | null
  const key = typeof body?.key === 'string' ? body.key.trim() : ''
  const color = typeof body?.color === 'string' ? body.color.trim() : ''
  if (!key || !color) {
    return NextResponse.json({ error: 'key and color are required' }, { status: 400 })
  }
  if (!isSafeTagKey(key) || !isSafeTagColor(color)) {
    return NextResponse.json({ error: 'invalid tag key or color' }, { status: 400 })
  }
  const tags = readTags()
  if (tags[key]) {
    return NextResponse.json({ error: 'tag already exists' }, { status: 409 })
  }
  tags[key] = { color }
  writeTags(tags)
  return NextResponse.json(tags)
}
