import {buildChapter, musicVolumeFor} from '../../../chapter/build';
import type {Word} from '../../../chapter/types';
import {BASE} from './paths';
import * as S from './scenes';
import meta from './voice.json';
import words from './voice.captions.json';
import silences from './voice.silences.json';

/**
 * Глава 12 «Гиганты из мрака — амфиподы-броненосцы» (сценарий «Тайны Тонга», 24:30–26:45).
 * 7 сцен по ТЗ ocean-animations (projects/tonga-trench/12_amfipody-bronenostsy) + стоки:
 * живой бокоплав в темноте (NOAA, Hidden Ocean 2016, отрывок 35,1 с без вшитой подписи «amphipod» — обрезана
 * кадрированием), бокоплавы Hirondellea gigas у ловушки на дне Бездны Челленджера (PLOS ONE, CC BY 2.5; два разных
 * отрывка: ловушка с наживкой на дне 18–25 с и рачки на сетке крупно 43,1–48,2 с (глава 11 взяла 30–42 с), таймкод и азимут аппарата обрезаны кадрированием ×1,45),
 * морской снег в толще воды (NOAA, Gulf of Alaska 2019; тёмный исходник осветлён — копия `…-ярче.mp4`), ИИ-реконструкции (пляжный рачок, полупрозрачный
 * глубоководный бокоплав, группа бокоплавов на дне, морской снег в луче).
 * Не взяты: «креветка выпускает светящуюся взвесь» (о биолюминесценции, не о бокоплавах; в конце вшитые титры),
 * фото «амфиподы на губке» (рачки крошечные на большом песчаном кадре — спорит с «гигантами»).
 * Текст исправлен по фактам: обычные хадальные бокоплавы — несколько сантиметров; «до ладони» — только Alicella
 * gigantea (28 см — крупнейшая пойманная в желобе Кермадек, ≈ 7 км); причины гигантизма — гипотеза; глаза есть,
 * но слабые; броня — хитиновый панцирь; «утилизировать мусор» → падальщики; морской снег — недели и месяцы.
 * Музыка: «Constance» под встречу с бокоплавами и гигантизм → «Atlantean Twilight» входит на «Глаза…» (вечная тьма):
 * «Подбор и лицензия.txt» ставит смену на морской снег, но «Constance» в файле длится 65 с и к снегу (≈ 75 с главы)
 * уже кончается; обе Kevin MacLeod.
 */
const MUSIC_1 = musicVolumeFor(-17.2); // «Constance»
const MUSIC_2 = musicVolumeFor(-27.7); // «Atlantean Twilight»
const AI = 'AI-generated reconstruction (OpenAI ImageGen)';
const HG = 'амфиподы-hirondellea-gigas-у-ловушки-бездна-челленджера.mp4';
const HG_CR = 'Kobayashi et al., PLOS ONE 2012 (CC BY 2.5)';

export const tongaCh12 = buildChapter({
	id: 'Tonga-ch12',
	label: 'Тайны Тонга, глава 12',
	words: words as Word[],
	silences: silences as [number, number][],
	durationMs: meta.durationMs,
	base: BASE,
	leadS: 1.5,
	gaps: [
		['кошмар', 400],
		['шкариса', 400],
		['гигантизмом', 500],
		['сверху', 400],
	],
	plans: ({at, atEnd, END}) => {
		const b = {
			arctic: at('или') - 0.3,
			beach: at('пляже') - 0.3,
			s02: at('размером') - 0.3,
			hg1: at('обычные') - 0.3,
			alicella: at('соседнем') - 0.3,
			s03: at('длиной', 2) - 0.3,
			why: at('почему') - 0.3,
			s04: at('ледяная') - 0.3,
			s05: at('глаза') - 0.3,
			hg2: at('это', 2) - 0.3,
			s06: at('на', 4) - 0.3,
			snow: at('почти', 2) - 0.3,
			beam: at('медленным') - 0.3,
			s07: at('которая') - 0.3,
		};
		return [
			// «…соседи, способные вызвать настоящий ночной кошмар»: из темноты в луч выползают бокоплавы.
			{start: 0, scene: S.Scene01, anchors: [[0, 0], [at('кошмар'), 6], [at('гигантскими'), 12], [b.arctic, 14]]},
			// «…или бокоплавами»: настоящий глубоководный бокоплав в луче аппарата.
			{start: b.arctic, xIn: 10, stock: {src: 'жизнь-на-арктическом-дне.mp4', credit: 'NOAA Ocean Exploration, Hidden Ocean 2016', opts: {startFromSeconds: 35.1, zoom: [1.5, 1.6], panX: 0, origin: '50% 42%', dim: 0}}},
			// «На пляже их сородичи, морские блохи…»: пляжный рачок на песке.
			{start: b.beach, xIn: 10, stock: {src: 'ии-небольшой-пляжный-рачок-на-песке.jpg', credit: AI, opts: {zoom: [1.02, 1.14], panX: -20, origin: '55% 55%', dim: 0}}},
			// «…размером примерно с зёрнышко риса»: рисинка падает рядом с рачком.
			{start: b.s02, xIn: 12, scene: S.Scene02, anchors: [[b.s02, 21], [at('зерны'), 24], [b.hg1, 28]]},
			// «Обычные бокоплавы на дне… несколько сантиметров»: настоящие хадальные бокоплавы у ловушки крупно.
			{start: b.hg1, xIn: 10, stock: {src: HG, credit: HG_CR, opts: {startFromSeconds: 18.0, zoom: [1.45, 1.52], panX: 0, origin: '48% 48%', dim: 0}}},
			// «…в соседнем желобе Кермадек… поймали их родственницу Алицеллу»: крупный полупрозрачный бокоплав.
			{start: b.alicella, xIn: 10, stock: {src: 'ии-полупрозрачный-глубоководный-амфипод-реконструкция.jpg', credit: AI, opts: {zoom: [1.02, 1.16], panX: -30, origin: '35% 50%', dim: 0}}},
			// «…длиной двадцать восемь сантиметров. Она длиннее человеческой ладони!»: честная линейка.
			{start: b.s03, xIn: 12, scene: S.Scene03, anchors: [[b.s03, 35], [at('28'), 36], [at('человеческой'), 41], [at('учёные', 1), 44], [b.why, 47.5]]},
			// «Почему они вырастают такими большими?»: бокоплавы на дне.
			{start: b.why, xIn: 10, stock: {src: 'ии-группа-амфипод-на-морском-дне-реконструкция.jpg', credit: AI, opts: {zoom: [1.02, 1.12], panX: 24, origin: '45% 55%', dim: 0}}},
			{start: b.s04, xIn: 12, scene: S.Scene04, anchors: [[b.s04, 49.6], [at('ледяная'), 50], [at('кислород'), 57], [b.s05, 64]]},
			{start: b.s05, xIn: 12, scene: S.Scene05, anchors: [[b.s05, 67], [at('тьме'), 73], [at('хитиновый'), 77], [b.hg2, 86]]},
			// «…Это падальщики: они съедают всё, что падает сверху»: бокоплавы облепили ловушку с наживкой.
			{start: b.hg2, xIn: 10, stock: {src: HG, credit: HG_CR, opts: {startFromSeconds: 43.1, zoom: [1.45, 1.5], panX: 0, origin: '50% 48%', dim: 0}}},
			{start: b.s06, xIn: 12, scene: S.Scene06, anchors: [[b.s06, 96], [at('солвечного'), 97], [at('растений'), 99], [b.snow, 101.5]]},
			// «Почти всё живое здесь питается морским снегом…»: настоящий морской снег в толще воды.
			{start: b.snow, xIn: 10, stock: {src: 'морской-снег-в-водной-толще-ярче.mp4', credit: 'NOAA Ocean Exploration, Gulf of Alaska 2019', opts: {startFromSeconds: 1.0, zoom: [1.02, 1.1], panX: 0, origin: '50% 40%', dim: 0}}},
			// «…медленным дождём из отмершего планктона и органики»: хлопья в луче света.
			{start: b.beam, xIn: 10, stock: {src: 'ии-частицы-морского-снега-в-луче-света.jpg', credit: AI, opts: {zoom: [1.02, 1.14], panX: 0, origin: '50% 70%', dim: 0}}},
			// «…опускается с поверхности неделями, а то и месяцами» + план под музыку: тень сверху → глава 13.
			{start: b.s07, xIn: 12, scene: S.Scene07, anchors: [[b.s07, 120], [at('неделями'), 123], [atEnd('месяцами') + 0.5, 127.5], [END + 4.5, 135]]},
		];
	},
	extraSfx: ({at}) => [
		// «Atlantean Twilight» входит на «Глаза…» (вечная тьма); первая тема к этому моменту уходит в ноль.
		{src: `${BASE}/music/02 Atlantean Twilight.mp3`, atMs: Math.round(at('глаза') * 1000), startFromSeconds: 4, volume: MUSIC_2, crossfadeMusic: 2, fadeInSeconds: 3},
	],
	sceneSfx: [],
	music: {src: `${BASE}/music/01 Constance.mp3`, volume: MUSIC_1, boostInPauses: false, once: true, startFromSeconds: 4},
	accents: [],
	stockTarget: 0.4,
	tailS: 6, // тень опускается на дно под музыку → глава 13
});

export const CREDITS_TONGA_CH12 = [
	'Deep-sea amphipod, Chukchi Borderlands (video excerpt, cropped) — NOAA Ocean Exploration, The Hidden Ocean 2016: Chukchi Borderlands, Oceaneering-DSSI, public domain',
	'Amphipods Hirondellea gigas at a baited trap, Challenger Deep, 10 898 m (two video excerpts, cropped) — Kobayashi H., Hatada Y., Tsubouchi T., Nagahama T., Takami H., PLOS ONE 7(8): e42727 (2012), Movie S1, CC BY 2.5',
	'Marine snow in the water column (video, brightened) — NOAA/UAF/Oceaneering, NOAA Ocean Exploration, Gulf of Alaska 2019, public domain',
	'AI-generated reconstructions (small beach hopper on sand, translucent deep-sea amphipod, group of amphipods on the seafloor, marine snow in a light beam) — OpenAI ImageGen',
	'Animations — Ocean Animations (projects/tonga-trench, chapter 12)',
	'Music: «Constance», «Atlantean Twilight» — Kevin MacLeod (incompetech.com), CC BY 4.0',
	'Voice: Google Gemini TTS (Orus)',
	'Facts: Alicella gigantea, Kermadec Trench, 6 265–7 000 m, largest specimen ≈ 28 cm, record ≈ 34 cm (Jamieson A. J. et al., Zootaxa / Deep-Sea Res., 2013; Maroni P. J. et al., Royal Soc. Open Sci., 2025 — distribution incl. Tonga and Kermadec trenches); Tonga Trench scavenging amphipods incl. Hirondellea dubia at 10 807 m (Wilson / Jamieson et al., PeerJ 6: e5994, 2018); oxygen hypothesis of polar and deep-sea gigantism (Chapelle G., Peck L. S., Nature 399: 114, 1999); hadal fauna depends on sinking organic matter (Jamieson A., The Hadal Zone, 2015); marine snow sinks ≈ 10–100+ m per day — days to months to the deep floor (Turner J. T., Prog. Oceanogr. 130, 2015); photosynthesis limited to the upper ≈ 200 m, no sunlight below ≈ 1 000 m (NOAA Ocean Service)',
];
