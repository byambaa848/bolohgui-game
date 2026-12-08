# БОЛОХГҮЙ! — Монгол айлд зочлох 10 сорилт

React + TypeScript + Tailwind CSS + Lucide + HTML5 Canvas + localStorage.

## Хөгжүүлэх

GitHub дэх энэ төсөлд вэб тоглоомын засварлах эх код `src/`, 2.5D Godot төсөл `game3d/` хавтаст бий. Төслийг хуулж аваад үндсэн хавтсаас дараах командуудыг ашиглана.

```bash
npm ci
npm run dev
npm test
npm run build
```

`npm run build` нь сайтад байрлуулах `dist/index.html` болон `dist/assets/` хавтсыг үүсгэнэ. Хэрэв браузерт шууд нээдэг нэг HTML хувилбар хэрэгтэй бол `npm run build:standalone` ажиллуулаад `dist-standalone/index.html`-ийг ашиглана. Зураг, код засахдаа `src/` дахь эх файлуудаа өөрчилнө.

**2.5D хувилбар.** Godot Project Manager дээр `game3d/project.godot`-ийг Import хийж, F5 дарна. Удирдлага, шалгалт, PC экспортын алхмыг [Godot төслийн заавраас](game3d/README.md) харна.

## Бүтэц

- `src/data/` — `scenarios.ts` (10 сорилт), `bonus.ts` (нэмэлт горим), `customs.ts` (сан), `meta.ts` (цол, амжилт, үгс)
- `src/lib/game.ts` — shuffle, оноо (хариултаас бодогдоно), цол, амжилтын нөхцөл, хуваалцах текст
- `src/components/` — WelcomeScreen, JourneyMap, CharacterDialogue, ScenarioCard, VisualChoice, GerFloorPlan, FeedbackPanel, ScoreTracker, ResultScreen, AchievementGallery, CulturalLibrary, ShareCardGenerator
- `src/art/` — WebP үзэгдлүүд болон сонголтын SVG зураг

## Эх сурвалж

Үндсэн 10 сорилт болон нэмэлт 7 асуултын тайлбарыг Х. Нямбуу, Ц. Нацагдорж нарын «Монголчуудын цээрлэх ёсны хураангуй толь» (2008, 2021 оны цахим хувилбар)-ийн PDF хуудастай тулгав. Дүрүүдийн яриа, үйл явдал зохиомол. Гэрийн доторх зураг нь хураангуй схем юм.
