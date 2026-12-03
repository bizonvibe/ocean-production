import {buildChapter, musicVolumeFor} from '../../../chapter/build';
import type {Word} from '../../../chapter/types';
import {BASE} from './paths';
import * as S from './scenes';
import meta from './voice.json';
import words from './voice.captions.json';
import silences from './voice.silences.json';

/**
 * Глава 13 «Пир на дне Ада — падение кита» (сценарий «Тайны Тонга», 26:45–29:00).
 * 7 сцен по ТЗ ocean-animations (projects/tonga-trench/13_padenie-kita) + стоки: горбатый кит у поверхности (NOAA),
 * настоящее «падение кита» с осьминогами (Монтерей, NOAA Sanctuaries), угри у приманки на абиссальной равнине (DeepCCZ),
 * ИИ-реконструкции (туша уходит во тьму, амфиподы на кости, голый скелет, жизнь на старых костях).
 * Не взяты: «краб-и-рыба-кормление» (зелёный мелководный склон, в конце — титры NOAA; не про тушу кита),
 * «угорь-атакует-миксину» (ночная зелёная съёмка с титрами и логотипом, конструкция ловушки в кадре).
 * Падение кита в желоб подано как сценарий: на дне желобов его ещё никто не наблюдал.
 * Музыка: «The Pyre» под падение туши → на «Тысячи амфипод…» уходит в ноль, «Interloper» входит с нуля
 * (по «Подбор и лицензия.txt»), обе Kevin MacLeod.
 */
const MUSIC_1 = musicVolumeFor(-16.1); // «The Pyre»
const MUSIC_2 = musicVolumeFor(-21.5); // «Interloper»
const AI = 'AI-generated reconstruction (OpenAI ImageGen)';

export const tongaCh13 = buildChapter({
	id: 'Tonga-ch13',
	label: 'Тайны Тонга, глава 13',
	words: words as Word[],
	silences: silences as [number, number][],
	durationMs: meta.durationMs,
	base: BASE,
	leadS: 1.5,
	gaps: [],
	plans: ({at, atEnd}) => {
		const b = {
			whale: at('представим') - 0.3,
			s02: at('например') - 0.3,
			s03: at('ученые') - 0.3,
			found: at('глубине') - 0.3,
			never: at('а', 2) - 0.3,
			s04: at('для') - 0.3,
			s05: at('тысячи') - 0.3,
			bait: at('приманки') - 0.3,
			bone: at('небольшую') - 0.3,
			s06: at('от') - 0.3,
			skel: at('голый') - 0.3,
			life: at('кости') - 0.3,
			s07: at('один') - 0.3,
			tail: atEnd('десятилетиями') + 0.6,
		};
		return [
			{start: 0, scene: S.Scene01, anchors: [[0, 1], [at('титан'), 10], [b.whale, 15]]},
			// «…на поверхности умирает огромный кит»: огромный кит у поверхности (подпись разрешения NOAA срезана).
			{start: b.whale, xIn: 12, stock: {src: 'горбатый-кит-движение-хвоста.mp4', credit: 'NOAA Sanctuaries / Wikimedia Commons, CC BY 3.0', opts: {startFromSeconds: 14, zoom: [1.14, 1.22], origin: '45% 30%', panX: 0, dim: 0}}},
			{start: b.s02, xIn: 12, scene: S.Scene02, anchors: [[b.s02, 16.5], [at('40'), 18], [at('150'), 22], [at('сквозь'), 27], [at('лечь'), 33.5], [at('дно', 2), 37], [b.s03, 40]]},
			{start: b.s03, xIn: 12, scene: S.Scene03, anchors: [[b.s03, 44], [at('падением'), 49], [b.found, 56]]},
			// «…туши китов находили и изучали не раз»: настоящее падение кита (≈ 3 200 м, Монтерей) с осьминогами.
			{start: b.found, xIn: 12, stock: {src: 'китовый-падеж-осьминоги.jpg', credit: 'NOAA Monterey Bay National Marine Sanctuary / Wikimedia Commons, CC BY 2.0', opts: {zoom: [1.02, 1.14], panX: 20, origin: '62% 45%', dim: 0}}},
			// «…на дне желобов падение кита пока никто не видел. Но если туша всё же достигнет дна…» — реконструкция.
			{start: b.never, xIn: 12, stock: {src: 'ии-туша-кита-опускается-сквозь-темную-воду-реконструкция.jpg', credit: AI, opts: {zoom: [1.0, 1.16], panX: 0, origin: '40% 70%', dim: 0}}},
			{start: b.s04, xIn: 12, scene: S.Scene04, anchors: [[b.s04, 62], [at('миллиарда'), 66], [b.s05, 73]]},
			{start: b.s05, xIn: 12, scene: S.Scene05, anchors: [[b.s05, 76], [at('запах'), 80], [b.bait, 84]]},
			// «К приманке, опущенной на дно…, они собираются уже за считанные минуты»: падальщики у приманки (абиссаль, 4 км).
			{start: b.bait, xIn: 12, stock: {src: 'скопление-угрей-в-абиссали.mp4', credit: 'Astrid Leitner & Jeff Drazen, University of Hawaii (DeepCCZ) / NOAA Ocean Exploration', opts: {startFromSeconds: 2, zoom: [1.06, 1.16], panX: 0, origin: '52% 55%', dim: 0}}},
			{start: b.bone, xIn: 12, stock: {src: 'ии-амфиподы-у-китовой-кости-реконструкция.jpg', credit: AI, opts: {zoom: [1.02, 1.14], panX: -20, origin: '70% 40%', dim: 0}}},
			{start: b.s06, xIn: 12, scene: S.Scene06, anchors: [[b.s06, 93], [at('мяса'), 95], [at('месяцами'), 102], [b.skel, 112.5]]},
			{start: b.skel, xIn: 12, stock: {src: 'ии-китовый-скелет-на-дне-реконструкция.jpg', credit: AI, opts: {zoom: [1.02, 1.12], panX: 0, origin: '60% 55%', dim: 0}}},
			// «Кости медленно разлагают бактерии. Вокруг них селится мелкая живность».
			{start: b.life, xIn: 12, stock: {src: 'ии-донные-организмы-на-старых-китовых-костях-реконструкция.jpg', credit: AI, opts: {zoom: [1.02, 1.14], panX: 16, origin: '45% 60%', dim: 0}}},
			{start: b.s07, xIn: 12, scene: S.Scene07, anchors: [[b.s07, 115], [at('десятилетиями'), 121], [b.tail, 127], [b.tail + 5, 134]]},
		];
	},
	extraSfx: ({at}) => [
		// «Вторую тему ввести на появлении амфипод»: первая уходит в ноль, вторая набирает громкость с нуля.
		{src: `${BASE}/music/02 Interloper.mp3`, atMs: Math.round((at('тысячи') - 0.4) * 1000), startFromSeconds: 4, volume: MUSIC_2, crossfadeMusic: 2, fadeInSeconds: 4},
	],
	sceneSfx: [],
	music: {src: `${BASE}/music/01 The Pyre.mp3`, volume: MUSIC_1, boostInPauses: false, once: true, startFromSeconds: 4},
	accents: [],
	stockTarget: 0.4,
	tailS: 5, // камера поднимается от скелета в темноту под музыку → глава 14
});

export const CREDITS_TONGA_CH13 = [
	'Humpback whale tail sailing (video, cropped) — NOAA Sanctuaries, Wikimedia Commons, CC BY 3.0 (https://commons.wikimedia.org/wiki/File:Humpback_whale_Tail_Sailing_behaviour.webm)',
	'Whale fall with octopuses, Monterey Bay (photo) — NOAA Monterey Bay National Marine Sanctuary, Wikimedia Commons, CC BY 2.0 (https://commons.wikimedia.org/wiki/File:MBNMS_Whale_Fall_Octopuses_(49050941487).jpg)',
	'Eels aggregating at bait, abyssal plain (video) — Deep Sea Fish Ecology Lab, Astrid Leitner & Jeff Drazen, SOEST University of Hawaii at Manoa, DeepCCZ expedition, NOAA Ocean Exploration, public domain',
	'AI-generated reconstructions (whale carcass sinking, amphipods on whale bone, whale skeleton on the seafloor, life on old whale bones) — OpenAI ImageGen',
	'Animations — Ocean Animations (projects/tonga-trench, chapter 13)',
	'Music: «The Pyre», «Interloper» — Kevin MacLeod (incompetech.com), CC BY 4.0',
	'Voice: Google Gemini TTS (Orus)',
	'Facts: whale falls studied from ≈ 150 m to ≈ 4 000 m, succession stages — mobile scavengers (months to ≈ 2 years for large whales), enrichment opportunists, sulphophilic stage on bones for decades (Smith & Baco 2003, Oceanogr. Mar. Biol. Annu. Rev.; Smith, Glover, Treude, Higgs & Amon 2015, Annu. Rev. Mar. Sci. 7:571–596); no natural whale fall yet observed in hadal trenches; hadal amphipods swarm baited landers within minutes to hours and strip small baits in hours (Jamieson et al., HADEEP / Kermadec & Tonga lander studies; Jamieson 2015 «The Hadal Zone»); whale masses — sperm whale males up to ≈ 45–57 t, blue whale up to ≈ 150 t (NOAA Fisheries species pages)',
];
