/// <reference types="vite/client" />

type AppPaths = {
  userData: string;
  save: string;
  assets: string;
  logs: string;
  shareQueue: string;
};

interface Window {
  plannerDesktop?: {
    getAppPaths: () => Promise<AppPaths>;
  };
}
