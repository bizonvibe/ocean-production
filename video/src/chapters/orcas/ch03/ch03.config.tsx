import {buildChapter, musicVolumeFor} from '../../../chapter/build';
import type {Word} from '../../../chapter/types';
import {BASE} from './paths';
import * as S from './scenes';
import meta from './voice.json';
import words from './voice.captions.json';
import silences from './voice.silences.json';

/**
 * Глава 3 «Анатомия и калорийный расчёт» (сценарий «Загадка косаток», 05:00–07:30).
 * 7 сцен ТЗ + 5 стоковых планов ≈ 29 %: глава почти целиком из сравнений, стоков по теме мало
 * (фото тюленя Andreas Trepte — CC BY-SA «без переработки», не взято).
 */
const MUSIC = musicVolumeFor(-20.3); // «Floating Cities»
const AI = 'AI-generated reconstruction (OpenAI ImageGen)';

export const orcasCh03 = buildChapter({
	id: 'Orcas-ch03',
	label: 'Косатки, глава 3',
	words: words as Word[],
	silences: silences as [number, number][],
	durationMs: meta.durationMs,
	base: BASE,
	leadS: 1.0,
	gaps: [
		['калорий', 500],
		['пищи', 600],
		['жира', 900],
		['резиной', 500],
		['мяса', 5000], // музыкальная пауза: медленные и шумные
		['качества', 1500], // пауза под шутку про наггетс
		['конца', 500],
	],
	plans: ({at, END}) => {
		const b = {
			s01: at('чтобы') - 0.3,
			seal: at('когда') - 0.3,
			s02: at('ей') - 0.3,
			s03: at('человек') - 0.3,
			diver: at('серферы') - 0.3,
			s03b: at('то') - 0.2,
			s04: at('переваривание') - 0.3,
			phelps: at('мяса') + 1.2,
			s05: at('мяса') + 3.1,
			s06: at('мы', 2) - 0.3,
			human: at('однако') - 0.3,
			s07: at('ведь') - 0.3,
		};
		return [
			{start: 0, stock: {src: 'ии-косатка-быстро-плывет-у-поверхности.jpg', credit: AI, opts: {zoom: [1.0, 1.12], panX: -30}}},
			{start: b.s01, xIn: 12, scene: S.Scene01, anchors: [[b.s01, 4.5], [at('ледяном'), 6], [at('сотни'), 11], [at('пищи'), 12.4], [b.seal, 17]]},
			{start: b.seal, xIn: 12, stock: {src: 'ии-тюлень-лежит-на-скале-среди-волн.jpg', credit: AI, opts: {zoom: [1.02, 1.12], panX: 20}}},
			{start: b.s02, xIn: 12, scene: S.Scene02, anchors: [[b.s02, 37.0], [at('ворвань'), 39.6], [at('жира'), 41.4], [b.s03, 43.5]]},
			{start: b.s03, xIn: 12, scene: S.Scene03, anchors: [[b.s03, 55.4], [at('кости'), 57], [at('мышцы'), 59.6], [b.diver, 61.5]]},
			{start: b.diver, xIn: 12, stock: {src: 'ии-дайвер-в-неопрене-и-с-баллоном-под-водой.jpg', credit: AI, opts: {zoom: [1.04, 1.12], panX: -24}}},
			{start: b.s03b, xIn: 12, scene: S.Scene03, anchors: [[b.s03b, 61.8], [at('резиной'), 63.6], [b.s04, 66]]},
			{start: b.s04, xIn: 0, scene: S.Scene04, anchors: [[b.s04, 80.6], [at('костей'), 81], [at('больше'), 85.6], [b.phelps, 89]]},
			{start: b.phelps, xIn: 12, stock: {src: 'пловец-майкл-фелпс.jpg', credit: 'Agência Brasil Fotografias / Wikimedia Commons, CC BY 2.0', opts: {zoom: [1.0, 1.05], panX: 0, origin: 'center 12%'}}},
			{start: b.s05, xIn: 10, scene: S.Scene05, anchors: [[b.s05, 92.8], [b.s06, 101.6]]},
			{start: b.s06, xIn: 0, scene: S.Scene06, anchors: [[b.s06, 108.2], [at('биомусор'), 111.6], [b.human, 116]]},
			{start: b.human, xIn: 15, stock: {src: 'дайвер-оборудование-noaa.jpg', credit: 'D. Kesling / NOAA Photo Library, Public domain', opts: {zoom: [1.03, 1.12], panX: 20}}},
			{
				start: b.s07,
				xIn: 12,
				scene: S.Scene07,
				anchors: [[b.s07, 126.8], [at('печень'), 128.2], [at('выплюнуть'), 131], [at('значит'), 134], [at('калориях'), 136.6], [END, 140]],
			},
		];
	},
	sceneSfx: S.SCENE_SFX,
	music: {src: `${BASE}/music/Floating Cities.mp3`, volume: MUSIC, boostInPauses: true, boostVolume: MUSIC * 1.6, once: true},
	accents: [],
	stockTarget: 0.4,
});

export const CREDITS_ORCAS_CH03 = [
	'Michael Phelps, Rio 2016 — Agência Brasil Fotografias, Wikimedia Commons, CC BY 2.0',
	'Technical diver — D. Kesling, NOAA Photo Library, Public domain',
	'AI-generated reconstructions (fast orca, seal on a rock, diver in neoprene) — OpenAI ImageGen',
	'Music: «Floating Cities» — Kevin MacLeod (incompetech.com), CC BY 4.0',
	'Voice: Google Gemini TTS (Orus)',
];
