import {buildChapter, musicVolumeFor} from '../../../chapter/build';
import type {Word} from '../../../chapter/types';
import {BASE} from './paths';
import * as S from './scenes';
import meta from './voice.json';
import words from './voice.captions.json';
import silences from './voice.silences.json';

/**
 * Глава 11 «Бесшумное оружие — анатомия глубоководной угрозы» (сценарий «Тайны глубоководных гигантов», 27:00–30:00).
 * 5 анимационных сцен (нарисованы здесь, раскадровки в ocean-animations нет) + стоки ≈ 38 %: ИИ-реконструкции
 * (ловчее щупальце и крюк колоссального кальмара, щупальца сифонофоры, нематоциста), каждая в двух разных кадровках.
 * Не взяты: фото колоссального кальмара (CC BY-SA, «без переработки»), схемы стрекательной клетки
 * (белый фон, мелкие английские подписи).
 * Музыка: «Lightless Dawn» → «Darkest Child» (на переходе к сифонофорам), обе Kevin MacLeod.
 */
const MUSIC_1 = musicVolumeFor(-27.9); // «Lightless Dawn»
const MUSIC_2 = musicVolumeFor(-12.6); // «Darkest Child»
const AI = 'AI-generated reconstruction (OpenAI ImageGen)';
const SIPH = 'ии-прозрачные-щупальца-сифонофоры.jpg';
const CLUB = 'ии-ловчее-щупальце-колоссального-кальмара-реконструкция.jpg';
const HOOK = 'ии-крючок-на-щупальце-крупным-планом.jpg';
const NEMA = 'ии-нематоциста-капсула-и-стрекательная-нить-микровизуализация.jpg';

export const deepSeaGiantsCh11 = buildChapter({
	id: 'DeepSeaGiants-ch11',
	label: 'Глубоководные гиганты, глава 11',
	words: words as Word[],
	silences: silences as [number, number][],
	durationMs: meta.durationMs,
	base: BASE,
	leadS: 2.0,
	gaps: [
		['притяжения', 400],
		['переваривают', 600],
	],
	plans: ({at}) => {
		const b = {
			arms: at('хищники') - 0.3,
			silent: at('только') - 0.2,
			take: at('возьмём') - 0.3,
			hooks: at('у') - 0.3,
			sci: at('учёные') - 0.3,
			prey: at('или') - 0.2,
			scars: at('следы') - 0.3,
			siph: at('а', 2) - 0.3,
			net: at('деле') - 0.4,
			cell: at('каждая') - 0.3,
			shot: at('у', 3) - 0.3,
			fish: at('рыба') - 0.3,
			end: at('глубине') - 0.3,
		};
		return [
			{start: 0, stock: {src: SIPH, credit: AI, opts: {zoom: [1.02, 1.16], panX: -30}}},
			{start: b.arms, xIn: 15, stock: {src: CLUB, credit: AI, opts: {zoom: [1.04, 1.18], panX: 30}}},
			{start: b.silent, xIn: 15, stock: {src: NEMA, credit: AI, opts: {zoom: [1.0, 1.12], panX: -20}}},
			{start: b.take, xIn: 12, stock: {src: HOOK, credit: AI, opts: {zoom: [1.02, 1.14], panX: 20}}},
			{
				start: b.hooks,
				xIn: 15,
				scene: S.SceneHooks,
				anchors: [
					[b.hooks, 0],
					[at('гигантского'), 0.3],
					[at('колоссального', 2), 3.2],
					[at('булове'), 6.8],
					[at('поворотные'), 10.6],
					[at('провернуться'), 12.2],
					[at('оборот'), 14.6],
					[b.sci, 15.4],
				],
			},
			{start: b.sci, xIn: 12, stock: {src: CLUB, credit: AI, opts: {zoom: [1.2, 1.32], panX: -40, origin: 'center 40%'}}},
			{start: b.prey, xIn: 12, scene: S.SceneHooks, anchors: [[b.prey, 15.4], [at('сорваться'), 21], [b.scars, 22]]},
			{start: b.scars, xIn: 15, scene: S.SceneScars, anchors: [[b.scars, 0], [at('кошелотов'), 3.2], [b.siph, 7]]},
			{start: b.siph, xIn: 15, stock: {src: SIPH, credit: AI, opts: {zoom: [1.2, 1.3], panX: 40, origin: 'center 30%'}}},
			{
				start: b.net,
				xIn: 15,
				scene: S.SceneNet,
				anchors: [[b.net, 0], [at('невидимая'), 1.4], [at('клеток'), 4.3], [at('длина'), 5.0], [at('километр'), 7.0], [at('пишут'), 8.6], [at('десятки'), 10.2], [at('хватает'), 12.4], [b.cell, 15]],
			},
			{start: b.cell, xIn: 15, stock: {src: NEMA, credit: AI, opts: {zoom: [1.18, 1.3], panX: 30, origin: '30% center'}}},
			{
				start: b.shot,
				xIn: 15,
				scene: S.SceneShot,
				anchors: [[b.shot, 0], [at('давление'), 1.6], [at('150'), 3.2], [at('выстрел'), 4.9], [at('меньше'), 6.0], [at('ускорение'), 7.4], [at('притяжения'), 9.2], [b.fish, 13.6]],
			},
			{
				start: b.fish,
				xIn: 15,
				scene: S.SceneFish,
				anchors: [[b.fish, 0], [at('задевшая'), 1.4], [at('щупальца'), 3.2], [at('парализована'), 4.4], [at('подтягивают'), 6.0], [at('переваривают'), 9.4], [b.end, 13.2]],
			},
			{start: b.end, xIn: 18, stock: {src: SIPH, credit: AI, opts: {zoom: [1.0, 1.1], panX: 0}}},
		];
	},
	extraSfx: ({at}) => [
		// Вторая тема входит на переходе к сифонофорам, пока первый трек затухает.
		{src: `${BASE}/music/02 Darkest Child.mp3`, atMs: Math.round((at('а', 2) - 2.5) * 1000), volume: MUSIC_2},
	],
	sceneSfx: [],
	music: {src: `${BASE}/music/01 Lightless Dawn.mp3`, volume: MUSIC_1, boostInPauses: false, once: true},
	accents: [],
	stockTarget: 0.4,
});

export const CREDITS_DSG_CH11 = [
	'AI-generated reconstructions (colossal squid tentacle club, swivelling hook close-up, siphonophore tentacles, nematocyst capsule and thread) — OpenAI ImageGen',
	'Music: «Lightless Dawn», «Darkest Child» — Kevin MacLeod (incompetech.com), CC BY 4.0',
	'Voice: Google Gemini TTS (Orus)',
	'Facts: Te Papa (colossal squid hooks); Nüchter et al. 2006, Current Biology 16:R316 (nematocyst discharge); Guinness World Records (Praya dubia 40–50 m)',
];
