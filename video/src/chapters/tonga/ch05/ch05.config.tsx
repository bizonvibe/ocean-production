import {buildChapter, musicVolumeFor} from '../../../chapter/build';
import type {Word} from '../../../chapter/types';
import {BASE} from './paths';
import * as S from './scenes';
import meta from './voice.json';
import words from './voice.captions.json';
import silences from './voice.silences.json';

/**
 * Глава 5 «Фабрика мегаземлетрясений и магматических адов» (сценарий «Тайны Тонга», 08:45–11:00).
 * 7 сцен по ТЗ ocean-animations (projects/tonga-trench/05_fabrika-zemletryaseniy) + стоки:
 * извержение вулкана Brimstone (NOAA/PMEL), архивный снимок подводного извержения (NSF/NOAA),
 * ИИ-реконструкции (трещина в породе, подводный разлом, магма под корой,
 * цепь подводных вулканов).
 * Не взяты: «сейсмические сигналы» (вертикальное видео с английскими титрами), гидротермальные источники
 * Марианских островов и подушечная лава Vailulu'u (не о том, что говорит диктор; заставки с логотипом и титрами).
 * Музыка: «Ossuary 4 - Animate» → «The Descent» на переходе от сейсмики к магме, обе Kevin MacLeod.
 */
const MUSIC_1 = musicVolumeFor(-16.1); // «Ossuary 4 - Animate»
const MUSIC_2 = musicVolumeFor(-16.1); // «The Descent»
const AI = 'AI-generated reconstruction (OpenAI ImageGen)';

export const tongaCh05 = buildChapter({
	id: 'Tonga-ch05',
	label: 'Тайны Тонга, глава 5',
	words: words as Word[],
	silences: silences as [number, number][],
	durationMs: meta.durationMs,
	base: BASE,
	leadS: 1.5,
	gaps: [
		['исчезают', 300],
		['тонга', 900, 2], // 2006: острова Тонга
		['беды', 700],
		['магма', 900],
		['кермадек', 300],
	],
	plans: ({at}) => {
		const b = {
			s01: at('энергия') - 0.3,
			s02: at('плиты') - 0.3,
			s03: at('именно') - 0.3,
			fault: at('2006') - 0.3,
			s03b: at('глубине') - 0.3,
			eruption: at('но') - 0.3,
			s05a: at('когда', 2) - 0.3,
			s04: at('нагрев') - 0.3,
			s05b: at('горячую') - 0.3,
			magma: at('мантия') - 0.3,
			brim: at('пробивает') - 0.3,
			chain: at('вырастает') - 0.3,
			s06: at('островная') - 0.3,
			s07: at('2022') - 0.6,
			force: at('силу') + 1.6,
		};
		return [
			{start: 0, stock: {src: 'ии-трещина-в-слоистой-вулканической-породе.jpg', credit: AI, opts: {zoom: [1.0, 1.14], panX: -30, origin: '70% 50%', dim: 0}}},
			{start: b.s01, xIn: 12, scene: S.Scene01, anchors: [[b.s01, 4.6], [at('трения'), 5], [b.s02, 10]]},
			{start: b.s02, xIn: 12, scene: S.Scene02, anchors: [[b.s02, 22], [at('копится'), 23.2], [at('лопается'), 33.6], [at('треском'), 34], [b.s03, 37.5]]},
			{start: b.s03, xIn: 12, scene: S.Scene03, anchors: [[b.s03, 38], [at('фабрика'), 42], [at('8'), 47], [b.fault, 50]]},
			{start: b.fault, xIn: 12, stock: {src: 'ии-подводный-разлом-геологическая-реконструкция.jpg', credit: AI, opts: {zoom: [1.02, 1.16], panX: 0, origin: '50% 60%', dim: 0}}},
			{start: b.s03b, xIn: 12, scene: S.Scene03, anchors: [[b.s03b, 52.6], [at('глубине'), 53], [at('глубоко'), 56], [at('82'), 60], [b.eruption, 64]]},
			{start: b.eruption, xIn: 10, stock: {src: 'подводное-извержение-архив-noaa.jpg', credit: 'NSF and NOAA / NOAA Ocean Exploration', opts: {zoom: [1.02, 1.14], panX: 0, origin: '30% 40%', dim: 0}}},
			{start: b.s05a, xIn: 12, scene: S.Scene05, anchors: [[b.s05a, 74], [b.s04, 78]]},
			{start: b.s04, xIn: 15, scene: S.Scene04, anchors: [[b.s04, 62], [at('воду'), 66.8], [at('поднимается'), 72], [b.s05b, 74]]},
			{start: b.s05b, xIn: 15, scene: S.Scene05, anchors: [[b.s05b, 79], [at('снижает'), 80.4], [b.magma, 84.5]]},
			{start: b.magma, xIn: 12, stock: {src: 'ии-магма-под-океанической-корой-геологический-разрез.jpg', credit: AI, opts: {zoom: [1.02, 1.14], panX: 0, origin: '50% 75%', dim: 0}}},
			{start: b.brim, xIn: 10, stock: {src: 'выброс-подводного-вулкана-brimstone.mp4', credit: 'NOAA/PMEL, Submarine Ring of Fire 2006 / NOAA Ocean Exploration', opts: {startFromSeconds: 6, zoom: [1.06, 1.14], panX: 0, dim: 0}}},
			{start: b.chain, xIn: 10, stock: {src: 'ии-цепь-подводных-вулканов-реконструкция.jpg', credit: AI, opts: {zoom: [1.0, 1.12], panX: 30, origin: '40% 50%', dim: 0}}},
			{start: b.s06, xIn: 12, scene: S.Scene06, anchors: [[b.s06, 97.7], [at('островная'), 98], [at('кермадек'), 105], [b.s07, 108]]},
			{start: b.s07, xIn: 15, scene: S.Scene07, anchors: [[b.s07, 113.4], [at('2022'), 114], [at('реальную'), 123], [at('силу') + 0.6, 125.6], [b.force, 126.6]]},
			// План под музыку: настоящая подводная вулканическая мощь (другой момент записи Brimstone — облако выброса).
			{start: b.force, xIn: 15, stock: {src: 'выброс-подводного-вулкана-brimstone.mp4', credit: 'NOAA/PMEL, Submarine Ring of Fire 2006 / NOAA Ocean Exploration', opts: {startFromSeconds: 51, zoom: [1.04, 1.16], panX: 0, dim: 0}}},
		];
	},
	extraSfx: ({at}) => [
		// От сейсмики к магме: первая уходит в ноль, затем вторая входит с нуля (без наложения).
		{src: `${BASE}/music/02 The Descent.mp3`, atMs: Math.round((at('но') - 0.4) * 1000), startFromSeconds: 4, volume: MUSIC_2, crossfadeMusic: 2},
	],
	sceneSfx: [],
	music: {src: `${BASE}/music/01 Ossuary 4 - Animate.mp3`, volume: MUSIC_1, boostInPauses: false, once: true, startFromSeconds: 4},
	accents: [],
	stockTarget: 0.4,
	tailS: 7, // план под музыку: столб пепла над островом → облако подводного извержения
});

export const CREDITS_TONGA_CH05 = [
	'Brimstone submarine volcano eruption, NW Rota-1 (video) — NOAA/PMEL, Submarine Ring of Fire 2006 Expedition, NOAA Ocean Exploration, public domain',
	'Submarine eruption (archive photo, NOAA daily image 2020-09-08) — NSF and NOAA, NOAA Ocean Exploration',
	'AI-generated reconstructions (crack in volcanic rock, underwater fault, magma beneath oceanic crust, chain of submarine volcanoes) — OpenAI ImageGen',
	'Animations — Ocean Animations (projects/tonga-trench, chapter 5)',
	'Music: «Ossuary 4 - Animate», «The Descent» — Kevin MacLeod (incompetech.com), CC BY 4.0',
	'Voice: Google Gemini TTS (Orus)',
	'Facts: 2006 Tonga M8.0 (USGS usp000eg5g); 2018 Fiji deep earthquake M8.2, depth ≈ 560–600 km (USGS us1000gcii); Tonga–Fiji slab — most active deep-focus seismic zone (USGS, Okal & Kirby); slab dehydration and flux melting of the mantle wedge (van Keken et al. 2011, JGR; Grove et al. 2012, Annu. Rev. Earth Planet. Sci.)',
];
