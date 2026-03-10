export type Category = 'All' | 'Merchants' | 'Tourism' | 'Music';

export interface User {
  id: string;
  name: string;
  username: string;
  avatar: string;
  isVerified: boolean;
  bio?: string;
  phone?: string;
  telegram?: string;
  followers?: string;
  following?: string;
  likesCount?: string;
}

export interface Video {
  id: string;
  url: string;
  thumbnail: string;
  caption: string;
  user: User;
  likes: number;
  shares: number;
  category: Category;
  ctaText?: string;
  ctaLink?: string;
  hashtags?: string[];
  isLive?: boolean;
}

export interface DigitalGift {
  id: string;
  name: string;
  nameAm: string;
  icon: string;
  cost: number;
}

export interface Wallet {
  balance: number;
  currency: 'Diamond';
}

export interface Transaction {
  id: string;
  type: 'Purchase' | 'Gift';
  amount: number;
  date: string;
  description: string;
}

export interface ChatMessage {
  id: string;
  userId: string;
  username: string;
  avatar: string;
  text: string;
  gift?: {
    name: string;
    icon: string;
  };
}

export interface LiveStream {
  id: string;
  creator: User;
  viewerCount: number;
  videoUrl: string;
  title: string;
}