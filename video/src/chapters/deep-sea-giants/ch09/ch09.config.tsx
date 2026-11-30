import {buildChapter, musicVolumeFor} from '../../../chapter/build';
import type {Word} from '../../../chapter/types';
import {BASE} from './paths';
import * as S from './scenes';
import meta from './voice.json';
import words from './voice.captions.json';
import silences from './voice.silences.json';

/**
 * Глава 9 «Пассивные ловушки будущего — гипотеза макро-приманки» (сценарий «Тайны глубоководных гигантов», 21:00–24:00).
 * 7 анимационных сцен (нарисованы здесь, раскадровки в ocean-animations нет) + стоки ≈ 40 %:
 * настоящий лендер NOAA/USGS/BOEM (DEEP SEARCH 2019) и его приманка, ИИ-концепты будущей станции.
 * Существующее (лендеры, акулы и амфиподы у приманки, рыба-слизень на 8 336 м, туши китов на дне) показано схемами
 * и фото, гипотеза (станция-контейнер со светом, запахом и звуком) — ИИ-концептами и пунктиром.
 * Первый план — ИИ-концепт «Медузы» из главы 8 (мост от прошлой главы).
 * Музыка: «Digital Bark» → «Ossuary 5 - Rest» (на гипотетических силуэтах), обе Kevin MacLeod.
 */
const MUSIC_1 = musicVolumeFor(-21.0); // «Digital Bark»
const MUSIC_2 = musicVolumeFor(-18.3); // «Ossuary 5 - Rest»
const AI = 'AI-generated reconstruction (OpenAI ImageGen)';
const NOAA = 'DEEP SEARCH 2019 – BOEM, USGS, NOAA / NOAA Ocean Exploration, Public domain';
// Осветлённая копия (gamma) ии-донная-станция-и-неясные-силуэты-в-темноте-концепт.jpg — оригинал почти чёрный.
const SHADOWS = 'ии-донная-станция-и-неясные-силуэты-светлее.jpg';

export const deepSeaGiantsCh09 = buildChapter({
	id: 'DeepSeaGiants-ch09',
	label: 'Глубоководные гиганты, глава 9',
	words: words as Word[],
	silences: silences as [number, number][],
	durationMs: meta.durationMs,
	base: BASE,
	leadS: 2.5,
	gaps: [
		// дать рассмотреть настоящую приманку
		['рыба', 1000],
		// граница «факты → гипотеза»
		['никто', 900, 1],
		['медуза', 600],
		// круг «сотен километров» гаснет
		['километров', 1000, 1],
	],
	plans: ({at, END}) => {
		const b = {
			scale: at('приманка') - 0.2,
			real: at('ловушки') - 0.3,
			lander: at('рама') - 0.3,
			bait: at('обычно') - 0.2,
			rise: at('потом') - 0.2,
			visit: at('шестижаберных') - 0.6,
			future: at('дальше') - 0.3,
			station: at('размером') - 0.3,
			panels: at('мерцает') - 0.3,
			sound: at('динамики') - 0.3,
			doubt: at('привлекают') - 0.3,
			whale: at('для', 2) - 0.3,
			plume: at('но', 2) - 0.3,
			guests: at('станция') - 0.3,
			sharks: at('кого') - 0.3,
			end: at('скорее') - 0.3,
		};
		return [
			// мост от главы 8: тихая камера «Медуза»
			{start: 0, stock: {src: 'projects/deep-sea-giants/ch08/stock/ии-автономная-камера-medusa-концепт.jpg', credit: AI, opts: {zoom: [1.12, 1.02], panX: 0, origin: 'center 45%'}}},
			{
				start: b.scale,
				xIn: 15,
				scene: S.SceneScale,
				anchors: [[b.scale, 0], [at('работает'), 1.2], [at('масштабировать'), 4], [at('принцип'), 5.8], [b.real, 8.5]],
			},
			// настоящий лендер уходит за борт
			{start: b.real, xIn: 12, stock: {src: 'спуск-автономной-донной-станции.jpg', credit: NOAA, opts: {zoom: [1.04, 1.16], panX: -20, origin: 'center 60%'}}},
			{
				start: b.lander,
				xIn: 12,
				scene: S.SceneLander,
				anchors: [[b.lander, 0], [at('камерой'), 0.9], [at('грузом'), 1.7], [at('поплавками'), 2.5], [at('моторов'), 4.5], [at('сбрасывают'), 5.6], [at('ложится'), 8.5], [at('приманкой'), 9.8], [b.bait, 11]],
			},
			// приманка — просто рыба (фото NOAA, вертикальное — кадрируем руки с рыбой)
			{start: b.bait, xIn: 10, stock: {src: 'приманка-на-донной-станции.jpg', credit: NOAA, opts: {zoom: [1.0, 1.08], panX: 0, origin: 'center 62%'}}},
			{
				start: b.rise,
				xIn: 10,
				scene: S.SceneLander,
				anchors: [[b.rise, 12.4], [at('всплывает'), 14.4], [b.visit, 17]],
			},
			{
				start: b.visit,
				xIn: 12,
				scene: S.SceneVisitors,
				anchors: [[b.visit, 0.3], [at('шестижаберных'), 1.2], [at('полярных'), 3.2], [at('амфипот'), 6.5], [at('2022'), 9.4], [at('слизня'), 10.6], [at('8336'), 12.5], [at('метров'), 14], [at('никто'), 16.3], [b.future, 17.8]],
			},
			// гипотеза: станция-контейнер опускается в глубину
			{start: b.future, xIn: 18, stock: {src: 'ии-контейнерная-донная-станция-концепт.jpg', credit: AI, opts: {zoom: [1.02, 1.14], panX: 0, origin: 'center 55%'}}},
			{
				start: b.station,
				xIn: 12,
				scene: S.SceneStation,
				anchors: [[b.station, 0.4], [at('контейнер'), 2.6], [at('месяцами'), 4.5], [at('желоба'), 6.5], [at('пахнет'), 7.6], [at('аминокислоты'), 9.6], [b.panels, 11]],
			},
			{start: b.panels, xIn: 12, stock: {src: 'ии-световые-панели-донной-станции-концепт.jpg', credit: AI, opts: {zoom: [1.03, 1.15], panX: 20, origin: 'center 50%'}}},
			{
				start: b.sound,
				xIn: 12,
				scene: S.SceneStation,
				anchors: [[b.sound, 13.5], [at('низкие'), 14.6], [at('кита'), 16], [b.doubt, 17.2]],
			},
			// неопознанные силуэты — пока только предположение
			{start: b.doubt, xIn: 15, stock: {src: 'ии-автономная-станция-на-дне-глубокого-желоба-концепт.jpg', credit: AI, opts: {zoom: [1.14, 1.02], panX: 0, origin: 'center 62%'}}},
			{
				start: b.whale,
				xIn: 15,
				scene: S.SceneWhaleFall,
				anchors: [[b.whale, 0], [at('удача'), 2.2], [at('китов'), 3.4], [at('сходятся'), 6.5], [at('падальщики'), 7.6], [b.plume, 9.6]],
			},
			{
				start: b.plume,
				xIn: 12,
				scene: S.ScenePlume,
				anchors: [[b.plume, 0], [at('километры'), 3.6], [at('сотни'), 6.4], [at('километров'), 7.6], [b.guests, 9.8]],
			},
			// гости со своей округи: неясные силуэты у станции (гипотеза)
			{start: b.guests, xIn: 12, stock: {src: SHADOWS, credit: AI, opts: {dim: 0, zoom: [1.0, 1.12], panX: 0, origin: 'center 70%'}}},
			{
				start: b.sharks,
				xIn: 12,
				scene: S.SceneSharks,
				anchors: [[b.sharks, 0], [at('гринландской'), 2], [at('метров', 2), 4], [at('вряд'), 6], [at('трёх'), 8], [at('находит'), 10], [b.end, 11.5]],
			},
			{start: b.end, xIn: 15, stock: {src: SHADOWS, credit: AI, opts: {dim: 0, zoom: [1.7, 1.9], panX: 20, origin: '14% 22%'}}},
			// наезд на неопознанный силуэт
			{start: at('головоногих') - 0.3, xIn: 15, stock: {src: SHADOWS, credit: AI, opts: {dim: 0, zoom: [1.5, 1.75], panX: 0, origin: '86% 42%'}}},
		];
	},
	extraSfx: ({at}) => [
		// Второй трек — темнее, на гипотетических силуэтах.
		{src: `${BASE}/music/02 Ossuary 5 - Rest.mp3`, atMs: Math.round((at('привлекают') - 1.5) * 1000), volume: MUSIC_2},
	],
	sceneSfx: [],
	music: {src: `${BASE}/music/01 Digital Bark.mp3`, volume: MUSIC_1, boostInPauses: false, once: true},
	accents: [],
	stockTarget: 0.4,
});

export const CREDITS_DSG_CH09 = [
	'Baited lander deployment and bait preparation (photos) — DEEP SEARCH 2019: BOEM, USGS, NOAA / NOAA Ocean Exploration, Public domain',
	'AI-generated reconstructions (container-size seafloor station, light panels, station in a trench, station and unknown silhouettes; Medusa camera from chapter 8) — OpenAI ImageGen',
	'Music: «Digital Bark», «Ossuary 5 - Rest» — Kevin MacLeod (incompetech.com), CC BY 4.0',
	'Voice: Google Gemini TTS (Orus)',
];
