import type { Achievement, CharId } from './types';
import grandpa from '../art/images/grandpa.webp';
import grandma from '../art/images/grandma.webp';
import child from '../art/images/portrait-child.webp';

export const ACHIEVEMENTS: Achievement[] = [
  { id: 'tseergui', name: 'Цээргүй зочин', how: '10 асуултыг бүгдийг нь зөв хариулна.' },
  { id: 'bosgo', name: 'Босгоны мастер', how: 'Босгыг зөв давж, гэрт урьсан суудалд тухална.' },
  { id: 'tsai', name: 'Цайны мэргэн', how: 'Цай, давс, хутганы 3 асуултыг зөв хариулна.' },
  { id: 'dom', name: 'Домын мэдлэгтэн', how: 'Сүү асгах болон өсгий дээр гишгэх цээрийг зөв арилгана.' },
  { id: 'learner', name: 'Алдаанаасаа суралцагч', how: 'Дахин тоглож, өмнөх тоглолтын оноогоо ахиулна.' },
];

export const CHARACTERS: Record<CharId, { name: string; portrait: string; color: string }> = {
  grandpa: { name: 'Өвөө', portrait: grandpa, color: '#1E2A3A' },
  grandma: { name: 'Гэрийн эмээ', portrait: grandma, color: '#B83B2A' },
  child: { name: 'Гэрийн хүүхэд', portrait: child, color: '#D49A2A' },
};

export const CORRECT_REACTIONS = [
  'Ашгүй дээ, миний хүү ёсоо мэддэг юм байна.',
  'Өвөө нь чамаар бахархлаа.',
  'За, чи чинь нарийн ёс мэддэг хүн юм аа!',
  'Яг зөв, хүү минь. Сайхан байна шүү!',
  'Үүнийг чинь хэн хэлж өгсөн юм бэ? Сайн байна!',
];

export const WRONG_REACTIONS = [
  'Өө хүү минь, ингэдэггүй юм аа.',
  'За яах вэ, мэдээд авчих.',
  'Дараагийн удаа санаж яваарай.',
  'Хотод энэ ёсыг тэр бүр хэлдэггүй байж магадгүй шүү.',
  'Зүгээр дээ, мэдэхгүй байсан ч одоо мэдлээ.',
];

export const INTRO_LINE =
  'За, миний хүү. Монгол айлд зочлоход мэдэж явбал зохих олон ёс бий. Өнөөдөр өөрийгөө нэг сориод үзэх үү?';

export const LIBRARY_DISCLAIMER =
  'Энэхүү тоглоом нь Монголчуудын уламжлалт цээрлэх ёсны талаарх танин мэдэхүйн бүтээл юм. Цээрлэх ёс нь нутаг орон, цаг үе, гэр бүлийн уламжлалаас хамааран ялгаатай байж болно.';

export const REFLECTION = {
  question: 'Таны бодлоор цээрлэх ёс гэж юу вэ?',
  options: [
    'Хүндлэл, хүмүүжлийн уламжлал.',
    'Амьдралын туршлагаас үүссэн дүрэм.',
    'Итгэл үнэмшил, мухар сүсэг.',
    'Эдгээрийн хослол.',
  ],
  conclusion:
    'Зарим цээр нь хүндлэл, аюулгүй байдалтай холбоотой бол зарим нь бэлгэдэл, уламжлалт итгэл үнэмшлээс үүдэлтэй байдаг.',
};
