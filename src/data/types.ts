// Shared types for the game data.

export type Category =
  | 'Хүндлэх ёс'
  | 'Зочлох ёс'
  | 'Аюулгүй байдал'
  | 'Бэлгэдэл'
  | 'Дом'
  | 'Итгэл үнэмшил';

export const ALL_CATEGORIES: Category[] = [
  'Хүндлэх ёс',
  'Зочлох ёс',
  'Аюулгүй байдал',
  'Бэлгэдэл',
  'Дом',
  'Итгэл үнэмшил',
];

export type CharId = 'grandpa' | 'grandma' | 'child';

/** Small illustration used inside visual answer cards. */
export type ArtKind =
  | 'step-on'
  | 'straddle'
  | 'step-over'
  | 'knife-flat'
  | 'knife-in-plate'
  | 'knife-up'
  | 'exit-me'
  | 'exit-grandpa'
  | 'exit-together';

export type SceneKey =
  | 'countryside'
  | 'entrance'
  | 'interior'
  | 'tea'
  | 'boots'
  | 'salt'
  | 'meat'
  | 'milk'
  | 'child'
  | 'farewell'
  | 'bonus';

export type Interaction =
  | 'text'
  | 'exterior'
  | 'cards'
  | 'floorplan'
  | 'dialogue'
  | 'knives'
  | 'farewell';

export interface Option {
  id: string;
  text: string;
  correct: boolean;
  art?: ArtKind;
}

export interface DialogueLine {
  who: CharId;
  line: string;
}

export interface Scenario {
  id: string;
  title: string;
  scene: SceneKey;
  stage: string;
  narrative: string;
  dialogue?: DialogueLine[];
  question: string;
  options: Option[];
  interaction: Interaction;
  /** Short statement of the traditional correct action (shown in feedback). */
  correctAction: string;
  /** Source-based explanation ("Яагаад болохгүй гэж?"). */
  explanation: string;
  /** Extra note for modern readers, shown after the explanation. */
  modernNote?: string;
  /** Category label as written in the design brief. */
  categoryLabel: string;
  /** Library categories (multi-tag). */
  categories: Category[];
  /** Page(s) in the digitized PDF. */
  page: string;
  /** Who reacts after the answer. */
  reactor: CharId;
}

export interface Custom {
  id: string;
  name: string;
  /** What action is avoided. */
  avoided: string;
  /** How the book explains it. */
  bookSays: string;
  categories: Category[];
  page: string;
  /** True when this entry is part of the 10-question core game. */
  core: boolean;
}

export type AchievementId =
  | 'tseergui'
  | 'bosgo'
  | 'tsai'
  | 'dom'
  | 'learner';

export interface Achievement {
  id: AchievementId;
  name: string;
  how: string;
}

export const BOOK_REF =
  'Х. Нямбуу, Ц. Нацагдорж. (2008). «Монголчуудын цээрлэх ёсны хураангуй толь». Улаанбаатар.';
