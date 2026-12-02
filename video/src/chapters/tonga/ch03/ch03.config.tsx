import {buildChapter, musicVolumeFor} from '../../../chapter/build';
import type {Word} from '../../../chapter/types';
import {BASE} from './paths';
import * as S from './scenes';
import meta from './voice.json';
import words from './voice.captions.json';
import silences from './voice.silences.json';

/**
 * Глава 3 «Океанический K2 — синдром второго пика» (сценарий «Тайны Тонга», 04:15–06:30).
 * 8 сцен по ТЗ ocean-animations (projects/tonga-trench/03_okeanicheskiy-k2) + стоки ≈ 35 %:
 * ледопад Кхумбу и очередь альпинистов (Alan Arnette), К2 с юга (Svy123), панорама К2 (Alan Arnette),
 * ИИ-реконструкция отвесных скал подводного желоба.
 * Не взят облёт цифровой модели К2 (CC BY-SA «без переработки»).
 * Музыка: «Unanswered Questions» → «Unseen Horrors» на переходе от гор к впадинам, обе Kevin MacLeod.
 */
const MUSIC_1 = musicVolumeFor(-16.2); // «Unanswered Questions»
const MUSIC_2 = musicVolumeFor(-27.5); // «Unseen Horrors»
const AI = 'AI-generated reconstruction (OpenAI ImageGen)';
const ARNETTE = 'Alan Arnette / Wikimedia Commons, CC BY 3.0';
const KHUMBU = 'эверест-ледопад-кхумбу.mp4';

export const tongaCh03 = buildChapter({
	id: 'Tonga-ch03',
	label: 'Тайны Тонга, глава 3',
	words: words as Word[],
	silences: silences as [number, number][],
	durationMs: meta.durationMs,
	base: BASE,
	leadS: 1.5,
	gaps: [
		['память', 400],
		['к2', 1500], // К2 с юга
		['опаснее', 400],
		['жизнь', 600],
		['планеты', 600],
		['ярость', 300],
	],
	plans: ({at}) => {
		const b = {
			s01: at('эверест') - 0.3,
			queue: at('каждую') - 0.3,
			s02: at('очереди') - 0.3,
			s03: at('но') - 0.3,
			k2photo: at('к2') - 0.2,
			s04: at('к2', 2) - 0.3,
			s05: at('долгое') - 0.3,
			k2video: at('сегодня') - 0.3,
			s06: at('так') - 0.3,
			s07: at('марианская', 2) - 0.3,
			s08: at('марианская', 3) - 0.3,
			cliffs: at('день') + 1.2,
		};
		return [
			{start: 0, stock: {src: KHUMBU, credit: ARNETTE, opts: {startFromSeconds: 150, zoom: [1.04, 1.12], panX: 0, dim: 0}}},
			{start: b.s01, xIn: 12, scene: S.Scene01, anchors: [[b.s01, 5.6], [at('эверест'), 6], [at('высочайшая'), 9], [b.queue, 13]]},
			{start: b.queue, xIn: 12, stock: {src: KHUMBU, credit: ARNETTE, opts: {startFromSeconds: 182, zoom: [1.04, 1.14], panX: 0, origin: '55% 60%'}}},
			{start: b.s02, xIn: 12, scene: S.Scene02, anchors: [[b.s02, 24], [at('очереди'), 25], [at('снимок'), 30], [b.s03, 33]]},
			{start: b.s03, xIn: 15, scene: S.Scene03, anchors: [[b.s03, 33.3], [at('второй'), 40], [b.k2photo, 45]]},
			{start: b.k2photo, xIn: 10, stock: {src: 'гора-к2-с-юга.jpg', credit: 'Svy123 / Wikimedia Commons, CC BY 3.0', opts: {zoom: [1.0, 1.12], panX: 0, origin: 'center 30%', dim: 0}}},
			{start: b.s04, xIn: 12, scene: S.Scene04, anchors: [[b.s04, 47], [at('238'), 50], [at('круче'), 55], [b.s05, 61.5]]},
			{start: b.s05, xIn: 12, scene: S.Scene05, anchors: [[b.s05, 62.3], [at('четырех'), 65], [at('погибшая'), 71], [b.k2video, 74.5]]},
			{start: b.k2video, xIn: 15, stock: {src: 'к2-панорама-и-брод-пик.mp4', credit: ARNETTE, opts: {startFromSeconds: 108, zoom: [1.04, 1.14], panX: 0, dim: 0}}},
			{start: b.s06, xIn: 15, scene: S.Scene06, anchors: [[b.s06, 75.3], [at('марианская'), 77], [at('тонга'), 83], [at('океанический'), 87], [b.s07, 90.8]]},
			{start: b.s07, xIn: 12, scene: S.Scene07, anchors: [[b.s07, 91.3], [at('побеждает'), 94], [at('забирает'), 100], [b.s08, 105.8]]},
			{start: b.s08, xIn: 12, scene: S.Scene08, anchors: [[b.s08, 106.3], [at('яма'), 109.5], [at('взбесившийся'), 116], [at('вздрагивает'), 122], [b.cliffs, 128]]},
			{start: b.cliffs, xIn: 20, stock: {src: 'ии-отвесные-скалы-подводного-желоба.jpg', credit: AI, opts: {zoom: [1.0, 1.15], panX: 0, dim: 0}}},
		];
	},
	extraSfx: ({at}) => [
		// От гор к впадинам: первая уходит в ноль, затем вторая входит с нуля.
		{src: `${BASE}/music/02 Unseen Horrors.mp3`, atMs: Math.round((at('так') - 0.6) * 1000), startFromSeconds: 4, volume: MUSIC_2, crossfadeMusic: 2},
	],
	sceneSfx: [],
	music: {src: `${BASE}/music/01 Unanswered Questions.mp3`, volume: MUSIC_1, boostInPauses: false, once: true, startFromSeconds: 4},
	accents: [],
	stockTarget: 0.4,
	tailS: 6, // скалы Тонги под музыку
});

export const CREDITS_TONGA_CH03 = [
	'Mt. Everest: Khumbu Icefall (video) — Alan Arnette, Wikimedia Commons, CC BY 3.0',
	'K2 from the south (photo) — Svy123, Wikimedia Commons, CC BY 3.0',
	'K2 & Broad Peak panorama (video) — Alan Arnette, Wikimedia Commons, CC BY 3.0',
	'AI-generated reconstruction (sheer cliffs of an underwater trench) — OpenAI ImageGen',
	'Animations — Ocean Animations (projects/tonga-trench, chapter 3)',
	'Music: «Unanswered Questions», «Unseen Horrors» — Kevin MacLeod (incompetech.com), CC BY 4.0',
	'Voice: Google Gemini TTS (Orus)',
	'Facts: Everest 8 849 m, K2 8 611 m; K2 deaths per summit ≈ 1 in 4 historically, ≈ 1 in 10 by the mid-2020s (Himalayan Database compilations, Alan Arnette)',
];
