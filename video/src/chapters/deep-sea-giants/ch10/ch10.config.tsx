import {buildChapter, musicVolumeFor} from '../../../chapter/build';
import type {Word} from '../../../chapter/types';
import {BASE} from './paths';
import * as S from './scenes';
import meta from './voice.json';
import words from './voice.captions.json';
import silences from './voice.silences.json';

/**
 * Глава 10 «Крушение мифа о мегалодоне — энергетический расчёт» (сценарий «Тайны глубоководных гигантов», 24:00–27:00).
 * 5 анимационных сцен (нарисованы здесь, раскадровки в ocean-animations нет) + стоки ≈ 39 %:
 * зуб мегалодона из полиметаллической конкреции (IFREMER, CC BY 4.0; кадр 16:9 вырезан из вертикального фото —
 * файл «зуб-мегалодона-в-конкреции-16x9.jpg» делается из исходника поворотом по EXIF и обрезкой),
 * морской снег (видео NOAA), ИИ-реконструкции (мегалодон, зуб, кальмар, морской снег).
 * Не взяты: два фото зубов под CC BY-SA «без переработки» и стоп-кадр NOAA (дубль видео).
 * Музыка: «Unanswered Questions» (сдержанный ритм под расчёт) → «Clean Soul» (протяжная, с «настоящих гигантов»), обе Kevin MacLeod.
 */
const MUSIC_1 = musicVolumeFor(-16.2); // «Unanswered Questions»
const MUSIC_2 = musicVolumeFor(-28.6); // «Clean Soul»
const AI = 'AI-generated reconstruction (OpenAI ImageGen)';
const SNOW = 'морской-снег-в-толще-воды.mp4';
const SNOW_CREDIT = 'NOAA Ocean Exploration / UAF / Oceaneering, Public domain';
const MEG = 'ии-мегалодон-в-древнем-океане-реконструкция.jpg';

export const deepSeaGiantsCh10 = buildChapter({
	id: 'DeepSeaGiants-ch10',
	label: 'Глубоководные гиганты, глава 10',
	words: words as Word[],
	silences: silences as [number, number][],
	durationMs: meta.durationMs,
	base: BASE,
	leadS: 2.0,
	gaps: [
		['мегалодон', 500],
		['нет', 700, 1], // красный крест
		['сутки', 400],
		['лет', 600, 2],
	],
	plans: ({at}) => {
		const b = {
			myth: at('может') - 0.3,
			tooth: at('самым') - 0.3,
			sun: at('глубоководный') - 0.3,
			snow: at('морском') - 0.3,
			heat: at('мегалодон', 2) - 0.3,
			aiTooth: at('изотопы') - 0.2,
			heat2: at('частично') - 0.3,
			meg2: at('такие') - 0.3,
			fuel: at('съеденного') - 0.3,
			squid: at('настоящие') - 0.3,
			slow: at('обмен') - 0.3,
			end: at('тьма') - 0.3,
		};
		return [
			{start: 0, stock: {src: MEG, credit: AI, opts: {zoom: [1.0, 1.14], panX: 30, dim: 0}}},
			{
				start: b.myth,
				xIn: 15,
				scene: S.SceneMyth,
				anchors: [[b.myth, 0], [at('мечта'), 2.6], [at('15'), 3.6], [at('20'), 5.3], [at('вымирания'), 7.4], [at('желоба'), 10.4], [at('нет'), 11.8], [b.tooth, 13.6]],
			},
			{start: b.tooth, xIn: 12, stock: {src: 'зуб-мегалодона-в-конкреции-16x9.jpg', credit: 'Lucie Lautredou / IFREMER, CC BY 4.0 (cropped)', opts: {zoom: [1.0, 1.1], panX: -20, origin: 'center 40%'}}},
			{
				start: b.sun,
				xIn: 15,
				scene: S.SceneSunless,
				anchors: [[b.sun, 0], [at('солнца'), 2.4], [at('растений'), 4.4], [at('держится'), 7], [b.snow, 8.4]],
			},
			{start: b.snow, xIn: 15, stock: {src: SNOW, credit: SNOW_CREDIT, opts: {startFromSeconds: 1, zoom: [1.05, 1.15], panX: 0, dim: 0}}},
			{start: b.heat, xIn: 12, scene: S.SceneHeat, anchors: [[b.heat, 0], [b.aiTooth, 3.6]]},
			{start: b.aiTooth, xIn: 10, stock: {src: 'ии-ископаемый-зуб-мегалодона-крупным-планом.jpg', credit: AI, opts: {zoom: [1.04, 1.16], panX: 0}}},
			{
				start: b.heat2,
				xIn: 10,
				scene: S.SceneHeat,
				anchors: [
					[b.heat2, 4.2],
					[at('теплокровным'), 5.4],
					[at('7'), 7.5],
					[at('расчету'), 11.5],
					[at('100'), 13.7],
					[at('20', 2), 16.4],
					[at('белой'), 19.4],
					[b.meg2, 21.5],
				],
			},
			{start: b.meg2, xIn: 12, stock: {src: MEG, credit: AI, opts: {zoom: [1.3, 1.18], panX: -30, origin: '75% 45%', dim: 0.1}}},
			{
				start: b.fuel,
				xIn: 12,
				scene: S.SceneFuel,
				anchors: [[b.fuel, 0.3], [at('кита'), 1.3], [at('месяца'), 2.8], [at('два'), 4.6], [at('обесале'), 5.3], [at('голод'), 7.8], [b.squid, 10]],
			},
			{start: b.squid, xIn: 15, stock: {src: 'ии-кальмар-завис-в-темной-воде.jpg', credit: AI, opts: {zoom: [1.02, 1.14], panX: -30, dim: 0}}},
			{
				start: b.slow,
				xIn: 12,
				scene: S.SceneSlow,
				anchors: [[b.slow, 0], [at('гигантская'), 3.1], [at('аквариуме'), 4.6], [at('пяти'), 7.4], [b.end, 8.8]],
			},
			{start: b.end, xIn: 15, stock: {src: 'ии-морской-снег-в-луче-прожектора.jpg', credit: AI, opts: {zoom: [1.0, 1.12], panX: 0, dim: 0}}},
		];
	},
	extraSfx: ({at}) => [
		// Протяжная вторая музыка — с «настоящих гигантов глубин» (первая к этому моменту затухает).
		{src: `${BASE}/music/02 Clean Soul.mp3`, atMs: Math.round((at('настоящие') - 2.5) * 1000), volume: MUSIC_2},
	],
	sceneSfx: [],
	music: {src: `${BASE}/music/01 Unanswered Questions.mp3`, volume: MUSIC_1, boostInPauses: false, once: true},
	accents: [],
	stockTarget: 0.4,
});

export const CREDITS_DSG_CH10 = [
	'Megalodon tooth found inside a polymetallic nodule — Lucie Lautredou / IFREMER, Wikimedia Commons, CC BY 4.0 (rotated, cropped to 16:9)',
	'Marine snow in the water column — NOAA Ocean Exploration / UAF / Oceaneering (Seascape Alaska 2019), Public domain',
	'AI-generated reconstructions (megalodon, fossil tooth, squid in dark water, marine snow in a searchlight) — OpenAI ImageGen',
	'Music: «Unanswered Questions», «Clean Soul» — Kevin MacLeod (incompetech.com), CC BY 4.0',
	'Voice: Google Gemini TTS (Orus)',
	'Facts: Cooper et al. 2022, Science Advances (16 m, ~98 000 kcal/day, ~2 months on a whale); Griffiths et al. 2023, PNAS (≈7 °C above ambient water); Boessenecker et al. 2019, PeerJ (extinction ~3.6 Ma); Toba Aquarium giant isopod (no food 2009–2014)',
];
