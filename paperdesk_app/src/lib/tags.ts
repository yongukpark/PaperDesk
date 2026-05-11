import fs from 'fs'
import path from 'path'
import { PATHS } from './paths'

export type TagDef = { color: string }
export type TagsMap = Record<string, TagDef>

export function readTags(): TagsMap {
  if (!fs.existsSync(PATHS.tagsFile)) return {}
  try {
    return JSON.parse(fs.readFileSync(PATHS.tagsFile, 'utf-8')) as TagsMap
  } catch {
    return {}
  }
}

export function writeTags(tags: TagsMap): void {
  fs.mkdirSync(path.dirname(PATHS.tagsFile), { recursive: true })
  fs.writeFileSync(PATHS.tagsFile, JSON.stringify(tags, null, 2))
}

export function isSafeTagKey(key: string): boolean {
  return /^[\p{L}\p{N}][\p{L}\p{N} _.-]{0,39}$/u.test(key)
}

export function isSafeTagColor(color: string): boolean {
  return /^#[0-9a-fA-F]{6}$/.test(color)
}
