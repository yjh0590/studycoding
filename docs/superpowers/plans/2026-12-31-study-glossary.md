# 코딩 용어 공부집 구현 계획

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 용어마다 정의·비유·그림 세 칸 카드를 파트별로 보여 주는 정적 공부 페이지.

**Architecture:** `terms.js`가 `window.TERMS` 배열을 채우고, `app.js`가 그 배열로 파트 탭·검색·카드를 그린다. 순수 함수(`filterTerms`, `checkTerms`)는 Node에서도 불러올 수 있게 내보내 `test.js`로 검사한다.

**Tech Stack:** HTML, CSS, 순수 JavaScript(클래식 스크립트), 테스트는 Node 내장 `assert`.

**Spec:** `docs/superpowers/specs/2026-12-31-study-glossary-design.md`

## Global Constraints

- 인라인 `<script>`·`onclick=` 금지, 스크립트는 `<script src>`만.
- `fetch` 금지. 데이터는 `window.TERMS = [...]`.
- CSP: `default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data:; connect-src 'none'; object-src 'none'; base-uri 'self'; form-action 'none'`
- 상대 경로만. 외부 라이브러리 없음.
- 파트 순서: `DB 기초`, `Supabase`, `Git`.

## Review Focus

- 검색어 대소문자·공백: `" RLS "`, `"rls"` 모두 RLS 카드를 찾아야 함 → Task 1 테스트.
- 검색 결과 0개: 빈 화면 대신 "찾는 용어가 없어요" 안내 → Task 2.
- `diagram` 없는 용어: 그림 칸 자체가 없어야 함 → Task 2.
- 주소 `#없는-id`: 오류 없이 전체 목록 → Task 2.
- `related`에 없는 id: 링크를 그리지 않고 콘솔 경고 → Task 1 테스트(`checkTerms`).

---

### Task 1: 순수 함수와 테스트

**Files:** Create `app.js`(함수 부분), `test.js`

**Interfaces:**
- Produces: `filterTerms(terms, part, query) -> term[]` (`part`가 `"전체"`면 파트 무시, `query`는 trim·소문자로 `term`·`en`·`definition`에서 찾음), `checkTerms(terms) -> string[]` (id 중복, 없는 `related` 대상, 필수 필드 `id/part/term/definition/analogy` 누락을 경고 문자열로).

- [ ] 테스트 작성: `filterTerms(sample,"Supabase","")`은 Supabase만, `filterTerms(sample,"전체"," RLS ")`는 RLS 카드 포함, 중복 id·없는 related는 `checkTerms` 결과 길이 2.
- [ ] `node test.js` 실패 확인 → 구현 → 통과 확인.
- [ ] `node test.js`가 실제 `terms.js` 데이터에 대해 `checkTerms(TERMS).length === 0`도 검사(Task 3 이후 통과).

### Task 2: 화면 (`index.html`, `style.css`, `app.js` 그리기)

- [ ] `index.html`: CSP 메타, 제목, 검색창(`<input type="search">`), 탭 영역, 카드 영역, `terms.js` → `app.js` 순서.
- [ ] 탭은 `<button aria-pressed>`, 카드는 `<article id="{id}">`, 세 칸은 `① 정의 / ② 비유 / ③ 그림` 머리표, 그림은 `role="img"`와 `aria-label`.
- [ ] `location.hash`가 있는 id면 그 카드로 스크롤·강조.
- [ ] 넓으면 세 칸 가로, 720px 이하 세로.

### Task 3: 용어 내용 (`terms.js`)

- [ ] 스펙의 23개 용어 + `rls-vs-fk` 비교 카드. 외래키·RLS·커밋·푸시는 그림 필수.
- [ ] `node test.js` 통과, 브라우저(헤드리스 Edge) 스크린샷으로 확인 후 커밋.
