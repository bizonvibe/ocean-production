import {buildChapter, musicVolumeFor} from '../../../chapter/build';
import type {Word} from '../../../chapter/types';
import {BASE} from './paths';
import * as S from './scenes';
import meta from './voice.json';
import words from './voice.captions.json';
import silences from './voice.silences.json';

/**
 * Глава 12 «Акустический океан — голоса гидрофонов» (сценарий «Тайны глубоководных гигантов», 30:00–33:00).
 * 6 анимационных сцен (нарисованы здесь, раскадровки в ocean-animations нет): скорость звука в воздухе и воде,
 * звуковой канал (SOFAR), карта гидрофонов и путь «Блупа», спектрограмма настоящей записи «Блупа»,
 * частоты слуха и китов, маршрут «52-герцового» кита. Карта — Natural Earth (land.ts), спектрограмма посчитана
 * из записи NOAA PMEL (bloopSpec.ts). Стоки: ИИ-реконструкции (гидрофон на дне, гидрофон за бортом, синий кит,
 * трещина айсберга) и фото спуска гидрофона (USCG / NOAA Ocean Exploration).
 * Не взяты: видео и стоп-кадр NOAA «Bloop» (вертикальный ролик с английским текстом поверх) — из него взят только
 * звук, в виде отдельной записи PMEL.
 * Звук: запись «Блупа» (NOAA PMEL, ускорена в 16 раз) звучит в паузе диктора после «году» без музыки:
 * «Deep Noise» начинается с середины и заканчивается своим затуханием перед записью, «Long Note Three» входит после неё.
 */
const W = words as Word[];
const LEAD = 2.0;
const GAP_S = 11.5; // пауза диктора под запись «Блупа»
const MUSIC_1 = musicVolumeFor(-18.4); // «Deep Noise»
const MUSIC_2 = musicVolumeFor(-25.4); // «Long Note Three»
const DEEP_NOISE_S = 100.05;
// Начало записи «Блупа» в главе: в паузе перед «Его» (до паузы, поэтому без GAP_S).
const BLOOP_AT = LEAD + W.find((w) => /^его$/i.test(w.text.trim().replace(/[^\p{L}]/gu, '')))!.startMs / 1000 - 0.2;
const BLOOP = 'bloop-запись-гидрофона-1997-ускоренная.wav';
const AI = 'AI-generated reconstruction (OpenAI ImageGen)';
const FLOOR = 'ии-гидрофон-на-океаническом-дне-концепт.jpg';
const SIDE = 'ии-гидрофон-спускают-за-борт.jpg';
const WHALE = 'ии-синий-кит-под-водой-в-открытом-океане.jpg';
const ICE = 'ии-трещина-антарктического-айсберга.jpg';
const DEPLOY = 'развертывание-гидрофона.jpg';
const DEPLOY_CREDIT = 'U.S. Coast Guard / Tara Molle, NOAA Ocean Exploration, Public domain';

export const deepSeaGiantsCh12 = buildChapter({
	id: 'DeepSeaGiants-ch12',
	label: 'Глубоководные гиганты, глава 12',
	words: W,
	silences: silences as [number, number][],
	durationMs: meta.durationMs,
	base: BASE,
	leadS: LEAD,
	gaps: [['году', GAP_S * 1000]],
	plans: ({at}) => {
		const b = {
			speed: at('морской') - 0.5,
			sofar: at('а') - 0.3,
			deploy: at('во') - 0.3,
			map1: at('сеть') - 0.3,
			sci: at('позже') - 0.3,
			today: at('сегодня') - 0.3,
			bloop: at('вот') - 0.3,
			ring: at('его') - 0.3,
			giant: at('звук', 3) - 0.3,
			ice: at('но') - 0.3,
			crack: at('это', 2) - 0.3,
			myst: at('всё') - 0.4,
			songs: at('песни') - 0.3,
			hear: at('что') - 0.3,
			year: at('а', 2) - 0.3,
			lonely: at('который') - 0.3,
			end: at('океан') - 0.3,
		};
		// Запись «Блупа» идёт в реальном времени: шкала сцены = шкала главы.
		const recAt = BLOOP_AT;
		return [
			{start: 0, stock: {src: FLOOR, credit: AI, opts: {zoom: [1.0, 1.12], panX: 30, dim: 0}}},
			{
				start: b.speed,
				xIn: 15,
				scene: S.SceneSpeed,
				anchors: [[b.speed, 0], [at('полутора'), 3.0], [at('это'), 9.0], [at('четыре'), 10.6], [at('быстрее'), 12.6], [b.sofar, 14.5]],
			},
			{
				start: b.sofar,
				xIn: 15,
				scene: S.SceneSofar,
				anchors: [[b.sofar, 0], [at('слой'), 3.0], [at('канал'), 4.2], [at('заперт'), 6.5], [at('низкие'), 9.0], [at('энергии'), 11.0], [at('тысячи'), 13.0], [b.deploy, 15.6]],
			},
			{start: b.deploy, xIn: 15, stock: {src: DEPLOY, credit: DEPLOY_CREDIT, opts: {zoom: [1.04, 1.14], panX: -20}}},
			{
				start: b.map1,
				xIn: 15,
				scene: S.SceneMap,
				anchors: [[b.map1, 0.6], [at('сосус'), 2.6], [at('слушала'), 4.0], [at('лодки'), 5.4], [b.sci, 5.9]],
			},
			{start: b.sci, xIn: 12, stock: {src: SIDE, credit: AI, opts: {zoom: [1.02, 1.12], panX: 20}}},
			{
				start: b.today,
				xIn: 12,
				scene: S.SceneMap,
				anchors: [[b.today, 5.9], [at('научные'), 6.4], [at('гидрофоны'), 8.6], [at('пение'), 10.0], [at('землетрясения'), 11.6], [at('треск'), 12.8], [at('айсбергов'), 13.6], [b.bloop, 15.2]],
			},
			{
				start: b.bloop,
				xIn: 15,
				scene: S.SceneSpectro,
				anchors: [
					[b.bloop, 0],
					[recAt, S.BLOOP_SCENE_AT],
					[recAt + S.BLOOP_REC_S, S.BLOOP_SCENE_AT + S.BLOOP_REC_S],
					[b.ring, S.BLOOP_SCENE_AT + S.BLOOP_REC_S + 0.9],
				],
			},
			{
				start: b.ring,
				xIn: 12,
				scene: S.SceneMap,
				anchors: [[b.ring, 15.8], [at('поймали'), 17.0], [at('тысячи', 2), 19.0], [at('источника'), 20.8], [b.giant, 22.4]],
			},
			{start: b.giant, xIn: 15, stock: {src: WHALE, credit: AI, opts: {zoom: [1.06, 1.18], panX: -30, origin: '60% center'}}},
			{start: b.ice, xIn: 15, stock: {src: ICE, credit: AI, opts: {zoom: [1.0, 1.1], panX: 20}}},
			{start: b.crack, xIn: 12, stock: {src: ICE, credit: AI, opts: {zoom: [1.45, 1.6], panX: 0, origin: '50% 55%'}}},
			{start: b.myst, xIn: 15, stock: {src: FLOOR, credit: AI, opts: {zoom: [1.3, 1.42], panX: 0, origin: '52% 50%', dim: 0}}},
			{start: b.songs, xIn: 12, stock: {src: WHALE, credit: AI, opts: {zoom: [1.3, 1.4], panX: 20, origin: '75% 55%'}}},
			{
				start: b.hear,
				xIn: 15,
				scene: S.SceneHearing,
				anchors: [[b.hear, 0], [at('ниже'), 4.4], [at('слуха'), 7.0], [at('странная'), 9.0], [at('кряканье'), 10.6], [at('десятилетиями'), 12.0], [at('антарктическим'), 13.8], [at('полосатиком'), 15.0], [b.year, 16.5]],
			},
			{start: b.year, xIn: 15, stock: {src: DEPLOY, credit: DEPLOY_CREDIT, opts: {zoom: [1.3, 1.4], panX: 0, origin: '75% 70%'}}},
			{
				start: b.lonely,
				xIn: 15,
				scene: S.SceneLonely,
				anchors: [[b.lonely, 0.6], [at('частоте'), 2.4], [at('52'), 3.4], [at('маршруты'), 6.0], [at('никто'), 10.6], [at('видел'), 12.2], [b.end, 13.6]],
			},
			{start: b.end, xIn: 18, stock: {src: WHALE, credit: AI, opts: {zoom: [1.0, 1.1], panX: 0}}},
		];
	},
	extraSfx: () => [
		// Настоящая запись «Блупа» (NOAA PMEL) — в паузе диктора, музыки в этот момент нет.
		{src: `${BASE}/stock/${BLOOP}`, atMs: Math.round(BLOOP_AT * 1000), volume: 1},
		// Вторая тема входит сразу после записи.
		{src: `${BASE}/music/02 Long Note Three.mp3`, atMs: Math.round((BLOOP_AT + S.BLOOP_REC_S + 0.4) * 1000), volume: MUSIC_2},
	],
	sceneSfx: [],
	// Первая тема стартует с середины так, чтобы её собственное затухание закончилось перед «Блупом».
	music: {src: `${BASE}/music/01 Deep Noise.mp3`, volume: MUSIC_1, boostInPauses: false, once: true, startFromSeconds: Math.max(0, DEEP_NOISE_S - (BLOOP_AT - 0.4))},
	accents: [],
	stockTarget: 0.4,
	// Пуш-уведомление «Подпишись» (одно из трёх за фильм) — на спокойных стоковых планах.
	subscribePush: ({at}) => at('звук', 3) + 0.3,
});

export const CREDITS_DSG_CH12 = [
	'Bloop recording (1997, sped up 16×) — NOAA Pacific Marine Environmental Laboratory, Public domain; spectrogram computed from it',
	'Hydrophone deployment photo — U.S. Coast Guard Petty Officer 2nd Class Tara Molle / NOAA Ocean Exploration, Public domain',
	'AI-generated reconstructions (hydrophone on the seafloor, hydrophone lowered over the side, blue whale, Antarctic iceberg crack) — OpenAI ImageGen',
	'Map: Natural Earth 1:110m land (world-atlas 2.0.2), Public domain',
	'Music: «Deep Noise», «Long Note Three» — Kevin MacLeod (incompetech.com), CC BY 4.0',
	'Voice: Google Gemini TTS (Orus)',
	'Facts: NOAA PMEL Acoustics (Bloop = icequake); NOAA Ocean Service «What is the Bloop?»; Risch et al. 2014, Biology Letters 10:20140175 (bio-duck = Antarctic minke whale); Watkins et al. 2004, Deep-Sea Research I 51:1889 (52-Hz whale); NOAA / US Navy IUSS history (SOSUS); SOFAR channel — NOAA Ocean Explorer',
];
