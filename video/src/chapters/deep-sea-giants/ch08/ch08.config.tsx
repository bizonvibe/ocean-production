import {buildChapter, musicVolumeFor} from '../../../chapter/build';
import type {Word} from '../../../chapter/types';
import {BASE} from './paths';
import * as S from './scenes';
import meta from './voice.json';
import words from './voice.captions.json';
import silences from './voice.silences.json';

/**
 * Глава 8 «Проект "Медуза" — торжество тишины» (сценарий «Тайны глубоководных гигантов», 18:00–21:00).
 * 6 анимационных сцен (нарисованы здесь, раскадровки в ocean-animations нет) + стоки ≈ 40 %:
 * видео гигантского кальмара у «Медузы» (Widder & Robinson / NOAA, Мексиканский залив, 2019 — съёмки 2012 года
 * у Огасавары в открытом доступе нет, поэтому в подписи честно указаны место и год), фото приманки E-jelly (NOAA),
 * ИИ-реконструкции. Не взято фото палубы с платформой «Медуза» (крупные английские подписи-стрелки поверх кадра).
 * Музыка: «Almost New» → «Heart of Nowhere» (после выхода кальмара из темноты), обе Kevin MacLeod.
 */
const MUSIC_1 = musicVolumeFor(-23.7); // «Almost New»
const MUSIC_2 = musicVolumeFor(-19.9); // «Heart of Nowhere»
const AI = 'AI-generated reconstruction (OpenAI ImageGen)';
const SQUID = 'гигантский-кальмар-подходит-к-medusa-мексиканский-залив-2019.mp4';
const SQUID_CREDIT = 'Edie Widder & Nathan Robinson / NOAA Ocean Exploration, Gulf of Mexico 2019';

export const deepSeaGiantsCh08 = buildChapter({
	id: 'DeepSeaGiants-ch08',
	label: 'Глубоководные гиганты, глава 8',
	words: words as Word[],
	silences: silences as [number, number][],
	durationMs: meta.durationMs,
	base: BASE,
	leadS: 2.0,
	gaps: [
		// короткая тишина перед появлением кальмара (пожелание к музыке)
		['метров', 1200, 1],
		['впервые', 500],
	],
	plans: ({at, END}) => {
		const b = {
			cam: at('именно') - 0.4,
			rig: at('системы') - 0.5,
			light: at('подсветка') - 0.4,
			ejelly: at('но') - 0.2,
			ring: at('она', 2) - 0.2,
			alarm: at('медузы') - 0.3,
			red: at('это') - 0.3,
			depth: at('летом') - 0.3,
			approach: at('семьсот') + 1.2,
			video: at('живой') - 0.2,
			history: at('кальмаров') - 0.3,
			end: at('он') - 0.3,
		};
		return [
			{
				start: 0,
				scene: S.SceneNoise,
				anchors: [[0, 0], [at('отпугивают'), 1.5], [at('единственный'), 4.5], [at('тихими'), 6.2], [at('неподвижными'), 7.5], [b.cam, 9.5]],
			},
			{start: b.cam, xIn: 15, stock: {src: 'ии-автономная-камера-medusa-концепт.jpg', credit: AI, opts: {zoom: [1.02, 1.14], panX: 0, origin: 'center 45%'}}},
			{
				start: b.rig,
				xIn: 15,
				scene: S.SceneRig,
				anchors: [[b.rig, 0.6], [at('моторов'), 2.6], [at('насосов'), 3.6], [at('висела'), 5.5], [at('тросе'), 8], [b.light, 9.5]],
			},
			{
				start: b.light,
				xIn: 12,
				scene: S.SceneLight,
				anchors: [[b.light, 0], [at('красном'), 4.3], [at('видит'), 7.2], [b.ejelly, 8.6]],
			},
			// настоящая приманка E-jelly, фото NOAA
			{start: b.ejelly, xIn: 12, stock: {src: 'электронная-медуза-световая-приманка.jpg', credit: 'NOAA Ocean Exploration, Bioluminescence and Vision on the Deep Seafloor 2015, Public domain', opts: {zoom: [1.05, 1.18], panX: 0, origin: 'center 55%'}}},
			// пульсирующие синие вспышки: кольцо огней приманки
			{start: b.ring, xIn: 12, stock: {src: 'ии-кольцевая-световая-приманка-e-jelly-концепт.jpg', credit: AI, opts: {zoom: [1.02, 1.15], panX: 0, origin: 'center 55%'}}},
			{
				start: b.alarm,
				xIn: 12,
				scene: S.SceneAlarm,
				anchors: [[b.alarm, 1.6], [at('хищником'), 3.4], [at('охотится'), 6.4], [at('крупнее'), 8.2], [at('поймать'), 9.8], [at('охотника'), 11], [b.red, 13]],
			},
			// «бесплатный обед»: гигантский кальмар в дальнем красном свете — для него это темнота
			{start: b.red, xIn: 12, stock: {src: 'ии-гигантский-кальмар-в-красной-подсветке-реконструкция.jpg', credit: AI, opts: {zoom: [1.04, 1.16], panX: -20}}},
			{
				start: b.depth,
				xIn: 15,
				scene: S.SceneDepth,
				anchors: [[b.depth, 0], [at('огасавара'), 2.2], [at('опустили'), 3.5], [at('семьсот'), 5.2], [b.approach, 8.2]],
			},
			// пауза, кальмар выходит из темноты к синему кольцу
			{start: b.approach, xIn: 20, stock: {src: 'ии-гигантский-кальмар-подходит-к-синему-кольцу-реконструкция.jpg', credit: AI, opts: {zoom: [1.0, 1.12], panX: 30}}},
			// настоящее видео «Медузы»: щупальца гигантского кальмара у приманки
			{start: b.video, xIn: 12, stock: {src: SQUID, credit: SQUID_CREDIT, opts: {startFromSeconds: 9, zoom: [1.05, 1.12], panX: 0, origin: 'center 70%'}}},
			{
				start: b.history,
				xIn: 15,
				scene: S.SceneHistory,
				anchors: [[b.history, 0.2], [at('мертвыми'), 1.2], [at('фотографировали'), 3], [at('поверхности'), 5], [at('естественной'), 7], [at('впервые'), 8.6], [b.end, 10.2]],
			},
			{start: b.end, xIn: 15, stock: {src: SQUID, credit: SQUID_CREDIT, opts: {startFromSeconds: 15.5, zoom: [1.04, 1.1], panX: 0, origin: 'center 75%'}}},
		];
	},
	extraSfx: ({at}) => [
		// Второй трек — после выхода кальмара из темноты.
		{src: `${BASE}/music/02 Heart of Nowhere.mp3`, atMs: Math.round((at('выплыл') - 0.5) * 1000), volume: MUSIC_2},
	],
	sceneSfx: [],
	music: {src: `${BASE}/music/01 Almost New.mp3`, volume: MUSIC_1, boostInPauses: false, once: true},
	accents: [],
	stockTarget: 0.4,
});

export const CREDITS_DSG_CH08 = [
	'Giant squid approaching the Medusa camera and E-jelly, Gulf of Mexico 2019 (video) — Edie Widder & Nathan Robinson, NOAA Ocean Exploration (Journey into Midnight), NOAA terms of use',
	'E-jelly electronic jellyfish lure (photo) — NOAA Ocean Exploration, Bioluminescence and Vision on the Deep Seafloor 2015, Public domain',
	'AI-generated reconstructions (Medusa camera, giant squid in far-red light, E-jelly ring lure, giant squid approaching the blue ring) — OpenAI ImageGen',
	'Music: «Almost New», «Heart of Nowhere» — Kevin MacLeod (incompetech.com), CC BY 4.0',
	'Voice: Google Gemini TTS (Orus)',
];
