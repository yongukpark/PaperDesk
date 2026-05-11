import { spawn } from 'child_process'

export const dynamic = 'force-dynamic'

export async function POST(req: Request) {
  if (process.env.PAPERDESK_ENABLE_AGENT !== 'true') {
    return new Response('assistant endpoint is disabled', { status: 403 })
  }
  if (!isLocalRequest(req) && process.env.PAPERDESK_ALLOW_REMOTE_AGENT !== 'true') {
    return new Response('assistant endpoint is local-only', { status: 403 })
  }

  const body = await req.json().catch(() => null) as { command?: unknown } | null
  if (!body || typeof body.command !== 'string') {
    return new Response('invalid', { status: 400 })
  }
  const command: string = body.command ?? ''

  if (!command.trim() || command.length > 2000) {
    return new Response('invalid', { status: 400 })
  }

  const stream = new ReadableStream({
    start(controller) {
      const enc = new TextEncoder()
      let closed = false
      const send = (obj: object) => {
        if (closed) return
        try {
          controller.enqueue(enc.encode(`data: ${JSON.stringify(obj)}\n\n`))
        } catch {
          closed = true
        }
      }
      const closeStream = () => {
        if (closed) return
        closed = true
        controller.close()
      }

      send({ type: 'status', content: '실행 중...' })

      const keepalive = setInterval(() => {
        if (closed) { clearInterval(keepalive); return }
        try { controller.enqueue(enc.encode(': ping\n\n')) } catch { clearInterval(keepalive) }
      }, 15000)

      const agentBin = process.env.PAPERDESK_AGENT_BIN || 'claude'
      const allowedTools = process.env.PAPERDESK_AGENT_TOOLS || 'Read,WebFetch'
      const agentWorkdir = process.env.PAPERDESK_AGENT_WORKDIR || process.cwd()
      const proc = spawn(
        agentBin,
        ['-p', command, '--output-format', 'stream-json', '--include-partial-messages', '--verbose', '--allowedTools', allowedTools],
        {
          cwd: agentWorkdir,
          shell: false,
          stdio: ['ignore', 'pipe', 'pipe'],
          env: process.env,
        }
      )

      req.signal.addEventListener('abort', () => {
        clearInterval(keepalive)
        proc.kill('SIGTERM')
        closeStream()
      })

      proc.stdout.on('error', () => {})
      proc.stderr.on('error', () => {})

      let stdoutBuf = ''
      proc.stdout.on('data', (d: Buffer) => {
        stdoutBuf += d.toString()
        const lines = stdoutBuf.split('\n')
        stdoutBuf = lines.pop() ?? ''
        for (const line of lines) {
          if (!line.trim()) continue
          try {
            const evt = JSON.parse(line)
            const text = extractText(evt)
            if (text) send({ type: 'stdout', content: text })
          } catch {
            send({ type: 'stdout', content: line })
          }
        }
      })

      proc.stderr.on('data', (d: Buffer) => send({ type: 'stderr', content: d.toString() }))

      proc.on('close', (code: number | null) => {
        clearInterval(keepalive)
        send({ type: 'done', exitCode: code })
        closeStream()
      })

      proc.on('error', (err: Error) => {
        clearInterval(keepalive)
        send({ type: 'stderr', content: `Failed to start assistant: ${err.message}` })
        send({ type: 'done', exitCode: -1 })
        closeStream()
      })
    },
  })

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
    },
  })
}

function isLocalRequest(req: Request): boolean {
  const host = req.headers.get('host') ?? ''
  const forwardedHost = req.headers.get('x-forwarded-host') ?? ''
  const value = forwardedHost || host
  return (
    value.startsWith('localhost') ||
    value.startsWith('127.0.0.1') ||
    value.startsWith('[::1]')
  )
}

function extractText(evt: Record<string, unknown>): string | null {
  if (evt.type === 'content_block_delta') {
    const delta = evt.delta as Record<string, unknown> | undefined
    if (delta?.type === 'text_delta' && typeof delta.text === 'string') return delta.text
  }
  if (evt.type === 'assistant') {
    const msg = evt.message as Record<string, unknown> | undefined
    const content = msg?.content as Array<Record<string, unknown>> | undefined
    const text = content?.find((c) => c.type === 'text')?.text
    if (typeof text === 'string') return text
  }
  return null
}
