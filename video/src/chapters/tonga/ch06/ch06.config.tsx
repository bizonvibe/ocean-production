import {buildChapter, musicVolumeFor} from '../../../chapter/build';
import type {Word} from '../../../chapter/types';
import {BASE} from './paths';
import * as S from './scenes';
import meta from './voice.json';
import words from './voice.captions.json';
import silences from './voice.silences.json';

/**
 * Глава 6 «Апокалипсис Хунга-Тонга» (сценарий «Тайны Тонга», 11:00–13:15).
 * 10 сцен по ТЗ ocean-animations (projects/tonga-trench/06_apokalipsis-hunga-tonga) + стоки:
 * настоящие спутниковые кадры GOES (рост пеплового облака, стоп-кадр, кольца волны давления),
 * модель цунами NOAA, съёмка острова до 2022 (NASA), ИИ-реконструкции (молнии, берег, вид из космоса).
 * Не взят ИИ-кадр «кабель на дне» (целый кабель — не к словам об обрыве).
 * Музыка: «Corruption» → «Lost Time» после волны давления (под последствия цунами), обе Kevin MacLeod.
 * WhisperX: «Хаопай», «фриатомагматический», «Расколенная», «Австратосферу», «Джеллоб» — якоря по распознанному.
 */
const MUSIC_1 = musicVolumeFor(-16.7); // «Corruption»
const MUSIC_2 = musicVolumeFor(-17.7); // «Lost Time»
const AI = 'AI-generated reconstruction (OpenAI ImageGen)';
const CIRA = 'GOES imagery: CSU/CIRA & NOAA';
const NASA_ISLAND = 'NASA Goddard / Dan Slayback';
const ISLAND = 'остров-хунга-тонга-полевая-съемка-до-2022.mp4';
const GOES_STILL = 'хунга-тонга-архивный-спутниковый-стоп-кадр.jpg';

export const tongaCh06 = buildChapter({
	id: 'Tonga-ch06',
	label: 'Тайны Тонга, глава 6',
	words: words as Word[],
	silences: silences as [number, number][],
	durationMs: meta.durationMs,
	base: BASE,
	leadS: 1.5,
	gaps: [
		['пар', 300], // пар — вспышка взрыва
		['минуту', 300], // счётчик молний
		['пор', 250], // перед «Вот каков желоб Тонга»
	],
	plans: ({at, atEnd}) => {
		const b = {
			goes: at('взорвался') - 0.3,
			island: at('он') - 0.3,
			s02: at('произошел') - 0.3,
			s03: at('это') - 0.3,
			still: at('записанных') - 0.3,
			s04: at('пепловый') - 0.3,
			bolts: at('трение') - 0.3,
			s05: at('грозу') - 0.3,
			s06: at('грохот') - 0.3,
			waves: at('барометры') - 0.3,
			s07: at('несколько') - 0.3,
			tsunami: at('извержение') - 0.3,
			s08: at('они') - 0.3,
			coast: at('острова') - 0.3,
			s09: at('австратосферу') - 0.3,
			space: at('как') - 0.3,
			island2: at('вот') - 0.3,
			s10: at('так', 2) - 0.3,
			end: atEnd('полвека'),
		};
		return [
			{start: 0, scene: S.Scene01, anchors: [[0, 0], [at('января'), 0.5], [b.goes, 8.7]]},
			{start: b.goes, xIn: 8, stock: {src: 'пепловое-облако-хунга-тонга-со-спутника.mp4', credit: CIRA, opts: {startFromSeconds: 0.6, playbackRate: 0.55, zoom: [1.2, 1.3], panX: 0, origin: '30% 30%', dim: 0}}},
			{start: b.island, xIn: 12, stock: {src: ISLAND, credit: NASA_ISLAND, opts: {startFromSeconds: 0, zoom: [1.02, 1.1], panX: 0, dim: 0}}},
			{start: b.s02, xIn: 12, scene: S.Scene02, anchors: [[b.s02, 12], [at('фриатомагматический'), 16], [at('морской'), 22], [at('пар'), 23.5], [b.s03, 25]]},
			{start: b.s03, xIn: 10, scene: S.Scene03, anchors: [[b.s03, 28], [at('мощных'), 33], [b.still, 35]]},
			{start: b.still, xIn: 10, stock: {src: GOES_STILL, credit: CIRA, opts: {zoom: [1.18, 1.3], panX: 0, origin: '35% 35%', dim: 0}}},
			{start: b.s04, xIn: 12, scene: S.Scene04, anchors: [[b.s04, 38], [at('58'), 41], [at('границы'), 47], [b.bolts, 49.5]]},
			{start: b.bolts, xIn: 10, stock: {src: 'ии-пепловый-столб-хунга-тонга-с-молниями-реконструкция.jpg', credit: AI, opts: {zoom: [1.02, 1.14], panX: 0, origin: '40% 40%', dim: 0}}},
			{start: b.s05, xIn: 8, scene: S.Scene05, anchors: [[b.s05, 57.5], [at('грозу'), 58], [at('2600'), 63], [b.s06, 66.5]]},
			{start: b.s06, xIn: 12, scene: S.Scene06, anchors: [[b.s06, 67], [at('грохот'), 68], [at('аляске'), 71], [at('10'), 72.5], [b.waves, 75.5]]},
			{start: b.waves, xIn: 12, stock: {src: 'атмосферные-гравитационные-волны-хунга-тонга.mp4', credit: 'NASA SVS / NOAA GOES-17', opts: {startFromSeconds: 0.4, playbackRate: 0.8, zoom: [1.3, 1.4], panX: 0, origin: '22% 70%', dim: 0}}},
			{start: b.s07, xIn: 12, scene: S.Scene07, anchors: [[b.s07, 80.8], [at('несколько'), 82], [at('обошла'), 85.2], [b.tsunami, 87.5]]},
			{start: b.tsunami, xIn: 12, stock: {src: 'модель-распространения-цунами-хунга-тонга.mp4', credit: 'NOAA PMEL / NOAA Center for Tsunami Research', opts: {startFromSeconds: 0.3, zoom: [1.35, 1.45], panX: 0, origin: '50% 50%', dim: 0}}},
			{start: b.s08, xIn: 10, scene: S.Scene08, anchors: [[b.s08, 95.5], [at('оборвали'), 96.6], [b.coast, 100]]},
			{start: b.coast, xIn: 12, stock: {src: 'ии-волна-у-берега-тонга-реконструкция.jpg', credit: AI, opts: {zoom: [1.02, 1.12], panX: 0, origin: '30% 50%', dim: 0}}},
			{start: b.s09, xIn: 12, scene: S.Scene09, anchors: [[b.s09, 104], [at('водяного'), 106.2], [at('десятая'), 108.5], [b.space, 111]]},
			{start: b.space, xIn: 12, stock: {src: 'ии-взрыв-хунга-тонга-вид-с-космоса-реконструкция.jpg', credit: AI, opts: {zoom: [1.02, 1.14], panX: 0, origin: '55% 45%', dim: 0}}},
			{start: b.island2, xIn: 10, stock: {src: ISLAND, credit: NASA_ISLAND, opts: {startFromSeconds: 4, zoom: [1.04, 1.12], panX: 0, dim: 0}}},
			{start: b.s10, xIn: 15, scene: S.Scene10, anchors: [[b.s10, 116], [at('игнорировали'), 122], [b.end, 128], [b.end + 7, 135]]},
		];
	},
	extraSfx: ({at}) => [
		// После волны давления — сдержанные струнные под последствия цунами: первая уходит в ноль, затем вторая входит с нуля.
		{src: `${BASE}/music/02 Lost Time.mp3`, atMs: Math.round((at('извержение') - 0.4) * 1000), startFromSeconds: 4, volume: MUSIC_2, crossfadeMusic: 2},
	],
	sceneSfx: [],
	music: {src: `${BASE}/music/01 Corruption.mp3`, volume: MUSIC_1, boostInPauses: false, once: true, startFromSeconds: 4},
	accents: [],
	stockTarget: 0.4,
	tailS: 5, // сумерки над океаном под музыку
});

export const CREDITS_TONGA_CH06 = [
	'Hunga Tonga–Hunga Haʻapai ash cloud, 15 Jan 2022 (GOES-17 video and still) — CSU/CIRA & NOAA, Wikimedia Commons, public domain',
	'Atmospheric gravity waves from Hunga Tonga (GOES-17) — NASA Scientific Visualization Studio / NOAA, svs.gsfc.nasa.gov/31277',
	'Hunga Tonga tsunami propagation model — NOAA PMEL / NOAA Center for Tsunami Research, public domain',
	'Hunga Tonga–Hunga Haʻapai island field footage (before 2022) — NASA Goddard / Dan Slayback, svs.gsfc.nasa.gov/12800',
	'AI-generated reconstructions (ash column with lightning, wave at the Tonga coast, eruption seen from space) — OpenAI ImageGen',
	'Animations — Ocean Animations (projects/tonga-trench, chapter 6)',
	'Music: «Corruption», «Lost Time» — Kevin MacLeod (incompetech.com), CC BY 4.0',
	'Voice: Google Gemini TTS (Orus)',
	'Facts: plume height 57–58 km — Carr et al. 2022 (GRL), Proud et al. 2022 (Science); lightning peak ≈ 2 600 flashes/min — Van Eaton et al. 2023 (GRL), USGS; sound heard in Alaska ~10 000 km, pressure (Lamb) wave circled Earth several times — Matoza et al. 2022 (Science); cable cut by volcanic density currents, Tonga offline ≈ 5 weeks — Clare et al. 2023 (Science), Tonga Cable Ltd; ≈ 146 Mt of water vapour, ≈ 10 % of stratospheric water — Millán et al. 2022 (GRL)',
];
