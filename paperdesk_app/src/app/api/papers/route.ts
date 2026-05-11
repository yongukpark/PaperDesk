import { NextResponse } from 'next/server'
import { getAllPapers } from '@/lib/papers'

export function GET() {
  const papers = getAllPapers()
  return NextResponse.json(papers)
}
