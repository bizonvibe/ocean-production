import {buildChapter, musicVolumeFor} from '../../../chapter/build';
import type {Word} from '../../../chapter/types';
import {BASE} from './paths';
import * as S from './scenes';
import meta from './voice.json';
import words from './voice.captions.json';
import silences from './voice.silences.json';

/**
 * Глава 10 «Инвертированные острова глубин» (сценарий «Тайны Тонга», 20:00–22:15).
 * 7 сцен по ТЗ ocean-animations (projects/tonga-trench/10_invertirovannye-ostrova) + стоки NOAA Ocean Exploration
 * (ровное дно склона, химера над илистым дном, медузы, гребневик) и ИИ-реконструкции (остров, разрез желоба).
 * Не взяты: «ии-рыба-над-дном-узкого-желоба» (рыба-драконовая с клыками в желобе — таких на дне желобов нет,
 * рыбы не живут глубже ≈ 8 200 м), «ии-пологий-склон…» (дублирует фото дна NOAA).
 * Музыка: «Mesmerize» под схему равнины и трещин → на «Путь наверх для них закрыт» уходит в ноль,
 * тёмный «Spacial Winds» — внутри желоба (по «Подбор и лицензия.txt»), обе Kevin MacLeod.
 * Пуш «Подпишись» — на спокойном плане химеры над дном («Это общий дом…»).
 */
const MUSIC_1 = musicVolumeFor(-29.4); // «Mesmerize»
const MUSIC_2 = musicVolumeFor(-21.1); // «Spacial Winds»
const AI = 'AI-generated reconstruction (OpenAI ImageGen)';
const NOAA = 'NOAA Ocean Exploration';

export const tongaCh10 = buildChapter({
	id: 'Tonga-ch10',
	label: 'Тайны Тонга, глава 10',
	words: words as Word[],
	silences: silences as [number, number][],
	durationMs: meta.durationMs,
	base: BASE,
	leadS: 1.5,
	gaps: [
		['японии', 500],
		['бездны', 600],
		['распадаются', 400],
		['давления', 400],
	],
	plans: ({at, atEnd}) => {
		const b = {
			s01: at('занимают') - 0.3,
			home: at('это') - 0.3,
			route: at('от') - 0.3,
			s02: at('но') - 0.3,
			s03: at('на', 2) - 0.3,
			up: at('путь') - 0.3,
			s04: at('чтобы') - 0.3,
			cteno: at('а') - 0.3,
			alien: at('стена') - 0.3,
			s05: at('белки') - 0.3,
			island: at('учёные') - 0.3,
			s06: at('инвертированными') - 0.3,
			many: at('многие') - 0.3,
			amph: at('у', 3) - 0.3,
			s07: at('желоб') - 0.3,
			tail: atEnd('по-разни') + 0.6,
		};
		return [
			// «Абиссальные равнины — ровное дно на глубине четырёх–шести километров»: настоящее ровное дно NOAA.
			{start: 0, stock: {src: 'донные-осадки-континентального-склона.jpg', credit: 'Image courtesy of NOAA Ocean Exploration, Seascape Alaska', opts: {zoom: [1.02, 1.12], panX: -24, origin: '60% 60%', dim: 0}}},
			{start: b.s01, xIn: 12, scene: S.Scene01, anchors: [[b.s01, 3.6], [at('половины'), 5], [b.home, 9]]},
			// «Это общий дом: глубоководные рыбы могут расселяться…» — химера плывёт над илистым дном (машинерия ROV срезана).
			{start: b.home, xIn: 12, stock: {src: 'жизнь-в-средних-слоях-океана.mp4', credit: `${NOAA}, Deep Connections 2019`, opts: {startFromSeconds: 49.6, playbackRate: 0.7, zoom: [1.32, 1.4], origin: '38% 62%', panX: 0, dim: 0}}},
			{start: b.route, xIn: 12, scene: S.Scene01, anchors: [[b.route, 14.6], [at('калифорнии'), 15.3], [b.s02, 22.6]]},
			{start: b.s02, xIn: 12, scene: S.Scene02, anchors: [[b.s02, 23], [at('совсем'), 25], [at('трещины'), 30], [at('шести'), 31.6], [b.s03, 36.5]]},
			{start: b.s03, xIn: 12, scene: S.Scene03, anchors: [[b.s03, 37.2], [at('тысячи'), 42], [at('узниками'), 48.8], [b.up, 55.8]]},
			// «Путь наверх для них закрыт»: медуза уходит вверх в синей толще.
			{start: b.up, xIn: 12, stock: {src: 'медуза-кроссота-самоа.mp4', credit: `${NOAA}, 2026 American Samoa ROV + Mapping Exploration`, opts: {startFromSeconds: 75.3, zoom: [1.06, 1.14], panX: 0, origin: '55% 50%', dim: 0}}},
			{start: b.s04, xIn: 12, scene: S.Scene04, anchors: [[b.s04, 57.5], [at('мембраны'), 63], [at('теплой'), 72], [at('жидкими'), 74.2], [b.cteno, 80]]},
			// «…у некоторых глубоководных животных при подъёме буквально распадаются»: глубоководный гребневик.
			{start: b.cteno, xIn: 12, stock: {src: 'гребневик-в-водной-толще.mp4', credit: `${NOAA}, 2021 ROV Shakedown`, opts: {startFromSeconds: 8, zoom: [1.04, 1.14], panX: 0, origin: '50% 45%', dim: 0}}},
			// «Стена работает и в обратную сторону: у пришельцев сверху…» — животное толщи воды.
			{start: b.alien, xIn: 12, stock: {src: 'жизнь-в-средних-слоях-океана.mp4', credit: `${NOAA}, Deep Connections 2019`, opts: {startFromSeconds: 43.6, zoom: [1.04, 1.12], panX: -20, origin: '50% 45%', dim: 0}}},
			{start: b.s05, xIn: 12, scene: S.Scene05, anchors: [[b.s05, 84.2], [at('теряют'), 85], [at('ферменты'), 88], [b.island, 91]]},
			{start: b.island, xIn: 12, stock: {src: 'ии-остров-над-поверхностью-океана.jpg', credit: AI, opts: {zoom: [1.02, 1.1], panX: 0, origin: '62% 45%', dim: 0}}},
			{start: b.s06, xIn: 12, scene: S.Scene06, anchors: [[b.s06, 91.4], [at('наоборот'), 94], [at('стенами'), 101], [b.many, 107.8]]},
			// «Многие виды живут только в своём желобе…» — глубоководная медуза (логотип NOAA срезан кадрированием).
			{start: b.many, xIn: 12, stock: {src: 'глубоководная-медуза-аляска.mp4', credit: `${NOAA}, Seascape Alaska`, opts: {startFromSeconds: 41, zoom: [1.34, 1.4], panX: 0, origin: '88% 32%', dim: 0}}},
			// «…у глубоководных бокоплавов таких около девяноста пяти процентов»: отрезанный от мира желоб.
			{start: b.amph, xIn: 12, stock: {src: 'ии-изолированный-подводный-желоб-разрез-реконструкция.jpg', credit: AI, opts: {zoom: [1.02, 1.12], panX: 0, origin: '50% 70%', dim: 0.1}}},
			{start: b.s07, xIn: 12, scene: S.Scene07, anchors: [[b.s07, 108.2], [at('тонга'), 109.6], [at('разделяют'), 113], [at('миллионы'), 117], [b.tail, 127], [b.tail + 6, 133]]},
		];
	},
	extraSfx: ({at}) => [
		// Переход «внутрь желоба»: первая музыка уходит в ноль к «Путь наверх…», вторая набирает громкость с нуля.
		{src: `${BASE}/music/02 Spacial Winds.mp3`, atMs: Math.round((at('путь') - 0.4) * 1000), startFromSeconds: 4, volume: MUSIC_2, crossfadeMusic: 2, fadeInSeconds: 4},
	],
	sceneSfx: [],
	music: {src: `${BASE}/music/01 Mesmerize.mp3`, volume: MUSIC_1, boostInPauses: false, once: true, startFromSeconds: 4},
	accents: [{text: '≈ 95 %', match: '95', durationMs: 2200, position: 'center'}],
	stockTarget: 0.4,
	tailS: 6, // наезд в желоб Тонга под музыку → глава 11
	subscribePush: ({at}) => at('общий') + 0.1,
});

export const CREDITS_TONGA_CH10 = [
	'Continental slope sediments, Aleutians (photo) — Image courtesy of NOAA Ocean Exploration, Seascape Alaska, public domain',
	'Chimaera over the seafloor; midwater animals (video) — NOAA Ocean Exploration, Deep Connections 2019, public domain',
	'Crossota jelly, American Samoa (video) — NOAA Ocean Exploration, 2026 American Samoa ROV + Mapping Exploration, public domain',
	'Ctenophore in the water column, Uchupi Canyon (video) — NOAA Ocean Exploration, 2021 ROV Shakedown, public domain',
	'Aeginura grimaldi jelly, Aleutians (video, cropped) — NOAA Ocean Exploration, Seascape Alaska, public domain',
	'AI-generated reconstructions (island above the ocean, isolated trench cross-section) — OpenAI ImageGen',
	'Animations — Ocean Animations (projects/tonga-trench, chapter 10)',
	'Music: «Mesmerize», «Spacial Winds» — Kevin MacLeod (incompetech.com), CC BY 4.0',
	'Voice: Google Gemini TTS (Orus)',
	'Facts: abyssal plains — roughly 40–50 % of the ocean floor (≈ 23–30 % of Earth’s surface; Harris et al. 2014, Marine Geology); hadal zone below 6 000 m, trenches as “inverted islands”, ≈ 95 % of hadal amphipod species known from a single trench or adjacent trenches (Jamieson 2015 «The Hadal Zone»; Jamieson & Stewart 2021; Weston et al. 2022); homeoviscous adaptation — more unsaturated membrane lipids at depth (Cossins & Macdonald); decompression disintegration of deep ctenophores linked to membrane lipid phase changes (Winnikoff et al. 2024, Science); pressure denatures proteins of shallow species, TMAO as a piezolyte rises with depth (Yancey et al. 2014, PNAS)',
];
