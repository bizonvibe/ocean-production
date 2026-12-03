import {buildChapter, musicVolumeFor} from '../../../chapter/build';
import type {Word} from '../../../chapter/types';
import {BASE} from './paths';
import * as S from './scenes';
import meta from './voice.json';
import words from './voice.captions.json';
import silences from './voice.silences.json';

/**
 * Глава 11 «Ходячее желе — тонганский слизень» (сценарий «Тайны Тонга», 22:15–24:30).
 * 7 сцен по ТЗ ocean-animations (projects/tonga-trench/11_tonganskiy-sliznyak) + стоки:
 * живая рыба-слизень (NOAA, Seascape Alaska, 1 365 м — три разных момента без вшитой подписи и заставки),
 * бокоплавы Hirondellea gigas у ловушки на дне Бездны Челленджера (PLOS ONE, CC BY 2.5; из папки стоков главы 12,
 * взят отрывок 30–42 с, перекодирован в mp4 `амфиподы-hirondellea-gigas-бездна-челленджера-30s.mp4`,
 * таймкод аппарата обрезан кадрированием), угорь-бекорыл уходит ко дну (NOAA, Deep Connections 2019),
 * ИИ-реконструкции слизня (в луче прожектора, глаз, полупрозрачные плавники, над илистым дном).
 * Не взяты: «панцирный морской петух» (покрыт костными пластинами — противоположность слизню, путает зрителя),
 * «угорь-немихт на глубине» (900 м, почти пустой синий кадр, не о чём в тексте), фото «рыба-слизень у дна»
 * (тот же сюжет, что и видео — взято видео).
 * Текст исправлен по фактам: рыб на дне Бездны Горизонт нет (там бокоплавы и голотурии), слизни — на склонах,
 * в Кермадеке до ≈ 7,5 км; вода «почти» несжимаема; скелет частично окостеневший; запах — триметиламин.
 * Музыка: «Almost New» под встречу со слизнем → «Clean Soul» входит под молекулярную защиту ТМАО
 * (по «Подбор и лицензия.txt» вторая тема — «под хрящ и ТМАО»; «Almost New» в файле длится 70 с, поэтому смена —
 * на «разрушения», в начале сцены ТМАО), обе Kevin MacLeod.
 */
const MUSIC_1 = musicVolumeFor(-23.5); // «Almost New»
const MUSIC_2 = musicVolumeFor(-29.5); // «Clean Soul»
const AI = 'AI-generated reconstruction (OpenAI ImageGen)';
const SNAIL = 'рыба-слизень-денсон-1365-метров.mp4';
const SNAIL_CR = 'NOAA Ocean Exploration, Seascape Alaska 2023';

export const tongaCh11 = buildChapter({
	id: 'Tonga-ch11',
	label: 'Тайны Тонга, глава 11',
	words: words as Word[],
	silences: silences as [number, number][],
	durationMs: meta.durationMs,
	base: BASE,
	leadS: 1.5,
	gaps: [
		['слизней', 500],
		['километров', 400],
		['мгновенно', 500],
	],
	plans: ({at, atEnd}) => {
		const b = {
			real: at('глубоководных') - 0.3,
			empty: at('правда') - 0.3,
			amph: at('там') - 0.3,
			slope: at('слизней', 2) - 0.3,
			lander: at('желобе') - 0.3,
			s02: at('называть') - 0.3,
			eye: at('чешуи') - 0.3,
			s03: at('у') - 0.3,
			s04: at('его') - 0.3,
			gel: at('под') - 0.3,
			s04b: at('насыщенный') - 0.3,
			water: at('слизень', 1) - 0.3,
			s05: at('а', 2) - 0.3,
			eel: at('чем') - 0.3,
			s05b: at('но') - 0.3,
			s06: at('к') - 0.3,
			s07: at('и', 5) - 0.3,
			own: at('каждая') - 0.3,
			tail: atEnd('слизня', 2) + 0.8,
		};
		return [
			// Луч прожектора ищет по тёмному дну; на «встретили» в свет вплывает слизень.
			{start: 0, scene: S.Scene01, anchors: [[0, 0], [at('встретили'), 9.6], [at('обитателей'), 15], [b.real, 16.5]]},
			// «…глубоководных рыб-слизней»: настоящая рыба-слизень у камней.
			{start: b.real, xIn: 10, stock: {src: SNAIL, credit: SNAIL_CR, opts: {startFromSeconds: 6.0, zoom: [1.04, 1.12], panX: -20, origin: '60% 50%', dim: 0}}},
			// «…на самом дне Бездны Горизонт… рыб нет»: тот же луч, пустое дно.
			{start: b.empty, xIn: 12, scene: S.Scene01Empty, anchors: [[b.empty, 0], [b.amph, 8]]},
			// «…там хозяйничают рачки-амфиподы»: настоящие бокоплавы на дне Бездны Челленджера (10 898 м).
			{start: b.amph, xIn: 10, stock: {src: 'амфиподы-hirondellea-gigas-бездна-челленджера-30s.mp4', credit: 'Kobayashi et al., PLOS ONE 2012 (CC BY 2.5)', opts: {startFromSeconds: 1.0, zoom: [1.14, 1.2], panX: 20, origin: '50% 45%', dim: 0}}},
			// «Слизни держатся выше, на склонах желоба»: рыба над каменистым склоном.
			{start: b.slope, xIn: 10, stock: {src: SNAIL, credit: SNAIL_CR, opts: {startFromSeconds: 17.8, zoom: [1.02, 1.1], panX: 20, origin: '60% 40%', dim: 0}}},
			// «…камеры снимали их»: слизень в луче прожектора посадочного аппарата.
			{start: b.lander, xIn: 10, stock: {src: 'ии-рыба-слизень-в-луче-прожектора-реконструкция.jpg', credit: AI, opts: {zoom: [1.02, 1.14], panX: -20, origin: '40% 55%', dim: 0}}},
			{start: b.s02, xIn: 12, scene: S.Scene02, anchors: [[b.s02, 21], [at('неловко'), 24], [at('кусок'), 29], [b.eye, 33]]},
			// «…без чешуи и без жёстких костей»: гладкая кожа без чешуи крупно.
			{start: b.eye, xIn: 10, stock: {src: 'ии-глаз-рыбы-слизня-макросъемка-реконструкция.jpg', credit: AI, opts: {zoom: [1.04, 1.16], panX: -30, origin: '50% 45%', dim: 0}}},
			{start: b.s03, xIn: 12, scene: S.Scene03, anchors: [[b.s03, 41], [at('пузыря'), 43], [at('жалобом'), 46.85], [atEnd('мгновенно'), 48.3], [b.s04, 49.6]]},
			{start: b.s04, xIn: 12, scene: S.Scene04, anchors: [[b.s04, 53.5], [at('скелет'), 55], [b.gel, 58]]},
			// «…под кожей лежит толстый слой студенистой ткани»: полупрозрачное студенистое тело.
			{start: b.gel, xIn: 10, stock: {src: 'ии-полупрозрачные-плавники-рыбы-слизня-реконструкция.jpg', credit: AI, opts: {zoom: [1.02, 1.12], panX: 20, origin: '40% 50%', dim: 0}}},
			{start: b.s04b, xIn: 12, scene: S.Scene04, anchors: [[b.s04b, 59.6], [at('насыщенный'), 60], [at('невозможно'), 65], [b.water, 68]]},
			// «Слизень не боится давления…»: живая рыба-слизень спокойно парит над дном.
			{start: b.water, xIn: 10, stock: {src: SNAIL, credit: SNAIL_CR, opts: {startFromSeconds: 28.4, zoom: [1.04, 1.12], panX: -20, origin: '50% 50%', dim: 0}}},
			{start: b.s05, xIn: 12, scene: S.Scene05, anchors: [[b.s05, 83], [at('тмао'), 88], [at('сменаться'), 93], [b.eel, 94.5]]},
			// «Чем глубже живёт рыба…»: глубоководная рыба уходит ко дну.
			{start: b.eel, xIn: 10, stock: {src: 'донный-угорь-с-рыбой.mp4', credit: 'NOAA Ocean Exploration, Deep Connections 2019', opts: {startFromSeconds: 6.0, zoom: [1.04, 1.12], panX: 20, origin: '60% 50%', dim: 0}}},
			{start: b.s05b, xIn: 12, scene: S.Scene05, anchors: [[b.s05b, 94.6], [at('защиты'), 96], [at('предел'), 99.7], [at('лишним'), 100.6], [b.s06, 102]]},
			{start: b.s06, xIn: 12, scene: S.Scene06, anchors: [[b.s06, 101], [at('запах'), 106.4], [at('бактерии'), 111.8], [b.s07, 117]]},
			{start: b.s07, xIn: 12, scene: S.Scene07, anchors: [[b.s07, 116.6], [at('жилобакермадек'), 117.2], [at('марианский'), 119], [at('разделяют'), 119.8], [b.own, 123]]},
			// «…каждая бездна вырастила свою собственную рыбу-слизня»: живой слизень смотрит в камеру.
			{start: b.own, xIn: 10, stock: {src: SNAIL, credit: SNAIL_CR, opts: {startFromSeconds: 10.6, zoom: [1.04, 1.1], panX: 0, origin: '35% 55%', dim: 0}}},
			// План под музыку: слизень над илистым дном уходит в темноту → глава 12.
			{start: b.tail, xIn: 20, stock: {src: 'ии-рыба-слизень-над-илистым-дном-реконструкция.jpg', credit: AI, opts: {zoom: [1.0, 1.12], panX: -30, origin: '35% 50%', dim: 0}}},
		];
	},
	extraSfx: ({at}) => [
		// «Clean Soul» входит под молекулярную защиту ТМАО; первая тема к этому моменту уходит в ноль.
		{src: `${BASE}/music/02 Clean Soul.mp3`, atMs: Math.round(at('разрушения') * 1000), startFromSeconds: 4, volume: MUSIC_2, crossfadeMusic: 2, fadeInSeconds: 3},
	],
	sceneSfx: [],
	music: {src: `${BASE}/music/01 Almost New.mp3`, volume: MUSIC_1, boostInPauses: false, once: true, startFromSeconds: 4},
	accents: [],
	stockTarget: 0.4,
	tailS: 6, // слизень над илистым дном под музыку
});

export const CREDITS_TONGA_CH11 = [
	'Snailfish (family Liparidae) at Denson Seamount, 1 365 m (video) — NOAA Ocean Exploration, Seascape Alaska 2023, public domain',
	'Amphipods Hirondellea gigas at a baited trap, Challenger Deep, 10 898 m (video excerpt, cropped) — Kobayashi H., Hatada Y., Tsubouchi T., Nagahama T., Takami H., PLOS ONE 7(8): e42727 (2012), Movie S1, CC BY 2.5',
	'Cutthroat eel (video) — NOAA Ocean Exploration, Deep Connections 2019, public domain',
	'AI-generated reconstructions (snailfish in a lander spotlight, snailfish eye macro, translucent snailfish fins, snailfish over a muddy bottom) — OpenAI ImageGen',
	'Animations — Ocean Animations (projects/tonga-trench, chapter 11)',
	'Music: «Almost New», «Clean Soul» — Kevin MacLeod (incompetech.com), CC BY 4.0',
	'Voice: Google Gemini TTS (Orus)',
	'Facts: no fish below ≈ 8 200–8 400 m, TMAO rises with depth and limits fish (Yancey P. H. et al., PNAS 111: 4461, 2014); deepest fish filmed — juvenile snailfish at 8 336 m, Izu-Ogasawara Trench, 2022 (Jamieson A. et al., Minderoo-UWA Deep Sea Research Centre, 2023); Notoliparis kermadecensis, Kermadec Trench, ≈ 6 500–7 560 m (Linley T. D. et al., Deep-Sea Res. I, 2016; Jamieson et al. 2009); Pseudoliparis swirei, Mariana Trench (Gerringer M. E. et al., Zootaxa 4358, 2017); snailfishes lack a swim bladder, gelatinous subdermal tissue (Gerringer M. E. et al., R. Soc. Open Sci. 4: 171063, 2017), incompletely ossified skeleton (Wang K. et al., Nat. Ecol. Evol. 3: 823, 2019); hadal bottom fauna — amphipods and holothurians (Jamieson A., The Hadal Zone, 2015); fishy odour — trimethylamine from bacterial reduction of TMAO',
];
