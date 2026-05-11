import { NextResponse } from 'next/server'
import { isSafeTagColor, isSafeTagKey, readTags, writeTags } from '@/lib/tags'

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ key: string }> }
) {
  const { key } = await params
  const body = await req.json().catch(() => null) as { color?: unknown } | null
  const color = typeof body?.color === 'string' ? body.color.trim() : ''
  if (!isSafeTagKey(key) || !isSafeTagColor(color)) {
    return NextResponse.json({ error: 'invalid tag key or color' }, { status: 400 })
  }
  const tags = readTags()
  if (!tags[key]) return NextResponse.json({ error: 'not found' }, { status: 404 })
  tags[key] = { color }
  writeTags(tags)
  return NextResponse.json(tags)
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ key: string }> }
) {
  const { key } = await params
  if (!isSafeTagKey(key)) {
    return NextResponse.json({ error: 'invalid tag key' }, { status: 400 })
  }
  const tags = readTags()
  delete tags[key]
  writeTags(tags)
  return NextResponse.json(tags)
}
