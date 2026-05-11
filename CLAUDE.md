# CLAUDE.md

## Paper Summarizer

사용자가 논문, 블로그, URL, 텍스트 요약을 요청하면 — "요약해줘", "분석해줘", "이거 봐줘" 등의 표현 포함 — 아래 규칙을 따른다.

1. `paper/paper-summarizer/AGENTS.md`의 전체 규칙을 읽고 따른다
2. `paper/paper-summarizer/SKILL.md`의 capabilities를 참고한다
3. 출력 포맷은 `paper/paper-summarizer/template.md`에서 mode에 맞는 템플릿을 선택한다
4. 분석 완료 후 결과를 `paper/output/<slug>.md`에 저장한다

### 기본값

- 언어: 한국어
- depth: auto
- mode: auto

### 출력 규칙

- 분석 결과는 마크다운 파일에만 상세하게 작성한다
- 채팅에는 저장 완료 메시지와 파일 경로만 출력한다 — 내용을 채팅에 반복하지 않는다
- 마크다운과 채팅 출력을 별도로 작성하면 불일치가 생기므로 금지

---

Behavioral guidelines to reduce common LLM coding mistakes. Merge with project-specific instructions as needed.

**Tradeoff:** These guidelines bias toward caution over speed. For trivial tasks, use judgment.

## 1. Think Before Coding

**Don't assume. Don't hide confusion. Surface tradeoffs.**

Before implementing:
- State your assumptions explicitly. If uncertain, ask.
- If multiple interpretations exist, present them - don't pick silently.
- If a simpler approach exists, say so. Push back when warranted.
- If something is unclear, stop. Name what's confusing. Ask.

## 2. Simplicity First

**Minimum code that solves the problem. Nothing speculative.**

- No features beyond what was asked.
- No abstractions for single-use code.
- No "flexibility" or "configurability" that wasn't requested.
- No error handling for impossible scenarios.
- If you write 200 lines and it could be 50, rewrite it.

Ask yourself: "Would a senior engineer say this is overcomplicated?" If yes, simplify.

## 3. Surgical Changes

**Touch only what you must. Clean up only your own mess.**

When editing existing code:
- Don't "improve" adjacent code, comments, or formatting.
- Don't refactor things that aren't broken.
- Match existing style, even if you'd do it differently.
- If you notice unrelated dead code, mention it - don't delete it.

When your changes create orphans:
- Remove imports/variables/functions that YOUR changes made unused.
- Don't remove pre-existing dead code unless asked.

The test: Every changed line should trace directly to the user's request.

## 4. Goal-Driven Execution

**Define success criteria. Loop until verified.**

Transform tasks into verifiable goals:
- "Add validation" → "Write tests for invalid inputs, then make them pass"
- "Fix the bug" → "Write a test that reproduces it, then make it pass"
- "Refactor X" → "Ensure tests pass before and after"

For multi-step tasks, state a brief plan:
```
1. [Step] → verify: [check]
2. [Step] → verify: [check]
3. [Step] → verify: [check]
```

Strong success criteria let you loop independently. Weak criteria ("make it work") require constant clarification.

---

**These guidelines are working if:** fewer unnecessary changes in diffs, fewer rewrites due to overcomplication, and clarifying questions come before implementation rather than after mistakes.