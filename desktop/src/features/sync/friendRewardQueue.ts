import type { FriendRewardEnvelope, RewardItem } from "../../types";

function encodePayload(payload: string): string {
  return btoa(unescape(encodeURIComponent(payload)));
}

function decodePayload(encoded: string): string {
  return decodeURIComponent(escape(atob(encoded)));
}

export function createHiddenReward(
  senderId: string,
  receiverId: string,
  reward: RewardItem,
): FriendRewardEnvelope {
  const hiddenReward = "Surprise reward is locked";
  const encryptedPayload = encodePayload(JSON.stringify(reward));
  return {
    id: crypto.randomUUID(),
    senderId,
    receiverId,
    revealCondition: { minPoints: 100 },
    hiddenReward,
    encryptedPayload,
    createdAt: new Date().toISOString(),
    status: "pending",
  };
}

export function revealHiddenReward(
  envelope: FriendRewardEnvelope,
  myPoints: number,
): RewardItem | null {
  const required = envelope.revealCondition.minPoints ?? 0;
  if (myPoints < required) return null;
  const parsed = JSON.parse(decodePayload(envelope.encryptedPayload)) as RewardItem;
  envelope.status = "revealed";
  return parsed;
}
