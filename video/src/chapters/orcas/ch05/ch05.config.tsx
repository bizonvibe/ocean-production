import {buildChapter, musicVolumeFor} from '../../../chapter/build';
import type {Word} from '../../../chapter/types';
import {BASE} from './paths';
import * as S from './scenes';
import meta from './voice.json';
import words from './voice.captions.json';
import silences from './voice.silences.json';

/**
 * Глава 5 «Акустический пришелец: сонар, лёгкие и ошибка 1972 года» (сценарий «Загадка косаток», 10:00–12:30).
 * 6 сцен ТЗ (сцена 3 — двумя планами разной крупности) + 7 стоковых планов ≈ 40 %: видео Fair Projects (пловец среди
 * косаток, CC BY 3.0, два фрагмента), схема эхолокации Uko Gorter (PD), дайвер NOAA (PD), три ИИ-реконструкции.
 * Не взяты: фото плавника у Вэрёй (CC BY-SA «без переработки»), схема лёгких (англ. подписи по всему кадру).
 * WhisperX: «санаркосатки», «обалоны», «побружаются», «к речме раза ногу» — якоря по распознанному.
 */
const MUSIC = musicVolumeFor(-18.2); // «Spacial Harvest»
const AI = 'AI-generated reconstruction (OpenAI ImageGen)';
const SWIM = 'Fair Projects / Wikimedia Commons, CC BY 3.0';
const SWIM_SRC = 'косатки-и-пловец-новая-зеландия.mp4';

export const orcasCh05 = buildChapter({
	id: 'Orcas-ch05',
	label: 'Косатки, глава 5',
	words: words as Word[],
	silences: silences as [number, number][],
	durationMs: meta.durationMs,
	base: BASE,
	leadS: 1.0,
	gaps: [
		['воде', 600],
		['карту', 800],
		['пузыря', 800],
		['странно', 500],
		['пришелец', 800],
		['конусы', 4000], // музыкальная пауза: переход в мутную воду 1972 года
		['уплыла', 800],
	],
	plans: ({at, atEnd}) => {
		const b = {
			s01: at('с', 2) - 0.9,
			gorter: at('формируя') - 0.2,
			s02: at('касатка', 2) - 0.3,
			swim1: atEnd('пузыря') + 0.3,
			s03: at('у') - 0.2,
			s03b: at('иная') - 0.2,
			diver: at('для') - 0.2,
			herring: at('норвегии') - 0.3,
			s04: at('гиганты') - 0.2,
			surfer: at('конусы') + 1.7,
			s05: at('1972') - 0.2,
			s06: at('ту') - 0.2,
			swim2: at('запрет') - 0.3,
		};
		return [
			{start: 0, stock: {src: 'ии-голова-и-нижняя-челюсть-косатки-под-водой.jpg', credit: AI, opts: {zoom: [1.0, 1.12], panX: 20, dim: 0}}},
			{
				start: b.s01,
				xIn: 12,
				scene: S.Scene01,
				anchors: [[b.s01, 3.0], [at('эхолокации'), 4], [at('возвращаются'), 7], [at('нижнюю'), 9], [b.gorter, 13]],
			},
			{start: b.gorter, xIn: 12, stock: {src: 'косатка-эхолокация-схема.jpg', credit: 'Uko Gorter / Wikimedia Commons, Public domain', opts: {zoom: [1.0, 1.08], panX: 0, dim: 0}}},
			{start: b.s02, xIn: 12, scene: S.Scene02, anchors: [[b.s02, 25.8], [at('сотни'), 27], [at('другого'), 29.4], [b.swim1, 33]]},
			{start: b.swim1, xIn: 15, stock: {src: SWIM_SRC, credit: SWIM, opts: {startFromSeconds: 33, zoom: [1.02, 1.1], panX: 0}}},
			{start: b.s03, xIn: 12, scene: S.Scene03, anchors: [[b.s03, 46], [at('два'), 52], [at('лёгкие'), 53.6], [b.s03b, 54.4]]},
			{
				start: b.s03b,
				xIn: 0,
				scene: S.Scene03,
				anchors: [[b.s03b, 54.4], [at('плотность'), 54.8], [at('обалоны'), 56.4], [at('гидрокостюм'), 57.4], [at('хаотичное'), 58.2], [b.diver, 61]],
			},
			{start: b.diver, xIn: 12, stock: {src: 'дайвер-акваланг-самоа.jpg', credit: 'Joao Garriques / NOAA Fisheries, Public domain', opts: {zoom: [1.02, 1.12], panX: -24}}},
			{start: b.herring, xIn: 15, stock: {src: 'ии-косатки-и-плотный-косяк-сельди-во-фьорде.jpg', credit: AI, opts: {zoom: [1.12, 1.02], panX: 0, dim: 0}}},
			{
				start: b.s04,
				xIn: 12,
				scene: S.Scene04,
				anchors: [[b.s04, 86.4], [at('сканируют'), 87], [at('огибают'), 90.6], [at('дорожные'), 91], [b.surfer, 94]],
			},
			{start: b.surfer, xIn: 20, stock: {src: 'ии-серфер-на-доске-в-мутной-воде.jpg', credit: AI, opts: {zoom: [1.02, 1.1], panX: 20}}},
			{start: b.s05, xIn: 15, scene: S.Scene05, anchors: [[b.s05, 116.4], [at('мутной', 2), 118], [at('схватила'), 121.6], [b.s06, 124.5]]},
			{start: b.s06, xIn: 9, scene: S.Scene06, anchors: [[b.s06, 132.6], [at('ощутили'), 133.4], [at('разжала'), 138], [at('уплыла'), 138.6], [b.swim2, 143.4]]},
			{start: b.swim2, xIn: 15, stock: {src: SWIM_SRC, credit: SWIM, opts: {startFromSeconds: 50, zoom: [1.02, 1.08], panX: -20}}},
		];
	},
	sceneSfx: S.SCENE_SFX,
	music: {src: `${BASE}/music/Spacial Harvest.mp3`, volume: MUSIC, boostInPauses: true, boostVolume: MUSIC * 1.6, once: true},
	accents: [],
	stockTarget: 0.4,
});

export const CREDITS_ORCAS_CH05 = [
	'Woman swims with killer whales in the wild (fragments) — Fair Projects, Wikimedia Commons, CC BY 3.0',
	'Killer whale echolocation (diagram) — Uko Gorter, Wikimedia Commons, Public domain',
	'NOAA diver, American Samoa 2023 — Joao Garriques, NOAA Fisheries / NOAA OMAO, Public domain',
	'AI-generated reconstructions (orca head and lower jaw, orcas and herring ball in a fjord, surfer in murky water) — OpenAI ImageGen',
	'Music: «Spacial Harvest» — Kevin MacLeod (incompetech.com), CC BY 4.0',
	'Voice: Google Gemini TTS (Orus)',
];
