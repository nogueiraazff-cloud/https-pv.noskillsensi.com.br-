export interface ChatOption {
  id?: string;
  text: string;
  action?: 'redirect' | 'panel_preview' | 'next';
  next?: number;
  highlight?: boolean;
}

export interface BotMessageDef {
  message: string;
  delay?: number;
  isVideo?: boolean;
  videoUrl?: string;
  options?: ChatOption[];
  next?: number;
}

export interface MessageItem {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  isVideo?: boolean;
  videoUrl?: string;
  timestamp: string;
}

export interface AppConfig {
  accountName: string;
  verified: boolean;
  avatarUrl: string;
  category: string;
  followersCount: string;
  postsCount: string;
  salesPageUrl: string;
  onlineStatus: string;
  videoEmbedUrl: string;
  flow: BotMessageDef[];
}
