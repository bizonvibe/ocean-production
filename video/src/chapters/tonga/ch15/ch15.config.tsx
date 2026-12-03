import {buildChapter, musicVolumeFor} from '../../../chapter/build';
import type {Word} from '../../../chapter/types';
import {BASE} from './paths';
import * as S from './scenes';
import meta from './voice.json';
import words from './voice.captions.json';
import silences from './voice.silences.json';

/**
 * Глава 15 «Великая эхолотная паника» (сценарий «Тайны Тонга», 31:15–33:30).
 * 8 сцен по ТЗ ocean-animations (projects/tonga-trench/15_ekholotnaya-panika) + стоки NOAA Ocean Exploration
 * (дно у подводной горы, полосы многолучевой съёмки, 3D-батиметрия, анимация многолучевого эхолота, облако точек
 * батиметрии) и ИИ-реконструкции (судно, оператор у экранов батиметрии, многолучевой эхолот в разрезе, обвал на склоне).
 * Не взят: «прослушивание-звуков-океана-bloop» (вшитый английский текст на весь кадр, и это история про звук льда,
 * а не про промер глубин).
 * Музыка: «Cipher» под инфографику эхолота → на «Ошибка в скорости…» (переход к спорным замерам) уходит в ноль,
 * «Digital Bark» — спорные замеры и многолучевая съёмка; трек длиной 65 с затихает сам, после него «Cipher»
 * (с середины) плавно входит под «дно движется» и финал. Все треки — Kevin MacLeod.
 * Пуш «Подпишись» (третий за фильм) — на спокойном плане анимации NOAA с многолучевым эхолотом.
 */
const MUSIC_1 = musicVolumeFor(-19.0); // «Cipher»
const MUSIC_2 = musicVolumeFor(-21.8); // «Digital Bark»
const AI = 'AI-generated reconstruction (OpenAI ImageGen)';
const NOAA = 'NOAA Ocean Exploration';
const BARK_FROM = 2; // с какой секунды файла «Digital Bark»
const BARK_LEN = 65.04; // длина файла «Digital Bark», с

export const tongaCh15 = buildChapter({
	id: 'Tonga-ch15',
	label: 'Тайны Тонга, глава 15',
	words: words as Word[],
	silences: silences as [number, number][],
	durationMs: meta.durationMs,
	base: BASE,
	leadS: 1.5,
	gaps: [['метра', 400]],
	plans: ({at, atEnd}) => {
		const b = {
			s01: at('учёные') - 0.3,
			tracks: at('замерой') - 0.3,
			s02: at('раньше') - 0.3,
			ship: at('поэтому') - 0.3,
			s03: at('корабль') - 0.3,
			s04: at('но', 2) - 0.3,
			s05: at('по') - 0.3,
			fix: at('поэтому', 2) - 0.3,
			err: at('ошибка') - 0.3,
			s06: at('1952') - 0.4,
			ask: at('так', 2) - 0.3,
			mb: at('точку') - 0.3,
			deeps: at('промерила') - 0.3,
			s07: at('бездна', 3) - 0.3,
			floor: at('но', 3) - 0.3,
			s08: at('сильное') - 0.3,
			slide: at('подводные') - 0.3,
			tail: atEnd('склоны') + 0.3,
		};
		return [
			// «Пока мусор опускался в желоба…» — дно в луче аппарата, оседающие частицы.
			{start: 0, stock: {src: 'исследование-батиметрии-и-геологии.mp4', credit: `${NOAA}, 2016 Hohonu Moana`, opts: {startFromSeconds: 12.2, playbackRate: 0.8, zoom: [1.04, 1.12], panX: -16, origin: '50% 60%', dim: 0}}},
			// «…учёные десятилетиями спорили: какая бездна на самом деле глубже?» — газеты с вопросами.
			{start: b.s01, xIn: 12, scene: S.Scene01, anchors: [[b.s01, 0.6], [at('спорили') - 0.3, 1.6], [at('глубже') - 0.4, 6.4], [b.tracks, 10]]},
			// «Замеры разных экспедиций расходились…» — полосы многолучевой съёмки разных рейсов.
			{start: b.tracks, xIn: 12, stock: {src: 'исследование-батиметрии-и-геологии.mp4', credit: `${NOAA}, 2016 Hohonu Moana`, opts: {startFromSeconds: 6.2, playbackRate: 0.8, zoom: [1.04, 1.14], panX: 18, origin: '50% 50%', dim: 0}}},
			// Трос с грузом → «Челленджер» 1875 → камера к дну → течение уводит трос дугой.
			{start: b.s02, xIn: 12, scene: S.Scene02, anchors: [[b.s02, 12.2], [at('мерили'), 12.5], [at('челленджер') - 0.3, 19], [at('нащупал'), 20.5], [at('дно'), 21], [at('но') - 0.2, 23.5], [at('сносят') - 0.3, 25], [b.ship, 29]]},
			// «Поэтому с середины XX века мы используем эхолоты» — исследовательское судно.
			{start: b.ship, xIn: 12, stock: {src: 'ии-научное-судно-над-глубоким-океаном.jpg', credit: AI, opts: {zoom: [1.02, 1.12], panX: -20, origin: '55% 55%', dim: 0}}},
			{start: b.s03, xIn: 12, scene: S.Scene03, anchors: [[b.s03, 30.3], [at('ловит') - 0.2, 32.4], [b.s04, 35]]},
			{start: b.s04, xIn: 12, scene: S.Scene04, anchors: [[b.s04, 33], [at('скорость'), 33.4], [at('температуры') - 0.2, 38], [at('давления') - 0.2, 40], [at('солености') - 0.2, 42], [b.s05, 46]]},
			{start: b.s05, xIn: 12, scene: S.Scene05, anchors: [[b.s05, 48.4], [at('луч') - 0.2, 49], [at('преломляется') - 0.2, 51.5], [at('как') - 0.2, 55.5], [b.fix, 60]]},
			// «Поэтому к каждому замеру нужна поправка по профилю скорости звука» — оператор сверяет батиметрию.
			{start: b.fix, xIn: 12, stock: {src: 'ии-оператор-изучает-батиметрию-на-экранах.jpg', credit: AI, opts: {zoom: [1.02, 1.12], panX: 20, origin: '70% 45%', dim: 0}}},
			// «Ошибка в скорости всего на один процент — это сто метров на дне» — облако точек промера (акцент «1 % ≈ 100 м»).
			{start: b.err, xIn: 12, stock: {src: 'батиметрическая-карта-noaa.jpg', credit: `${NOAA}, Deepwater Wonders of Wake`, opts: {zoom: [1.04, 1.16], panX: -16, origin: '45% 45%', dim: 0}}},
			// «Горизонт» 1952: ≈ 10 800 м; «Витязь» 1957: 11 034 м.
			{start: b.s06, xIn: 12, scene: S.Scene06, anchors: [[b.s06, 64.4], [at('нашло'), 66], [at('10800') + 0.3, 69], [at('57-м') - 0.6, 75.8], [at('намерил'), 78], [at('11034') + 0.4, 80.5], [b.ask, 84]]},
			// «Так какая же бездна глубже?» — пролёт над 3D-картой глубин.
			{start: b.ask, xIn: 12, stock: {src: 'сопоставление-карт-и-данных-экспедиции.mp4', credit: `${NOAA}, Windows to the Deep 2019`, opts: {startFromSeconds: 8.5, zoom: [1.04, 1.1], panX: 0, origin: '50% 50%', dim: 0}}},
			// «Точку поставили современные многолучевые эхолоты» — анимация NOAA (титры в начале ролика не берём).
			{start: b.mb, xIn: 12, stock: {src: 'анимация-многолучевого-эхолота.mp4', credit: NOAA, opts: {startFromSeconds: 4.6, playbackRate: 0.85, zoom: [1.04, 1.1], panX: 0, origin: '50% 55%', dim: 0}}},
			// «…экспедиция „Пять глубин“ промерила обе бездны» — веер лучей над желобом.
			{start: b.deeps, xIn: 12, stock: {src: 'ии-многолучевой-эхолот-в-разрезе-визуализация.jpg', credit: AI, opts: {zoom: [1.02, 1.12], panX: 0, origin: '50% 35%', dim: 0}}},
			{start: b.s07, xIn: 12, scene: S.Scene07, anchors: [[b.s07, 90], [at('челленджера') - 0.3, 94], [at('горизонт') - 0.3, 96.5], [at('марианская') - 0.3, 99], [b.floor, 104]]},
			// «Но дно желобов не застыло навсегда» — склон в луче аппарата.
			{start: b.floor, xIn: 12, stock: {src: 'исследование-батиметрии-и-геологии.mp4', credit: `${NOAA}, 2016 Hohonu Moana`, opts: {startFromSeconds: 16, playbackRate: 0.8, zoom: [1.1, 1.18], panX: 16, origin: '30% 60%', dim: 0}}},
			{start: b.s08, xIn: 12, scene: S.Scene08, anchors: [[b.s08, 110.5], [at('землетрясение'), 112], [at('десятки', 2) - 0.3, 115], [at('2011') - 0.3, 117.5], [b.slide, 126]]},
			// «А подводные оползни перекраивают крутые склоны».
			{start: b.slide, xIn: 12, stock: {src: 'ии-подводный-каменный-обвал-реконструкция.jpg', credit: AI, opts: {zoom: [1.02, 1.14], panX: 24, origin: '40% 55%', dim: 0}}},
			// План под музыку: каменистый склон в луче аппарата, камера медленно наезжает → глава 16.
			{start: b.tail, xIn: 12, stock: {src: 'исследование-батиметрии-и-геологии.mp4', credit: `${NOAA}, 2016 Hohonu Moana`, opts: {startFromSeconds: 18.8, playbackRate: 0.6, zoom: [1.02, 1.16], panX: -24, origin: '70% 45%', dim: 0}}},
		];
	},
	extraSfx: ({at}) => {
		const barkAt = Math.round((at('ошибка') - 0.5) * 1000);
		return [
			// Переход к спорным замерам: «Cipher» уходит в ноль, «Digital Bark» набирает громкость с нуля.
			{src: `${BASE}/music/02 Digital Bark.mp3`, atMs: barkAt, startFromSeconds: BARK_FROM, volume: MUSIC_2, crossfadeMusic: 2, fadeInSeconds: 3},
			// «Digital Bark» затихает до нуля сам (концовка файла), затем «Cipher» с середины плавно входит с нуля.
			{src: `${BASE}/music/01 Cipher.mp3`, atMs: barkAt + Math.round((BARK_LEN - BARK_FROM) * 1000) + 200, startFromSeconds: 14, volume: MUSIC_1, fadeInSeconds: 4},
		];
	},
	sceneSfx: [],
	music: {src: `${BASE}/music/01 Cipher.mp3`, volume: MUSIC_1, boostInPauses: false, once: true, startFromSeconds: 0},
	accents: [{text: '1 % ≈ 100 м', match: '100', durationMs: 2600, position: 'center'}],
	stockTarget: 0.4,
	tailS: 5, // склон в луче аппарата под музыку → глава 16
	subscribePush: ({at}) => at('эхолоты', 2) + 0.6,
});

export const CREDITS_TONGA_CH15 = [
	'Seafloor and multibeam survey lines near a seamount (video) — NOAA Ocean Exploration, 2016 Hohonu Moana, public domain',
	'3D bathymetry flythrough (video) — NOAA Ocean Exploration, Windows to the Deep 2019, public domain',
	'Animation of a multibeam echosounder, NOAA Ship Okeanos Explorer (video) — NOAA Ocean Exploration, public domain',
	'Bathymetric point cloud (image) — NOAA Ocean Exploration, Deepwater Wonders of Wake, public domain',
	'AI-generated reconstructions (research vessel, operator at bathymetry screens, multibeam echosounder cross-section, underwater rockfall) — OpenAI ImageGen',
	'Animations — Ocean Animations (projects/tonga-trench, chapter 15)',
	'Music: «Cipher», «Digital Bark» — Kevin MacLeod (incompetech.com), CC BY 4.0',
	'Voice: Google Gemini TTS (Orus)',
	'Facts: HMS Challenger sounding 4 475 fathoms (≈ 8 184 m) in the Mariana Trench, 1875; RV Horizon (Scripps Capricorn Expedition) found the Horizon Deep, Tonga Trench, in December 1952 (Fisher & Revelle 1954, Nature 174: 469); R/V Vityaz reported 11 034 m in the Mariana Trench, 1957 (later shown to be too deep); sound speed in seawater depends on temperature, salinity and pressure, echo soundings need a sound-velocity-profile correction (1 % error ≈ 100 m at 10 km); Five Deeps Expedition 2019, Kongsberg EM 124 multibeam with full-depth CTD correction: Challenger Deep 10 924 ± 15 m, Horizon Deep 10 816 ± 16 m (Bongiovanni, Stewart & Jamieson 2021, Geoscience Data Journal); 2011 Tohoku-oki earthquake displaced the seafloor near the Japan Trench ≈ 50 m ESE and ≈ 7–10 m upward (Fujiwara et al. 2011, Science 334: 1240; JAMSTEC)',
];
