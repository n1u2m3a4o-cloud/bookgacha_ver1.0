// ジャンルの型定義
export type GenreCategory = '小説' | '教養' | '実用';

export type NovelSubGenre = 'ミステリー・サスペンス' | '恋愛' | 'SF・ファンタジー' | '歴史・時代' | 'ホラー';
export type BizSubGenre = '思想・哲学' | 'ビジネス' | 'アート・芸術' | '自己啓発';
export type PracSubGenre = '育児書' | '料理本' | '健康本';

export type SubGenre = NovelSubGenre | BizSubGenre | PracSubGenre;

// 本の型定義
export interface Book {
  id: string;
  title: string;
  category: GenreCategory;
  subGenre: SubGenre;
  recommendationComment: string;
  contributor: string;
  purchaseLink?: string;
}

// おすすめ投稿の型定義
export interface Recommendation {
  id: string;
  title: string;
  category: GenreCategory;
  subGenre: SubGenre;
  reason: string;
  snsAccountName?: string;
  submittedAt: Date;
  status: 'pending' | 'approved';
}

// アプリケーションのモード
export type AppMode = 'selection' | 'gacha' | 'recommendation' | 'submission-complete';
