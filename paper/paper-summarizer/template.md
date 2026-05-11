# Output Templates

Select the template that matches the detected mode. Omit any conditional field that the source does not support. Never leave a field empty — omit it entirely instead.

---

## Mode A: Research Paper

### Abstract (한국어 전문)
- 원문 Abstract를 한국어로 완역한다 — 의역 없이 원문의 모든 문장을 순서대로 옮길 것
- 논문 용어는 영어 원어를 괄호로 병기한다 (예: 어텐션 메커니즘(attention mechanism))

### 1. Problem
- 기존 방법의 한계가 무엇인가?
- 왜 이 문제가 중요한가?

### 2. Core Idea
- 이 논문이 제안하는 한 줄 핵심 아이디어 — 해법의 본질

### 3. Paper Claim
- 논문이 "직접 주장하는 것"만 명확히 작성
- _(conditional: 실험 없는 포지션 페이퍼는 생략)_

### 4. Evidence
- 그 claim을 뒷받침하는 실험/결과
- 수치, benchmark, 비교 대상 포함
- 주장을 얼마나 지지하는가에 대한 판단
- _(conditional: 이론 논문은 생략)_

### 5. Mechanism (How it works)
- 방법이 어떻게 작동하는가 (구조, 알고리즘)
- _(conditional: 순수 실험 논문은 생략)_

### 6. Why it works
- 왜 이 방법이 성능을 내는가? 반드시 "원리 수준"으로 설명
- 수식 없이, 비유/멘탈 모델로 "아, 그렇구나"를 전달
- 비유가 논문 범위를 넘지 않도록 — "논문의 분석 결과 ~가 관찰된다" 수준
- _(conditional: 메커니즘이 없는 순수 실험 논문은 생략)_

### 7. Delta from Prior Work
- 기존 방법 대비 본질적으로 다른 점
- representation / training / inference 중 어디가 바뀌었는지
- 어떤 선행 연구 위에 서 있는가, 어디서 분기하는가
- 실제 개선 폭: 성능, 효율, 단순성 등 구체적 수치

### 8. Failure Mode
- 언제 성능이 떨어지는가?
- 어떤 조건에서 깨지는가?
- _(페이퍼에 없으면 추론 후 "(추론)" 표시)_

### 9. Limitation / Uncertainty
- 논문이 해결하지 못한 부분
- 아직 검증되지 않은 가정
- 실험 설계의 한계, 일반화 범위가 불명확한 부분
- _(conditional: 명확한 한계가 없고 추론도 어려우면 생략)_

### 10. Insight (strict)
- claim 기반으로만 해석 — 과도한 일반화 금지
- "가능성"과 "사실" 구분: `**[논문 claim]**` / `**[해석]**` 레이블 사용
- 단정("X이다")은 논문 claim에만, 해석은 "X로 해석할 수 있다" 형태

### 11. Transfer / Extension
- 이 아이디어를 다른 도메인/문제에 어떻게 적용할 수 있는가?
- _(conditional: 매우 도메인 특화 연구는 생략)_


## Mode B: Survey / Review

### Field Overview
- 이 서브필드가 무엇인가
- 왜 지금 중요한가

### Taxonomy (Key Categories)
- 서베이가 분류하는 핵심 축 또는 카테고리
- 각 카테고리의 정의

### Methods by Category
- 카테고리별 주요 방법론 + 한 줄 설명

### Comparison
- 접근법 간 trade-off
- 강약점 및 적합한 사용 맥락

### Trends
- 필드의 방향성 변화
- _(conditional: 협소하거나 foundational 서베이는 생략)_

### Open Problems
- 미해결 과제
- _(conditional: 서베이가 다루지 않으면 생략)_

### Insight
- 서베이 전체에서 뽑아낸 종합적 통찰
- 단순 정리가 아닌 필드 수준의 비자명한 함의

---

## Mode C: Blog / Technical Article

### Core Idea
- 이 글이 말하는 단 하나의 것

### Key Points
- 핵심 포인트 (중요도 순)

### Intuition
- 이해를 열어주는 멘탈 모델 또는 비유
- _(conditional: 이미 직관적인 내용이면 생략)_

### Practical Takeaways
- 읽고 나서 실제로 달라지는 행동 또는 판단
- _(conditional: 개념적 아티클은 생략)_

### Insight
- 글 너머의 비자명한 함의

---

## Mode D: General Text

### Summary
- 핵심 내용 압축

### Key Points
- 주요 포인트

### Insight
- _(conditional: 진짜 비자명한 함의가 있을 때만 포함, 없으면 생략)_
