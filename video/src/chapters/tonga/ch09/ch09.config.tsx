import {buildChapter, musicVolumeFor} from '../../../chapter/build';
import type {Word} from '../../../chapter/types';
import {BASE} from './paths';
import * as S from './scenes';
import meta from './voice.json';
import words from './voice.captions.json';
import silences from './voice.silences.json';

/**
 * Глава 9 «Великая пауза — 50 лет во тьме» (сценарий «Тайны Тонга», 17:45–20:00).
 * 7 сцен по ТЗ ocean-animations (projects/tonga-trench/09_velikaya-pauza) + стоки:
 * хроника речи Кеннеди в Университете Райса (NASA / JFK Library), телетрансляция Apollo 11 (NASA),
 * облёт места посадки Apollo 11 (NASA SVS / LRO), ИИ-реконструкции (батискаф в ангаре, дно в свете аппарата,
 * рельеф глубоководных желобов).
 * Не взяты: «места посадок Аполлонов» (вшитые подписи, даты и эмблемы по всему кадру), стоп-кадр Кеннеди
 * (кадр толпы без Кеннеди, та же хроника уже есть видео), ИИ-антенна эпохи Аполлона (не к словам — нет фразы о связи).
 * Музыка: «Dark Times» → «Ossuary 2 - Turn» на «Космос давал…» (18:55 по «Подбор и лицензия»), обе Kevin MacLeod.
 * WhisperX: «триезд» (Триест), «безны» (Бездны), «Батискав», «подлотку», «Кайка» (Кайко), «обесальной»,
 * «внимания» (внимание) — якоря по распознанному.
 */
const MUSIC_1 = musicVolumeFor(-22.6); // «Dark Times»
const MUSIC_2 = musicVolumeFor(-16.9); // «Ossuary 2 - Turn»
const AI = 'AI-generated reconstruction (OpenAI ImageGen)';
const TAIL = 5;

export const tongaCh09 = buildChapter({
	id: 'Tonga-ch09',
	label: 'Тайны Тонга, глава 9',
	words: words as Word[],
	silences: silences as [number, number][],
	durationMs: meta.durationMs,
	base: BASE,
	leadS: 1.5,
	gaps: [
		['завершилась', 250], // «гонка завершилась» — точка
		['полвека', 300], // 50 лет в ангаре
		['остальные', 300], // штампы «как Марианская»
	],
	plans: ({at, atEnd}) => {
		const b = {
			s02: at('как') - 0.3,
			abyss: at('1963') - 0.6,
			hangar: at('66-м') - 0.4,
			s03: at('но') - 0.3,
			relief: at('вниз') - 0.3,
			kennedy: at('мае') - 0.45,
			s04: at('сентябре') - 0.4,
			lro: at('главные') - 0.3,
			apollo: at('космос') - 0.3,
			s05: at('разглядывание') - 0.3,
			s06: at('мир') - 0.3,
			s07: at('каждый') - 0.3,
			end: atEnd('нет'),
		};
		return [
			{start: 0, scene: S.Scene01, anchors: [[0, 4.5], [at('ошибок'), 8], [b.s02, 12]]},
			{start: b.s02, xIn: 12, scene: S.Scene02, anchors: [[b.s02, 17], [at('поднялся'), 19], [at('завершилась'), 24], [at('батискав'), 28], [b.abyss, 31]]},
			{start: b.abyss, xIn: 12, stock: {src: 'ии-абиссальная-равнина-в-свете-аппарата.jpg', credit: AI, opts: {zoom: [1.05, 1.2], panX: 0, origin: '35% 45%', dim: 0}}},
			{start: b.hangar, xIn: 12, stock: {src: 'ии-подводный-аппарат-в-ангаре-историческая-реконструкция.jpg', credit: AI, opts: {zoom: [1.02, 1.14], panX: 0, origin: '40% 55%', dim: 0}}},
			{start: b.s03, xIn: 12, scene: S.Scene03, anchors: [[b.s03, 31], [at('52'), 32.5], [at('года') + 0.5, 34], [at('самолет'), 35], [at('ангар'), 41], [at('полвека'), 44.5], [b.relief, 47]]},
			{start: b.relief, xIn: 12, stock: {src: 'ии-темные-океанические-желоба-рельеф-модель.jpg', credit: AI, opts: {zoom: [1.04, 1.18], panX: 0, origin: '55% 60%', dim: 0}}},
			{start: b.kennedy, xIn: 12, stock: {src: 'кеннеди-речь-в-университете-райса.mp4', credit: 'NASA / JFK Presidential Library', opts: {startFromSeconds: 53, zoom: [1.05, 1.12], panX: 0, origin: '45% 35%', dim: 0}}},
			{start: b.s04, xIn: 12, scene: S.Scene04, anchors: [[b.s04, 53.5], [at('выбираем'), 56.5], [b.lro, 59.5]]},
			{start: b.lro, xIn: 10, stock: {src: 'облет-места-посадки-аполлона-11.mp4', credit: 'NASA Goddard SVS / Lunar Reconnaissance Orbiter', opts: {startFromSeconds: 12, zoom: [1.05, 1.12], panX: 0, dim: 0}}},
			{start: b.apollo, xIn: 10, stock: {src: 'аполлон-11-выход-на-луну-архив-nasa.mp4', credit: 'NASA (Apollo 11 TV broadcast, 1969)', opts: {startFromSeconds: 98, zoom: [1.3, 1.36], panX: 0, origin: '50% 55%', dim: 0}}},
			{start: b.s05, xIn: 10, scene: S.Scene05, anchors: [[b.s05, 74], [at('ила'), 76], [at('рейтингов'), 80], [b.s06, 82.5]]},
			{start: b.s06, xIn: 12, scene: S.Scene06, anchors: [[b.s06, 90], [at('одного'), 94], [at('выглядят'), 100.3], [at('остальные'), 101.6], [at('единая'), 105.5], [b.s07, 108]]},
			{start: b.s07, xIn: 12, scene: S.Scene07, anchors: [[b.s07, 112], [at('обесальной'), 114], [at('изолированные'), 119], [b.end, 127], [b.end + TAIL, 135]]},
		];
	},
	extraSfx: ({at}) => [
		// 18:55 по «Подбор и лицензия»: первая тема уходит в ноль, вторая входит с нуля под «Космос давал…».
		{src: `${BASE}/music/02 Ossuary 2 - Turn.mp3`, atMs: Math.round((at('космос') - 0.3) * 1000), startFromSeconds: 4, volume: MUSIC_2, crossfadeMusic: 2},
	],
	sceneSfx: [],
	music: {src: `${BASE}/music/01 Dark Times.mp3`, volume: MUSIC_1, boostInPauses: false, once: true, startFromSeconds: 4},
	accents: [],
	stockTarget: 0.4,
	tailS: TAIL, // наезд в колодец Тонги под музыку
});

export const CREDITS_TONGA_CH09 = [
	'John F. Kennedy, address at Rice University, 12 Sep 1962 — NASA / John F. Kennedy Presidential Library and Museum, Wikimedia Commons, public domain',
	'Apollo 11 moonwalk TV broadcast, 1969 — NASA Image and Video Library (images.nasa.gov, Apollo_11_moonwalk_montage_720p)',
	'Apollo 11 landing site flyover — NASA Goddard Scientific Visualization Studio / Lunar Reconnaissance Orbiter, svs.gsfc.nasa.gov/4185',
	'AI-generated reconstructions (bathyscaphe in a hangar, seafloor in a vehicle light, deep trench relief) — OpenAI ImageGen',
	'Animations — Ocean Animations (projects/tonga-trench, chapter 9)',
	'Music: «Dark Times», «Ossuary 2 - Turn» — Kevin MacLeod (incompetech.com), CC BY 4.0',
	'Voice: Google Gemini TTS (Orus)',
	'Facts: Trieste searched for USS Thresher (1963), retired 1966, on display at the National Museum of the U.S. Navy, Washington — Naval History and Heritage Command (history.navy.mil); next crewed Challenger Deep dive — James Cameron, 26 Mar 2012; uncrewed Kaiko (1995) and Nereus (2009) — National Geographic, WHOI, JAMSTEC; Kennedy Moon goal — address to Congress 25 May 1961, Rice University speech 12 Sep 1962 — JFK Library, NASA; hadal trenches as isolated island-like habitats with endemic species — Jamieson et al. 2010 (Trends Ecol. Evol.), Weston et al. 2022',
];
