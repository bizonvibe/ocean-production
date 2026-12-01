import {buildChapter, musicVolumeFor} from '../../../chapter/build';
import type {Word} from '../../../chapter/types';
import {BASE} from './paths';
import * as S from './scenes';
import meta from './voice.json';
import words from './voice.captions.json';
import silences from './voice.silences.json';

/**
 * Глава 2 «Улики из бездны — загадка шрамов кашалота» (сценарий «Тайны глубоководных гигантов», 02:00–04:30).
 * 4 анимационные сцены (нарисованы здесь, раскадровки в ocean-animations нет) + стоки ≈ 42 %:
 * видео NOAA (кашалоты уходят в глубину с дрона; щелчки и «жужжание» сонара со спектрограммой),
 * историческое фото шрамов от присосок (1912), ИИ-реконструкции.
 * Не взято фото гигантского кальмара и клювов в банках (CC BY-SA «без переработки»).
 * Музыка: «Spacial Winds» → «Dark Walk» (на замерах шрамов), обе Kevin MacLeod.
 */
const MUSIC_1 = musicVolumeFor(-21.1); // «Spacial Winds»
const MUSIC_2 = musicVolumeFor(-16.2); // «Dark Walk»
const AI = 'AI-generated reconstruction (OpenAI ImageGen)';
const DRONE = 'три-кашалота-начинают-глубокое-погружение-съемка-с-дрона.mp4';
const DRONE_CREDIT = 'Melissa Cook / NOAA Fisheries SEFSC, Public domain';
const CLICKS = 'кашалот-эхолокация-щелчки-и-жужжание-спектрограмма.mp4';

export const deepSeaGiantsCh02 = buildChapter({
	id: 'DeepSeaGiants-ch02',
	label: 'Глубоководные гиганты, глава 2',
	words: words as Word[],
	silences: silences as [number, number][],
	durationMs: meta.durationMs,
	base: BASE,
	leadS: 2.0,
	gaps: [
		['дно', 400],
		['день', 700],
		['гигантских', 600],
		['ранами', 400],
		['присосками', 1500],
		['кальмарам', 500],
		['блюдца', 800],
		['метров', 1200], // «30 м?»
		['кита', 1000, 2],
		['сок', 500],
		['виду', 800],
	],
	plans: ({at, END}) => {
		const b = {
			drone: at('достаточно') - 0.3,
			dive: at('кошалоты') - 0.3,
			clicks: at('ради') - 0.3,
			scarsAi: at('когда') - 0.3,
			fight: at('когда', 2) - 0.3,
			photo: at('морские') - 0.3,
			scarsA: at('большинство') - 0.3,
			scarsB: at('если') - 0.3,
			scarsC: at('правда') - 0.3,
			beaks: at('есть', 2) - 0.3,
			beaksAi: at('единственную') - 0.3,
			beaksB: at('среди') - 0.4,
			end: at('битва') - 0.3,
		};
		return [
			{start: 0, stock: {src: 'ии-кашалот-ныряет-под-углом.jpg', credit: AI, opts: {zoom: [1.0, 1.14], panX: 30, dim: 0}}},
			{start: b.drone, xIn: 15, stock: {src: DRONE, credit: DRONE_CREDIT, opts: {startFromSeconds: 2, zoom: [1.24, 1.3], panX: 0, origin: '30% 25%'}}},
			{start: b.dive, xIn: 15, scene: S.SceneDive, anchors: [[b.dive, 0], [at('погружаются'), 0.8], [at('глубины'), 6], [b.clicks, 9.6]]},
			{start: b.clicks, xIn: 12, stock: {src: CLICKS, credit: 'M. Bowers, L. Dias, G. Rappucci, L. Hodge / NOAA Fisheries, Public domain', opts: {startFromSeconds: 1, zoom: [1.36, 1.42], panX: 0, origin: 'center 42%'}}},
			{start: b.scarsAi, xIn: 12, stock: {src: 'ии-круглые-рубцы-на-коже-кашалота.jpg', credit: AI, opts: {zoom: [1.02, 1.16], panX: -30}}},
			{
				start: b.fight,
				xIn: 12,
				scene: S.SceneFight,
				anchors: [[b.fight, 0.5], [at('обхватывает'), 2.6], [at('метки'), 6.8], [at('присосками'), 7.6], [b.photo, 10.5]],
			},
			{
				start: b.photo,
				xIn: 12,
				stock: {src: 'рубцы-от-присосок-на-коже-кашалота-историческая-фотография.jpg', credit: 'J. Murray, J. Hjort, «The Depths of the Ocean» (1912) / BHL, Public domain', opts: {zoom: [1.0, 1.12], panX: 0, fit: 'contain', dim: 0}},
			},
			{start: b.scarsA, xIn: 12, scene: S.SceneScars, anchors: [[b.scarsA, 0.4], [at('кальмарам'), 1.8], [at('блюдца'), 3.6], [b.scarsB, 4.6]]},
			{start: b.scarsB, xIn: 0, scene: S.SceneScars, anchors: [[b.scarsB, 4.6], [at('наивно'), 5.6], [at('30'), 8.3], [b.scarsC, 10.2]]},
			{start: b.scarsC, xIn: 12, scene: S.SceneScars, anchors: [[b.scarsC, 10.4], [at('шрам'), 11], [at('кожей'), 13.5], [b.beaks, 15.5]]},
			{start: b.beaks, xIn: 12, scene: S.SceneBeaks, anchors: [[b.beaks, 0.4], [at('тысячи'), 3], [b.beaksAi, 6.5]]},
			{start: b.beaksAi, xIn: 12, stock: {src: 'ии-клювы-кальмаров-на-лотке.jpg', credit: AI, opts: {zoom: [1.02, 1.12], panX: 20}}},
			{start: b.beaksB, xIn: 12, scene: S.SceneBeaks, anchors: [[b.beaksB, 6.8], [at('клювы'), 7.6], [b.end, 11]]},
			{start: b.end, xIn: 15, stock: {src: DRONE, credit: DRONE_CREDIT, opts: {startFromSeconds: 16, zoom: [1.24, 1.32], panX: 0, origin: '30% 25%'}}},
		];
	},
	extraSfx: ({at}) => [
		// Щелчки и «жужжание» сонара из записи NOAA — во время плана со спектрограммой (музыка под ними тихая).
		{src: `${BASE}/stock/${CLICKS}`, atMs: Math.round((at('ради') - 0.3) * 1000), startFromSeconds: 1, durationSeconds: at('когда') - at('ради'), volume: 0.7},
		// Вторая часть музыки входит на замерах шрамов.
		{src: `${BASE}/music/02 Dark Walk.mp3`, atMs: Math.round((at('морские') - 2.5) * 1000), volume: MUSIC_2},
	],
	sceneSfx: [],
	music: {src: `${BASE}/music/01 Spacial Winds.mp3`, volume: MUSIC_1, boostInPauses: false, once: true},
	accents: [],
	stockTarget: 0.4,
	// Пуш-уведомление «Подпишись» (одно из трёх за фильм) — на спокойных стоковых планах.
	subscribePush: ({at}) => at('достаточно') + 0.1,
});

export const CREDITS_DSG_CH02 = [
	'Three sperm whales begin a deep dive (drone) — Melissa Cook / NOAA Fisheries SEFSC, Public domain',
	'Sperm whale clicks and buzz, spectrogram — M. Bowers, L. Dias, G. Rappucci, L. Hodge / NOAA Fisheries, Public domain (Permit #27867)',
	'Sperm whale skin with giant squid sucker scars — J. Murray, J. Hjort, The Depths of the Ocean (1912), Biodiversity Heritage Library, Public domain',
	'AI-generated reconstructions (sperm whale diving, sucker scars on skin, squid beaks) — OpenAI ImageGen',
	'Music: «Spacial Winds», «Dark Walk» — Kevin MacLeod (incompetech.com), CC BY 4.0',
	'Voice: Google Gemini TTS (Orus)',
];
