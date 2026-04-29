# AI Planner UI Guideline (Locked)

## Purpose
- 이 문서는 AI Planner 데스크톱 앱의 UI 기준을 고정한다.
- 어떤 AI/개발자가 작업하더라도 이 문서를 우선 기준으로 사용한다.
- 레이아웃 전면 변경은 금지하며, 기능 추가는 기존 UI 구성을 보존하는 방식으로만 진행한다.

## Product UI Rules
- Tone: retro_game
- Color mode: blue_navy
- Density: compact
- Motion level: medium
- Character panel weight: main_focus
- Font style: pixel
- Scope locked first: main + settings + reward modal

## Style Tokens
```json
{
  "color": {
    "bg": "#EAF3FF",
    "panel": "#FFFFFF",
    "primary": "#1E5EBE",
    "primaryDark": "#174A96",
    "border": "#1F3F6B",
    "textMain": "#10233E",
    "textSub": "#4F6788",
    "accent": "#FFD34D",
    "success": "#2DBE60",
    "warning": "#FF9A3D"
  },
  "font": {
    "title": "pixel style",
    "body": "readable pixel style",
    "size": [12, 14, 16, 20]
  },
  "radius": {
    "panel": 8,
    "button": 6
  },
  "border": {
    "main": "2px solid #1F3F6B"
  },
  "shadow": {
    "panel": "0 2px 0 #143056"
  },
  "spacing": {
    "base": 8
  }
}
```

## Main Screen Layout
- HeaderBar: 날짜, Theme 버튼, 설정 버튼, 코인 상태
- TodoMissionPanel: 오늘 미션 + 완료 미션 2열
- DailyNotesPanel: 짧은 메모 영역
- MyPointsPanel: 포인트 상태 + 게이지 + 다음 보상까지 남은 점수
- FeatureUnlockPanel: 잠금 슬롯 5개 + 잠금 해제 버튼
- EventPanel: 다가오는 이벤트
- CharacterChatPanel: 캐릭터 초상, 대사, 입력창, 전송 버튼

## Settings Screen Layout
- Theme tab: 테마 선택, UI scale
- Soul tab: 말투, 성향, 응원 강도, 금지 표현
- AI Dialog tab: template only 모드, API key 설정, provider 선택
- Data & Share tab: 로컬 저장 경로, 공유 큐 상태, Drive 연결 상태

## Reward Modal Layout
- Step 1 Pending: 잠금 상태 카드 노출
- Step 2 RevealAnimation: 1.2~1.8초 중간 강도 연출
- Step 3 Result: 보상명, 등급, 포인트/아이템, 캐릭터 대사
- Buttons: Keep / Share Reaction / Close

## Non-negotiable Constraints
- 보상 공개 전에는 보상 내용을 표시하지 않는다.
- API key가 없어도 전체 앱은 정상 동작해야 한다.
- UI는 레퍼런스 메인 화면 분위기를 유지하고 전면 재디자인하지 않는다.

## Change Policy
- 이 문서의 항목을 변경하려면 `docs/ui-change-log.md`에 이유를 먼저 기록한다.
- 변경 전/후 스크린샷 비교를 남긴다.
