import {buildChapter, musicVolumeFor} from '../../../chapter/build';
import type {Word} from '../../../chapter/types';
import {BASE} from './paths';
import * as S from './scenes';
import meta from './voice.json';
import words from './voice.captions.json';
import silences from './voice.silences.json';

/**
 * Глава 13 «Угроза из бездны — промышленный вакуум» (сценарий «Тайны глубоководных гигантов», 33:00–36:30).
 * 5 анимационных сцен (нарисованы здесь, раскадровки в ocean-animations нет): карта зоны Кларион-Клиппертон,
 * рост конкреции слоями, коллектор рядом с автобусом и шлейф у дна, волны шума, сброс мутной воды в толщу.
 * Стоки ≈ 40 %: фото и видео NOAA Ocean Exploration (поля конкреций, осадки, манипулятор ROV),
 * ИИ-реконструкции (судно, коллектор, шлейф, конкреции на грунте).
 * Видео NOAA — 640×360, поэтому только два коротких плана; первые секунды с титрами NOAA не берём.
 * Музыка: «Industrial Music Box» → «Consequence» (на «Для обитателей глубин…»), обе Kevin MacLeod.
 */
const MUSIC_1 = musicVolumeFor(-18.2); // «Industrial Music Box»
const MUSIC_2 = musicVolumeFor(-25.7); // «Consequence»
const AI = 'AI-generated reconstruction (OpenAI ImageGen)';
const NOAA_VIDEO = 'NOAA Ocean Exploration, 2026 American Samoa ROV + Mapping Exploration, Public domain';
const VIDEO = 'крупные-полиметаллические-конкреции.mp4';

export const deepSeaGiantsCh13 = buildChapter({
	id: 'DeepSeaGiants-ch13',
	label: 'Глубоководные гиганты, глава 13',
	words: words as Word[],
	silences: silences as [number, number][],
	durationMs: meta.durationMs,
	base: BASE,
	leadS: 2.0,
	gaps: [
		['сюда', 300],
		['лет', 400, 2],
		['секунд', 600],
		['друга', 500],
		['воду', 800, 2],
	],
	plans: ({at}) => {
		const b = {
			plastic: at('пластик') - 0.3,
			plains: at('но') - 0.3,
			change: at('это') - 0.3,
			map: at('спрос') - 0.4,
			clumps: at('это', 2) - 0.3,
			grow: at('растёт', 2) - 0.3,
			rules: at('правила') - 0.3,
			code: at('кодекс') - 0.3,
			states: at('больше') - 0.3,
			collect: at('чтобы') - 0.3,
			track: at('гусеничные') - 0.3,
			risk: at('для', 2) - 0.3,
			noise: at('расчетам') - 0.4,
			mud: at('облака') - 0.3,
			water: at('отработанную') - 0.5,
			end: at('мы') - 0.3,
		};
		return [
			{start: 0, stock: {src: 'поле-полиметаллических-конкреций-стоп-кадр.jpg', credit: 'NOAA Ocean Exploration, 2026 Cook Islands ROV Exploration, Public domain', opts: {zoom: [1.12, 1.0], panX: 20, dim: 0.05}}},
			{start: b.plastic, xIn: 15, stock: {src: 'донные-осадки-на-континентальном-склоне-аляска.jpg', credit: 'NOAA Ocean Exploration, Seascape Alaska, Public domain', opts: {zoom: [1.02, 1.14], panX: -30}}},
			{start: b.plains, xIn: 15, stock: {src: VIDEO, credit: NOAA_VIDEO, opts: {startFromSeconds: 44, zoom: [1.04, 1.1], panX: 0}}},
			{start: b.change, xIn: 15, stock: {src: 'ии-промышленное-судно-в-открытом-океане-концепт.jpg', credit: AI, opts: {zoom: [1.02, 1.14], panX: 30}}},
			{
				start: b.map,
				xIn: 15,
				scene: S.SceneMap,
				anchors: [
					[b.map, 0.9],
					[at('дно'), 3.8],
					[at('зона'), 4.2],
					[at('усыпана'), 6.0],
					[at('конкретциями'), 8.6],
					[b.clumps, 10.8],
				],
			},
			{start: b.clumps, xIn: 15, stock: {src: 'крупные-полиметаллические-конкреции-стоп-кадр.jpg', credit: NOAA_VIDEO, opts: {zoom: [1.04, 1.16], panX: -20}}},
			{
				start: b.grow,
				xIn: 15,
				scene: S.SceneNodule,
				anchors: [
					[b.grow, 0.4],
					[at('конкретция'), 2.0],
					[at('невероятно'), 4.0],
					[at('миллиметров'), 12.4],
					[b.rules, 15.2],
				],
			},
			{start: b.rules, xIn: 15, stock: {src: 'робот-собирает-конкрецию.jpg', credit: NOAA_VIDEO, opts: {zoom: [1.02, 1.12], panX: 24}}},
			{start: b.code, xIn: 12, stock: {src: 'ии-полиметаллические-конкреции-на-донном-грунте.jpg', credit: AI, opts: {zoom: [1.04, 1.14], panX: -24}}},
			{
				start: b.states,
				xIn: 15,
				scene: S.SceneMap,
				anchors: [
					[b.states, 10.4],
					[at('мораторию'), 13.2],
					[at('компаний'), 14.2],
					[at('коммерческая'), 18.4],
					[b.collect, 21.6],
				],
			},
			{start: b.collect, xIn: 15, stock: {src: 'ии-гусеничный-донный-коллектор-концепт.jpg', credit: AI, opts: {zoom: [1.02, 1.12], panX: -20}}},
			{
				start: b.track,
				xIn: 15,
				scene: S.SceneCollector,
				anchors: [
					[b.track, 0.6],
					[at('машины'), 2.6],
					[at('десятки'), 5.0],
					[at('они'), 7.0],
					[at('камнями'), 11.0],
					[at('секунд'), 14.0],
					[b.risk, 15.0],
				],
			},
			{start: b.risk, xIn: 15, stock: {src: 'ии-шлейф-осадков-над-донным-коллектором-концепт.jpg', credit: AI, opts: {zoom: [1.02, 1.14], panX: 30}}},
			{
				start: b.noise,
				xIn: 15,
				scene: S.SceneNoise,
				anchors: [
					[b.noise, 0],
					[at('шум'), 1.8],
					[at('сотни'), 5.2],
					[at('заглушать'), 7.5],
					[at('друга'), 11],
					[b.mud, 12.4],
				],
			},
			{
				start: b.mud,
				xIn: 15,
				scene: S.SceneCollector,
				anchors: [
					[b.mud, 15.0],
					[at('низко'), 16.8],
					[at('засыпая'), 19.6],
					[at('грунте'), 22.6],
					[b.water, 24.0],
				],
			},
			{
				start: b.water,
				xIn: 15,
				scene: S.SceneDischarge,
				anchors: [
					[b.water, 0],
					[at('сбрасывать'), 2.0],
					[at('толщу'), 4.0],
					[at('парят'), 7.0],
					[at('фильтрующие'), 10.0],
					[b.end, 12.4],
				],
			},
			{start: b.end, xIn: 18, stock: {src: VIDEO, credit: NOAA_VIDEO, opts: {startFromSeconds: 96, zoom: [1.04, 1.0], panX: 0}}},
		];
	},
	extraSfx: ({at}) => [
		// Вторая тема входит на «Для обитателей глубин…», пока первый трек (100 с) затухает.
		{src: `${BASE}/music/02 Consequence.mp3`, atMs: Math.round((at('для', 2) - 3) * 1000), volume: MUSIC_2},
	],
	sceneSfx: [],
	music: {src: `${BASE}/music/01 Industrial Music Box.mp3`, volume: MUSIC_1, boostInPauses: false, once: true},
	accents: [],
	stockTarget: 0.4,
});

export const CREDITS_DSG_CH13 = [
	'Polymetallic nodule field (still), 2026 Cook Islands ROV Exploration — NOAA Ocean Exploration, Public domain',
	'Large polymetallic nodules (video and still), nodule collection by ROV, 2026 American Samoa ROV + Mapping Exploration — NOAA Ocean Exploration, Public domain',
	'Sediment on the continental slope, Seascape Alaska — NOAA Ocean Exploration, Public domain',
	'AI-generated reconstructions (mining vessel, tracked seabed collector, sediment plume, nodules on the seabed) — OpenAI ImageGen',
	'Music: «Industrial Music Box», «Consequence» — Kevin MacLeod (incompetech.com), CC BY 4.0',
	'Voice: Google Gemini TTS (Orus)',
	'Facts: ISA Council 31st session (ENB/IISD, July 2026); NOAA (TMC USA application, 2026); Muñoz-Royo et al. 2022, Science Advances 8:eabn1219 (near-bed plume); Williams et al. 2022, Science 377:157 (mining noise up to ~500 km); USGS / ISA (nodule growth mm per million years); DEME/GSR Patania II',
];
