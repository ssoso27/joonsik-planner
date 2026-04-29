export type RewardTier = "common" | "rare" | "special";

export type RewardItem = {
  id: string;
  name: string;
  tier: RewardTier;
  points: number;
  message: string;
};

export type TaskItem = {
  id: string;
  title: string;
  points: number;
  done: boolean;
  createdAt: string;
  completedAt?: string;
};

export type SoulProfile = {
  style: "soft" | "strict" | "hot";
  mood: "calm" | "focus" | "fun";
  cheerLevel: 1 | 2 | 3 | 4 | 5;
  bannedWords: string[];
  characterType: "PresetCharacter" | "OriginalCharacter";
  characterName: string;
};

export type DialogContext = {
  userName: string;
  soul: SoulProfile;
  event: "task_done" | "reward_open" | "daily_start" | "remind";
  reward?: RewardItem;
  task?: TaskItem;
};

export type DialogProvider = {
  providerName: string;
  getLine: (context: DialogContext) => Promise<string>;
};

export type FriendRewardEnvelope = {
  id: string;
  senderId: string;
  receiverId: string;
  revealCondition: {
    minPoints?: number;
    taskCount?: number;
  };
  hiddenReward: string;
  encryptedPayload: string;
  createdAt: string;
  status: "pending" | "revealed";
};

export type PlannerState = {
  points: number;
  level: number;
  streakDays: number;
  dailyNotes: string;
  tasks: TaskItem[];
  rewards: RewardItem[];
  soul: SoulProfile;
  latestLine: string;
  theme: "blue_navy" | "dark_navy";
};
