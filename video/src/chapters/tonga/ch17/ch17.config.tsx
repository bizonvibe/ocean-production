import {buildChapter, musicVolumeFor} from '../../../chapter/build';
import type {Word} from '../../../chapter/types';
import {BASE} from './paths';
import * as S from './scenes';
import meta from './voice.json';
import words from './voice.captions.json';
import silences from './voice.silences.json';

/**
 * Глава 17 «Геологическая зона войны» (сценарий «Тайны Тонга», 35:45–38:00).
 * 8 сцен по ТЗ ocean-animations (projects/tonga-trench/17_geologicheskaya-voyna) + стоки NOAA Ocean Exploration:
 * ровное песчаное дно у гряды базальтов, валуны под толстым слоем ила (Аляска), обломки подводного оползня,
 * спутниковые кадры пеплового облака Хунга-Тонга (GOES, из стоков главы 06), ИИ-реконструкции (крутой скальный склон,
 * турбидитный поток, кабель связи на склоне).
 * Не взяты: «карбонатные-скалы-облет» (просачивания Каскадии, осьминог в первом плане — не про желоб),
 * «отложения-подводного-оползня.jpg» (тот же оползень, что и видео), «ии-свежий-каменный-осыпной-конус» (текст
 * исправлен: свежих обвалов Весково не видел).
 * Музыка: «Lightless Dawn» под дно желоба → на «Здесь постоянно трясёт…» (начало турбидитного потока) уходит в ноль,
 * «The Escalation» входит с нуля (по «Подбор и лицензия.txt»), обе Kevin MacLeod.
 */
const MUSIC_1 = musicVolumeFor(-27.5); // «Lightless Dawn»
const MUSIC_2 = musicVolumeFor(-27.3); // «The Escalation»
const AI = 'AI-generated reconstruction (OpenAI ImageGen)';
const NOAA = 'NOAA Ocean Exploration';
const CIRA = 'GOES imagery: CSU/CIRA & NOAA';
const CH06 = 'projects/tonga/ch06/stock';

export const tongaCh17 = buildChapter({
	id: 'Tonga-ch17',
	label: 'Тайны Тонга, глава 17',
	words: words as Word[],
	silences: silences as [number, number][],
	durationMs: meta.durationMs,
	base: BASE,
	leadS: 1.5,
	gaps: [],
	plans: ({at, atEnd}) => {
		const b = {
			s02: at('марианской') - 0.3,
			s01: at('но') - 0.3,
			steep: at('склоны') - 0.3,
			boulders: at('когда') - 0.3,
			s03: at('сам') - 0.3,
			s04: at('если') - 0.3,
			s05: at('желобе') - 0.4,
			s06: at('здесь') - 0.3,
			flow: at('подводные') - 0.3,
			canada: at('1929') - 0.6,
			s06b: at('мчался') - 0.3,
			goes: at('после') - 0.3,
			s06c: at('подводный') - 0.3,
			s07: at('оборвал') - 1.2,
			cable: at('тонга', 2) - 0.3,
			s07b: at('такие') - 0.3,
			s08: at('желоб', 2) - 0.3,
			tail: atEnd('планете') + 0.6,
		};
		return [
			// «Дно Бездны Горизонт сначала встретило Весково ровной песчаной равниной»: ровное песчаное дно (наезд вправо, гряда базальтов слева за кадром).
			{start: 0, stock: {src: 'подушечные-базальты-на-дне-атлантики.mp4', credit: NOAA, opts: {startFromSeconds: 26, playbackRate: 0.8, zoom: [1.45, 1.55], origin: '96% 85%', panX: 0, dim: 0}}},
			// «…почти как в Марианской впадине. Марианское дно — плоская, умиротворённая пустыня из мягкого ила».
			{start: b.s02, xIn: 12, scene: S.Scene02, anchors: [[b.s02, 12.5], [at('пустыня'), 18], [b.s01, 25.5]]},
			// «Но желоб Тонга — зона геологической войны»: слева «Марианская», справа на «Тонга» раскрываются скалы.
			{start: b.s01, xIn: 12, scene: S.Scene01, anchors: [[b.s01, 3.4], [at('тонго') - 0.1, 5], [b.steep, 9.5]]},
			// «Его склоны гораздо круче, чем в других глубочайших впадинах».
			{start: b.steep, xIn: 12, stock: {src: 'ии-угловатые-скалы-на-дне-тонга-реконструкция.jpg', credit: AI, opts: {zoom: [1.02, 1.14], panX: 24, origin: '65% 45%', dim: 0}}},
			// «…прожекторы высветили валуны под толстым слоем ила»: валуны, укрытые илом (NOAA, Аляска).
			{start: b.boulders, xIn: 12, stock: {src: 'донные-валуны-на-аляске.mp4', credit: NOAA, opts: {startFromSeconds: 33.6, zoom: [1.04, 1.12], origin: '50% 45%', panX: 0, dim: 0}}},
			// «Сам Весково назвал этот желоб самым жутким и враждебным местом»: тёмные скалы, луч скользит, тряска.
			{start: b.s03, xIn: 12, scene: S.Scene03, anchors: [[b.s03, 29.4], [at('жутким'), 36], [at('видел'), 44], [b.s04, 47]]},
			{start: b.s04, xIn: 12, scene: S.Scene04, anchors: [[b.s04, 54.8], [at('скафандре'), 57], [at('скуки'), 66], [b.s05, 70]]},
			{start: b.s05, xIn: 10, scene: S.Scene05, anchors: [[b.s05, 73.4], [at('погрести'), 75], [b.s06, 79.5]]},
			// «Здесь постоянно трясёт, а землетрясения срывают со склонов турбидитные потоки».
			{start: b.s06, xIn: 10, scene: S.Scene06, anchors: [[b.s06, 82.5], [at('землетрясения'), 84], [at('турбидитные'), 89.4], [b.flow, 94]]},
			// «…подводные лавины из ила, песка и камней, густые, как жидкий бетон».
			{start: b.flow, xIn: 12, stock: {src: 'ии-мутный-турбидитный-поток-реконструкция.jpg', credit: AI, opts: {zoom: [1.02, 1.16], panX: -30, origin: '35% 55%', dim: 0}}},
			// «В 1929 году такой поток у берегов Канады…»: настоящие обломки подводного оползня.
			{start: b.canada, xIn: 10, stock: {src: 'следы-подводного-оползня.mp4', credit: NOAA, opts: {startFromSeconds: 14.5, zoom: [1.08, 1.16], origin: '45% 50%', panX: 0, dim: 0}}},
			// «…мчался со скоростью до шестидесяти восьми километров в час»: стрелка 0 → 68.
			{start: b.s06b, xIn: 10, scene: S.Scene06, anchors: [[b.s06b, 97.6], [at('мчался'), 98.4], [at('68'), 99.2], [atEnd('час', 1), 101.8], [b.goes, 103]]},
			// «А после извержения вулкана Хунга-Тонга в 2022 году…»: пепловое облако со спутника.
			{start: b.goes, xIn: 10, stock: {src: `${CH06}/пепловое-облако-хунга-тонга-со-спутника.mp4`, credit: CIRA, opts: {startFromSeconds: 2, playbackRate: 0.55, zoom: [1.2, 1.3], panX: 0, origin: '30% 30%', dim: 0}}},
			// «…подводный поток разогнался до 122 километров в час»: стрелка 68 → 122.
			{start: b.s06c, xIn: 10, scene: S.Scene06, anchors: [[b.s06c, 103.4], [at('122'), 105], [at('быстрее'), 107.5], [b.s07, 109]]},
			// «Он оборвал телекоммуникационный кабель»: поток накрывает кабель — обрыв на «оборвал».
			{start: b.s07, xIn: 10, scene: S.Scene07, anchors: [[b.s07, 109.6], [at('оборвал'), 111], [b.cable, 114]]},
			// «…и Тонга почти на пять недель осталась без интернета»: кабель связи на склоне.
			{start: b.cable, xIn: 12, stock: {src: 'ии-телекоммуникационный-кабель-у-подводного-склона.jpg', credit: AI, opts: {zoom: [1.02, 1.14], panX: -24, origin: '70% 40%', dim: 0}}},
			// «Такие потоки рвут стальные кабели, как сухие ветки»: крупно место обрыва.
			{start: b.s07b, xIn: 10, scene: S.Scene07Close, anchors: [[b.s07b, 109.4], [at('рвут'), 111], [b.s08, 116]]},
			// «Желоб Тонга — одно из самых беспокойных мест на планете» → план под музыку, наезд в разлом.
			{start: b.s08, xIn: 12, scene: S.Scene08, anchors: [[b.s08, 120.4], [at('беспокойных'), 122], [b.tail, 128], [b.tail + 5, 134]]},
		];
	},
	extraSfx: ({at}) => [
		// «Более активную тему ввести с началом турбидитного потока»: первая уходит в ноль, вторая входит с нуля.
		{src: `${BASE}/music/02 The Escalation.mp3`, atMs: Math.round((at('здесь') - 0.4) * 1000), startFromSeconds: 4, volume: MUSIC_2, crossfadeMusic: 2, fadeInSeconds: 3},
	],
	sceneSfx: [],
	music: {src: `${BASE}/music/01 Lightless Dawn.mp3`, volume: MUSIC_1, boostInPauses: false, once: true, startFromSeconds: 4},
	accents: [],
	stockTarget: 0.4,
	tailS: 5, // медленный наезд в разлом под музыку → глава 18
});

export const CREDITS_TONGA_CH17 = [
	'Pillow basalts and sediment plain, Voyage to the Ridge 2022, dive 07 (video, cropped) — NOAA Ocean Exploration, public domain (https://oceanexplorer.noaa.gov/multimedia/okeanos-explorations-22voyage-to-the-ridge-gallery-media-dive07-sea-glass/)',
	'Sediment-draped boulders, Seascape Alaska 3, dive 05 (video, cropped) — NOAA Ocean Exploration, public domain (https://oceanexplorer.noaa.gov/multimedia/okeanos-explorations-seascape-alaska-ex2304-gallery-media-dive05-boulder-questions/)',
	'Submarine landslide debris, Voyage to the Ridge 2022, dive 01 (video, cropped) — NOAA Ocean Exploration, public domain (https://oceanexplorer.noaa.gov/multimedia/okeanos-explorations-22voyage-to-the-ridge-gallery-media-ex2206-dive01-landslide-event/)',
	'Hunga Tonga–Hunga Haʻapai ash cloud, 15 Jan 2022 (GOES-17 video) — CSU/CIRA & NOAA, Wikimedia Commons, public domain',
	'AI-generated reconstructions (steep rocky trench slope, turbidity current, telecommunications cable on a seafloor slope) — OpenAI ImageGen',
	'Animations — Ocean Animations (projects/tonga-trench, chapter 17)',
	'Music: «Lightless Dawn», «The Escalation» — Kevin MacLeod (incompetech.com), CC BY 4.0',
	'Voice: Google Gemini TTS (Orus)',
	'Facts: Horizon Deep dive 10 Jun 2019 — flat beige sand plain, then rising seafloor with boulders draped in thick sand and silt; Vescovo: «the eeriest, most hostile place» (Five Deeps Expedition, Tonga Trench blog, fivedeeps.com; Outside, 2019); Tonga Trench slopes steeper than other deeps (Five Deeps Expedition blog; Stewart & Jamieson 2019, Earth-Science Reviews 197:102896); Challenger Deep floor — soft sediment (Jamieson 2015, «The Hadal Zone»); Grand Banks 1929 turbidity current up to ≈ 19 m/s (≈ 68 km/h), cable breaks (Heezen & Ewing 1952, Am. J. Sci.; Piper, Shor & Hughes Clarke 1988, GSA Spec. Pap. 229); Hunga Tonga 2022 density currents up to 122 km/h, cables broken, Tonga offline ≈ 5 weeks (Clare et al. 2023, Science 381:1085–1092; Tonga Cable Ltd, Reuters 22 Feb 2022)',
];
