import {buildChapter, musicVolumeFor} from '../../../chapter/build';
import type {Word} from '../../../chapter/types';
import {BASE} from './paths';
import * as S from './scenes';
import meta from './voice.json';
import words from './voice.captions.json';
import silences from './voice.silences.json';

/**
 * Глава 14 «Проклятие пластикового пакета» (сценарий «Тайны Тонга», 29:00–31:15).
 * 6 сцен по ТЗ ocean-animations (projects/tonga-trench/14_proklyatie-paketa) + стоки: ИИ-реконструкции (пакет под
 * поверхностью, ловушку поднимают на судно, волокна под микроскопом, плёнка с биообрастанием), фото мусора на дне
 * NOAA Ocean Exploration, видео USFWS (сети с Мидуэя) и Paul Foster (пластиковые бутылки на реке Вардар).
 * Не взяты: «пластиковые-бутылки-в-океане» (рисованный ролик с вшитыми англ. титрами и логотипами),
 * «уборка-морского-мусора-usfws» (мусорный контейнер на суше, крупные фигуры рабочих — не о глубине и океане).
 * Музыка: «Deep Noise» под исследование и микроскопию → на «Как лёгкий пластик оказывается на дне?» уходит в ноль,
 * «Rains Will Fall» — путь пластика с поверхности ко дну (по «Подбор и лицензия.txt»), обе Kevin MacLeod.
 */
const MUSIC_1 = musicVolumeFor(-17.9); // «Deep Noise»
const MUSIC_2 = musicVolumeFor(-21.5); // «Rains Will Fall»
const AI = 'AI-generated reconstruction (OpenAI ImageGen)';

export const tongaCh14 = buildChapter({
	id: 'Tonga-ch14',
	label: 'Тайны Тонга, глава 14',
	words: words as Word[],
	silences: silences as [number, number][],
	durationMs: meta.durationMs,
	base: BASE,
	leadS: 1.5,
	gaps: [],
	plans: ({at, atEnd}) => {
		const b = {
			drift: at('наш') - 0.3,
			s02: at('исследователи') - 0.3,
			ship: at('ловушки', 2) - 0.3,
			s03: at('под') - 0.3,
			fibers: at('частицы') - 0.3,
			share: at('они') - 0.3,
			s04: at('а', 2) - 0.3,
			seabed: at('люди') - 0.3,
			light: at('как') - 0.3,
			fouling: at('плавающий') - 0.3,
			s05: at('обросший') - 0.3,
			s06: at('а', 4) - 0.3,
			nets: at('а', 5) - 0.3,
			s06b: at('сползают') - 0.3,
			tail: atEnd('солнца') + 0.6,
		};
		return [
			// «Человек впервые заглянул на дно Бездны Горизонт только в 2019 году» — луч над дном, в него вплывает пакет.
			{start: 0, scene: S.Scene01, anchors: [[0, 0], [at('году') - 0.6, 11.4], [b.drift, 14.5]]},
			// «…но наш след оказался быстрее учёных»: пакет дрейфует под поверхностью океана.
			{start: b.drift, xIn: 12, stock: {src: 'ии-пластиковый-пакет-дрейфует-под-поверхностью.jpg', credit: AI, opts: {zoom: [1.04, 1.14], panX: -20, origin: '72% 45%', dim: 0}}},
			// «…опустили ловушки с приманкой… Кермадек» — ловушка опускается к дну, в трубки набиваются рачки, всплывает.
			{start: b.s02, xIn: 12, scene: S.Scene02, anchors: [[b.s02, 23], [at('опустили'), 23.4], [at('приманкой'), 27], [at('кермодек') - 0.6, 30], [b.ship, 33.6]]},
			// «Ловушки подняли наверх рачков-амфипод…» — ловушку поднимают на борт судна.
			{start: b.ship, xIn: 12, stock: {src: 'ии-донную-ловушку-поднимают-на-судно-реконструкция.jpg', credit: AI, opts: {zoom: [1.02, 1.12], panX: 0, origin: '50% 40%', dim: 0}}},
			// «Под микроскопом в их кишечнике…» — наводка на резкость на «кишечнике».
			{start: b.s03, xIn: 12, scene: S.Scene03, anchors: [[b.s03, 39.6], [at('кишечнике'), 42], [b.fibers, 44]]},
			// «…частицы пластика и синтетические волокна».
			{start: b.fibers, xIn: 12, stock: {src: 'ии-синтетические-волокна-под-микроскопом-реконструкция.jpg', credit: AI, opts: {zoom: [1.04, 1.16], panX: 16, origin: '35% 50%', dim: 0}}},
			// «Они были у 72 % рачков, а в Марианской впадине — у каждого»: волокна светятся, счётчик 72 % → 100 %.
			{start: b.share, xIn: 12, scene: S.Scene03, anchors: [[b.share, 46], [at('72') - 0.1, 49], [at('каждого') - 0.2, 51.4], [b.s04, 53]]},
			// «А в самой Марианской впадине… снял на дне обычный полиэтиленовый пакет, на глубине около 10 900 метров».
			{start: b.s04, xIn: 12, scene: S.Scene04, anchors: [[b.s04, 53], [at('снял') - 0.3, 56], [at('пакет'), 59.4], [at('10') - 0.3, 63], [b.seabed, 66.5]]},
			// «Люди побывали на таких глубинах считанные разы, а наш мусор опускается в желоба…» — мусор на глубоководном дне.
			{start: b.seabed, xIn: 12, stock: {src: 'мусор-на-морском-дне.jpg', credit: 'Image courtesy of NOAA Ocean Exploration, 2019 Southeastern U.S. Deep-sea Exploration', opts: {zoom: [1.02, 1.14], panX: 0, origin: '55% 65%', dim: 0}}},
			// «Как лёгкий пластик оказывается на дне?» — горы лёгких пластиковых бутылок у реки.
			{start: b.light, xIn: 12, stock: {src: 'вылов-пластиковых-бутылок-в-реке-вардар.mp4', credit: 'Paul Foster / Wikimedia Commons, CC BY 3.0', opts: {startFromSeconds: 40.5, zoom: [1.12, 1.2], panX: 0, origin: '50% 85%', dim: 0}}},
			// «Плавающий мусор облепляют бактерии и водоросли… биообрастанием».
			{start: b.fouling, xIn: 12, stock: {src: 'ии-пластиковая-пленка-с-биообрастанием-реконструкция.jpg', credit: AI, opts: {zoom: [1.02, 1.16], panX: -24, origin: '45% 40%', dim: 0}}},
			// «Обросший пакет тяжелеет и тонет».
			{start: b.s05, xIn: 12, scene: S.Scene05, anchors: [[b.s05, 88], [at('тонет') - 0.3, 92], [b.s06, 96.5]]},
			// «А сами желоба работают как воронки. Ил, остатки организмов…» — стрелки-воронка, частицы стекают в желоб.
			{start: b.s06, xIn: 12, scene: S.Scene06, anchors: [[b.s06, 100.5], [at('воронки') - 0.3, 103], [at('илл') - 0.3, 109], [b.nets, 111]]},
			// «…а вместе с ними и наш синтетический мусор» — синтетические сети, выловленные из океана (Мидуэй).
			{start: b.nets, xIn: 12, stock: {src: 'морской-мусор-на-атолле-мидуэй.mp4', credit: 'H. Richards / U.S. Fish and Wildlife Service, public domain', opts: {startFromSeconds: 2, zoom: [1.06, 1.14], panX: 0, origin: '50% 55%', dim: 0}}},
			// «…сползают по крутым склонам на самое дно. Прямо в пасти существ…» — к амфиподам на дне; хвост — нырок в желоб.
			{start: b.s06b, xIn: 12, scene: S.Scene06, anchors: [[b.s06b, 111], [at('пасти') - 0.3, 116], [b.tail, 127], [b.tail + 6.6, 135]]},
		];
	},
	extraSfx: ({at}) => [
		// Смена музыки на «Как лёгкий пластик…»: первый трек уходит в ноль, второй набирает громкость с нуля.
		{src: `${BASE}/music/02 Rains Will Fall.mp3`, atMs: Math.round((at('как') - 0.4) * 1000), startFromSeconds: 4, volume: MUSIC_2, crossfadeMusic: 2, fadeInSeconds: 4},
	],
	sceneSfx: [],
	music: {src: `${BASE}/music/01 Deep Noise.mp3`, volume: MUSIC_1, boostInPauses: false, once: true, startFromSeconds: 4},
	accents: [],
	stockTarget: 0.4,
	tailS: 5, // камера ныряет в желоб к амфиподам под музыку → глава 15
});

export const CREDITS_TONGA_CH14 = [
	'Plastic bottles on the Vardar river, Skopje (video) — Paul Foster, Wikimedia Commons, CC BY 3.0',
	'Derelict fishing nets removed on Midway Atoll (video) — H. Richards / U.S. Fish and Wildlife Service, public domain',
	'Debris on the deep seafloor (photo) — Image courtesy of NOAA Ocean Exploration, 2019 Southeastern U.S. Deep-sea Exploration',
	'AI-generated reconstructions (plastic bag under the surface, trap hauled aboard, synthetic fibres under a microscope, biofouled plastic film) — OpenAI ImageGen',
	'Animations — Ocean Animations (projects/tonga-trench, chapter 14)',
	'Music: «Deep Noise», «Rains Will Fall» — Kevin MacLeod (incompetech.com), CC BY 4.0',
	'Voice: Google Gemini TTS (Orus)',
	'Facts: first crewed dive to Horizon Deep — V. Vescovo, Five Deeps Expedition, June 2019; microplastics and synthetic particles in hadal amphipods from six Pacific trenches (Japan, Izu-Bonin, Mariana, Kermadec, New Hebrides, Peru-Chile; Tonga not sampled), 7 000–10 890 m, 72 % of individuals overall (65 of 90), every individual in the Mariana Trench (Jamieson et al. 2019, Royal Society Open Science 6: 180667); plastic bag at 10 898 m in the Mariana Trench filmed by ROV Kaiko in 1998 (Chiba et al. 2018, Marine Policy 96: 204–212, JAMSTEC Deep-sea Debris Database); biofouling makes floating plastic sink (Kooi et al. 2017, Environmental Science & Technology 51: 7963–7971); V-shaped trenches funnel sediment and organic matter to the axis (Glud et al. 2013, Nature Geoscience 6: 284–288)',
];
