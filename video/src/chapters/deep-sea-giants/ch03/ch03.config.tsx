import {buildChapter, musicVolumeFor} from '../../../chapter/build';
import type {Word} from '../../../chapter/types';
import {BASE} from './paths';
import * as S from './scenes';
import meta from './voice.json';
import words from './voice.captions.json';
import silences from './voice.silences.json';

/**
 * Глава 3 «Парадокс субмарин — почему наука слепа» (сценарий «Тайны глубоководных гигантов», 04:30–07:00).
 * 4 анимационные сцены (нарисованы здесь, раскадровки в ocean-animations нет): каталог с пустыми ячейками,
 * органы чувств рыбы (фотоны, боковая линия), аппарат с винтами и прожекторами (звук на километры),
 * животные уходят от шума. Стоки ≈ 42 %: видео NOAA Ocean Exploration (рыбы, аппарат в толще воды),
 * фото ROV Deep Discoverer на палубе, ИИ-реконструкции.
 * Музыка: «Spacial Harvest» → «The Machine Thinks» (с включением прожекторов), обе Kevin MacLeod.
 */
const MUSIC_1 = musicVolumeFor(-19.2); // «Spacial Harvest»
const MUSIC_2 = musicVolumeFor(-16.3); // «The Machine Thinks»
const AI = 'AI-generated reconstruction (OpenAI ImageGen)';
const VIDEO = 'обитатели-дна-в-свете-аппарата.mp4';
const NOAA_2019 = 'NOAA Ocean Exploration, 2019 Southeastern U.S. Deep-sea Exploration, Public domain';

export const deepSeaGiantsCh03 = buildChapter({
	id: 'DeepSeaGiants-ch03',
	label: 'Глубоководные гиганты, глава 3',
	words: words as Word[],
	silences: silences as [number, number][],
	durationMs: meta.durationMs,
	base: BASE,
	leadS: 2.0,
	gaps: [
		['существ', 500],
		['совершенства', 400],
		['вокруг', 300],
		['тишине', 600],
		['поиска', 400],
		['аппарат', 300],
		['люменов', 800], // винты крупным планом в паузе
		['ночи', 500],
		['сторону', 600],
		['опасности', 400],
		['любопытства', 400],
		['тьме', 800],
	],
	plans: ({at, END}) => {
		const b = {
			descent: at('ответ') - 0.3,
			eyeAi: at('за', 2) - 0.3,
			senses: at('органы') - 0.3,
			senses2: at('боковая') - 0.3,
			dark: at('они') - 0.3,
			deck: at('каков') - 0.4,
			sub: at('мы', 3) - 0.3,
			sub2: at('заливает') - 0.3,
			prop: at('люменов') + 0.6,
			shrimp: at('для', 2) - 0.25,
			sub3: at('выглядит') - 0.3,
			rov: at('задолго') - 0.4,
			flee: at('многие') - 0.3,
			escape: at('глубине') - 0.4,
			flee2: at('мало') - 0.3,
			end: at('наша') - 0.3,
		};
		return [
			{start: 0, scene: S.SceneCatalog, anchors: [[0, 0], [1.8, 1.7], [at('полтора'), 2.0], [at('каталог'), 4.9], [b.descent, 8.6]]},
			{start: b.descent, xIn: 15, stock: {src: 'ии-научный-аппарат-опускается-в-темноту.jpg', credit: AI, opts: {zoom: [1.12, 1.0], panX: 0, origin: 'center 35%', dim: 0}}},
			{start: b.eyeAi, xIn: 12, stock: {src: 'ии-глаз-глубоководной-рыбы-крупным-планом.jpg', credit: AI, opts: {zoom: [1.02, 1.16], panX: -20, origin: '62% 40%'}}},
			{start: b.senses, xIn: 12, scene: S.SceneSenses, anchors: [[b.senses, 0], [at('глаза'), 2.5], [at('фотоны'), 4.2], [b.senses2, 7.3]]},
			{start: b.senses2, xIn: 0, scene: S.SceneSenses, anchors: [[b.senses2, 7.3], [at('колебания'), 9.6], [at('вокруг'), 11.3], [b.dark, 13.2]]},
			{start: b.dark, xIn: 12, stock: {src: VIDEO, credit: NOAA_2019, opts: {startFromSeconds: 17.8, zoom: [1.04, 1.1], panX: 0}}},
			{
				start: b.deck,
				xIn: 12,
				stock: {src: 'аппарат-deep-discoverer.jpg', credit: 'NOAA Ocean Exploration, 2026 ROV Shakedown, Public domain', opts: {zoom: [1.0, 1.08], panX: 0, fit: 'contain', dim: 0}},
			},
			{start: b.sub, xIn: 12, scene: S.SceneSub, anchors: [[b.sub, 0], [at('аппарат'), 3.4], [at('винтами'), 4.0], [b.sub2, 6.4]]},
			{start: b.sub2, xIn: 0, scene: S.SceneSub, anchors: [[b.sub2, 6.4], [at('светом'), 7.0], [at('люменов'), 9], [b.prop, 10]]},
			{start: b.prop, xIn: 10, stock: {src: 'ии-винт-подводного-аппарата-с-пузырьками.jpg', credit: AI, opts: {zoom: [1.04, 1.2], panX: 0, origin: '52% 50%'}}},
			{start: b.shrimp, xIn: 10, stock: {src: 'обитатели-дна-в-свете-аппарата-стоп-кадр.jpg', credit: NOAA_2019, opts: {zoom: [1.02, 1.12], panX: -20, origin: '75% 45%'}}},
			{start: b.sub3, xIn: 10, scene: S.SceneSub, anchors: [[b.sub3, 9.6], [at('звук'), 10.9], [at('километры'), 14.6], [b.rov, 18.4]]},
			{start: b.rov, xIn: 12, stock: {src: VIDEO, credit: NOAA_2019, opts: {startFromSeconds: 13.2, zoom: [1.06, 1.14], panX: 0}}},
			{start: b.flee, xIn: 12, scene: S.SceneFlee, anchors: [[b.flee, 0], [at('уходят'), 3], [b.escape, 6]]},
			{start: b.escape, xIn: 12, stock: {src: VIDEO, credit: NOAA_2019, opts: {startFromSeconds: 36.3, zoom: [1.04, 1.1], panX: 0}}},
			{start: b.flee2, xIn: 12, scene: S.SceneFlee, anchors: [[b.flee2, 6.5], [at('растворяются'), 12], [b.end, 15.5]]},
			{start: b.end, xIn: 15, stock: {src: 'ии-лучи-прожекторов-подводного-аппарата.jpg', credit: AI, opts: {zoom: [1.02, 1.14], panX: 0, origin: 'center 30%'}}},
		];
	},
	extraSfx: ({at}) => [
		// Гул винтов в паузе диктора после «люменов» — на крупном плане винта.
		{src: 'sfx/drone.wav', atMs: Math.round((at('люменов') + 0.5) * 1000), durationSeconds: 3, volume: 0.25},
		// Вторая часть музыки — механический пульс с включением прожекторов; сведение с первой за 6 с.
		{src: `${BASE}/music/02 The Machine Thinks.mp3`, atMs: Math.round((at('заливает') - 4.5) * 1000), volume: MUSIC_2, crossfadeMusic: 6},
	],
	sceneSfx: [],
	music: {src: `${BASE}/music/01 Spacial Harvest.mp3`, volume: MUSIC_1, boostInPauses: false, once: true},
	accents: [],
	stockTarget: 0.4,
});

export const CREDITS_DSG_CH03 = [
	'Seafloor eyes: deep-sea animals and ROV in the water column (video and still) — NOAA Ocean Exploration, 2019 Southeastern U.S. Deep-sea Exploration, Public domain',
	'ROV Deep Discoverer on deck — NOAA Ocean Exploration, 2026 ROV Shakedown, Public domain',
	'AI-generated reconstructions (submersible descending, deep-sea fish eye, thruster with bubbles, floodlights in the dark) — OpenAI ImageGen',
	'Music: «Spacial Harvest», «The Machine Thinks» — Kevin MacLeod (incompetech.com), CC BY 4.0',
	'Sound: propeller hum — synthesized (Ocean Production)',
	'Voice: Google Gemini TTS (Orus)',
];
