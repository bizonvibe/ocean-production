import {buildChapter, musicVolumeFor} from '../../../chapter/build';
import type {Word} from '../../../chapter/types';
import {BASE} from './paths';
import * as S from './scenes';
import meta from './voice.json';
import words from './voice.captions.json';
import silences from './voice.silences.json';

/**
 * Глава 7 «Гонка холодной войны и трофейный рекорд» (сценарий «Тайны Тонга», 13:15–15:30).
 * 8 сцен по ТЗ ocean-animations (projects/tonga-trench/07_gonka-kholodnoy-voyny) + стоки:
 * старт TIROS II и спуск подлодки на верфи под флагами (кинохроника Universal, 1960), кинохроника о Спутнике
 * (Universal-International, 1957), историческое фото «Триеста» (ВМС США), рисунок «Триеста» на дне из сюжета DVIDS,
 * спуск в толщу и глубоководная медуза (NOAA Ocean Exploration, ролик из главы 1, другие моменты),
 * ИИ-реконструкции (Бездна Горизонт — та же, что в главе 1, другой ракурс; «Триест» спускают за борт).
 * Не взяты: архив NASA о Джоне Гленне (320×180, крупные лица, не о теме), ИИ-«военный корабль 1960-х»
 * (современный эсминец с радарами — анахронизм), ИИ-спутник и ИИ-ракета (есть настоящая хроника и анимация),
 * музейные кадры DVIDS («Триест II» в Кипорте с толпой, титры-плашки с именами) и титульные карточки кинохроники.
 * Музыка: «Investigations» → «Hiding Your Reality» при появлении «Триеста» (1958), обе Kevin MacLeod.
 */
const MUSIC_1 = musicVolumeFor(-19.6); // «Investigations»
const MUSIC_2 = musicVolumeFor(-17.4); // «Hiding Your Reality»
const AI = 'AI-generated reconstruction (OpenAI ImageGen)';
const TIROS = 'Universal Studios newsreel (1960), CC0 / Wikimedia Commons';

export const tongaCh07 = buildChapter({
	id: 'Tonga-ch07',
	label: 'Тайны Тонга, глава 7',
	words: words as Word[],
	silences: silences as [number, number][],
	durationMs: meta.durationMs,
	base: BASE,
	leadS: 1.5,
	gaps: [
		['войны', 500],
		['систем', 400],
		['реванша', 400],
		['глубже', 300],
		['журналах', 500],
	],
	plans: ({at, atEnd}) => {
		const b = {
			s02: at('мир') - 0.3,
			tiros: at('50-е') - 0.3,
			lab: at('учёные') - 0.3,
			life: at('жизнью') - 0.3,
			s03: at('но') - 0.3,
			news: at('после') - 0.3,
			s04: at('октября') - 0.5,
			flags: at('сша') - 0.3,
			s05: at('им') - 0.3,
			s06a: at('самую') - 0.3,
			sound: at('1952') - 0.4,
			s01: at('нужно') - 0.3,
			s06b: at('но', 2) - 0.3,
			s07: at('второе') - 0.3,
			photo: atEnd('журналах') + 0.15,
			s08: at('построили') - 0.4,
			ai: at('теперь') - 0.4,
			dive: at('погружению') + 0.7,
		};
		return [
			// «Почему желоб Тонга так долго оставался в тени»: тёмный рельеф Бездны Горизонт (ИИ, кадр из главы 1, другой ракурс).
			{start: 0, stock: {src: 'projects/tonga/ch01/stock/ии-бездна-горизонт-рельеф-желоба-тонга-реконструкция.jpg', credit: AI, opts: {zoom: [1.16, 1.04], panX: 30, origin: '60% 65%', dim: 0.1}}},
			{start: b.s01, xIn: 12, scene: S.Scene01, anchors: [[b.s01, 2.6], [at('холодной'), 10], [b.tiros, 13]]},
			// «В 50-е и 60-е годы»: настоящий старт ракеты (TIROS II, 1960).
			{start: b.tiros, xIn: 10, stock: {src: 'запуск-метеоспутника-tiros-ii-1960.mp4', credit: TIROS, opts: {startFromSeconds: 2.4, zoom: [1.04, 1.14], panX: 0, origin: '50% 45%', dim: 0}}},
			{start: b.s02, xIn: 12, scene: S.Scene02, anchors: [[b.s02, 23.5], [at('двумя'), 25.6], [at('космосом'), 27], [at('глубинами'), 30.4], [b.lab, 35]]},
			// «Учёные, конечно, изучали»: учёные 1960 года у приборов (та же хроника).
			{start: b.lab, xIn: 10, stock: {src: 'запуск-метеоспутника-tiros-ii-1960.mp4', credit: TIROS, opts: {startFromSeconds: 64.5, zoom: [1.06, 1.14], panX: 20, origin: '55% 45%', dim: 0}}},
			// «…и жизнь, и геологию океанского дна»: глубоководная медуза (NOAA, кадр из главы 1, другой момент).
			{start: b.life, xIn: 10, stock: {src: 'projects/tonga/ch01/stock/обзор-водной-толщи.mp4', credit: 'NOAA Ocean Exploration', opts: {startFromSeconds: 27, zoom: [1.04, 1.12], panX: 0, dim: 0}}},
			{start: b.s03, xIn: 12, scene: S.Scene03, anchors: [[b.s03, 36.4], [at('деньги'), 37.4], [at('доставались'), 39.8], [at('экосистемом'), 44], [at('биологией'), 45.6], [at('геологией'), 47.2], [at('рекорд'), 49], [b.news, 53]]},
			// «После запуска советского Спутника»: кинохроника 1957 года (анимированный старт ракеты, без титров).
			{start: b.news, xIn: 10, stock: {src: 'универсал-кинохроника-спутник-1957.mp4', credit: 'Universal-International Newsreel (1957), public domain / Wikimedia Commons', opts: {startFromSeconds: 15.4, zoom: [1.08, 1.16], panX: 0, origin: '50% 45%', dim: 0}}},
			{start: b.s04, xIn: 12, scene: S.Scene04, anchors: [[b.s04, 54.8], [at('октября'), 56.5], [b.flags, 61]]},
			// «США жаждали реванша»: американские флаги на верфи (спуск подлодки, хроника 1960).
			{start: b.flags, xIn: 10, stock: {src: 'запуск-метеоспутника-tiros-ii-1960.mp4', credit: TIROS, opts: {startFromSeconds: 118.6, zoom: [1.06, 1.14], panX: -20, origin: '50% 50%', dim: 0}}},
			{start: b.s05, xIn: 12, scene: S.Scene05, anchors: [[b.s05, 66.4], [at('абсолютный'), 67], [at('неоспоримый'), 70], [b.s06a, 73.6]]},
			// «Самую глубокую точку Тонги к тому времени уже нашли»: спуск в синюю толщу (NOAA, ролик из главы 1, другой момент).
			{start: b.s06a, xIn: 10, stock: {src: 'projects/tonga/ch01/stock/обзор-водной-толщи.mp4', credit: 'NOAA Ocean Exploration', opts: {startFromSeconds: 3.5, zoom: [1.04, 1.14], panX: 0, dim: 0}}},
			{start: b.sound, xIn: 12, scene: S.Scene06, anchors: [[b.sound, 76.2], [at('1952'), 76.6], [at('название'), 77.8], [b.s06b, 78.4], [at('марианская'), 79], [at('100'), 80.2], [at('доля'), 88], [at('туда'), 96], [b.s07, 100.5]]},
			{start: b.s07, xIn: 12, scene: S.Scene07, anchors: [[b.s07, 101.3], [at('место'), 102], [at('заголовка'), 106], [b.photo, 109.5]]},
			// «В 1958 году ВМС США купили батискаф „Триест“»: настоящий «Триест» на воде (фото ВМС США).
			{start: b.photo, xIn: 10, stock: {src: 'триест-историческое-фото.jpg', credit: 'U.S. Navy, public domain / Wikimedia Commons', opts: {zoom: [1.04, 1.22], panX: 0, origin: '52% 52%', dim: 0}}},
			{start: b.s08, xIn: 12, scene: S.Scene08, anchors: [[b.s08, 112.8], [at('италии'), 114.8], [at('швейцарского'), 117.2], [b.ai, 121]]},
			{start: b.ai, xIn: 10, stock: {src: 'ии-батискаф-триест-спускают-за-борт-реконструкция.jpg', credit: AI, opts: {zoom: [1.02, 1.14], panX: 0, origin: '45% 45%', dim: 0}}},
			// План под музыку: «Триест» на дне (рисунок из сюжета ВМС США / DVIDS) — анонс главы 8.
			{start: b.dive, xIn: 15, stock: {src: 'архивный-сюжет-встреча-участников-миссии-триест.mp4', credit: 'U.S. Navy / DVIDS (PO2 Jacob G. Sisco), public domain', opts: {startFromSeconds: 21.5, zoom: [1.04, 1.14], panX: 0, origin: '40% 50%', dim: 0.05}}},
		];
	},
	extraSfx: ({at}) => [
		// При появлении «Триеста» (1958): первая уходит в ноль, затем вторая входит с нуля (без наложения).
		{src: `${BASE}/music/02 Hiding Your Reality.mp3`, atMs: Math.round((at('1958') - 0.6) * 1000), startFromSeconds: 4, volume: MUSIC_2, crossfadeMusic: 2},
	],
	sceneSfx: [],
	music: {src: `${BASE}/music/01 Investigations.mp3`, volume: MUSIC_1, boostInPauses: false, once: true, startFromSeconds: 4},
	accents: [],
	stockTarget: 0.4,
	tailS: 4.5, // план под музыку: «Триест» на дне — анонс главы 8
});

export const CREDITS_TONGA_CH07 = [
	'1960-11-24 Tiros II Weatherman Satellite (newsreel) — Universal Studios, Wikimedia Commons, CC0',
	'1957-10-07 New Moon (newsreel on Sputnik 1) — Universal-International Newsreel / Universal City Studios, Wikimedia Commons, public domain',
	'Bathyscaphe Trieste (photo USN 1044871) — United States Navy, Wikimedia Commons, public domain',
	'Trieste mission reunion (video, illustration of Trieste on the seafloor) — PO2 Jacob G. Sisco / U.S. Navy, DVIDS, public domain',
	'Water column and deep-sea medusa (video «Exploring the water column») — NOAA Ocean Exploration, public domain',
	'AI-generated reconstructions (Horizon Deep relief, Trieste lowered over the side) — OpenAI ImageGen',
	'Animations — Ocean Animations (projects/tonga-trench, chapter 7)',
	'Music: «Investigations», «Hiding Your Reality» — Kevin MacLeod (incompetech.com), CC BY 4.0',
	'Voice: Google Gemini TTS (Orus)',
	'Facts: Trieste — designed by Auguste Piccard, built in Italy (launched 1953), purchased by the U.S. Navy in 1958; Project Nekton dive 23 Jan 1960 (Naval History and Heritage Command); Sputnik 1 — 4 Oct 1957 (NASA); Horizon Deep named after Scripps RV Horizon, sounded December 1952 (Fisher 1954; Scripps); International Geophysical Year 1957–58 with oceanography and Vityaz trench soundings (Britannica, NSF)',
];
