import { applySoulFilter } from "../../character/soulProfile";
import type { DialogContext, DialogProvider } from "../../../types";

const baseLines: Record<DialogContext["event"], string[]> = {
  task_done: [
    "좋아, 한 칸 전진했어.",
    "완료 처리 깔끔해. 다음도 갈 수 있어.",
    "지금 페이스 아주 좋아.",
  ],
  reward_open: [
    "보상 공개! 이건 오늘의 증거야.",
    "열어볼 시간이다. 기대해도 좋아.",
    "준비됐지? 깜짝 보상이다.",
  ],
  daily_start: [
    "오늘도 시작하자. 작은 완료 하나면 충분해.",
    "첫 체크만 하면 흐름이 살아난다.",
    "지금 시작하면 저녁이 편해진다.",
  ],
  remind: [
    "잠깐만 집중하면 바로 끝낼 수 있어.",
    "한 개만 처리하자. 리듬이 다시 온다.",
    "내가 옆에서 보고 있어. 할 수 있어.",
  ],
};

function pickOne(lines: string[]): string {
  return lines[Math.floor(Math.random() * lines.length)];
}

export const templateProvider: DialogProvider = {
  providerName: "template",
  async getLine(context) {
    const base = pickOne(baseLines[context.event]);
    const withName = `${context.soul.characterName}: ${base}`;
    return applySoulFilter(withName, context.soul);
  },
};
