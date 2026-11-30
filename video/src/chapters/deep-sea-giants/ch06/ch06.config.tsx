import {buildChapter, musicVolumeFor} from '../../../chapter/build';
import type {Word} from '../../../chapter/types';
import {BASE} from './paths';
import * as S from './scenes';
import meta from './voice.json';
import words from './voice.captions.json';
import silences from './voice.silences.json';

/**
 * Глава 6 «Революция eDNA — генетические призраки в литре воды» (сценарий «Тайны глубоководных гигантов», 12:00–15:00).
 * 5 анимационных сцен (нарисованы здесь, раскадровки в ocean-animations нет) + стоки ≈ 40 %:
 * фото NOAA Ocean Exploration (подъём батометров, фильтрация проб), ИИ-реконструкции
 * (батометр на палубе, фильтрация, секвенатор, экран с данными eDNA).
 * Не взято фото NOAA «обработка проб» (крупные улыбающиеся лица; при кадрировании до рук — мутно и мыльно).
 * Музыка: «Cipher» (с 14-й секунды, чтобы её затухание пришлось на диаграмму) → «Concentration» (на диаграмме), обе Kevin MacLeod.
 */
const MUSIC_1 = musicVolumeFor(-18.9); // «Cipher»
const MUSIC_2 = musicVolumeFor(-20.6); // «Concentration»
const AI = 'AI-generated reconstruction (OpenAI ImageGen)';
const NOAA_ROSETTE = 'NOAA Ocean Exploration, 2026 American Samoa ROV + Mapping Exploration, Public domain';
const SCREEN = 'ии-экран-с-данными-анализа-edna.jpg';
const SEQ = 'ии-секвенатор-в-лаборатории.jpg';

export const deepSeaGiantsCh06 = buildChapter({
	id: 'DeepSeaGiants-ch06',
	label: 'Глубоководные гиганты, глава 6',
	words: words as Word[],
	silences: silences as [number, number][],
	durationMs: meta.durationMs,
	base: BASE,
	leadS: 2.0,
	gaps: [
		['стратегию', 400],
		['оставляет', 700],
		['днк', 300],
		['нады', 400],
		['лабораторию', 500],
		['организмов', 500],
		['неожиданность', 300],
		['видом', 800],
		['баз', 500],
		['сейчас', 300],
	],
	plans: ({at, END}) => {
		const b = {
			trace: at('вместо') - 0.3,
			method: at('так') - 0.3,
			bottle: at('теперь') - 0.3,
			deck: at('набрать') - 0.3,
			filter: at('там') - 0.3,
			seq: at('затем') - 0.2,
			frags: at('коротких') - 0.2,
			surprise: at('здесь') - 0.4,
			pie: at('глубоководных') - 0.4,
			db: at('часть', 2) - 0.4,
			hands: at('но') - 0.3,
			code: at('генетические') - 0.3,
		};
		return [
			{start: 0, stock: {src: 'отбор-проб-морской-воды.jpg', credit: NOAA_ROSETTE, opts: {zoom: [1.02, 1.14], panX: -30, dim: 0}}},
			{
				start: b.trace,
				xIn: 15,
				scene: S.SceneTrace,
				anchors: [[b.trace, 0], [at('увидеть'), 1.6], [at('оставляет'), 5], [at('каждый'), 6.8], [at('кожи'), 9], [at('слизь'), 10], [at('вместе'), 12.6], [at('днк'), 14], [at('рассеивается'), 15.8], [b.method, 20]],
			},
			{start: b.method, xIn: 15, stock: {src: SCREEN, credit: AI, opts: {zoom: [1.02, 1.14], panX: 30}}},
			{start: b.bottle, xIn: 12, scene: S.SceneBottle, anchors: [[b.bottle, 0], [at('ботомикр'), 4.3], [b.deck, 6]]},
			{start: b.deck, xIn: 12, stock: {src: 'ии-батометр-для-отбора-проб-на-палубе.jpg', credit: AI, opts: {zoom: [1.02, 1.12], panX: 24}}},
			{
				start: b.filter,
				xIn: 12,
				stock: {src: 'лабораторная-фильтрация-морской-воды.jpg', credit: 'NOAA Ocean Exploration, Seascape Alaska, Public domain', opts: {zoom: [1.04, 1.14], panX: -24}},
			},
			{start: b.seq, xIn: 12, stock: {src: SEQ, credit: AI, opts: {zoom: [1.02, 1.12], panX: 20}}},
			{start: b.frags, xIn: 12, scene: S.SceneSequence, anchors: [[b.frags, 0.3], [at('сравнивает'), 3.2], [at('базами'), 4.6], [b.surprise, 8]]},
			{start: b.surprise, xIn: 12, stock: {src: SCREEN, credit: AI, opts: {zoom: [1.4, 1.52], panX: 0, origin: '30% 25%'}}},
			{
				start: b.pie,
				xIn: 15,
				scene: S.ScenePie,
				anchors: [[b.pie, 0], [at('четверти'), 4.2], [at('половины'), 5], [at('больше'), 6.3], [at('видом'), 9.4], [at('большинство'), 10.8], [at('микроскопические'), 12], [b.db, 14]],
			},
			{start: b.db, xIn: 12, stock: {src: SEQ, credit: AI, opts: {zoom: [1.5, 1.6], panX: 0, origin: '72% 45%'}}},
			{start: b.hands, xIn: 12, stock: {src: 'ии-фильтрация-морской-пробы-в-лаборатории.jpg', credit: AI, opts: {zoom: [1.1, 1.22], panX: 0, origin: '68% 35%'}}},
			{
				start: b.code,
				xIn: 15,
				scene: S.SceneBarcode,
				anchors: [[b.code, 0], [at('штрихкоды'), 1], [at('километрах'), 3], [at('адрес'), 6], [at('лицо'), 8.6], [END, 11]],
			},
		];
	},
	extraSfx: ({at}) => [
		// Вторая часть музыки входит на диаграмме; «Cipher» к этому времени затухает.
		{src: `${BASE}/music/02 Concentration.mp3`, atMs: Math.round((at('глубоководных') - 1.5) * 1000), volume: MUSIC_2},
	],
	sceneSfx: [],
	music: {src: `${BASE}/music/01 Cipher.mp3`, volume: MUSIC_1, boostInPauses: false, once: true, startFromSeconds: 14},
	accents: [],
	stockTarget: 0.4,
});

export const CREDITS_DSG_CH06 = [
	'Retrieving water samples (CTD rosette), 2026 American Samoa ROV + Mapping Exploration — NOAA Ocean Exploration, Public domain (https://oceanexplorer.noaa.gov/multimedia/retrieving-water-samples/)',
	'Filtering water samples, Seascape Alaska — NOAA Ocean Exploration, Public domain (https://oceanexplorer.noaa.gov/multimedia/filtering-water-samples/)',
	'AI-generated reconstructions (sampling bottle on deck, lab filtration, DNA sequencer, eDNA data screen) — OpenAI ImageGen',
	'Unassigned eDNA share: Barrenechea Angeles et al., PLOS ONE 19(2): e0298440 (2024); Hestetun et al., Environmental DNA (2026), doi:10.1002/edn3.70392',
	'Music: «Cipher», «Concentration» — Kevin MacLeod (incompetech.com), CC BY 4.0',
	'Voice: Google Gemini TTS (Orus)',
];
