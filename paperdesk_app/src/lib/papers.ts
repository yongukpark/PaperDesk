import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { PATHS, resolvePaperPath } from './paths'
import { readTags } from './tags'

export type PaperMeta = {
  slug: string
  title: string
  authors?: string
  year?: number
  source?: string
  mode: string
  modeCode: string
  date: string
  previewText: string
  tags: string[]
}

export type PaperDetail = {
  meta: PaperMeta
  content: string
}

function extractPreview(content: string): string {
  return content
    .replace(/^#{1,6}\s+.+$/gm, '')
    .replace(/^---+$/gm, '')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/`[^`]+`/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/^\s*[-*+]\s+/gm, '')
    .replace(/\$\$[\s\S]*?\$\$/g, '')
    .split('\n')
    .map(l => l.trim())
    .filter(Boolean)
    .join(' ')
    .slice(0, 200)
}

function parseModeString(raw: string): { modeCode: string; modeLabel: string } {
  const match = raw?.match(/^([A-Z])\s*\((.+)\)$/)
  if (match) return { modeCode: match[1], modeLabel: match[2] }
  return { modeCode: '', modeLabel: raw || 'Other' }
}

function buildMeta(
  data: Record<string, unknown>,
  slug: string,
  content: string,
  knownTags: Set<string>
): PaperMeta {
  const rawMode = (data.mode as string) ?? ''
  const { modeCode, modeLabel } = parseModeString(rawMode)
  const title = (data.title as string) ?? (data.name as string) ?? slug
  const rawTags = Array.isArray(data.tags) ? (data.tags as string[]) : []
  const tags = rawTags.filter(t => knownTags.has(t))

  return {
    slug,
    title,
    authors: data.authors as string | undefined,
    year: data.year as number | undefined,
    source: data.source as string | undefined,
    mode: modeLabel,
    modeCode,
    date: data.date instanceof Date
      ? data.date.toISOString().slice(0, 10)
      : String(data.date ?? ''),
    previewText: extractPreview(content),
    tags,
  }
}

export function getAllPapers(): PaperMeta[] {
  const dir = PATHS.paperOutput
  if (!fs.existsSync(dir)) return []

  const knownTags = new Set(Object.keys(readTags()))

  return fs
    .readdirSync(dir)
    .filter(f => f.endsWith('.md'))
    .map(file => {
      const slug = file.replace(/\.md$/, '')
      const raw = fs.readFileSync(path.join(dir, file), 'utf-8')
      const { data, content } = matter(raw)
      return buildMeta(data as Record<string, unknown>, slug, content, knownTags)
    })
    .sort((a, b) => (b.date > a.date ? 1 : -1))
}

export function getPaperBySlug(slug: string): PaperDetail | null {
  const filePath = resolvePaperPath(slug)
  if (!filePath) return null
  if (!fs.existsSync(filePath)) return null

  const knownTags = new Set(Object.keys(readTags()))
  const raw = fs.readFileSync(filePath, 'utf-8')
  const { data, content } = matter(raw)
  return {
    meta: buildMeta(data as Record<string, unknown>, slug, content, knownTags),
    content,
  }
}
