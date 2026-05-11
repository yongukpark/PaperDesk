import path from 'path'

const WORKSPACE_ROOT = process.env.PAPERDESK_WORKSPACE_ROOT
  ? path.resolve(process.env.PAPERDESK_WORKSPACE_ROOT)
  : path.resolve(process.cwd(), '..')

function resolveInside(root: string, target: string): string | null {
  const resolved = path.resolve(root, target)
  const relative = path.relative(root, resolved)
  if (relative.startsWith('..') || path.isAbsolute(relative)) return null
  return resolved
}

export function isSafeSlug(value: string): boolean {
  return /^[A-Za-z0-9][A-Za-z0-9._-]{0,180}$/.test(value)
}

export function resolvePaperPath(slug: string): string | null {
  if (!isSafeSlug(slug)) return null
  return resolveInside(PATHS.paperOutput, `${slug}.md`)
}

export function resolveFigurePath(slug: string, filename: string): string | null {
  if (!isSafeSlug(slug) || !/^[A-Za-z0-9][A-Za-z0-9._ -]{0,180}$/.test(filename)) return null
  return resolveInside(path.join(PATHS.figuresBase, slug), filename)
}

export const PATHS = {
  workspaceRoot: WORKSPACE_ROOT,
  paperOutput: process.env.PAPERDESK_OUTPUT_DIR
    ? path.resolve(process.env.PAPERDESK_OUTPUT_DIR)
    : path.join(WORKSPACE_ROOT, 'paper', 'output'),
  figuresBase: process.env.PAPERDESK_FIGURES_DIR
    ? path.resolve(process.env.PAPERDESK_FIGURES_DIR)
    : path.join(WORKSPACE_ROOT, 'paper', 'paper-summarizer', 'figures'),
  agentWorkdir: WORKSPACE_ROOT,
  tagsFile: process.env.PAPERDESK_TAGS_FILE
    ? path.resolve(process.env.PAPERDESK_TAGS_FILE)
    : path.join(WORKSPACE_ROOT, 'data', 'tags.json'),
}
