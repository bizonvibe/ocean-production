import {buildChapter, musicVolumeFor} from '../../../chapter/build';
import type {Word} from '../../../chapter/types';
import {BASE} from './paths';
import * as S from './scenes';
import meta from './voice.json';
import words from './voice.captions.json';
import silences from './voice.silences.json';

/**
 * Глава 4 «Законы матриархата» (сценарий «Загадка косаток», 07:30–10:00).
 * 7 сцен ТЗ + 6 стоковых планов ≈ 39 %: видео южных резидентов (NOAA), ИИ-реконструкции.
 * В паузе после «проигнорирует» — сцена «Диалекты» с синтезированными позывками двух «диалектов»
 * (настоящих записей в материалах нет). Не взяты: охота на тюленя (CC BY-SA «без переработки»),
 * чавыча в банке (музейный препарат), фото двух резидентов 550 px (слишком мелкое).
 */
const MUSIC = musicVolumeFor(-10.9); // «Pulsar» — The Grey Room / Density & Time (выбран пользователем)
const AI = 'AI-generated reconstruction (OpenAI ImageGen)';
const VIDEO = 'южные-резидентные-косатки-пьюджет-саунд.mp4';
const NOAA = 'Paul B. Hillman / NOAA Fisheries, Public domain (NMFS Permit #16163)';

export const orcasCh04 = buildChapter({
	id: 'Orcas-ch04',
	label: 'Косатки, глава 4',
	words: words as Word[],
	silences: silences as [number, number][],
	durationMs: meta.durationMs,
	base: BASE,
	leadS: 1.0,
	gaps: [
		['поколение', 500],
		['скрящиваются', 600],
		['чалычу', 400],
		['проигнорирует', 6000], // музыкальная пауза: диалекты
		['голода', 600],
		['акул', 600],
		['еда', 500],
	],
	plans: ({at, END}) => {
		const b = {
			s01: at('которая') - 0.3,
			s02: at('касатки') - 0.3,
			pod: at('но') - 0.2,
			s03: at('так') - 0.3,
			chinook: at('лососе') - 0.2,
			s03b: at('их') - 0.3,
			s04: at('если') - 0.3,
			s05: at('проигнорирует') + 1.2,
			s06: at('даже') - 0.3,
			seal: at('культурный') - 0.3,
			s07: at('транзитные') - 0.3,
			close: at('ни') - 0.3,
			s07b: at('что') - 0.2,
			last: at('объект') - 0.3,
		};
		return [
			{start: 0, stock: {src: VIDEO, credit: NOAA, opts: {startFromSeconds: 2, zoom: [1.06, 1.14], panX: -20}}},
			{start: b.s01, xIn: 12, scene: S.Scene01, anchors: [[b.s01, 3.0], [at('поколения'), 5.4], [at('поколение'), 7.2], [b.s02, 9.4]]},
			{start: b.s02, xIn: 12, scene: S.Scene02, anchors: [[b.s02, 20.6], [at('экотипы'), 22], [at('одной'), 24.6], [b.pod, 25.4]]},
			{start: b.pod, xIn: 12, stock: {src: 'ии-стая-косаток-у-лесистого-берега.jpg', credit: AI, opts: {zoom: [1.02, 1.12], panX: -24}}},
			{start: b.s03, xIn: 12, scene: S.Scene03, anchors: [[b.s03, 45.5], [at('рыбу'), 47.5], [b.chinook, 49]]},
			{start: b.chinook, xIn: 12, stock: {src: 'ии-косяк-чавычи-под-водой.jpg', credit: AI, opts: {zoom: [1.03, 1.12], panX: 24}}},
			{start: b.s03b, xIn: 12, scene: S.Scene03, anchors: [[b.s03b, 50.5], [at('учили'), 52], [b.s04, 57.5]]},
			{start: b.s04, xIn: 12, scene: S.Scene04, anchors: [[b.s04, 60.8], [at('жирный'), 61.6], [at('проигнорирует'), 64.6], [b.s05, 68]]},
			{start: b.s05, xIn: 12, scene: S.Scene05, anchors: [[b.s05, 80.6], [b.s06, 96.8]]},
			{
				start: b.s06,
				xIn: 12,
				scene: S.Scene06,
				anchors: [[b.s06, 100.6], [at('падают'), 102], [at('умирать'), 103.5], [at('трогают'), 106], [b.seal, 108.4]],
			},
			{start: b.seal, xIn: 15, stock: {src: 'ии-тюлень-на-скале-косатки-вдали.jpg', credit: AI, opts: {zoom: [1.02, 1.12], panX: -20}}},
			{start: b.s07, xIn: 12, scene: S.Scene07, anchors: [[b.s07, 125.4], [at('транзитные'), 126.6], [at('офф-шорные'), 129], [b.close, 131]]},
			{start: b.close, xIn: 12, stock: {src: VIDEO, credit: NOAA, opts: {startFromSeconds: 25.5, zoom: [1.02, 1.08], panX: 0}}},
			{start: b.s07b, xIn: 12, scene: S.Scene07, anchors: [[b.s07b, 132.4], [at('человек'), 133], [b.last, 136]]},
			{start: b.last, xIn: 15, stock: {src: VIDEO, credit: NOAA, opts: {startFromSeconds: 13, zoom: [1.04, 1.12], panX: 20, playbackRate: 0.8}}},
		];
	},
	sceneSfx: S.SCENE_SFX,
	extraSfx: ({at}) => {
		const s = at('проигнорирует') + 1.2;
		return [
			{src: 'sfx/orca-calls-a.wav', atMs: Math.round((s + 0.3) * 1000), durationSeconds: 3.0, volume: 0.5},
			{src: 'sfx/orca-calls-b.wav', atMs: Math.round((s + 3.4) * 1000), durationSeconds: 2.8, volume: 0.5},
		];
	},
	music: {src: `${BASE}/music/Pulsar - The Grey Room, Density & Time.mp3`, volume: MUSIC, boostInPauses: false, once: true},
	accents: [],
	stockTarget: 0.4,
});

export const CREDITS_ORCAS_CH04 = [
	'Southern Resident killer whales in Puget Sound — Paul B. Hillman / NOAA Fisheries, Public domain (NMFS ESA/MMPA Permit #16163)',
	'AI-generated reconstructions (pod near a forested shore, chinook salmon school, seal on a rock with orcas) — OpenAI ImageGen',
	'Orca calls in the «dialects» scene — synthesized imitation (Ocean Production)',
	'Music: «Pulsar» — The Grey Room / Density & Time',
	'Voice: Google Gemini TTS (Orus)',
];
