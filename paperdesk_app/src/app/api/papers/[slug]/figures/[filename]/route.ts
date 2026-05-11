import { NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'
import { resolveFigurePath } from '@/lib/paths'

const MIME: Record<string, string> = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug: string; filename: string }> }
) {
  const { slug, filename } = await params

  const filePath = resolveFigurePath(slug, filename)
  if (!filePath) {
    return NextResponse.json({ error: 'invalid path' }, { status: 400 })
  }

  if (!fs.existsSync(filePath)) {
    return NextResponse.json({ error: 'not found' }, { status: 404 })
  }

  const ext = path.extname(filename).toLowerCase()
  const contentType = MIME[ext]
  if (!contentType) {
    return NextResponse.json({ error: 'unsupported file type' }, { status: 415 })
  }
  const buffer = fs.readFileSync(filePath)

  return new NextResponse(buffer, {
    headers: { 'Content-Type': contentType },
  })
}
