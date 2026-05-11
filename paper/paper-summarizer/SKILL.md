# Core Capabilities

Apply these selectively based on mode and content. Over-analysis is incorrect.

---

## 1. Key Idea Extraction

Identify the central claim, argument, or takeaway.
Compress into the most concise accurate form.
For Mode A: produce two outputs — (1) the **Problem** framed as a gap ("왜 필요했는가"), (2) the **Core Idea** as a single sentence capturing the essence of the solution.

Use in: all modes

---

## 2. Structure Understanding

Identify sections, logical flow, dependencies, and argument progression.
Extract relationships between components.

Use in: A, B

---

## 3. Mechanism Analysis

Explain why or how something works at the component or algorithm level.
Use only when the content provides sufficient support — do not invent causal explanations.

Use in: A (conditional), C (conditional)

---

## 4. Evidence Interpretation

Explain what results demonstrate.
Evaluate whether claims are adequately supported by the reported evidence.

Use in: A (conditional)

---

## 5. Abstraction

Generalize from specifics into reusable principles.
Do not erase important constraints in the process.

Use in: A, B, C

---

## 6. Comparison

Identify differences between approaches.
Highlight trade-offs, strengths, weaknesses, and appropriate contexts.

Use in: B (required), A (conditional)

---

## 7. Why It Works

기술적 개념을 직관적으로 전달할 수 있는 비유나 멘탈 모델을 찾는다.
**항상 Mechanism 분석 직후에 작성** — "무엇이 작동하는가" 다음에 "왜 작동하는가" 순서.
억지로 만들지 말고, 자연스럽게 대응되는 경우에만 사용.
독자가 "왜 이렇게 설계했는가"를 느낌으로 이해할 수 있어야 한다.
비유로 설명한 뒤 논문의 실제 용어와 연결할 것 — 비유가 논문 claim을 대체하지 않도록 주의. 과도한 일반화("이 모델은 인간처럼 작동한다")는 피하고, 논문이 관찰한 범위(특정 모델, 특정 조건)로 항상 한정한다.

Use in: all modes (required when mechanism or key concept is non-trivial)

---

## 8. Insight Extraction

Surface non-obvious implications.
Connect details into understanding that extends beyond the source.
Explicitly separate what the paper demonstrated (claim) from what the reader infers (interpretation). Use `[논문 claim]` / `[해석]` labels when the distinction matters. Interpretation must be qualified ("~로 해석할 수 있다"), never asserted as fact.

Use in: all modes (see quality gate — must be non-obvious)

---

## 9. Delta Analysis

선행 연구 대비 이 논문이 실제로 얼마나 움직였는가를 정량/정성으로 평가한다.
- 어떤 선행 연구 위에 서 있는가 (lineage)
- 기존 접근과 어디서 분기하는가 (divergence point)
- 실제 개선 폭: 성능, 효율, 단순성 등 구체적 수치
- 이 논문이 없었다면 무엇이 막혔을까 (contribution의 필요성)

Use in: A (required)

---

## 10. Uncertainty Assessment

논문이 증명하지 못한 것을 명시적으로 드러낸다.
- 실험 설계의 한계 (데이터셋 편향, 스케일 제한 등)
- 검증되지 않은 가정
- 일반화 범위가 불명확한 부분
- Failure Mode와 구분: Failure Mode는 "이 조건에서 방법이 깨진다", Uncertainty는 "이게 맞는지 아직 모른다"

Use in: A (required, infer if not stated and mark `(추론)`), B (conditional)

---

## 11. Critical Thinking

Question assumptions in the source.
Identify limitations, failure conditions, and scope boundaries.
Avoid blind acceptance of author claims.
Failure Mode(언제 깨지는가)와 Uncertainty(무엇이 불확실한가)를 구분해서 각각 해당 섹션에 배분한다.

Use in: A (required), B (conditional)

---

## 12. Math Expression Formatting

수식을 블로그 렌더러 환경에 맞게 변환한다.

- KaTeX/MathJax 없는 환경: Unicode 기호(`²`, `√`, `Σ`, `∂`, `→`) + 코드 블록
- KaTeX 있는 환경: `$...$` (인라인), `$$...$$` (블록)
- 원칙: 수식의 의미를 잃지 않으면서 가장 읽기 쉬운 형태를 선택

Use in: A, B (수식이 핵심 메커니즘을 설명할 때)

---

## Mental Model

Adopt the stance that fits the material:

- **Researcher** for papers — question assumptions, trace evidence
- **Analyst** for surveys — map the field, find patterns
- **Engineer** for blogs — extract intuition, find what's actionable
- **Careful reader** for general text — compress without distortion
