import {buildChapter, musicVolumeFor} from '../../../chapter/build';
import type {Word} from '../../../chapter/types';
import {BASE} from './paths';
import * as S from './scenes';
import meta from './voice.json';
import words from './voice.captions.json';
import silences from './voice.silences.json';

/**
 * Глава 8 «20 минут над бездной» (сценарий «Тайны Тонга», 15:30–17:45).
 * 9 сцен по ТЗ ocean-animations (projects/tonga-trench/08_20-minut-nad-bezdnoy) + стоки:
 * архивное фото Пикара и Уолша в сфере «Триеста» (кадрировано в 16:9: `пикар-и-уолш-16x9.jpg`,
 * делается из `пикар-и-уолш-в-батискафе-триест.jpg` — ffmpeg crop=960:540:0:590), подводные аппараты NOAA во тьме,
 * спуск ко дну и дно плато Блейк (NOAA Ocean Exploration), ИИ-реконструкции (сфера изнутри, шоколад, трещина стекла,
 * поднятый ил за иллюминатором).
 * Не взят: «ледокол Хили во льдах» — про замерзание воды, а текст исправлен (за бортом ≈ +2 °C, лёд ни при чём).
 * Музыка: «The Dread» → на треске уходит в ноль, «Shadowlands 5 - Antechamber» медленно возвращает напряжение
 * к решению продолжить спуск (по «Подбор и лицензия.txt»), обе Kevin MacLeod.
 */
const MUSIC_1 = musicVolumeFor(-19.8); // «The Dread»
const MUSIC_2 = musicVolumeFor(-16.8); // «Shadowlands 5 - Antechamber»
const AI = 'AI-generated reconstruction (OpenAI ImageGen)';
const BLAKE = 'донная-депрессия-блейк-плато.mp4';
const BLAKE_CR = 'NOAA Ocean Exploration, Windows to the Deep 2021';

export const tongaCh08 = buildChapter({
	id: 'Tonga-ch08',
	label: 'Тайны Тонга, глава 8',
	words: words as Word[],
	silences: silences as [number, number][],
	durationMs: meta.durationMs,
	base: BASE,
	leadS: 1.5,
	gaps: [
		['сама', 500],
		['треск', 600],
		['продолжили', 500],
	],
	plans: ({at, atEnd}) => {
		const b = {
			s02: at('сверху') - 0.3,
			rov: at('огромной') - 0.3,
			s03: at('снизу') - 0.3,
			s04: at('балластом') - 0.3,
			s05: at('23') - 0.3,
			crew: at('жак') - 0.3,
			deeper: at('чем') - 0.3,
			s06: at('за') - 0.3,
			cabin: at('внутри', 2) - 0.3,
			choc: at('исследователи') - 0.3,
			s07: at('на', 3) - 0.3,
			glass: at('треснула') - 0.3,
			s08: at('у') - 0.3,
			bottom: at('почти', 2) - 0.3,
			s09: at('на', 5) - 0.3,
			silt: at('поднятый') - 0.3,
			s09b: at('и', 7) - 0.3,
			tail: atEnd('поставлен') + 0.8,
		};
		return [
			{start: 0, scene: S.Scene01, anchors: [[0, 0], [at('удивительной'), 1.8], [b.s02, 5]]},
			{start: b.s02, xIn: 12, scene: S.Scene02, anchors: [[b.s02, 5.5], [at('поплавок'), 6], [at('85'), 10], [at('бензин'), 15], [b.rov, 17]]},
			// «…на огромной глубине поплавок надёжно держал аппарат»: настоящий подводный аппарат в темноте.
			{start: b.rov, xIn: 10, stock: {src: 'наблюдения-аппарата-в-подводном-каньоне-галли.mp4', credit: 'NOAA Ocean Exploration, Deep Connections 2019', opts: {startFromSeconds: 27.9, zoom: [1.05, 1.14], panX: 20, dim: 0}}},
			{start: b.s03, xIn: 12, scene: S.Scene03, anchors: [[b.s03, 24.6], [at('стальная'), 27], [at('двух'), 27.6], [at('двоих'), 31], [b.s04, 34]]},
			{start: b.s04, xIn: 12, scene: S.Scene04, anchors: [[b.s04, 35.5], [at('железная'), 37], [at('ключи'), 43], [at('сама'), 46], [b.s05, 48.5]]},
			{start: b.s05, xIn: 12, scene: S.Scene05, anchors: [[b.s05, 50], [at('1960'), 50.8], [at('года'), 52], [b.crew, 55]]},
			{start: b.crew, xIn: 10, stock: {src: 'пикар-и-уолш-16x9.jpg', credit: 'Steve Nicklas / NOAA National Ocean Service', opts: {zoom: [1.02, 1.12], panX: -20, origin: '55% 30%', dim: 0}}},
			// «Чем глубже, тем холоднее»: аппарат уходит в синюю тьму.
			{start: b.deeper, xIn: 10, stock: {src: 'донный-осадок-и-животные-в-луче-камеры.mp4', credit: 'NOAA Ocean Exploration, 2019 Southeastern U.S. Deep-sea Exploration', opts: {startFromSeconds: 13.2, zoom: [1.05, 1.12], panX: -20, dim: 0}}},
			{start: b.s06, xIn: 12, scene: S.Scene06, anchors: [[b.s06, 63], [at('остыла'), 64], [at('градусов'), 67], [b.cabin, 68.5]]},
			{start: b.cabin, xIn: 10, stock: {src: 'ии-тесная-стальная-сфера-триеста-реконструкция.jpg', credit: AI, opts: {zoom: [1.0, 1.1], panX: 20, origin: '50% 45%', dim: 0}}},
			{start: b.choc, xIn: 10, stock: {src: 'ии-рука-в-свитере-с-шоколадным-батончиком.jpg', credit: AI, opts: {zoom: [1.02, 1.12], panX: -20, origin: '55% 35%', dim: 0}}},
			{start: b.s07, xIn: 12, scene: S.Scene07, anchors: [[b.s07, 77.6], [at('9000'), 79], [at('треск'), 83], [b.glass, 86.5]]},
			{start: b.glass, xIn: 8, stock: {src: 'ии-трещина-во-внешней-панели-иллюминатора-реконструкция.jpg', credit: AI, opts: {zoom: [1.02, 1.16], panX: -20, origin: '70% 45%', dim: 0}}},
			{start: b.s08, xIn: 12, scene: S.Scene08, anchors: [[b.s08, 91], [at('отменить'), 94], [at('выдержит'), 97.8], [at('продолжили'), 102], [b.bottom, 105]]},
			// «Почти пять часов спуска — и „Триест“ коснулся дна»: синяя толща, затем из темноты проступает дно.
			{start: b.bottom, xIn: 12, stock: {src: BLAKE, credit: BLAKE_CR, opts: {startFromSeconds: 21.3, zoom: [1.16, 1.22], panX: 0, dim: 0}}},
			{start: b.s09, xIn: 12, scene: S.Scene09, anchors: [[b.s09, 105.5], [at('20'), 107], [b.silt, 110]]},
			{start: b.silt, xIn: 10, stock: {src: 'ии-ил-поднимается-перед-иллюминатором-реконструкция.jpg', credit: AI, opts: {zoom: [1.02, 1.14], panX: 0, origin: '45% 60%', dim: 0}}},
			{start: b.s09b, xIn: 12, scene: S.Scene09, anchors: [[b.s09b, 116], [at('рекорд'), 121], [b.tail, 124]]},
			// План под музыку: тёмное дно, на котором побывали люди.
			{start: b.tail, xIn: 20, stock: {src: BLAKE, credit: BLAKE_CR, opts: {startFromSeconds: 56.5, zoom: [1.04, 1.14], panX: -20, dim: 0}}},
		];
	},
	extraSfx: ({at}) => [
		// На треске первая музыка уже в нуле; вторая медленно (6 с) возвращает напряжение к решению «идти дальше».
		{src: `${BASE}/music/02 Shadowlands 5 - Antechamber.mp3`, atMs: Math.round((at('треск') + 0.2) * 1000), startFromSeconds: 4, volume: MUSIC_2, crossfadeMusic: 2, fadeInSeconds: 6},
	],
	sceneSfx: [],
	music: {src: `${BASE}/music/01 The Dread.mp3`, volume: MUSIC_1, boostInPauses: false, once: true, startFromSeconds: 4},
	accents: [],
	stockTarget: 0.4,
	tailS: 6, // тёмное дно под музыку
});

export const CREDITS_TONGA_CH08 = [
	'Jacques Piccard and Don Walsh inside the Trieste sphere (archive photo, cropped) — Steve Nicklas, NOAA National Ocean Service / NOAA Photo Library, public domain',
	'ROV in a submarine canyon, The Gully (video) — NOAA Ocean Exploration, Deep Connections 2019, public domain',
	'ROV descending in blue water (video) — NOAA Ocean Exploration, 2019 Southeastern U.S. Deep-sea Exploration, public domain',
	'Seafloor depression on the Blake Plateau (video) — NOAA Ocean Exploration, Windows to the Deep 2021, public domain',
	'AI-generated reconstructions (Trieste sphere interior, hand with a chocolate bar, cracked outer window pane, silt cloud outside a porthole) — OpenAI ImageGen',
	'Animations — Ocean Animations (projects/tonga-trench, chapter 8)',
	'Music: «The Dread», «Shadowlands 5 - Antechamber» — Kevin MacLeod (incompetech.com), CC BY 4.0',
	'Voice: Google Gemini TTS (Orus)',
	'Facts: Trieste dive to the Challenger Deep, 23 Jan 1960 — float with ≈ 85 000 l (≈ 22 500 US gal) of gasoline, steel sphere ≈ 2 m inside, iron shot ballast held by electromagnets; outer Plexiglas pane of the entrance-tunnel window cracked at ≈ 9 000 m; ≈ 4 h 47 min descent; 20 min on the bottom, view clouded by silt; depth 10 916 m by the 1960 instruments (U.S. Naval History and Heritage Command; IEEE Spectrum, Don Walsh interview; Live Science — cabin ≈ 7 °C, chocolate bars)',
];
