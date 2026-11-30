import {buildChapter, musicVolumeFor} from '../../../chapter/build';
import {chapterDuration} from '../../../chapter/timing';
import type {ChapterConfig, Word} from '../../../chapter/types';
import {BASE} from './paths';
import * as S from './scenes';
import meta from './voice.json';
import words from './voice.captions.json';
import silences from './voice.silences.json';

/**
 * Глава 14 «Философия бездны — Зачем миру нераскрытые тайны» — ФИНАЛ фильма (сценарий «Тайны глубоководных гигантов», 36:30–40:00).
 * 6 анимационных сцен (нарисованы здесь, раскадровки в ocean-animations нет) + стоки ≈ 40 %: ИИ-кадры (спутник, радужка глаза,
 * марсианский пейзаж, спираль сифонофоры), панорама кратера Гейл (NASA/JPL-Caltech/MSSS), видео и стоп-кадр NOAA.
 * Не взят: макроснимок глаза с Wikimedia (CC BY-SA, «без переработки»); стоп-кадр стеклянного кальмара (есть видео того же погружения).
 * Финал: лучик «Медузы» угасает, остаётся светящаяся спираль сифонофоры, затем затухание в чёрное вместе с музыкой
 * (хвост главы удлинён до 5 с; трек сдвинут так, чтобы его собственное затухание пришлось на последний кадр).
 * Музыка: «Clear Waters» (Kevin MacLeod) — одна на всю главу; «Perspectives» не взят: второй трек нельзя мягко увести
 * в ноль к концу главы, а наложение двух тем сделало бы финал шумным.
 */
const MUSIC = musicVolumeFor(-28.7); // «Clear Waters»
const MUSIC_LEN = 105.0; // длина трека, с
const TAIL_S = 5; // хвост после последнего слова: затухание к свечению спирали и в чёрное
const AI = 'AI-generated reconstruction (OpenAI ImageGen)';
const NOAA_SQUID = 'NOAA Ocean Exploration, Seascape Alaska, Public domain';
const SQUID = 'стеклянный-кальмар-в-луче-аппарата.mp4';

const base = buildChapter({
	id: 'DeepSeaGiants-ch14',
	label: 'Глубоководные гиганты, глава 14',
	words: words as Word[],
	silences: silences as [number, number][],
	durationMs: meta.durationMs,
	base: BASE,
	leadS: 2.0,
	gaps: [
		['сантиметра', 800],
		['прошла', 1000],
		['четверть', 600],
		['природой', 1000],
		['тьму', 600],
		['мир', 1200],
	],
	plans: ({at, END}) => {
		const b = {
			globe: at('человек') - 0.3,
			eye: at('мы') - 0.3,
			mars: at('отправляем') - 0.2,
			mars2: at('кажется') - 0.3,
			ocean: at('но') - 0.3,
			floor: at('даже') - 0.3,
			under: at('а') - 0.2,
			awe: at('один') - 0.3,
			guests: at('океан', 2) - 0.3,
			torch: at('пытающиеся') - 0.3,
			quiet: at('возможно') - 0.4,
			keep: at('беречь') - 0.3,
			fin: at('ибо') - 0.3,
			end: END - 1.5 + TAIL_S,
		};
		return [
			{start: 0, stock: {src: 'ии-спутник-над-океаном-земли.jpg', credit: AI, opts: {zoom: [1.0, 1.14], panX: -30, dim: 0}}},
			{
				start: b.globe,
				xIn: 15,
				scene: S.SceneOrbit,
				anchors: [[b.globe, 0], [at('спутники'), 2.2], [at('машины'), 4.6], [b.eye, 6.5]],
			},
			{start: b.eye, xIn: 12, stock: {src: 'ии-радужка-человеческого-глаза-макро.jpg', credit: AI, opts: {zoom: [1.18, 1.04], panX: 0}}},
			{start: b.mars, xIn: 12, stock: {src: 'марс-панорама-кратера-гейл.jpg', credit: 'NASA / JPL-Caltech / MSSS', opts: {zoom: [1.3, 1.38], panX: -160, dim: 0, origin: 'center 70%'}}},
			{start: b.mars2, xIn: 15, stock: {src: 'ии-марсианский-пейзаж-красные-скалы-концепт.jpg', credit: AI, opts: {zoom: [1.02, 1.16], panX: 40}}},
			{start: b.ocean, xIn: 18, stock: {src: SQUID, credit: NOAA_SQUID, opts: {startFromSeconds: 24, zoom: [1.3, 1.36], panX: 0, origin: '60% 75%'}}},
			{
				start: b.floor,
				xIn: 12,
				scene: S.SceneSeafloor,
				anchors: [[b.floor, 0], [at('карту'), 3.2], [at('четверть'), 5.6], [b.under, 7.5]],
			},
			{
				start: b.under,
				xIn: 15,
				scene: S.SceneUnder,
				anchors: [[b.under, 0.5], [at('существа'), 2.4], [at('50'), 4.6], [at('которые'), 6], [at('науки'), 9.6], [b.awe, 11.2]],
			},
			{start: b.awe, xIn: 15, stock: {src: 'красная-медуза-в-глубине-стоп-кадр.jpg', credit: 'NOAA Ocean Exploration, 2023 Shakedown + EXPRESS West Coast, Public domain', opts: {zoom: [1.04, 1.18], panX: -24}}},
			{start: b.guests, xIn: 15, stock: {src: SQUID, credit: NOAA_SQUID, opts: {startFromSeconds: 44, zoom: [1.3, 1.38], panX: 0, origin: '60% 75%'}}},
			{
				start: b.torch,
				xIn: 12,
				scene: S.SceneFlashlight,
				anchors: [[b.torch, 0], [at('фонариком'), 2], [at('тьму'), 7.5], [b.quiet, 9.5]],
			},
			{
				start: b.quiet,
				xIn: 15,
				scene: S.SceneQuiet,
				anchors: [[b.quiet, 0], [at('заглушать'), 2.8], [at('моторов'), 5], [at('сидеть'), 6], [at('темноте'), 8], [b.keep, 10.5]],
			},
			{start: b.keep, xIn: 15, stock: {src: 'ии-спираль-сифонофоры-в-затухающем-свете-реконструкция.jpg', credit: AI, opts: {zoom: [1.0, 1.12], panX: 0}}},
			{
				start: b.fin,
				xIn: 24,
				scene: S.SceneFinale,
				anchors: [[b.fin, 0], [at('масштаба'), 4], [at('живым'), 7.5], [b.end, 15.8]],
			},
		];
	},
	extraSfx: () => [],
	sceneSfx: [],
	music: {src: `${BASE}/music/01 Clear Waters.mp3`, volume: MUSIC, boostInPauses: false, once: true},
	accents: [],
	stockTarget: 0.4,
});

const withTail: ChapterConfig = {...base, tailFrames: TAIL_S * 30};
const totalS = chapterDuration(withTail) / 30;

/** Трек начинается с такой секунды, чтобы его собственное затухание совпало с концом главы (и фильма). */
export const deepSeaGiantsCh14: ChapterConfig = {
	...withTail,
	music: {...withTail.music!, startFromSeconds: Math.max(0, MUSIC_LEN - totalS - 0.3)},
};

export const CREDITS_DSG_CH14 = [
	'Wide-angle panorama from a ridge in Gale Crater (Curiosity) — NASA / JPL-Caltech / MSSS, NASA Science Photojournal',
	'Glass squid (video fragments) — NOAA Ocean Exploration, Seascape Alaska 3, Public domain',
	'Red jellyfish (still) — NOAA Ocean Exploration, 2023 Shakedown + EXPRESS West Coast Exploration, Public domain',
	'AI-generated images (satellite above Earth, human iris macro, Martian landscape, siphonophore spiral) — OpenAI ImageGen',
	'Music: «Clear Waters» — Kevin MacLeod (incompetech.com), CC BY 4.0',
	'Voice: Google Gemini TTS (Orus)',
	'Facts: Nippon Foundation–GEBCO Seabed 2030 (27.3 % of the seafloor mapped to modern standards, June 2025); Schmidt Ocean Institute / WA Museum (Apolemia, Ningaloo 2020, outer ring ≈ 47 m); commercial satellite resolution ≈ 30 cm (Maxar WorldView Legion)',
];
