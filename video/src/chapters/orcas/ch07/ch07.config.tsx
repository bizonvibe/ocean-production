import {buildChapter, musicVolumeFor} from '../../../chapter/build';
import type {Word} from '../../../chapter/types';
import {BASE} from './paths';
import * as S from './scenes';
import meta from './voice.json';
import words from './voice.captions.json';
import silences from './voice.silences.json';

/**
 * Глава 7 «Таран яхт в Гибралтаре и колоссальный самоконтроль» (сценарий «Загадка косаток», 15:00–17:30).
 * 6 сцен ТЗ + 8 стоковых планов ≈ 40 %: ИИ-реконструкции (яхта в проливе, погнутое перо руля), Гибралтар с МКС (NASA),
 * три фрагмента видео NOAA (косатка у исследовательского катера), яхты на Wikimedia Commons (CC0, CC BY 2.0).
 * Музыкальная пауза ТЗ «удар по рулю» (45 с) сокращена до 5 с после «воевать с людьми».
 * Не взята ИИ-картинка «человек в спасжилете» — крупный план лица.
 */
const MUSIC = musicVolumeFor(-13.1); // «Darkest Child»
const AI = 'AI-generated reconstruction (OpenAI ImageGen)';
const VIDEO = 'косатка-рядом-с-исследовательским-катером-пьюджет-саунд.mp4';
const NOAA = 'NOAA Fisheries, Public domain (NMFS Permit #16163)';

export const orcasCh07 = buildChapter({
	id: 'Orcas-ch07',
	label: 'Косатки, глава 7',
	words: words as Word[],
	silences: silences as [number, number][],
	durationMs: meta.durationMs,
	base: BASE,
	leadS: 1.0,
	gaps: [
		['судов', 500],
		['людьми', 5000], // музыкальная пауза: удар по рулю
		['факт', 600],
		['агрессию', 600],
		['уплывают', 1500],
		['встает', 500],
		['фактом', 400],
	],
	plans: ({at}) => {
		const b = {
			yacht: at('там') - 0.1,
			rudder: at('отламывают') - 0.2,
			s02: at('казалось') - 0.2,
			s03: at('людьми') + 0.9,
			orbit: at('самый') - 0.1,
			s04: at('как') - 0.1,
			under: at('касатки', 2) - 0.2,
			s05a: at('они') - 0.2,
			surf: at('проявляют') - 0.2,
			s05b: at('они', 2) - 0.2,
			boats: at('учёные') - 0.3,
			s06: at('реакция') - 0.2,
			marina: at('но', 3) - 0.2,
			s06b: at('касатки', 3) - 0.2,
			end: at('не', 4) - 0.2,
		};
		return [
			{start: 0, scene: S.Scene01, anchors: [[0, 0], [at('прямо'), 1], [at('берегов'), 3], [at('португалии'), 5.6], [b.yacht, 9.6]]},
			{start: b.yacht, xIn: 12, stock: {src: 'ии-парусная-яхта-в-гибралтарском-проливе.jpg', credit: AI, opts: {zoom: [1.02, 1.12], panX: 30}}},
			{start: b.rudder, xIn: 12, stock: {src: 'ии-погнутое-перо-руля-яхты-под-водой.jpg', credit: AI, opts: {zoom: [1.04, 1.14], panX: -30}}},
			{start: b.s02, xIn: 12, scene: S.Scene02, anchors: [[b.s02, 20.5], [at('касатки'), 24], [at('воевать'), 30.4], [b.s03, 35]]},
			{
				start: b.s03,
				xIn: 10,
				scene: S.Scene03,
				anchors: [[b.s03, 35.4], [b.s03 + 1.3, 40], [b.s03 + 2.4, 45], [b.s03 + 3.4, 49], [b.s03 + 3.8, 52], [b.orbit, 56]],
			},
			{start: b.orbit, xIn: 15, stock: {src: 'гибралтарский-пролив-с-орбиты.jpg', credit: 'NASA / ISS crew, Public domain', opts: {zoom: [1.12, 1.02], panX: 0}}},
			{start: b.s04, xIn: 12, scene: S.Scene04, anchors: [[b.s04, 80.4], [at('люди'), 84], [at('воде'), 86.6], [b.under, 88.5]]},
			{start: b.under, xIn: 12, stock: {src: VIDEO, credit: NOAA, opts: {startFromSeconds: 7.5, zoom: [1.02, 1.08], panX: 0, dim: 0.04}}},
			{start: b.s05a, xIn: 12, scene: S.Scene05, anchors: [[b.s05a, 100], [b.surf, 104.5]]},
			{start: b.surf, xIn: 12, stock: {src: VIDEO, credit: NOAA, opts: {startFromSeconds: 1.5, zoom: [1.02, 1.08], panX: 0, dim: 0.04}}},
			{start: b.s05b, xIn: 12, scene: S.Scene05, anchors: [[b.s05b, 105.6], [at('уплывают'), 106.4], [b.boats, 112]]},
			{start: b.boats, xIn: 15, stock: {src: VIDEO, credit: NOAA, opts: {startFromSeconds: 13.5, zoom: [1.02, 1.1], panX: -20, dim: 0.04}}},
			{start: b.s06, xIn: 12, scene: S.Scene06, anchors: [[b.s06, 128.6], [at('травму'), 131], [at('молодёжная'), 134], [b.marina, 137]]},
			{
				start: b.marina,
				xIn: 12,
				stock: {src: 'парусная-яхта-в-море-иллюстративная-фотография.jpg', credit: 'Jernej Furman / Wikimedia Commons, CC BY 2.0', opts: {zoom: [1.03, 1.12], panX: -24}},
			},
			{start: b.s06b, xIn: 12, scene: S.Scene06, anchors: [[b.s06b, 138], [at('самоконтрой'), 141], [b.end, 143]]},
			{
				start: b.end,
				xIn: 15,
				stock: {src: 'парусная-яхта-в-открытом-море-иллюстративный-кадр.jpg', credit: 'Seabee314 / Wikimedia Commons, CC0', opts: {zoom: [1.0, 1.1], panX: 0, dim: 0}},
			},
		];
	},
	sceneSfx: S.SCENE_SFX,
	music: {src: `${BASE}/music/Darkest Child.mp3`, volume: MUSIC, boostInPauses: true, boostVolume: MUSIC * 1.6, once: true},
	accents: [],
	stockTarget: 0.4,
});

export const CREDITS_ORCAS_CH07 = [
	'Strait of Gibraltar from the ISS (iss071e414110) — NASA, NASA Image and Video Library, Public domain',
	'Orca near a research boat, Puget Sound (fragments) — NOAA Fisheries Video Gallery, Public domain (NMFS ESA/MMPA Permit #16163)',
	'Sailing yacht in the sea — Jernej Furman, Wikimedia Commons, CC BY 2.0',
	'Sailboat in the ocean — Seabee314, Wikimedia Commons, CC0',
	'AI-generated reconstructions (sailing yacht in the Strait of Gibraltar, bent yacht rudder underwater) — OpenAI ImageGen',
	'Music: «Darkest Child» — Kevin MacLeod (incompetech.com), CC BY 4.0',
	'Voice: Google Gemini TTS (Orus)',
];
