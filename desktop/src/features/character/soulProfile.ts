import type { SoulProfile } from "../../types";

export const defaultSoulProfile: SoulProfile = {
  style: "soft",
  mood: "focus",
  cheerLevel: 3,
  bannedWords: [],
  characterType: "OriginalCharacter",
  characterName: "Othello",
};

export function applySoulFilter(line: string, soul: SoulProfile): string {
  let filtered = line;
  soul.bannedWords.forEach((word) => {
    if (word.trim()) {
      filtered = filtered.replaceAll(word, "...");
    }
  });

  if (soul.style === "strict") return `집중 모드: ${filtered}`;
  if (soul.style === "hot") return `좋아, 가속한다! ${filtered}`;
  return filtered;
}
