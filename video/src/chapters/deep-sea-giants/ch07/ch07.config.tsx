import {buildChapter, musicVolumeFor} from '../../../chapter/build';
import type {Word} from '../../../chapter/types';
import {BASE} from './paths';
import * as S from './scenes';
import meta from './voice.json';
import words from './voice.captions.json';
import silences from './voice.silences.json';

/**
 * Глава 7 «Желатиновые титаны — кальций против воды» (сценарий «Тайны глубоководных гигантов», 15:00–18:00).
 * 5 анимационных сцен (нарисованы здесь, раскадровки в ocean-animations нет) + стоки ≈ 36 %:
 * видео и стоп-кадр NOAA (сифонофора в толще воды, 2017), фото синего кита NOAA, ИИ-реконструкции.
 * Не взяты: участок видео с титрами (≈3,5–8 с) и концевая заставка NOAA; ИИ-кит сверху (дублирует фото NOAA).
 * Музыка: «Atlantean Twilight» → «Dreams Become Real» (на пролёте вдоль спирали), обе Kevin MacLeod.
 */
const MUSIC_1 = musicVolumeFor(-27.4); // «Atlantean Twilight»
const MUSIC_2 = musicVolumeFor(-24.9); // «Dreams Become Real»
const AI = 'AI-generated reconstruction (OpenAI ImageGen)';
const SIPH = 'сифонофора-в-толще-воды.mp4';
const SIPH_CREDIT = 'NOAA Ocean Exploration, Deep-Sea Symphony 2017, Public domain';

export const deepSeaGiantsCh07 = buildChapter({
	id: 'DeepSeaGiants-ch07',
	label: 'Глубоководные гиганты, глава 7',
	words: words as Word[],
	silences: silences as [number, number][],
	durationMs: meta.durationMs,
	base: BASE,
	leadS: 2.0,
	gaps: [
		['ошибочно', 400],
		['дорого', 500],
		['желатина', 900],
		['аполемия', 500],
		['клонов', 400],
		['щупальхами', 600],
		['метров', 700],
		['находкам', 500],
		['воды', 500],
	],
	plans: ({at, END}) => {
		const b = {
			siph: at('наше') - 0.3,
			armor: at('голливуд') - 0.3,
			jelly: at('многие') - 0.3,
			map: at('в', 2) - 0.3,
			live: at('сифонофору') - 0.3,
			zoo: at('это') - 0.3,
			colony: at('одни') - 0.3,
			ring: at('только') - 0.3,
			whale: at('это', 2) - 0.3,
			cmp: at('длиннее', 2) - 0.2,
			still: at('но', 2) - 0.3,
			water: at('тело', 1) - 0.2,
		};
		return [
			{start: 0, stock: {src: 'ии-тонкая-цепочка-сифонофоры-в-луче-света.jpg', credit: AI, opts: {zoom: [1.02, 1.16], panX: -30}}},
			{start: b.siph, xIn: 15, stock: {src: SIPH, credit: SIPH_CREDIT, opts: {startFromSeconds: 8.5, zoom: [1.04, 1.1], panX: 0}}},
			{
				start: b.armor,
				xIn: 15,
				scene: S.SceneArmor,
				anchors: [[b.armor, 0], [at('мышцами'), 3.4], [at('плотные'), 6.4], [at('калорий'), 9.0], [at('поэтому'), 12.8], [b.jelly, 15.6]],
			},
			{start: b.jelly, xIn: 15, stock: {src: 'ии-спираль-сифонофоры-в-темной-воде-реконструкция.jpg', credit: AI, opts: {zoom: [1.0, 1.14], panX: 20}}},
			{start: b.map, xIn: 15, scene: S.SceneMap, anchors: [[b.map, 0], [at('2020'), 1.1], [at('нингалу'), 2.8], [at('сняли'), 5.2], [b.live, 7.2]]},
			{start: b.live, xIn: 15, stock: {src: SIPH, credit: SIPH_CREDIT, opts: {startFromSeconds: 15.4, zoom: [1.1, 1.16], panX: 0}}},
			{start: b.zoo, xIn: 12, stock: {src: 'ии-зооиды-сифонофоры-макросъемка.jpg', credit: AI, opts: {zoom: [1.02, 1.18], panX: -30}}},
			{
				start: b.colony,
				xIn: 12,
				scene: S.SceneColony,
				anchors: [[b.colony, 0.6], [at('двигателями'), 1.6], [at('желудками'), 4.2], [at('ловчими'), 7.0], [b.ring, 10.6]],
			},
			{
				start: b.ring,
				xIn: 15,
				scene: S.SceneLength,
				anchors: [[b.ring, 0], [at('кольцо'), 0.8], [at('по'), 2.6], [at('тянулось'), 3.8], [at('47'), 6.8], [b.whale, 8.8]],
			},
			{start: b.whale, xIn: 12, stock: {src: 'синий-кит.jpg', credit: 'NOAA Fisheries / Wikimedia Commons, Public domain', opts: {zoom: [1.04, 1.14], panX: 20}}},
			{start: b.cmp, xIn: 12, scene: S.SceneLength, anchors: [[b.cmp, 9.2], [at('самых'), 10], [at('динозавров'), 12.6], [b.still, 15.6]]},
			{start: b.still, xIn: 15, stock: {src: 'сифонофора-в-толще-воды-стоп-кадр.jpg', credit: SIPH_CREDIT, opts: {zoom: [1.06, 1.2], panX: 0, origin: 'center 45%'}}},
			{start: b.water, xIn: 15, scene: S.SceneWater, anchors: [[b.water, 3.6], [at('95'), 6.0], [at('если'), 8.6], [at('распадётся'), 10.8], [END, 14]]},
		];
	},
	extraSfx: ({at}) => [
		// Вторая тема входит на пролёте вдоль спирали, пока первый трек затухает.
		{src: `${BASE}/music/02 Dreams Become Real.mp3`, atMs: Math.round((at('только') - 2.5) * 1000), volume: MUSIC_2},
	],
	sceneSfx: [],
	music: {src: `${BASE}/music/01 Atlantean Twilight.mp3`, volume: MUSIC_1, boostInPauses: false, once: true},
	accents: [],
	stockTarget: 0.4,
});

export const CREDITS_DSG_CH07 = [
	'Siphonophore in the water column, Central Pacific (video and still) — NOAA Ocean Exploration, Deep-Sea Symphony: Exploring the Musicians Seamounts (2017), Public domain',
	'Blue whale (photo) — NOAA Fisheries, Wikimedia Commons (Blue_Whale_001_noaa_body_color.jpg), Public domain',
	'AI-generated reconstructions (siphonophore chain in a light beam, giant siphonophore spiral, siphonophore zooids close-up) — OpenAI ImageGen',
	'Music: «Atlantean Twilight», «Dreams Become Real» — Kevin MacLeod (incompetech.com), CC BY 4.0',
	'Voice: Google Gemini TTS (Orus)',
];
