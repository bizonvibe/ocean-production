import {buildChapter, musicVolumeFor} from '../../../chapter/build';
import type {Word} from '../../../chapter/types';
import {BASE} from './paths';
import * as S from './scenes';
import meta from './voice.json';
import words from './voice.captions.json';
import silences from './voice.silences.json';

/**
 * Глава 4 «Тектонический безумный Макс» (сценарий «Тайны Тонга», 06:30–08:45).
 * 7 сцен по ТЗ ocean-animations (projects/tonga-trench/04_tektonicheskiy-bezumnyy-maks) + стоки ≈ 36 %:
 * скалы морского дна (NOAA, Deep Connections 2019), подводный вулкан Марианской дуги (NOAA, 2016),
 * границы плит на глобусе (NASA SVS), ИИ-реконструкции: пласты океанической коры, ноготь, субдукция в разрезе.
 * Не взяты: схема субдукции NOAA/NPS (английские подписи), многолучевая съёмка хребта Мендосино
 * (не Тонга, курсор и титры), ИИ-автомобиль на шоссе (обычная машина днём — не «полицейская погоня», есть сцена 5).
 * Музыка: «Unwritten Return» → «Dark Fog» на «Для литосферной плиты…» (смена без наложения), обе Kevin MacLeod.
 * Пуш «Подпишись» — на финальном плане (ИИ-разрез субдукции под музыку).
 */
const MUSIC_1 = musicVolumeFor(-17.6); // «Unwritten Return»
const MUSIC_2 = musicVolumeFor(-13.7); // «Dark Fog»
const AI = 'AI-generated reconstruction (OpenAI ImageGen)';
const NOAA = 'NOAA Ocean Exploration, Public domain';
const ROCKS = 'геологические-структуры-под-водой.mp4';

export const tongaCh04 = buildChapter({
	id: 'Tonga-ch04',
	label: 'Тайны Тонга, глава 4',
	words: words as Word[],
	silences: silences as [number, number][],
	durationMs: meta.durationMs,
	base: BASE,
	leadS: 2.5, // скалы морского дна под музыку до первых слов
	gaps: [
		['желоба', 500],
		['год', 500, 1], // стрелка Марианы
		['год', 700, 2], // «до 24 см в год» — спидометр в красной зоне
		['тонн', 400],
		['шоссе', 300],
		['ногтей', 300],
		['быстрее', 500],
	],
	plans: ({at}) => {
		const b = {
			s01: at('процессе') - 0.3,
			mariana: at('марианской') - 0.3,
			s02: at('несколько') - 0.3,
			s03: at('но') - 0.3,
			rocks: at('вам') - 0.3,
			crust: at('но', 2) - 0.3,
			s04: at('десятки') - 0.3,
			s05: at('для') - 0.3,
			plates: at('большинство') - 0.3,
			nail: at('скоростью', 3) - 0.3,
			s06: at('знаменитый') - 0.3,
			s07: at('тихоокеанская', 2) - 0.3,
			slab: at('погружаясь') - 0.3,
		};
		return [
			{start: 0, stock: {src: ROCKS, credit: NOAA, opts: {startFromSeconds: 14, zoom: [1.04, 1.14], panX: 0, dim: 0}}},
			{start: b.s01, xIn: 15, scene: S.Scene01, anchors: [[b.s01, 0], [at('субдукции'), 1.5], [at('сталкиваются'), 9], [at('мантию'), 15], [b.mariana, 21]]},
			{start: b.mariana, xIn: 12, stock: {src: 'марианский-подводный-вулкан.mp4', credit: NOAA, opts: {startFromSeconds: 5.8, zoom: [1.02, 1.12], panX: 0, origin: '60% 40%', dim: 0}}},
			{start: b.s02, xIn: 12, scene: S.Scene02, anchors: [[b.s02, 24.6], [at('несколько'), 26], [at('год'), 28], [b.s03, 30]]},
			{start: b.s03, xIn: 12, scene: S.Scene03, anchors: [[b.s03, 33.3], [at('врезается'), 38], [at('24'), 44], [b.rocks, 48.5]]},
			{start: b.rocks, xIn: 12, stock: {src: ROCKS, credit: NOAA, opts: {startFromSeconds: 57.5, zoom: [1.02, 1.12], panX: 0, origin: '50% 40%', dim: 0}}},
			{start: b.crust, xIn: 12, stock: {src: 'ии-истонченная-океаническая-кора-геологическая-модель.jpg', credit: AI, opts: {zoom: [1.0, 1.12], panX: 0, origin: '50% 65%', dim: 0}}},
			{start: b.s04, xIn: 12, scene: S.Scene04, anchors: [[b.s04, 57.6], [at('десятки'), 58], [at('триллионы'), 63], [b.s05, 66]]},
			{start: b.s05, xIn: 12, scene: S.Scene05, anchors: [[b.s05, 66.3], [at('полицейская'), 72], [b.plates, 79]]},
			{start: b.plates, xIn: 12, stock: {src: 'границы-тектонических-плит-анимация-nasa.mp4', credit: 'NASA Goddard Scientific Visualization Studio', opts: {startFromSeconds: 2.5, zoom: [1.0, 1.08], panX: 0, fit: 'contain', dim: 0}}},
			{start: b.nail, xIn: 10, stock: {src: 'ии-человеческий-ноготь-макросъемка.jpg', credit: AI, opts: {zoom: [1.0, 1.1], panX: 0, origin: '40% 50%', dim: 0}}},
			{start: b.s06, xIn: 12, scene: S.Scene06, anchors: [[b.s06, 82.8], [at('сан'), 90], [at('6'), 100], [b.s07, 105]]},
			{start: b.s07, xIn: 15, scene: S.Scene07, anchors: [[b.s07, 107.5], [at('тихоокеанская', 2), 108], [at('103'), 109.6], [at('краю'), 119], [b.slab, 123]]},
			{start: b.slab, xIn: 15, stock: {src: 'ии-субдукция-тихоокеанской-плиты-геологический-разрез.jpg', credit: AI, opts: {zoom: [1.0, 1.14], panX: 0, origin: '45% 55%', dim: 0}}},
		];
	},
	extraSfx: ({at}) => [
		// К «полицейской погоне»: первая уходит в ноль, затем вторая входит с нуля (без наложения).
		{src: `${BASE}/music/02 Dark Fog.mp3`, atMs: Math.round((at('для') - 0.6) * 1000), startFromSeconds: 4, volume: MUSIC_2, crossfadeMusic: 2},
	],
	sceneSfx: [],
	music: {src: `${BASE}/music/01 Unwritten Return.mp3`, volume: MUSIC_1, boostInPauses: false, once: true, startFromSeconds: 4},
	accents: [],
	stockTarget: 0.4,
	tailS: 5.5, // разрез субдукции под музыку
	// «Подпишись» — на спокойном финальном плане (ИИ-разрез, ≈ 7 с), после последних слов диктора.
	subscribePush: ({at}) => at('погружаясь') + 0.4,
});

export const CREDITS_TONGA_CH04 = [
	'A Geologic Conundrum, Deep Connections 2019 (video) — NOAA Ocean Exploration, Public domain',
	'Underwater Volcano, 2016 Deepwater Exploration of the Marianas (video) — NOAA Ocean Exploration, Public domain',
	'Plate boundaries on a rotating globe (video) — NASA Goddard Scientific Visualization Studio (svs.gsfc.nasa.gov/1252)',
	'AI-generated reconstructions (oceanic crust layers, fingernail macro, Pacific plate subduction cross-section) — OpenAI ImageGen',
	'Animations — Ocean Animations (projects/tonga-trench, chapter 4)',
	'Music: «Unwritten Return», «Dark Fog» — Kevin MacLeod (incompetech.com), CC BY 4.0',
	'Voice: Google Gemini TTS (Orus)',
	'Facts: Tonga trench convergence up to ≈ 24 cm/yr in the north (Bevis et al. 1995, Nature 374:249–251, GPS); Mariana trench — a few cm/yr (Bird 2003, PB2002); San Andreas fault slip ≈ 2–3.5 cm/yr (USGS); fingernail growth ≈ 3.5 mm/month (Yaemsiri et al. 2010); Pacific plate area ≈ 103 million km² (Bird 2003)',
];
