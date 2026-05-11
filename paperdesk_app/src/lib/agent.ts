export type LogEntry =
  | { type: 'stdout'; content: string }
  | { type: 'stderr'; content: string }
  | { type: 'status'; content: string }
  | { type: 'done'; exitCode: number | null }

export interface HistoryItem {
  command: string
  date: string
  exitCode: number | null
}

export const HISTORY_KEY = 'paperdesk_command_history'
export const HISTORY_MAX = 20
