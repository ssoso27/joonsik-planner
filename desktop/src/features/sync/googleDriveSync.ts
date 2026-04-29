import type { FriendRewardEnvelope } from "../../types";

export type DriveSyncConfig = {
  accessToken?: string;
  appFolderName: string;
};

export class GoogleDriveSync {
  private config: DriveSyncConfig;

  constructor(config?: Partial<DriveSyncConfig>) {
    this.config = {
      appFolderName: "AIPlannerRewards",
      ...config,
    };
  }

  isConnected(): boolean {
    return Boolean(this.config.accessToken);
  }

  connect(accessToken: string) {
    this.config.accessToken = accessToken;
  }

  async uploadRewardQueue(queue: FriendRewardEnvelope[]): Promise<{
    ok: boolean;
    message: string;
  }> {
    if (!this.isConnected()) {
      return { ok: false, message: "Google Drive not connected" };
    }
    // 2차 구현: 실제 Drive API 업로드 로직 연결 예정.
    return { ok: true, message: `Mock upload success (${queue.length} items)` };
  }

  async downloadRewardQueue(): Promise<FriendRewardEnvelope[]> {
    if (!this.isConnected()) return [];
    // 2차 구현: 실제 Drive API 다운로드 로직 연결 예정.
    return [];
  }
}
