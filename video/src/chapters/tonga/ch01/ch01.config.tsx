import {buildChapter, musicVolumeFor} from '../../../chapter/build';
import type {Word} from '../../../chapter/types';
import {BASE} from './paths';
import * as S from './scenes';
import meta from './voice.json';
import words from './voice.captions.json';
import silences from './voice.silences.json';

/**
 * Глава 1 «Великое заблуждение бездны» (сценарий «Тайны Тонга», 00:00–02:00).
 * 10 сцен по ТЗ ocean-animations (projects/tonga-trench/01_…) + стоки ≈ 35 %: начало — живое видео NOAA
 * (толща воды), спуск аппарата NOAA, Эверест с самолёта, вращение Земли (NASA SVS), ИИ-реконструкции рельефа.
 * Не взяты батиметрические рисунки из статьи (мелкие англ. подписи, страница журнала).
 * Музыка: «Long Note Two» → «Echoes of Time v2» на «Встречайте…» (смена без наложения), обе Kevin MacLeod.
 */
const MUSIC_1 = musicVolumeFor(-28.4); // «Long Note Two»
const MUSIC_2 = musicVolumeFor(-20.6); // «Echoes of Time v2»
const AI = 'AI-generated reconstruction (OpenAI ImageGen)';
const WATER = 'обзор-водной-толщи.mp4';
const NOAA = 'NOAA Ocean Exploration, Public domain';

export const tongaCh01 = buildChapter({
	id: 'Tonga-ch01',
	label: 'Тайны Тонга, глава 1',
	words: words as Word[],
	silences: silences as [number, number][],
	durationMs: meta.durationMs,
	base: BASE,
	leadS: 3.0, // толща воды под музыку до первых слов
	gaps: [
		['миллиардеры', 1800], // спуск аппарата
		['тонга', 1600], // рельеф Бездны Горизонт
		['метров', 900, 3], // «Сто метров!» — лупа
		['секунд', 500],
		['воды', 1200], // ≈ 2 км воды над вершиной
	],
	plans: ({at, END}) => {
		const b = {
			s01: at('имя') - 0.3,
			bathy: at('это') - 0.3,
			s02: at('главный') - 0.3,
			dive: at('куда') - 0.3,
			s03: at('но') - 0.3,
			s04: at('встречайте') - 0.3,
			horizon: at('желобе') - 0.3,
			s05: at('ее') - 0.3,
			s06: at('лучшие') - 0.3,
			planet: at('масштабах') - 0.4,
			s07: at('даже') - 0.3,
			everest: at('если') - 0.3,
			s08: at('на') - 0.3,
			ai: at('воды') + 0.6,
			s09: at('опустите') - 0.3,
			s10: at('так') - 0.3,
			earth: at('замечать') + 3.4,
		};
		return [
			// Начало ролика — только живое видео: солнечная толща воды.
			{start: 0, stock: {src: WATER, credit: NOAA, opts: {startFromSeconds: 0.5, zoom: [1.0, 1.08], panX: 0, dim: 0}}},
			{start: b.s01, xIn: 15, scene: S.Scene01, anchors: [[b.s01, 3], [at('марианской'), 5.6], [b.bathy, 8]]},
			{start: b.bathy, xIn: 12, stock: {src: 'ии-обширный-рельеф-марианского-желоба-реконструкция.jpg', credit: AI, opts: {zoom: [1.0, 1.12], panX: 0, dim: 0}}},
			{start: b.s02, xIn: 12, scene: S.Scene02, anchors: [[b.s02, 8.8], [at('символ'), 10.5], [at('снимают'), 15], [b.dive, 17.5]]},
			{start: b.dive, xIn: 12, stock: {src: WATER, credit: NOAA, opts: {startFromSeconds: 55, zoom: [1.02, 1.1], panX: 0}}},
			{start: b.s03, xIn: 15, scene: S.Scene03, anchors: [[b.s03, 21], [at('сотни'), 28.8], [b.s04, 31.8]]},
			{start: b.s04, xIn: 12, scene: S.Scene04, anchors: [[b.s04, 32], [at('встречайте'), 32.3], [at('безно'), 33.6], [b.horizon, 36.5]]},
			{start: b.horizon, xIn: 12, stock: {src: 'ии-бездна-горизонт-рельеф-желоба-тонга-реконструкция.jpg', credit: AI, opts: {zoom: [1.02, 1.14], panX: 0, dim: 0}}},
			{start: b.s05, xIn: 15, scene: S.Scene05, anchors: [[b.s05, 38], [at('820'), 40.5], [at('920'), 43.5], [at('сто'), 48.6], [b.s06, 51]]},
			{start: b.s06, xIn: 12, scene: S.Scene06, anchors: [[b.s06, 51], [at('лучшие'), 51.5], [at('меньше'), 56], [b.s07, 60.8]]},
			{start: b.planet, xIn: 15, stock: {src: 'вращение-земли-blue-marble.mp4', credit: 'A. Martin, H. Mitchell / NASA SVS, data R. Stöckli', opts: {startFromSeconds: 2, zoom: [1.1, 1.0], panX: 0, dim: 0}}},
			{start: b.s07, xIn: 15, scene: S.Scene07, anchors: [[b.s07, 61.5], [at('разница'), 64.5], [at('погрешность'), 68], [b.everest, 71]]},
			{start: b.everest, xIn: 15, stock: {src: 'эверест-с-борта-самолета.mp4', credit: 'Portraits du Monde / Wikimedia Commons, CC BY 3.0', opts: {startFromSeconds: 2, zoom: [1.05, 1.25], panX: 0, origin: '55% 25%', dim: 0}}},
			{start: b.s08, xIn: 12, scene: S.Scene08, anchors: [[b.s08, 75.5], [at('дно') + 0.8, 79], [at('около', 3), 82.5], [b.ai, 85]]},
			{start: b.ai, xIn: 12, stock: {src: 'ии-эверест-под-водой-сравнение-масштабов.jpg', credit: AI, opts: {zoom: [1.02, 1.14], panX: 0}}},
			{start: b.s09, xIn: 15, scene: S.Scene09, anchors: [[b.s09, 86], [at('эверест', 2), 86.8], [at('самое', 2), 91.5], [b.s10, 96.8]]},
			{start: b.s10, xIn: 15, scene: S.Scene10, anchors: [[b.s10, 97], [at('культ'), 101], [at('замечать'), 106], [at('замечать') + 1.5, 110], [b.earth, 113]]},
			{start: b.earth, xIn: 20, stock: {src: 'вращение-земли-blue-marble.mp4', credit: 'A. Martin, H. Mitchell / NASA SVS, data R. Stöckli', opts: {startFromSeconds: 8, zoom: [1.0, 1.12], panX: 0, dim: 0}}},
		];
	},
	extraSfx: ({at}) => [
		// Смена темы на «Встречайте…»: первая уходит в ноль, вторая входит с нуля (без наложения).
		{src: `${BASE}/music/02 Echoes of Time v2.mp3`, atMs: Math.round((at('встречайте') - 0.6) * 1000), startFromSeconds: 4, volume: MUSIC_2, crossfadeMusic: 2.5},
	],
	sceneSfx: [],
	music: {src: `${BASE}/music/01 Long Note Two.mp3`, volume: MUSIC_1, boostInPauses: false, once: true, startFromSeconds: 4},
	accents: [],
	stockTarget: 0.4,
	tailS: 8, // план под музыку: красное свечение Тонги, затем Земля
});

export const CREDITS_TONGA_CH01 = [
	'Water column overview (video) — NOAA Ocean Exploration, Public domain',
	'Mount Everest from a plane (video) — Portraits du Monde, Wikimedia Commons, CC BY 3.0',
	'Blue Marble rotating Earth (video) — Adam Martin, Horace Mitchell / NASA SVS, data Reto Stöckli',
	'AI-generated reconstructions (Mariana Trench relief, Horizon Deep relief, Everest under water) — OpenAI ImageGen',
	'Animations — Ocean Animations (projects/tonga-trench, chapter 1)',
	'Music: «Long Note Two», «Echoes of Time v2» — Kevin MacLeod (incompetech.com), CC BY 4.0',
	'Voice: Google Gemini TTS (Orus)',
	'Facts: Bongiovanni et al. 2021, Geoscience Data Journal (Challenger Deep ≈ 10 924 m, Horizon Deep ≈ 10 816 m); Everest 8 849 m (2020 survey); 100 m world record 9.58 s',
];
