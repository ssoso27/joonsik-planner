# AI Planner MVP Scope (Locked)

## Goal
- Windows에서 exe로 바로 실행 가능한 개인 플래너 앱을 만든다.
- 핵심 루프는 `Task complete -> random reward -> character response`로 고정한다.

## In Scope (MVP 1st Release)
- Electron + React + TypeScript desktop app
- Windows NSIS exe build (`electron-builder`)
- Main screen UI (retro game tone)
- Task/mission 관리
- Point/level/progress bar
- Weighted random reward engine
- Reward history
- Soul profile 설정 (말투/성향/강도/금지 표현)
- Dialog system (template default + optional LLM adapter)
- Local save store (save/assets/logs)
- Local friend reward mock flow

## Out of Scope (Later)
- 실시간 멀티 유저
- 완전한 클라우드 동기화
- 고급 경제/마켓 시스템
- 자동 업데이트 운영

## Phase Plan
1. App shell + exe build pipeline
2. Main/Settings/Reward modal UI lock
3. Game loop and reward system
4. Soul and dialog integration
5. Local friend reward mock
6. Google Drive encrypted sharing
7. Stabilization and release checks

## Friend Surprise Reward Policy
- 친구가 보낸 보상은 공개 전까지 본인이 알 수 없어야 한다.
- payload는 암호화 저장을 기본으로 한다.
- reveal 조건 충족 전에는 메타 정보만 보여준다.

## Google Drive Expansion (Phase 2)
- OAuth 연결
- app folder 기반 동기화
- encrypted payload upload/download
- conflict rule: latest event wins + event merge log

## Done Criteria
- Task 완료 시 포인트와 랜덤 보상이 즉시 반영된다.
- Soul 설정에 따라 대사 톤이 바뀐다.
- API key 없어도 앱은 완전 동작한다.
- 생성된 exe를 친구 PC에서 바로 실행할 수 있다.
