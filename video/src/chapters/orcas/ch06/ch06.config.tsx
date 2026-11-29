import {buildChapter, musicVolumeFor} from '../../../chapter/build';
import type {Word} from '../../../chapter/types';
import {BASE} from './paths';
import * as S from './scenes';
import meta from './voice.json';
import words from './voice.captions.json';
import silences from './voice.silences.json';

/**
 * Глава 6 «Мозг суперхищника: паралимбическая доля и психоз Тиликума» (сценарий «Загадка косаток», 12:30–15:00).
 * 5 сцен ТЗ + 6 стоковых планов ≈ 37 %: Тиликум на шоу (Milan Boers, CC BY 2.0), мозг человека (NIH, PD), три ИИ-реконструкции,
 * дикие косатки (Fair Projects, CC BY 3.0, другой фрагмент того же видео, что в главе 1).
 * Не взят «Тиликум в наблюдательном бассейне» (CC BY-SA «без переработки»). Мозг человека NIH — 344×250 px,
 * поэтому показан уменьшенным (contain) на чёрном фоне.
 */
const MUSIC = musicVolumeFor(-29.8); // «Mesmerize»
const AI = 'AI-generated reconstruction (OpenAI ImageGen)';
const BOERS = 'Milan Boers / Wikimedia Commons, CC BY 2.0';
const NIH = 'National Institutes of Health / Wikimedia Commons, Public domain';
const FAIR = 'Fair Projects / Wikimedia Commons, CC BY 3.0';
const WILD = 'projects/orcas/ch01/stock/косатки-плывут-в-дикой-природе.mp4';

export const orcasCh06 = buildChapter({
	id: 'Orcas-ch06',
	label: 'Косатки, глава 6',
	words: words as Word[],
	silences: silences as [number, number][],
	durationMs: meta.durationMs,
	base: BASE,
	leadS: 1.0,
	gaps: [
		['килограммов', 400],
		['центр', 3000], // музыкальная пауза: от анатомии к трагедиям
		['неволе', 1000],
		['ванна', 600],
		['распад', 800],
		['заключения', 3000], // музыкальная пауза: «медленный fade к свету»
	],
	plans: ({at, END}) => {
		const b = {
			s01: at('весом') - 0.3,
			s02: at('но') - 0.3,
			human: at('структура') - 0.2,
			s02b: at('она') - 0.2,
			show: at('центр') + 1.4,
			s03: at('историю') - 0.3,
			s04: at('самец') - 0.3,
			s04b: at('тесном') - 0.2,
			s04c: at('условиях') - 0.3,
			fin: at('животное') - 0.2,
			walls: at('нападения') - 0.2,
			s05: at('заключения') + 1.5,
			wild: at('культура') - 0.2,
		};
		return [
			{start: 0, stock: {src: 'ии-модель-мозга-китообразного-с-извилинами.jpg', credit: AI, opts: {zoom: [1.0, 1.1], panX: -20}}},
			{
				start: b.s01,
				xIn: 12,
				scene: S.Scene01,
				anchors: [[b.s01, 3.9], [at('весом'), 4.1], [at('7'), 5.6], [at('уровень'), 7.2], [at('складчатости'), 9.0], [at('человека'), 11.0], [b.s02, 12.5]],
			},
			{start: b.s02, xIn: 12, scene: S.Scene02, anchors: [[b.s02, 35], [at('паралембическая'), 37], [b.human, 38.8]]},
			{
				start: b.human,
				xIn: 10,
				stock: {src: 'головной-мозг-человека-вид-сбоку.png', credit: NIH, opts: {fit: 'contain', zoom: [0.62, 0.68], panX: 0}},
			},
			{start: b.s02b, xIn: 10, scene: S.Scene02, anchors: [[b.s02b, 42.4], [at('эмоции'), 43], [at('центр'), 47], [b.show, 49.4]]},
			{start: b.show, xIn: 15, stock: {src: 'тиликум-на-шоу.jpg', credit: BOERS, opts: {zoom: [1.08, 1.16], origin: 'center 30%', panX: 20}}},
			{start: b.s03, xIn: 12, scene: S.Scene03, anchors: [[b.s03, 73.3], [at('четыре'), 74], [at('исключительно'), 77], [b.s04, 80.5]]},
			{start: b.s04, xIn: 12, scene: S.Scene04, anchors: [[b.s04, 90], [at('двухлетнем'), 92], [b.s04b, 94.6]]},
			{start: b.s04b, xIn: 0, scene: S.Scene04, anchors: [[b.s04b, 94.6], [at('бетонном'), 95], [at('ванна'), 97], [b.s04c, 99.2]]},
			{start: b.s04c, xIn: 0, scene: S.Scene04, anchors: [[b.s04c, 99.2], [at('эхолокатор'), 100], [at('социальные'), 104], [b.fin, 106.5]]},
			{start: b.fin, xIn: 12, stock: {src: 'ии-самец-косатки-с-обвисшим-плавником-в-бассейне.jpg', credit: AI, opts: {zoom: [1.02, 1.1], panX: -24}}},
			{start: b.walls, xIn: 12, stock: {src: 'ии-бетонные-стены-бассейна-под-водой-и-косатка.jpg', credit: AI, opts: {zoom: [1.12, 1.02], panX: 0, dim: 0.1}}},
			{start: b.s05, xIn: 20, scene: S.Scene05, anchors: [[b.s05, 125], [at('дикой'), 128.4], [b.wild, 131.5]]},
			{start: b.wild, xIn: 0, stock: {src: WILD, credit: FAIR, opts: {startFromSeconds: 54, zoom: [1.03, 1.09], panX: 0}}},
		];
	},
	sceneSfx: S.SCENE_SFX,
	music: {src: `${BASE}/music/Mesmerize.mp3`, volume: MUSIC, boostInPauses: true, boostVolume: MUSIC * 1.6, once: true},
	accents: [],
	stockTarget: 0.4,
});

export const CREDITS_ORCAS_CH06 = [
	'Tilikum (orca) performing at SeaWorld — Milan Boers, Wikimedia Commons, CC BY 2.0',
	'Human brain — National Institutes of Health, Wikimedia Commons, Public domain',
	'Killer whales swimming in the wild (fragment) — Fair Projects, Wikimedia Commons, CC BY 3.0',
	'AI-generated reconstructions (cetacean brain model, captive male orca with collapsed fin, concrete pool walls) — OpenAI ImageGen',
	'Music: «Mesmerize» — Kevin MacLeod (incompetech.com), CC BY 4.0',
	'Voice: Google Gemini TTS (Orus)',
];
