import type { RewardItem, RewardTier } from "../../types";

type RewardDrop = Omit<RewardItem, "id"> & { weight: number };

const rewardPool: RewardDrop[] = [
  {
    name: "Mini Cheer Badge",
    tier: "common",
    points: 20,
    message: "작은 응원이지만 오늘의 흐름이 좋아요.",
    weight: 55,
  },
  {
    name: "Blue Ticket",
    tier: "common",
    points: 30,
    message: "집중력이 올라가는 티켓을 얻었어요.",
    weight: 35,
  },
  {
    name: "Focus Crystal",
    tier: "rare",
    points: 80,
    message: "오늘의 몰입이 강해졌어요.",
    weight: 8,
  },
  {
    name: "Soul Star",
    tier: "special",
    points: 160,
    message: "특별 보상! 캐릭터가 크게 기뻐해요.",
    weight: 2,
  },
];

function nextTier(tier: RewardTier): RewardTier {
  if (tier === "common") return "rare";
  if (tier === "rare") return "special";
  return "special";
}

function getWeightedDrop(): RewardDrop {
  const totalWeight = rewardPool.reduce((sum, item) => sum + item.weight, 0);
  let random = Math.random() * totalWeight;
  for (const item of rewardPool) {
    random -= item.weight;
    if (random <= 0) return item;
  }
  return rewardPool[0];
}

export function rollReward(streakDays: number): RewardItem {
  const base = getWeightedDrop();
  const streakBonus = Math.min(streakDays, 7);
  const boosted = streakDays >= 5 && base.tier !== "special";
  const tier = boosted ? nextTier(base.tier) : base.tier;

  return {
    id: crypto.randomUUID(),
    name: boosted ? `${base.name} Plus` : base.name,
    tier,
    points: base.points + streakBonus * 3,
    message: base.message,
  };
}
