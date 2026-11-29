import {buildChapter, musicVolumeFor} from '../../../chapter/build';
import type {Word} from '../../../chapter/types';
import {BASE} from './paths';
import * as S from './scenes';
import meta from './voice.json';
import words from './voice.captions.json';
import silences from './voice.silences.json';

/**
 * Глава 1 «Крючок и парадокс цифры ноль» (сценарий «Загадка косаток», 00:00–02:30).
 * Доля 60/40: 8 сцен ТЗ (анимации) + 6 стоковых планов (видео, фото, ИИ-реконструкции) ≈ 38 %.
 * Стоки CC BY-SA «без переработки» (прыжок, череп) не используются; плавник 368×242 — слишком мал.
 */
const MUSIC = musicVolumeFor(-17.9); // «Echoes of Time v2»
const VIDEO = 'косатки-плывут-в-дикой-природе.mp4';
const AI = 'AI-generated reconstruction (OpenAI ImageGen)';
const FAIR = 'Fair Projects / Wikimedia Commons, CC BY 3.0';

export const orcasCh01 = buildChapter({
	id: 'Orcas-ch01',
	label: 'Косатки, глава 1',
	words: words as Word[],
	silences: silences as [number, number][],
	durationMs: meta.durationMs,
	base: BASE,
	leadS: 3.0, // погружение и дыхание акваланга до первых слов
	gaps: [
		['беззащитными', 600],
		['земле', 1200],
		['супер-хищник', 600],
		['дельфинов', 4500], // музыкальная пауза: размеры суперхищника
		['уплывает', 2500], // косатка уходит в темноту
		['среде', 1000],
		['размеру', 400],
	],
	plans: ({at, END}) => {
		const b = {
			sunset: at('открытом') - 0.3,
			s02: at('вы', 2) - 0.3,
			swimmer: at('для') - 0.3,
			s03: at('прямо') - 0.4,
			emerge: at('главный') - 0.2,
			s04: at('это') - 0.3,
			s05: at('дельфинов') + 1.4,
			approach: at('но') - 0.3,
			s06: at('издаёт') - 0.3,
			away: at('уплывает') + 1.1,
			s07: at('за') - 0.3,
			s08: at('мы') - 0.3,
			pod: at('так') - 0.3,
			fin: at('принципиально') - 0.3,
		};
		return [
			{start: 0, scene: S.Scene01, anchors: [[0, 0], [b.sunset, 12]]},
			{start: b.sunset, xIn: 15, stock: {src: 'ии-темная-поверхность-океана-на-закате.jpg', credit: AI, opts: {zoom: [1.12, 1.02], panX: 0}}},
			{
				start: b.s02,
				xIn: 15,
				scene: S.Scene02,
				anchors: [[b.s02, 25.8], [at('быстро'), 26.4], [at('гидрокостюма'), 29.6], [at('оружия'), 30.6], [at('шанса'), 31.8], [b.swimmer, 34.5]],
			},
			{start: b.swimmer, xIn: 12, stock: {src: 'ии-одинокий-пловец-в-темном-океане-вид-сверху.jpg', credit: AI, opts: {zoom: [1.02, 1.16], panX: 0}}},
			{start: b.s03, xIn: 15, scene: S.Scene03, anchors: [[b.s03, 46.6], [at('стремительно'), 48.4], [b.emerge, 52.6]]},
			{start: b.emerge, xIn: 8, stock: {src: 'ии-косатка-выходит-из-подводной-темноты.jpg', credit: AI, opts: {zoom: [1.0, 1.14], panX: 0, dim: 0}}},
			{
				start: b.s04,
				xIn: 0,
				scene: S.Scene04,
				anchors: [[b.s04, 56.2], [at('синих'), 57.6], [at('белыми'), 59.4], [at('дельфинов'), 61.4], [at('дельфинов') + 0.9, 62.8], [b.s05, 64.2]],
			},
			{start: b.s05, xIn: 0, scene: S.Scene05, anchors: [[b.s05, 66], [b.approach, 74]]},
			{start: b.approach, xIn: 15, stock: {src: VIDEO, credit: FAIR, opts: {startFromSeconds: 16.5, zoom: [1.04, 1.1], panX: 0}}},
			{
				start: b.s06,
				xIn: 12,
				scene: S.Scene06,
				anchors: [[b.s06, 78.4], [at('тихий'), 79], [at('описывает'), 81], [at('уплывает'), 90], [b.away, 93.5]],
			},
			{start: b.away, xIn: 15, stock: {src: VIDEO, credit: FAIR, opts: {startFromSeconds: 64.5, zoom: [1.02, 1.08], panX: 0}}},
			{start: b.s07, xIn: 0, scene: S.Scene07, anchors: [[b.s07, 105], [at('ни', 4), 112], [at('человека'), 113.6], [b.s08, 119]]},
			{
				start: b.s08,
				xIn: 0,
				scene: S.Scene08,
				anchors: [[b.s08, 126.5], [at('медленные'), 131], [at('шумные'), 132], [at('идеальные'), 133], [b.pod, 136.5]],
			},
			{start: b.pod, xIn: 10, stock: {src: VIDEO, credit: FAIR, opts: {startFromSeconds: 3, zoom: [1.03, 1.09], panX: 0}}},
			{start: b.fin, xIn: 15, stock: {src: 'косатка-под-водой.jpg', credit: 'Shannon Rankin / NOAA, Public domain', opts: {zoom: [1.0, 1.1], panX: -30}}},
		];
	},
	sceneSfx: S.SCENE_SFX,
	music: {src: `${BASE}/music/Echoes of Time v2.mp3`, volume: MUSIC, boostInPauses: true, boostVolume: MUSIC * 1.6, once: true},
	accents: [],
	stockTarget: 0.4,
});

export const CREDITS_ORCAS_CH01 = [
	'Killer whales swimming in the wild — Fair Projects, Wikimedia Commons, CC BY 3.0',
	'Orca dorsal fin (Orcinus orca, NOAA Photo Library) — Shannon Rankin / NOAA, Wikimedia Commons, Public domain',
	'AI-generated reconstructions (ocean at sunset, lone swimmer, orca from the dark) — OpenAI ImageGen',
	'Music: «Echoes of Time v2» — Kevin MacLeod (incompetech.com), CC BY 4.0',
	'Voice: Google Gemini TTS (Orus)',
];
