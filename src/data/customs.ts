import type { Custom } from './types';
import { SCENARIOS } from './scenarios';
import { BONUS } from './bonus';

// Cultural library "Цээрийн учир": built from the scenario data so the quiz and
// the library can never disagree.

const AVOIDED: Record<string, string> = {
  q1: 'Зочин гэрийн зүүн талд мориноос буух.',
  q2: 'Босгон дээр гишгэх, босго дамнан зогсох.',
  q3: 'Урилгагүй хойморт суух, бурхан шүтээний өмнө суух.',
  q4: 'Эздийн өргөн барьсан цай идээнээс амсахгүй гарах.',
  q5: 'Хүний өсгий дээр гишгэх.',
  q6: 'Давсыг гараар шууд өгч авалцах.',
  q7: 'Махтай таваг дотор хутга үлдээх, хутганы ирийг дээш харуулж тавих.',
  q8: 'Сүү асгах.',
  q9: 'Орон гэртээ исгэрэх.',
  q10: 'Гэрээс гарах дарааллыг ахмад, дүүмэд хүний хувьд буруу баримтлах.',
  b1: 'Энгэр задгай, ханцуй шамлан айлд орох.',
  b2: 'Ахмад хүнийг нэрээр нь дуудах.',
  b3: 'Аягаа хөмөрч тавих.',
  b4: 'Баганын хоорондуур гарах.',
  b5: 'Гал голомтод хог шатаах.',
  b6: 'Бичиг ном дээгүүр алхах.',
  b7: 'Алга таших.',
};

export const CUSTOMS: Custom[] = [
  ...SCENARIOS.map((s) => toCustom(s, true)),
  ...BONUS.map((s) => toCustom(s, false)),
];

function toCustom(s: (typeof SCENARIOS)[number], core: boolean): Custom {
  return {
    id: s.id,
    name: s.title,
    avoided: AVOIDED[s.id] ?? '',
    bookSays: s.explanation,
    categories: s.categories,
    page: s.page,
    core,
  };
}
