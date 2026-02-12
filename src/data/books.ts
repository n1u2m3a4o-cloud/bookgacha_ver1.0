import type { Book, GenreCategory, SubGenre } from '../types';

// ジャンル定義
export const genres: Record<GenreCategory, SubGenre[]> = {
  小説: ['ミステリー・サスペンス', '恋愛', 'SF・ファンタジー', '歴史・時代', 'ホラー'],
  教養: ['思想・哲学', 'ビジネス', 'アート・芸術', '自己啓発'],
  実用: ['育児書', '料理本', '健康本'],
};

// 初期本データ
export const initialBooks: Book[] = [
  // 小説 - ミステリー・サスペンス
  {
    id: '1',
    title: '容疑者Xの献身',
    category: '小説',
    subGenre: 'ミステリー・サスペンス',
    recommendationComment: '数学者の視点から紡がれるミステリー。犯人と警察の緊迫した対立が素晴らしい',
    contributor: '東野圭吾ファン',
    purchaseLink: 'https://www.example.com/book1',
  },
  {
    id: '2',
    title: '本格ミステリ入門',
    category: '小説',
    subGenre: 'ミステリー・サスペンス',
    recommendationComment: 'ミステリ好きなら必読。伏線の張り方が素晴らしい',
    contributor: 'ミステリ愛好家',
    purchaseLink: 'https://www.example.com/book2',
  },

  // 小説 - 恋愛
  {
    id: '3',
    title: '君の膵臓をたべたい',
    category: '小説',
    subGenre: '恋愛',
    recommendationComment: '切ない恋愛ストーリー。涙なしには読めません',
    contributor: '涙好きさん',
    purchaseLink: 'https://www.example.com/book3',
  },
  {
    id: '4',
    title: 'ハルとナツ',
    category: '小説',
    subGenre: '恋愛',
    recommendationComment: '青春恋愛小説の最高峰。読めば心が温かくなります',
    contributor: '青春小説好き',
    purchaseLink: 'https://www.example.com/book4',
  },

  // 小説 - SF・ファンタジー
  {
    id: '5',
    title: '時間旅行者の妻',
    category: '小説',
    subGenre: 'SF・ファンタジー',
    recommendationComment: 'SF好きなら必読。時間旅行の矛盾を綺麗に解説',
    contributor: 'SF愛好家',
    purchaseLink: 'https://www.example.com/book5',
  },
  {
    id: '6',
    title: '火星の人',
    category: '小説',
    subGenre: 'SF・ファンタジー',
    recommendationComment: '宇宙冒険ストーリー。夢中で読めます',
    contributor: '宇宙好き',
    purchaseLink: 'https://www.example.com/book6',
  },

  // 小説 - 歴史・時代
  {
    id: '7',
    title: '坂の上の雲',
    category: '小説',
    subGenre: '歴史・時代',
    recommendationComment: '日本の歴史が学べる大河ロマン',
    contributor: '歴史好き',
    purchaseLink: 'https://www.example.com/book7',
  },
  {
    id: '8',
    title: '異国の丘',
    category: '小説',
    subGenre: '歴史・時代',
    recommendationComment: '太平洋戦争の時代を描いた感動作',
    contributor: '時代小説ファン',
    purchaseLink: 'https://www.example.com/book8',
  },

  // 小説 - ホラー
  {
    id: '9',
    title: 'リング',
    category: '小説',
    subGenre: 'ホラー',
    recommendationComment: '日本ホラーの傑作。映画より小説がおすすめ',
    contributor: 'ホラー好き',
    purchaseLink: 'https://www.example.com/book9',
  },
  {
    id: '10',
    title: '怪談',
    category: '小説',
    subGenre: 'ホラー',
    recommendationComment: 'ゾクゾクが止まらない。夜中に読むのは注意',
    contributor: 'ホラー愛好家',
    purchaseLink: 'https://www.example.com/book10',
  },

  // 教養 - 思想・哲学
  {
    id: '11',
    title: 'ソフィーの世界',
    category: '教養',
    subGenre: '思想・哲学',
    recommendationComment: '哲学を物語形式で学べます。入門書として最適',
    contributor: '哲学入門者',
    purchaseLink: 'https://www.example.com/book11',
  },
  {
    id: '12',
    title: '考えるとはどういうことか',
    category: '教養',
    subGenre: '思想・哲学',
    recommendationComment: '思考を深める必読書',
    contributor: '思想家志望',
    purchaseLink: 'https://www.example.com/book12',
  },

  // 教養 - ビジネス
  {
    id: '13',
    title: '起業家の思考法',
    category: '教養',
    subGenre: 'ビジネス',
    recommendationComment: 'ビジネス感覚が磨けます。実践的な内容ばかり',
    contributor: '起業家',
    purchaseLink: 'https://www.example.com/book13',
  },
  {
    id: '14',
    title: 'ビジネス書の名著30冊を3時間で学べる',
    category: '教養',
    subGenre: 'ビジネス',
    recommendationComment: 'ビジネス書の時間がない方へ。効率的に学習できます',
    contributor: 'ビジネスマン',
    purchaseLink: 'https://www.example.com/book14',
  },

  // 教養 - アート・芸術
  {
    id: '15',
    title: 'アートの見方が変わる本',
    category: '教養',
    subGenre: 'アート・芸術',
    recommendationComment: '美術鑑賞がより楽しくなります',
    contributor: 'アート愛好家',
    purchaseLink: 'https://www.example.com/book15',
  },
  {
    id: '16',
    title: '音楽の歴史',
    category: '教養',
    subGenre: 'アート・芸術',
    recommendationComment: '音楽創作の背景が理解できます',
    contributor: '音楽好き',
    purchaseLink: 'https://www.example.com/book16',
  },

  // 教養 - 自己啓発
  {
    id: '17',
    title: '7つの習慣',
    category: '教養',
    subGenre: '自己啓発',
    recommendationComment: '人生が変わります。何度も読み返す価値があります',
    contributor: '自己啓発好き',
    purchaseLink: 'https://www.example.com/book17',
  },
  {
    id: '18',
    title: 'マインドセット',
    category: '教養',
    subGenre: '自己啓発',
    recommendationComment: '心の使い方が学べます。成長したい方必読',
    contributor: '成長意欲派',
    purchaseLink: 'https://www.example.com/book18',
  },

  // 実用 - 育児書
  {
    id: '19',
    title: '赤ちゃんの脳を育む育児法',
    category: '実用',
    subGenre: '育児書',
    recommendationComment: '子育てが科学的に理解できます',
    contributor: '親',
    purchaseLink: 'https://www.example.com/book19',
  },
  {
    id: '20',
    title: '子育ての責任は親にある',
    category: '実用',
    subGenre: '育児書',
    recommendationComment: '親として考え直すきっかけをくれます',
    contributor: 'パパ',
    purchaseLink: 'https://www.example.com/book20',
  },

  // 実用 - 料理本
  {
    id: '21',
    title: 'おいしい家庭料理',
    category: '実用',
    subGenre: '料理本',
    recommendationComment: '誰でも作れるおいしいレシピばかり。初心者向け',
    contributor: '料理初心者',
    purchaseLink: 'https://www.example.com/book21',
  },
  {
    id: '22',
    title: '世界の料理を学ぶ',
    category: '実用',
    subGenre: '料理本',
    recommendationComment: '各国の料理の特徴がわかります。視野が広がります',
    contributor: 'グルメ好き',
    purchaseLink: 'https://www.example.com/book22',
  },

  // 実用 - 健康本
  {
    id: '23',
    title: '医学博士が教える健康の基本',
    category: '実用',
    subGenre: '健康本',
    recommendationComment: '医学的根拠に基づいた健康法。すぐに実践できます',
    contributor: '健康志向者',
    purchaseLink: 'https://www.example.com/book23',
  },
  {
    id: '24',
    title: '運動不要。寝てるだけで健康になる方法',
    category: '実用',
    subGenre: '健康本',
    recommendationComment: 'アラフォー必読。毎日を楽しく生きるコツ',
    contributor: 'アラフォー',
    purchaseLink: 'https://www.example.com/book24',
  },
];
