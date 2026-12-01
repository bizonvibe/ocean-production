import {buildChapter, musicVolumeFor} from '../../../chapter/build';
import type {Word} from '../../../chapter/types';
import {BASE} from './paths';
import * as S from './scenes';
import meta from './voice.json';
import words from './voice.captions.json';
import silences from './voice.silences.json';

/**
 * Глава 1 «Проклятие трёхмерной пустоты» (сценарий «Тайны глубоководных гигантов», 00:00–02:00).
 * Анимации нарисованы в Ocean Production по раскадровке ocean-animations (storyboard.png): 4 сцены, 7 планов.
 * Стоки ≈ 38 %: начало — видео NOAA (погружение аппарата), ИИ-реконструкции, батиметрическая карта (USGS/NOAA), видео NOAA (глубоководные животные).
 * Не взята карта Марианского желоба (CC BY-SA «без переработки») и рисунок GEBCO с подписями.
 * Музыка: «Long Note Two» (первая минута) → «Echoes of Time v2» (с середины главы), обе Kevin MacLeod.
 */
const MUSIC_1 = musicVolumeFor(-28.4); // «Long Note Two»
const MUSIC_2 = musicVolumeFor(-20.5); // «Echoes of Time v2»
const AI = 'AI-generated reconstruction (OpenAI ImageGen)';
const VIDEO = 'глубоководная-экспедиция-на-аляске.mp4';
const NOAA_VIDEO = 'NOAA Ocean Exploration, Seascape Alaska, Public domain';

export const deepSeaGiantsCh01 = buildChapter({
	id: 'DeepSeaGiants-ch01',
	label: 'Глубоководные гиганты, глава 1',
	words: words as Word[],
	silences: silences as [number, number][],
	durationMs: meta.durationMs,
	base: BASE,
	leadS: 3.0, // погружение аппарата (видео) под музыку до первых слов
	gaps: [
		['фразу', 400],
		['так', 600, 2],
		['гор', 500],
		['желоба', 900],
		['зона', 400],
		['деревьями', 600],
		['дном', 1000],
		['резервуар', 500],
		['песчинку', 1200],
		['ногами', 500],
	],
	plans: ({at, END}) => {
		const b = {
			moon: at('мы') - 0.3,
			earth: at('спутники') - 0.3,
			alt: at('их') - 0.2,
			relief: at('мы', 2) - 0.3,
			blind: at('но') - 0.3,
			forest: at('картировать') - 0.2,
			block: at('спутники', 2) - 0.3,
			map: at('океан') - 0.3,
			block2: at('это', 4) - 0.2,
			open: at('самые', 2) - 0.3,
			glass: at('они', 2) - 0.3,
			end: at('мы', 3) - 0.3,
		};
		return [
			// Начало ролика — только живое видео: аппарат с палубы уходит под воду, сквозь пузыри в синюю толщу.
			{start: 0, stock: {src: VIDEO, credit: NOAA_VIDEO, opts: {startFromSeconds: 7.2, zoom: [1.0, 1.06], panX: 0, dim: 0}}},
			{start: b.moon, xIn: 15, scene: S.SceneMoonOcean, anchors: [[b.moon, 0], [at('луны'), 0.6], [at('океана'), 2.0], [at('так', 2), 3.4], [at('совсем'), 4.6], [b.earth, 5.6]]},
			{start: b.earth, xIn: 15, stock: {src: 'ии-земля-и-тихий-океан-из-космоса.jpg', credit: AI, opts: {zoom: [1.02, 1.14], panX: 0}}},
			{start: b.alt, xIn: 12, scene: S.SceneAltimetry, anchors: [[b.alt, 1.0], [at('горбы'), 4], [at('притяжение'), 6.6], [b.relief, 10]]},
			{start: b.relief, xIn: 15, stock: {src: 'ии-рельеф-марианского-желоба-концепт.jpg', credit: AI, opts: {zoom: [1.02, 1.14], panX: -24}}},
			{start: b.blind, xIn: 12, scene: S.SceneMoonOcean, anchors: [[b.blind, 5.6], [at('слепая'), 8.2], [b.forest, 10]]},
			{
				start: b.forest,
				xIn: 12,
				scene: S.SceneForest,
				anchors: [[b.forest, 0], [at('тропический'), 0.8], [at('грязь'), 4.6], [at('деревьями'), 6], [b.block, 8.6]],
			},
			{start: b.block, xIn: 12, scene: S.SceneBlock, anchors: [[b.block, 0.4], [at('породу'), 3], [at('слепы'), 4.8], [b.map, 5.8]]},
			{
				start: b.map,
				xIn: 12,
				stock: {src: 'батиметрическая-карта-блейк-плато.jpg', credit: 'Jason Chaytor, USGS / NOAA Ocean Exploration, Public domain', opts: {zoom: [1.0, 1.08], panX: 0, fit: 'contain', dim: 0}},
			},
			{
				start: b.block2,
				xIn: 12,
				scene: S.SceneBlock,
				anchors: [[b.block2, 6], [at('резервуар'), 7.4], [at('даже'), 9], [at('песчинку'), 13.6], [b.open, 15.2]],
			},
			{start: b.open, xIn: 15, stock: {src: VIDEO, credit: NOAA_VIDEO, opts: {startFromSeconds: 18, zoom: [1.04, 1.1], panX: 0}}},
			{start: b.glass, xIn: 12, stock: {src: VIDEO, credit: NOAA_VIDEO, opts: {startFromSeconds: 33, zoom: [1.02, 1.08], panX: 0}}},
			{start: b.end, xIn: 15, scene: S.SceneBlock, anchors: [[b.end, 15.2], [END, 20]]},
		];
	},
	extraSfx: ({at}) => [
		// Вторая часть музыки: «Echoes of Time v2» входит, пока первый трек затухает (он длиной 60 с).
		{src: `${BASE}/music/02 Echoes of Time v2.mp3`, atMs: Math.round((at('океан') - 2) * 1000), volume: MUSIC_2},
		{src: 'sfx/whoosh.wav', atMs: Math.round((at('песчинку') - 1.2) * 1000), volume: 0.2},
	],
	music: {src: `${BASE}/music/01 Long Note Two.mp3`, volume: MUSIC_1, boostInPauses: false, once: true},
	accents: [],
	stockTarget: 0.4,
});

export const CREDITS_DSG_CH01 = [
	'Full Moon (as11-44-6667) — NASA / Apollo 11 crew, NASA Image and Video Library',
	'Blake Plateau bathymetry — Jason Chaytor, U.S. Geological Survey / NOAA Ocean Exploration, Public domain',
	'Seascape Alaska: deep-sea animals (video fragments) — NOAA Ocean Exploration, Public domain',
	'AI-generated reconstructions (Earth and the Pacific from space, Mariana Trench relief) — OpenAI ImageGen',
	'Music: «Long Note Two», «Echoes of Time v2» — Kevin MacLeod (incompetech.com), CC BY 4.0',
	'Voice: Google Gemini TTS (Orus)',
];
