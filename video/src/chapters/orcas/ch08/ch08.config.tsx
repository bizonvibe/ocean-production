import {buildChapter, musicVolumeFor} from '../../../chapter/build';
import type {Word} from '../../../chapter/types';
import {BASE} from './paths';
import * as S from './scenes';
import meta from './voice.json';
import words from './voice.captions.json';
import silences from './voice.silences.json';

/**
 * Глава 8 «Историческая память, 75 сирот и финал» (сценарий «Загадка косаток», 17:30–20:00).
 * 6 сцен ТЗ (финальная — тремя фазами) + 8 стоковых планов ≈ 40 %: южные резиденты (видео NOAA, три фрагмента),
 * стая (NOAA), прыжок косаток (R. Pittman, NOAA), три ИИ-реконструкции.
 * Не взято: «косатка-спинной-плавник-архив» (W. Garst, CC BY-SA «без переработки»).
 */
const MUSIC = musicVolumeFor(-24.9); // «Dreams Become Real»
const AI = 'AI-generated reconstruction (OpenAI ImageGen)';
const SRKW = 'Paul B. Hillman / NOAA Fisheries, Public domain (NMFS Permit #16163)';
const SRKW_SRC = 'южные-резидентные-косатки-плавники-и-всплытия.mp4';

export const orcasCh08 = buildChapter({
	id: 'Orcas-ch08',
	label: 'Косатки, глава 8',
	words: words as Word[],
	silences: silences as [number, number][],
	durationMs: meta.durationMs,
	base: BASE,
	leadS: 1.0,
	gaps: [
		['гипотеза', 600],
		['лет', 500],
		['матерей', 1200],
		['ужас', 800],
		['существ', 300],
		['нас', 4000], // музыкальная пауза после «правила матриархов»
		['кораблей', 1500],
		['китами-убийцами', 400],
		['жибу', 500],
		['благородство', 4000], // музыкальная пауза перед финалом
		['океанах', 600],
		['секунды', 500],
		['живых', 2500],
	],
	plans: ({at, END}) => {
		const b = {
			capture: at('в', 2) - 0.2,
			s01: at('люди') - 0.2,
			s02: at('в', 3) - 0.3,
			s03: at('возможно') - 0.3,
			pod: at('иначе') - 0.2,
			srkw: at('сегодня') - 0.3,
			s04: at('их', 2) - 0.2,
			s05: at('мы') - 0.3,
			wild: at('но') - 0.15,
			s05b: at('поразительное') + 0.1,
			jump: at('благородство') + 2.2,
			s06: at('мы', 2) - 0.3,
			srkw2: at('разум', 2) - 0.2,
			s06b: at('но', 2) - 0.15,
			sunset: at('если') - 0.3,
			s06c: at('просто') - 0.2,
		};
		return [
			{start: 0, stock: {src: 'ии-взрослая-косатка-и-семейная-группа-в-тумане.jpg', credit: AI, opts: {zoom: [1.0, 1.12], panX: -24, dim: 0}}},
			{start: b.capture, xIn: 12, stock: {src: 'ии-лодки-и-сети-для-отлова-косаток-черно-белая-реконструкция.jpg', credit: AI, opts: {zoom: [1.04, 1.14], panX: 20}}},
			{
				start: b.s01,
				xIn: 12,
				scene: S.Scene01,
				anchors: [[b.s01, 3.2], [at('вылабливали'), 7], [at('стаи'), 9], [at('матерей'), 12.2], [b.s02, 14.5]],
			},
			{start: b.s02, xIn: 15, scene: S.Scene02, anchors: [[b.s02, 35], [at('старые'), 36], [at('помнят'), 39.6], [b.s03, 42.6]]},
			{start: b.s03, xIn: 0, scene: S.Scene03, anchors: [[b.s03, 60.2], [at('главное'), 63], [at('существ'), 67], [b.pod, 70.5]]},
			{start: b.pod, xIn: 15, stock: {src: 'стая-косаток-спинные-плавники.jpg', credit: 'NOAA Fisheries, Public domain', opts: {zoom: [1.03, 1.14], panX: 24}}},
			{start: b.srkw, xIn: 12, stock: {src: SRKW_SRC, credit: SRKW, opts: {startFromSeconds: 18, zoom: [1.0, 1.06], panX: 0, dim: 0}}},
			{
				start: b.s04,
				xIn: 12,
				scene: S.Scene04,
				anchors: [[b.s04, 80.6], [at('всего'), 83.2], [at('76'), 84], [at('нехватки'), 87.4], [at('кораблей'), 89.6], [b.s05, 92]],
			},
			{
				start: b.s05,
				xIn: 15,
				scene: S.Scene05,
				anchors: [[b.s05, 110.4], [at('китами-убийцами'), 111], [at('отбирали'), 113], [at('жибу'), 115.4], [b.wild, 116.3]],
			},
			{start: b.wild, xIn: 10, stock: {src: SRKW_SRC, credit: SRKW, opts: {startFromSeconds: 15, zoom: [1.02, 1.08], panX: 0, dim: 0}}},
			{start: b.s05b, xIn: 10, scene: S.Scene05, anchors: [[b.s05b, 116.3], [at('благородство'), 117.6], [b.jump, 121]]},
			{start: b.jump, xIn: 20, stock: {src: 'косатки-прыгают.jpg', credit: 'Robert Pittman / NOAA, Wikimedia Commons, Public domain', opts: {zoom: [1.02, 1.12], panX: -20}}},
			{
				start: b.s06,
				xIn: 20,
				scene: S.Scene06,
				anchors: [[b.s06, 125], [at('космосе'), 130], [at('прямо'), 131.5], [at('океанах'), 133], [b.srkw2, 135]],
			},
			{start: b.srkw2, xIn: 12, stock: {src: SRKW_SRC, credit: SRKW, opts: {startFromSeconds: 27, zoom: [1.0, 1.06], panX: 0, dim: 0}}},
			{start: b.s06b, xIn: 12, scene: S.Scene06b, anchors: [[b.s06b, 136], [at('выбирающий'), 139], [at('живых'), 141], [b.sunset, 144]]},
			{start: b.sunset, xIn: 15, stock: {src: 'ии-силуэты-плавников-косаток-на-закате.jpg', credit: AI, opts: {zoom: [1.02, 1.12], panX: 20, dim: 0}}},
			{start: b.s06c, xIn: 15, scene: S.Scene06c, anchors: [[b.s06c, 144], [at('манеры'), 146.5], [END, 150]]},
		];
	},
	sceneSfx: S.SCENE_SFX,
	music: {src: `${BASE}/music/Dreams Become Real.mp3`, volume: MUSIC, boostInPauses: true, boostVolume: MUSIC * 1.6, once: true},
	accents: [],
	stockTarget: 0.4,
});

export const CREDITS_ORCAS_CH08 = [
	'Southern Resident killer whales (video, fragments) — Paul B. Hillman / NOAA Fisheries Video Gallery, NMFS ESA/MMPA Permit #16163, Public domain',
	'Killer whale pod, dorsal fins — NOAA Fisheries, Public domain',
	'Killer whales jumping — Robert Pittman (NOAA), Wikimedia Commons, Public domain',
	'AI-generated reconstructions (matriarch with family in fog, 1960s capture boats and nets, fins at sunset) — OpenAI ImageGen',
	'Music: «Dreams Become Real» — Kevin MacLeod (incompetech.com), CC BY 4.0',
	'Voice: Google Gemini TTS (Orus)',
];
