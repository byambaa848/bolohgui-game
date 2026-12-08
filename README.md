# БОЛОХГҮЙ! — Монгол айлд зочлох 10 сорилт

React + TypeScript + Tailwind CSS + Lucide + HTML5 Canvas + localStorage.

## Ажиллуулах

```bash
npm install
npm run dev        # хөгжүүлэлт
npm run build      # tsc + нэг файлтай dist/index.html
npm test           # логикийн 16 тест (vitest)
```

## Бүтэц

- `src/data/` — `scenarios.ts` (10 сорилт), `bonus.ts` (нэмэлт горим), `customs.ts` (сан), `meta.ts` (цол, амжилт, үгс)
- `src/lib/game.ts` — shuffle, оноо (хариултаас бодогдоно), цол, амжилтын нөхцөл, хуваалцах текст
- `src/components/` — WelcomeScreen, JourneyMap, CharacterDialogue, ScenarioCard, VisualChoice, GerFloorPlan, FeedbackPanel, ScoreTracker, ResultScreen, AchievementGallery, CulturalLibrary, ShareCardGenerator
- `src/art/` — гар зурсан SVG дүр зураг (10 + нэмэлт)

## Эх сурвалжийг шалгах хэрэгтэй зүйлс

Номын PDF хавсаргаагүй тул хуудасны дугаар, тайлбарыг **таны өгсөн өгөгдлөөс** шууд авсан бөгөөд номтой тулгаж баталгаажуулаагүй.

- Нэмэлт горимын 6 цээрийн тайлбар нь зөвхөн таны жагсаалтын нэр + хуудсыг давтсан хураангуй өгүүлбэр. Номын бодит өгүүлбэрээр солих нь зүйтэй (`src/data/bonus.ts`).
- «Алга ташихтай холбоотой цээр» (х. 9) агуулга нь тодорхойгүй тул **оруулаагүй**.
- Q1 зураг дээр «баруун тал» нь гэрийн үүд рүү харахад зүүн гар талд байрлана (үүд өмнө зүгт гэсэн таамаглал). Хэрэв номын чиглэл өөр бол `ZONES` (`VisualChoice.tsx`)-ыг солино.
- Q3 давхрын зураг хураангуй, хэмжээгүй схем.
- Түүхийн өгүүлэмж, яриа зохиомол.
