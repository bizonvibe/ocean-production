import {buildChapter, musicVolumeFor} from '../../../chapter/build';
import type {Word} from '../../../chapter/types';
import {BASE} from './paths';
import * as S from './scenes';
import meta from './voice.json';
import words from './voice.captions.json';
import silences from './voice.silences.json';

/**
 * Глава 16 «Миссия Виктора Весково — прорыв „Limiting Factor“» (сценарий «Тайны Тонга», 33:30–35:45).
 * 7 сцен по ТЗ ocean-animations (projects/tonga-trench/16_limiting-factor) + стоки NOAA Ocean Exploration
 * (судно у берегов Самоа, ровное дно, тёмный каменистый склон, спуск аппарата у Пуэрто-Рико) и ИИ-реконструкции
 * (аппарат на палубе, стеклянные микросферы, титановая сфера в стенде, лучи аппарата у дна желоба).
 * Не взяты: «аппарат-deep-discoverer-на-палубе» (логотип NOAA на корпусе, это не «Limiting Factor»),
 * «погрузка-океанографических-роботов» и «шторм-во-время-работы…» (погрузка ROV в порту и палуба с логотипом,
 * не по словам диктора), интервью из ролика о Самоа (крупные лица).
 * Музыка: электронная «Floating Cities» под схему корпуса → после «Но инженерия выдержала» уходит в ноль,
 * оркестровая «At Launch» — на погружении в Бездну Горизонт (по «Подбор и лицензия.txt»), обе Kevin MacLeod.
 */
const MUSIC_1 = musicVolumeFor(-20.9); // «Floating Cities»
const MUSIC_2 = musicVolumeFor(-16.7); // «At Launch»
const AI = 'AI-generated reconstruction (OpenAI ImageGen)';
const NOAA = 'NOAA Ocean Exploration';
const SAMOA = 'экспедиция-и-работа-аппарата-у-самоа.mp4';

export const tongaCh16 = buildChapter({
	id: 'Tonga-ch16',
	label: 'Тайны Тонга, глава 16',
	words: words as Word[],
	silences: silences as [number, number][],
	durationMs: meta.durationMs,
	base: BASE,
	leadS: 1.5,
	gaps: [
		['плаву', 400],
		['осознать', 500],
	],
	plans: ({at, atEnd}) => {
		const b = {
			us: at('американский') - 0.3,
			dno: at('опуститься') - 0.3,
			s02: at('по') - 0.3,
			deck: at('его', 2) - 0.3,
			again: at('снова') - 0.3,
			s03: at('сердце') - 0.3,
			micro: at('она') - 0.3,
			s04: at('здесь') - 0.3,
			deep: at('дне') - 0.45,
			s05: at('около') - 0.3,
			test: at('поэтому') - 0.3,
			s06: at('инженерия') - 0.5,
			rays: at('одиночку') - 0.3,
			s07: at('впервые') - 0.3,
			tail: atEnd('величии') + 0.6,
		};
		return [
			{start: 0, scene: S.Scene01, anchors: [[0, 0], [at('2019') - 0.2, 0.5], [b.us, 12]]},
			// «Американский исследователь… задумал экспедицию»: исследовательское судно идёт вдоль берега Самоа.
			{start: b.us, xIn: 12, stock: {src: SAMOA, credit: `${NOAA}, 2026 American Samoa ROV + Mapping Exploration`, opts: {startFromSeconds: 398.9, playbackRate: 0.7, zoom: [1.04, 1.12], panX: -20, origin: '50% 40%', dim: 0}}},
			// «…опуститься на дно самых глубоких точек всех пяти океанов»: камера аппарата над ровным дном (край ROV срезан).
			{start: b.dno, xIn: 12, stock: {src: SAMOA, credit: `${NOAA}, 2026 American Samoa ROV + Mapping Exploration`, opts: {startFromSeconds: 57, playbackRate: 0.8, zoom: [1.12, 1.2], panX: 0, origin: '20% 55%', dim: 0}}},
			{start: b.s02, xIn: 12, scene: S.Scene02, anchors: [[b.s02, 19], [at('limiting'), 27], [b.deck, 31]]},
			// «Его можно было отправлять на предельную глубину…» — аппарат экспедиции на палубе (ИИ).
			{start: b.deck, xIn: 12, stock: {src: 'ии-аппарат-экспедиции-five-deeps-на-палубе-реконструкция.jpg', credit: AI, opts: {zoom: [1.02, 1.1], panX: 0, origin: '50% 45%', dim: 0}}},
			// «…снова и снова»: аппарат уходит под воду с борта судна.
			{start: b.again, xIn: 12, stock: {src: 'спуск-аппарата-у-пуэрто-рико.mp4', credit: `Video courtesy of ${NOAA}, Exploration of Deepwater Habitats off Puerto Rico and the U.S. Virgin Islands`, opts: {startFromSeconds: 6.2, zoom: [1.04, 1.12], panX: 0, origin: '40% 55%', dim: 0}}},
			{start: b.s03, xIn: 12, scene: S.Scene03, anchors: [[b.s03, 35], [at('титановая'), 36], [at('полтора'), 38.6], [at('девяносто'), 41], [at('синтактная') - 0.2, 47], [b.micro, 52]]},
			// «Она лёгкая, почти не сжимается…» — полые стеклянные микросферы крупно (ИИ).
			{start: b.micro, xIn: 12, stock: {src: 'ии-стеклянные-микросферы-синтактической-пены-реконструкция.jpg', credit: AI, opts: {zoom: [1.02, 1.14], panX: 0, origin: '30% 70%', dim: 0}}},
			{start: b.s04, xIn: 12, scene: S.Scene04, anchors: [[b.s04, 57.3], [b.deep, 63.8]]},
			// «На дне желоба на каждый квадратный сантиметр корпуса давит больше тонны»: тёмный каменистый склон.
			{start: b.deep, xIn: 12, stock: {src: SAMOA, credit: `${NOAA}, 2026 American Samoa ROV + Mapping Exploration`, opts: {startFromSeconds: 176.25, playbackRate: 0.62, zoom: [1.04, 1.12], panX: 0, origin: '40% 50%', dim: 0}}},
			{start: b.s05, xIn: 12, scene: S.Scene05, anchors: [[b.s05, 65.6], [at('1100'), 66.2], [at('микротрещина'), 70], [at('схлопнулся'), 72], [at('воздух') - 0.2, 74], [at('раскалился') - 0.1, 76], [at('осознать'), 79.5], [b.test, 82]]},
			// «Поэтому сферу испытывали в барокамере…» — титановая сфера в стенде (ИИ).
			{start: b.test, xIn: 12, stock: {src: 'ии-титановая-сфера-подводного-аппарата-реконструкция.jpg', credit: AI, opts: {zoom: [1.02, 1.12], panX: 0, origin: '50% 50%', dim: 0}}},
			{start: b.s06, xIn: 12, scene: S.Scene06, anchors: [[b.s06, 104], [at('выдержала'), 105], [b.rays, 108]]},
			// «…в одиночку опустился в Бездну Горизонт»: лучи аппарата над дном желоба (ИИ).
			{start: b.rays, xIn: 12, stock: {src: 'ии-лучи-аппарата-у-дна-желоба-тонга-реконструкция.jpg', credit: AI, opts: {zoom: [1.02, 1.14], panX: 0, origin: '70% 30%', dim: 0}}},
			{start: b.s07, xIn: 12, scene: S.Scene07, anchors: [[b.s07, 108.4], [at('увидели'), 111], [at('жутком'), 120], [b.tail, 128], [b.tail + 6, 135]]},
		];
	},
	extraSfx: ({atEnd}) => [
		// После «Но инженерия выдержала» электроника уходит в ноль, оркестровая тема входит с нуля.
		{src: `${BASE}/music/02 At Launch.mp3`, atMs: Math.round((atEnd('выдержала') + 0.3) * 1000), startFromSeconds: 0, volume: MUSIC_2, crossfadeMusic: 2, fadeInSeconds: 3},
	],
	sceneSfx: [],
	music: {src: `${BASE}/music/01 Floating Cities.mp3`, volume: MUSIC_1, boostInPauses: false, startFromSeconds: 1, durationSeconds: 70},
	accents: [{text: '≈ 10 823 м', match: '823', durationMs: 2400, position: 'center'}],
	stockTarget: 0.4,
	tailS: 6, // проход сквозь стекло иллюминатора под музыку → глава 17
});

export const CREDITS_TONGA_CH16 = [
	'Research vessel off American Samoa; seafloor and rocky slope (video) — NOAA Ocean Exploration, 2026 American Samoa ROV + Mapping Exploration, public domain',
	'ROV deployment off Puerto Rico (video) — Video courtesy of NOAA Ocean Exploration, Exploration of Deepwater Habitats off Puerto Rico and the U.S. Virgin Islands for Biotechnology Potential, public domain',
	'AI-generated reconstructions (submersible on deck, glass microspheres of syntactic foam, titanium sphere in a test stand, submersible lights at the trench floor) — OpenAI ImageGen',
	'Animations — Ocean Animations (projects/tonga-trench, chapter 16)',
	'Music: «Floating Cities», «At Launch» — Kevin MacLeod (incompetech.com), CC BY 4.0',
	'Voice: Google Gemini TTS (Orus)',
	'Facts: DSV Limiting Factor (Triton 36000/2) built by Triton Submarines for Victor Vescovo; Five Deeps Expedition 2018–2019; pressure hull — Ti-6Al-4V titanium sphere, 90 mm wall, 1.5 m inner diameter, two hemispheres; syntactic foam TG11500 (Trelleborg); hull tested at the Krylov State Research Centre above full-ocean-depth pressure; DNV certification for repeated full-ocean-depth dives (DNV «Dive to the ultimate abyss»); 16 000 psi ≈ 1 100 atm; adiabatic compression of air 1 → 1 100 atm gives ≈ 2 000 °C (T₂ = T₁·(p₂/p₁)^0.286), not the Sun’s surface (≈ 5 500 °C); first (solo) human dive to Horizon Deep, Tonga Trench, 10 June 2019, 10 823 ± 10 m (Five Deeps Expedition press release; Stewart & Jamieson 2019, Earth-Science Reviews)',
];
