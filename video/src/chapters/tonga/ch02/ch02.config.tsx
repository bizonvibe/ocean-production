import {buildChapter, musicVolumeFor} from '../../../chapter/build';
import type {Word} from '../../../chapter/types';
import {BASE} from './paths';
import * as S from './scenes';
import meta from './voice.json';
import words from './voice.captions.json';
import silences from './voice.silences.json';

/**
 * Глава 2 «Физика сокрушительного давления» (сценарий «Тайны Тонга», 02:00–04:15).
 * 6 анимационных сцен (нарисованы здесь: раскадровки в ocean-animations для главы 2 пока нет) + стоки ≈ 38 %:
 * абиссальное дно NOAA (5,5 км), настоящие сжатые стаканчики NOAA, ИИ-реконструкции (стаканчики, брусок,
 * защитная сфера), дно и манипулятор аппарата Jason (USGS / NOAA).
 * Не взято видео слона (CC BY-SA «без переработки»); слон заменён на честное сравнение — ≈ 1,1 т на 1 см² (легковая машина).
 * Музыка: «Shadowlands 1 - Horizon» → «The Machine Thinks» на опыте со стаканчиками, обе Kevin MacLeod.
 */
const MUSIC_1 = musicVolumeFor(-17.3); // «Shadowlands 1 - Horizon»
const MUSIC_2 = musicVolumeFor(-16.6); // «The Machine Thinks»
const AI = 'AI-generated reconstruction (OpenAI ImageGen)';
const NOAA = 'NOAA Ocean Exploration, Public domain';

export const tongaCh02 = buildChapter({
	id: 'Tonga-ch02',
	label: 'Тайны Тонга, глава 2',
	words: words as Word[],
	silences: silences as [number, number][],
	durationMs: meta.durationMs,
	base: BASE,
	leadS: 2.0,
	gaps: [
		['автомобиль', 500],
		['газировки', 600],
		['меньше', 300],
		['камен', 500],
		['человек', 1000],
	],
	plans: ({at}) => {
		const b = {
			press: at('на') - 0.3,
			car: at('как') - 0.3,
			sub: at('корпус') - 0.3,
			cups: at('когда') - 0.3,
			aiCups: at('вода') - 0.3,
			cup: at('на', 5) - 0.3,
			aiWood: at('деревянный') - 0.3,
			wood: at('она') - 0.3,
			sphere: at('а', 2) - 0.3,
			body: at('наше') - 0.3,
			end: at('но') - 0.3,
		};
		return [
			{start: 0, stock: {src: 'конкреции-на-глубине-у-американского-самоа.mp4', credit: NOAA, opts: {startFromSeconds: 22, zoom: [1.02, 1.1], panX: 0, dim: 0}}},
			{start: b.press, xIn: 15, scene: S.ScenePressure, anchors: [[b.press, 0], [at('11'), 1.6], [at('атмосфер'), 6], [at('каждый'), 7.3], [b.car, 9.5]]},
			{start: b.car, xIn: 12, scene: S.SceneCar, anchors: [[b.car, 0.4], [at('ногать'), 1.6], [at('легковой'), 3], [at('автомобиль'), 4.6], [b.sub, 7.6]]},
			{start: b.sub, xIn: 12, scene: S.SceneSub, anchors: [[b.sub, 0], [at('сплющало'), 3.2], [at('газировки'), 5.4], [b.cups, 7.5]]},
			{start: b.cups, xIn: 12, stock: {src: 'пенопластовые-стаканчики-после-погружения.jpg', credit: 'Exploring Carolina Canyons expedition / NOAA Ocean Exploration', opts: {zoom: [1.0, 1.12], panX: 0, dim: 0}}},
			{start: b.aiCups, xIn: 12, stock: {src: 'ии-обычный-и-сжатый-пенопластовые-стаканчики.jpg', credit: AI, opts: {zoom: [1.02, 1.12], panX: 20}}},
			{start: b.cup, xIn: 12, scene: S.SceneCup, anchors: [[b.cup, 0], [at('13'), 1.5], [at('сжимается'), 3.4], [at('дне'), 7.2], [at('меньше'), 9], [b.aiWood, 10.6]]},
			{start: b.aiWood, xIn: 12, stock: {src: 'ии-деревянный-брусок-погружается-в-воде.jpg', credit: AI, opts: {zoom: [1.02, 1.14], panX: -20}}},
			{start: b.wood, xIn: 12, scene: S.SceneWood, anchors: [[b.wood, 1.4], [at('вытесняет'), 2.4], [at('тонет'), 5.4], [b.sphere, 8]]},
			{start: b.sphere, xIn: 12, stock: {src: 'ии-защитная-сфера-на-дне-желоба-концепт.jpg', credit: AI, opts: {zoom: [1.02, 1.14], panX: 0}}},
			{start: b.body, xIn: 12, scene: S.SceneBody, anchors: [[b.body, 0], [at('воды'), 2.4], [at('смертельны'), 4.6], [at('давление', 2), 7], [b.end, 9.6]]},
			{start: b.end, xIn: 15, stock: {src: 'экспедиция-на-океаническое-дно.mp4', credit: 'U.S. Geological Survey / NOAA Ocean Exploration, Public domain', opts: {startFromSeconds: 60, zoom: [1.32, 1.4], panX: 0, origin: '75% 45%'}}},
		];
	},
	extraSfx: ({at}) => [
		// «Механическая фактура» входит на опыте со стаканчиками: первая уходит в ноль, затем вторая с нуля.
		{src: `${BASE}/music/02 The Machine Thinks.mp3`, atMs: Math.round((at('когда') - 0.8) * 1000), startFromSeconds: 4, volume: MUSIC_2, crossfadeMusic: 2},
	],
	sceneSfx: [],
	music: {src: `${BASE}/music/01 Shadowlands 1 - Horizon.mp3`, volume: MUSIC_1, boostInPauses: false, once: true, startFromSeconds: 4},
	accents: [],
	stockTarget: 0.4,
});

export const CREDITS_TONGA_CH02 = [
	'Polymetallic nodule field, abyssal plain off American Samoa, 5 525 m (video) — NOAA Ocean Exploration, Public domain',
	'Styrofoam cups after a deep dive (photo) — Exploring Carolina Canyons expedition / NOAA Ocean Exploration',
	'Seafloor sampling with ROV Jason (video) — U.S. Geological Survey / NOAA Ocean Exploration, Public domain',
	'AI-generated reconstructions (normal and compressed cups, sinking wooden block, protective sphere on a trench floor) — OpenAI ImageGen',
	'Music: «Shadowlands 1 - Horizon», «The Machine Thinks» — Kevin MacLeod (incompetech.com), CC BY 4.0',
	'Voice: Google Gemini TTS (Orus)',
	'Facts: ≈ 1 086 bar at Challenger Deep; styrofoam cup 13.5 → 6.5 cm at 5 000 m (NOAA Ocean Exploration); adult human body ≈ 60 % water',
];
