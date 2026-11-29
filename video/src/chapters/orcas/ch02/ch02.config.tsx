import {buildChapter, musicVolumeFor} from '../../../chapter/build';
import type {Word} from '../../../chapter/types';
import {BASE} from './paths';
import * as S from './scenes';
import meta from './voice.json';
import words from './voice.captions.json';
import silences from './voice.silences.json';

/**
 * Глава 2 «Механика идеального убийцы» (сценарий «Загадка косаток», 02:30–05:00).
 * 8 сцен ТЗ + 6 стоковых планов ≈ 35 %: фрагменты снимков охоты косаток на белых акул (Мексика, Frontiers in Marine
 * Science, CC BY 4.0, вырезаны отдельные панели рисунка), синий кит (NOAA), три ИИ-реконструкции.
 * Не взяты: фото белых акул и видео из бассейна (CC BY-SA «без переработки»), видео «шторм» (палуба судна с логотипом).
 */
const MUSIC = musicVolumeFor(-27.0); // «Lightless Dawn»
const AI = 'AI-generated reconstruction (OpenAI ImageGen)';
const MEX_2022 = 'Marco Villegas Martínez / Higuera-Rivas et al. 2025, Frontiers in Marine Science, CC BY 4.0 (фрагмент)';
const MEX_2020 = 'Jesús Erick Higuera Rivas / Higuera-Rivas et al. 2025, Frontiers in Marine Science, CC BY 4.0 (фрагмент)';

export const orcasCh02 = buildChapter({
	id: 'Orcas-ch02',
	label: 'Косатки, глава 2',
	words: words as Word[],
	silences: silences as [number, number][],
	durationMs: meta.durationMs,
	base: BASE,
	leadS: 1.0,
	gaps: [
		['охотники', 800],
		['жертвы', 500],
		['паралич', 500],
		['задохнется', 400],
		['дно', 5000], // музыкальная пауза: насколько велика печень
		['земли', 1500],
		['месяцы', 600],
	],
	plans: ({at, END}) => {
		const b = {
			s01: at('пандами') + 0.3,
			mex1: at('невероятно') - 0.2,
			s02a: at('охотясь') - 0.3,
			s02: at('касатка') - 0.2,
			s03: at('образовавшийся') - 0.3,
			s04: at('косадка') - 0.3,
			s05: at('затем') - 0.4,
			s06: at('дно') + 1.0,
			pod: at('дно') + 4.8,
			s07: at('учёные') - 0.3,
			whale: at('самое') - 0.2,
			s08: at('у', 2) - 0.3,
			mex2: at('если') - 0.3,
		};
		return [
			{start: 0, stock: {src: 'ии-косатка-прыгает-над-бассейном-океанариума.jpg', credit: AI, opts: {zoom: [1.0, 1.12], panX: 0, dim: 0}}},
			{
				start: b.s01,
				xIn: 15,
				scene: S.Scene01,
				anchors: [[b.s01, 4.4], [at('дикой'), 7.8], [at('природе'), 8.6], [at('жестокие'), 10.4], [b.mex1, 12]],
			},
			{start: b.mex1, xIn: 10, stock: {src: 'мексика-2022-фрагмент-c.jpg', credit: MEX_2022, opts: {zoom: [1.04, 1.14], panX: -20}}},
			{start: b.s02a, xIn: 12, stock: {src: 'ии-косатка-и-белая-акула-у-поверхности.jpg', credit: AI, opts: {zoom: [1.02, 1.1], panX: 20}}},
			{start: b.s02, xIn: 12, scene: S.Scene02, anchors: [[b.s02, 30.6], [at('подплывает'), 31], [at('удар'), 35], [b.s03, 39]]},
			{
				start: b.s03,
				xIn: 0,
				scene: S.Scene03,
				anchors: [[b.s03, 42.6], [at('переворачивает'), 43.4], [at('тормашками'), 45.2], [at('тоническую'), 47], [at('естественный'), 48.8], [b.s04, 52]],
			},
			{start: b.s04, xIn: 0, scene: S.Scene04, anchors: [[b.s04, 55.2], [at('держит'), 56], [at('задохнется'), 58], [b.s05, 63]]},
			{start: b.s05, xIn: 0, scene: S.Scene05, anchors: [[b.s05, 63], [at('филигранно'), 66], [at('тюбик'), 67.4], [at('выбрасывая'), 70.4], [b.s06, 73]]},
			{start: b.s06, xIn: 0, scene: S.Scene06, anchors: [[b.s06, 82], [b.pod, 89]]},
			{start: b.pod, xIn: 15, stock: {src: 'ии-стая-косаток-окружает-синего-кита-вид-сверху.jpg', credit: AI, opts: {zoom: [1.12, 1.02], panX: 0}}},
			{
				start: b.s07,
				xIn: 15,
				scene: S.Scene07,
				anchors: [[b.s07, 102.4], [at('стая'), 103], [at('распределённой'), 106.4], [at('многочасовой'), 107.6], [at('тактики'), 108.8], [at('утопила'), 110], [at('синего'), 113.4], [b.whale, 114.6]],
			},
			{start: b.whale, xIn: 12, stock: {src: 'синий-кит-у-поверхности.jpg', credit: 'NOAA Fisheries / Wikimedia Commons, Public domain', opts: {zoom: [1.02, 1.1], panX: -20}}},
			{
				start: b.s08,
				xIn: 12,
				scene: S.Scene08,
				anchors: [[b.s08, 131.2], [at('касаток', 3), 131.8], [at('панический'), 133], [at('бросают'), 134.2], [at('месяцы'), 136.2], [b.mex2, 140]],
			},
			{start: b.mex2, xIn: 15, stock: {src: 'мексика-2020-фрагмент-c.jpg', credit: MEX_2020, opts: {zoom: [1.03, 1.16], panX: -24}}},
		];
	},
	sceneSfx: S.SCENE_SFX,
	music: {src: `${BASE}/music/Lightless Dawn.mp3`, volume: MUSIC, boostInPauses: true, boostVolume: MUSIC * 1.6, once: true},
	accents: [],
	stockTarget: 0.4,
});

export const CREDITS_ORCAS_CH02 = [
	'Orcas hunting juvenile white sharks, Gulf of California (fragments of figs. 1–2) — J. E. Higuera Rivas, M. Villegas Martínez; Higuera-Rivas et al. (2025), Frontiers in Marine Science, doi:10.3389/fmars.2025.1667683, CC BY 4.0',
	'Blue whale — NOAA Fisheries, Wikimedia Commons, Public domain',
	'AI-generated reconstructions (orca in an aquarium, orca and white shark, orcas around a blue whale) — OpenAI ImageGen',
	'Music: «Lightless Dawn» — Kevin MacLeod (incompetech.com), CC BY 4.0',
	'Voice: Google Gemini TTS (Orus)',
];
