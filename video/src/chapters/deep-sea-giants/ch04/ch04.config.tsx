import {buildChapter, musicVolumeFor} from '../../../chapter/build';
import type {Word} from '../../../chapter/types';
import {BASE} from './paths';
import * as S from './scenes';
import meta from './voice.json';
import words from './voice.captions.json';
import silences from './voice.silences.json';

/**
 * Глава 4 «Ирония открытий — когда помогает только случай» (сценарий «Тайны глубоководных гигантов», 07:00–09:30).
 * 5 анимационных сцен (нарисованы здесь, раскадровки в ocean-animations нет) + стоки ≈ 40 %:
 * видео и фото большеперого кальмара NOAA Ocean Exploration, ИИ-реконструкции (судно 1976 г., плавучий якорь,
 * большеротая акула, кальмар с «локтями»).
 * Не взято фото большеротой акулы opencage (CC BY-SA «без переработки») и музейный образец CSIRO (456×200, слишком мелкий).
 * Музыка: «Investigations» → «Unseen Horrors» (на большепёром кальмаре), обе Kevin MacLeod.
 */
const MUSIC_1 = musicVolumeFor(-19.6); // «Investigations»
const MUSIC_2 = musicVolumeFor(-27.4); // «Unseen Horrors»
const AI = 'AI-generated reconstruction (OpenAI ImageGen)';
const SQUID = 'большеперый-кальмар-magnapinna-в-глубине.mp4';
const SQUID_CREDIT = 'NOAA Ocean Exploration, Windows to the Deep 2021, Public domain';
const SHARK_AI = 'ии-большеротая-акула-с-раскрытой-пастью.jpg';

export const deepSeaGiantsCh04 = buildChapter({
	id: 'DeepSeaGiants-ch04',
	label: 'Глубоководные гиганты, глава 4',
	words: words as Word[],
	silences: silences as [number, number][],
	durationMs: meta.durationMs,
	base: BASE,
	leadS: 2.0,
	gaps: [
		['случайности', 700],
		['гавайев', 400],
		['парашюты', 500],
		['существо', 400],
		['подозревала', 500],
		['приманкой', 300],
		['ловушку', 900],
		['магнопинной', 300],
		['shell', 400],
		['километров', 500],
		['метров', 600, 2],
	],
	plans: ({at}) => {
		const b = {
			luck: at('за') - 0.3,
			ship: at('1976') - 0.6,
			anchor: at('заборт') - 0.3,
			anchorAi: at('огромные') - 0.2,
			caught: at('когда') - 0.3,
			sharkAi: at('это') - 0.3,
			size: at('длиной') - 0.3,
			mouthAi: at('её') - 0.3,
			band: at('светлую') - 0.4,
			trap: at('похоже') - 0.3,
			squidV: at('то') - 0.3,
			photo: at('одно') - 0.3,
			squidAi: at('с') - 0.2,
			rov: at('было') - 0.3,
			rov2: at('2007') - 0.5,
			size8: at('по', 2) - 0.3,
			end: at('мы') - 0.3,
		};
		return [
			{start: 0, stock: {src: SQUID, credit: SQUID_CREDIT, opts: {startFromSeconds: 33, zoom: [1.04, 1.12], panX: 0, dim: 0}}},
			{
				start: b.luck,
				xIn: 15,
				scene: S.SceneLuck,
				anchors: [[b.luck, 0.6], [at('сделаны'), 3.0], [at('экспедициям'), 4.6], [at('случайности'), 5.6], [b.ship, 8.6]],
			},
			{start: b.ship, xIn: 15, stock: {src: 'ии-судно-у-гавайев-историческая-реконструкция.jpg', credit: AI, opts: {zoom: [1.02, 1.14], panX: -30}}},
			{start: b.anchor, xIn: 12, scene: S.SceneAnchor, anchors: [[b.anchor, 0.2], [at('160'), 2.6], [at('якоря'), 3.8], [b.anchorAi, 4.8]]},
			{start: b.anchorAi, xIn: 12, stock: {src: 'ии-трос-плавучего-якоря-под-водой.jpg', credit: AI, opts: {zoom: [1.02, 1.12], panX: 24}}},
			{
				start: b.caught,
				xIn: 12,
				scene: S.SceneAnchor,
				anchors: [[b.caught, 6.2], [at('палубу'), 9.4], [at('запуталось'), 11.4], [at('существо'), 13.6], [b.sharkAi, 15.4]],
			},
			{start: b.sharkAi, xIn: 12, stock: {src: SHARK_AI, credit: AI, opts: {zoom: [1.02, 1.1], panX: -20}}},
			{start: b.size, xIn: 12, scene: S.SceneMegamouth, anchors: [[b.size, 0.3], [at('45'), 2.6], [b.mouthAi, 4.8]]},
			{start: b.mouthAi, xIn: 12, stock: {src: SHARK_AI, credit: AI, opts: {zoom: [1.7, 1.85], panX: 0, origin: '62% 62%'}}},
			{
				start: b.band,
				xIn: 12,
				scene: S.SceneMegamouth,
				anchors: [[b.band, 8.4], [at('светящейся'), 9.8], [at('светится'), 11.0], [at('отражает'), 12.5], [b.trap, 15.6]],
			},
			{start: b.trap, xIn: 12, scene: S.SceneAnchorClose, anchors: [[b.trap, 8.0], [at('проглотить'), 9.2], [at('ловушку'), 10.6], [b.squidV, 11.6]]},
			{start: b.squidV, xIn: 15, stock: {src: SQUID, credit: SQUID_CREDIT, opts: {startFromSeconds: 45, zoom: [1.04, 1.1], panX: 0}}},
			{
				start: b.photo,
				xIn: 12,
				stock: {src: 'большеперый-кальмар-magnapinna-наблюдение-2012.jpg', credit: 'NOAA Ocean Exploration, Gulf of Mexico 2012, Public domain', opts: {zoom: [1.02, 1.12], panX: 20}},
			},
			{start: b.squidAi, xIn: 12, stock: {src: 'ии-большеперый-кальмар-с-угловатыми-щупальцами.jpg', credit: AI, opts: {zoom: [1.04, 1.14], panX: -20}}},
			{start: b.rov, xIn: 12, scene: S.SceneRov, anchors: [[b.rov, 0.3], [at('роботом'), 3.6], [at('shell'), 4.6], [b.rov2, 5.6]]},
			{
				start: b.rov2,
				xIn: 0,
				scene: S.SceneRov,
				anchors: [[b.rov2, 5.6], [at('дне'), 9.0], [at('глубине'), 9.8], [at('километров'), 10.6], [b.size8, 13]],
			},
			{start: b.size8, xIn: 12, scene: S.SceneSquidSize, anchors: [[b.size8, 0.3], [at('семь'), 2.8], [at('восемь'), 4.0], [b.end, 6.8]]},
			{start: b.end, xIn: 15, stock: {src: SQUID, credit: SQUID_CREDIT, opts: {startFromSeconds: 63, zoom: [1.04, 1.1], panX: 0}}},
		];
	},
	extraSfx: ({at}) => [
		// Вторая часть музыки — тёмная фактура на большепёром кальмаре; первый трек (75 с) к этому времени затухает.
		{src: `${BASE}/music/02 Unseen Horrors.mp3`, atMs: Math.round((at('то') - 2) * 1000), volume: MUSIC_2},
	],
	sceneSfx: [],
	music: {src: `${BASE}/music/01 Investigations.mp3`, volume: MUSIC_1, boostInPauses: false, once: true},
	accents: [],
	stockTarget: 0.4,
});

export const CREDITS_DSG_CH04 = [
	'Bigfin squid (Magnapinna) video, Windows to the Deep 2021 — NOAA Ocean Exploration, Public domain (https://oceanexplorer.noaa.gov/multimedia/video-playlist-ex2107-bigfinsquid/)',
	'Bigfin squid (Magnapinna) observation, Gulf of Mexico 2012 Expedition — NOAA Ocean Exploration, Public domain',
	'AI-generated reconstructions (US Navy vessel off Hawaii 1976, sea anchor underwater, megamouth shark, bigfin squid) — OpenAI ImageGen',
	'Music: «Investigations», «Unseen Horrors» — Kevin MacLeod (incompetech.com), CC BY 4.0',
	'Voice: Google Gemini TTS (Orus)',
];
