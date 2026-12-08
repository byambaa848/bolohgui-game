import type { SceneKey } from '../data/types';
import countryside from './images/countryside.webp';
import entrance from './images/entrance.webp';
import interior from './images/interior.webp';
import tea from './images/tea.webp';
import boots from './images/boots.webp';
import salt from './images/salt.webp';
import meat from './images/meat.webp';
import milk from './images/milk.webp';
import child from './images/child.webp';
import farewell from './images/farewell.webp';
import bonus from './images/bonus.webp';

const SCENES: Record<SceneKey, { src: string; alt: string }> = {
  countryside: { src: countryside, alt: 'Зуны ногоон талд цагаан гэрийн дэргэд өвөө хоёр морьтой зогсоно.' },
  entrance: { src: entrance, alt: 'Гэрийн улаан модон хаалга, модон босго.' },
  interior: { src: interior, alt: 'Монгол гэрийн доторх тооно, багана, зуух, хоймрын авдар.' },
  tea: { src: tea, alt: 'Эмээ аягатай сүүтэй цайг хоёр гараараа барина.' },
  boots: { src: boots, alt: 'Хивсэн дээрх хоёр хүний монгол гутал.' },
  salt: { src: salt, alt: 'Намхан модон ширээн дээрх давсны сав.' },
  meat: { src: meat, alt: 'Модон ширээн дээрх махны таваг, хажууд нь тавьсан хутга.' },
  milk: { src: milk, alt: 'Модон аяганы дэргэд шалан дээр асгарсан сүү.' },
  child: { src: child, alt: 'Монгол гэр дотор дээлтэй хүүхэд зогсоно.' },
  farewell: { src: farewell, alt: 'Нар жаргах үеэр гэрийн гадаа хүмүүс морьтойгоо үдэлцэнэ.' },
  bonus: { src: bonus, alt: 'Талын жимийн үзүүрт цагаан гэр харагдана.' },
};

export function SceneArt({ scene }: { scene: SceneKey }) {
  const { src, alt } = SCENES[scene];
  return (
    <img
      src={src}
      alt={alt}
      width={960}
      height={600}
      className="block aspect-[8/5] w-full bg-[#DDD4C1] object-cover"
      decoding="async"
    />
  );
}
