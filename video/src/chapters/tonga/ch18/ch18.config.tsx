import {buildChapter, musicVolumeFor} from '../../../chapter/build';
import type {Word} from '../../../chapter/types';
import {BASE} from './paths';
import * as S from './scenes';
import meta from './voice.json';
import words from './voice.captions.json';
import silences from './voice.silences.json';

/**
 * Глава 18 «Эра ответов и финал» (сценарий «Тайны Тонга», 38:00–40:00) — ПОСЛЕДНЯЯ глава фильма.
 * 8 сцен по ТЗ ocean-animations (projects/tonga-trench/18_era-otvetov) + стоки NOAA Ocean Exploration: аппарат в толще
 * воды (роботы), научная команда фильтрует воду для eDNA, сифонофора (обитатели глубин), стеклянный кальмар в свете
 * аппарата («кто прячется в этой тьме»), коралловый лес плато Манихики («грандиозное» живое дно); ИИ-реконструкции:
 * аппарат берёт пробу воды, донная станция на осадках, слизень.
 * Не взяты: «ии-звездное-небо-над-открытым-океаном» (повторяет финальную сцену 08 с подъёмом к звёздам и затемнением).
 * Финал: камера поднимается сквозь толщу к ночной поверхности, затем к Млечному Пути, название фильма и
 * плавное затемнение в чёрное вместе с затуханием музыки (tailS 7).
 * Музыка: «Dreams Become Real» (фортепиано) под донные станции, eDNA и слизня → в паузе перед «История желоба Тонга»
 * уходит в ноль, «Skye Cuillin» (оркестровая тема) входит с нуля и гаснет под финал (по «Подбор и лицензия.txt»).
 * Слова WhisperX: «во друзить» (водрузить), «леил» (или ил), «в отделении» (выделений), «пробы» (проба), «теляем».
 */
const MUSIC_1 = musicVolumeFor(-26.5); // «Dreams Become Real»
const MUSIC_2 = musicVolumeFor(-14.5); // «Skye Cuillin»
const AI = 'AI-generated reconstruction (OpenAI ImageGen)';
const NOAA = 'NOAA Ocean Exploration';

export const tongaCh18 = buildChapter({
	id: 'Tonga-ch18',
	label: 'Тайны Тонга, глава 18',
	words: words as Word[],
	silences: silences as [number, number][],
	durationMs: meta.durationMs,
	base: BASE,
	leadS: 1.5,
	gaps: [],
	plans: ({at, atEnd, END}) => {
		const b = {
			s02: at('мы') - 0.3,
			robots: at('роботы') - 0.3,
			edna: at('а') - 0.3,
			scoop: at('зачерпнуть') - 0.3,
			s03: at('найти') - 0.3,
			life: at('тех') - 0.3,
			trench: at('так') - 0.3,
			list: at('полного') - 0.3,
			species: at('многих') - 0.3,
			dark: at('но', 1) - 0.3,
			s04: at('история') - 0.3,
			s05: at('природе') - 0.3,
			s06: at('марианская') - 0.3,
			s07: at('но', 2) - 0.3,
			second: at('второе') - 0.3,
			s08: at('беспокойных') - 0.3,
			end: END + 5.5, // конец главы при tailS 7
		};
		return [
			// «Сегодня эпоха погони за одними рекордами уходит в прошлое. Учёным больше мало просто водрузить флаг»:
			// одинокий флаг в луче, на «флаг» луч уходит, флаг тонет в темноте.
			{start: 0, scene: S.Scene01, anchors: [[0, 0], [at('рекордами'), 4], [at('учёным'), 7], [at('флаг'), 10.5], [b.s02, 12.5]]},
			// «Мы учимся слушать океан. Автономные донные станции…»: станция на дне, расходятся дуги звука.
			{start: b.s02, xIn: 12, scene: S.Scene02, anchors: [[b.s02, 16.2], [at('слушать'), 17], [at('автономные'), 18.5], [b.robots, 20]]},
			// «…и роботы неделями работают на дне без людей»: подводный аппарат в толще воды (вид сверху).
			{start: b.robots, xIn: 12, stock: {src: 'пелагические-организмы-водной-толщи.mp4', credit: NOAA, opts: {startFromSeconds: 17, zoom: [1.06, 1.14], origin: '62% 62%', panX: 0, dim: 0}}},
			// «А метод экологической ДНК…»: научная команда фильтрует воду для eDNA.
			{start: b.edna, xIn: 12, stock: {src: 'научная-команда-фильтрует-воду-для-edna.jpg', credit: NOAA, opts: {zoom: [1.02, 1.12], panX: -16, origin: '45% 60%', dim: 0}}},
			// «…позволяет зачерпнуть воду или ил с глубины»: манипулятор берёт пробу воды.
			{start: b.scoop, xIn: 12, stock: {src: 'ии-аппарат-берет-пробу-морской-воды-реконструкция.jpg', credit: AI, opts: {zoom: [1.02, 1.14], panX: 16, origin: '40% 55%', dim: 0}}},
			// «…и найти в них следы ДНК — из клеток, слизи…»: проба наполняется, частицы собираются в спираль ДНК.
			{start: b.s03, xIn: 12, scene: S.Scene03, anchors: [[b.s03, 29.5], [at('следы'), 33.5], [at('клеток'), 36.5], [b.life, 38.5]]},
			// «…тех, кто здесь живёт»: сифонофора в открытой воде.
			{start: b.life, xIn: 12, stock: {src: 'сифонофора-в-открытой-воде.mp4', credit: NOAA, opts: {startFromSeconds: 9.5, zoom: [1.04, 1.12], origin: '50% 50%', panX: 0, dim: 0}}},
			// «Так уже изучают даже осадки на дне глубочайших желобов»: автономная донная станция на илистом дне.
			{start: b.trench, xIn: 12, stock: {src: 'ии-автономная-донная-станция-в-свете-прожектора.jpg', credit: AI, opts: {zoom: [1.02, 1.14], panX: 20, origin: '40% 60%', dim: 0}}},
			// «Полного списка жильцов одна проба не даст»: строки списка по одной, на «даст» — «…и кто-то ещё?».
			{start: b.list, xIn: 12, scene: S.Scene03, anchors: [[b.list, 40.6], [at('жильцов'), 42.2], [at('даст'), 45], [b.species, 46.5]]},
			// «…многих глубоководных видов ещё нет в генетических базах»: хадальный слизень уплывает в темноту.
			{start: b.species, xIn: 12, stock: {src: 'ии-рыба-слизень-уплывает-в-темноту-реконструкция.jpg', credit: AI, opts: {zoom: [1.02, 1.14], panX: 24, origin: '35% 55%', dim: 0}}},
			// «Но каждая проба подсказывает, кто прячется в этой тьме»: стеклянный кальмар в свете аппарата (логотип срезан).
			{start: b.dark, xIn: 12, stock: {src: 'стеклянный-кальмар-в-свете-аппарата.mp4', credit: NOAA, opts: {startFromSeconds: 12, zoom: [1.3, 1.38], origin: '75% 85%', panX: 0, dim: 0}}},
			// «История желоба Тонга учит нас тому, как много мы теряем, когда гонимся только за первым местом».
			{start: b.s04, xIn: 14, scene: S.Scene04, anchors: [[b.s04, 49.4], [at('тонга', 1), 51], [at('теляем'), 57], [at('местом'), 62], [b.s05, 65.5]]},
			// «В природе не вручают золотых медалей»: медаль тонет.
			{start: b.s05, xIn: 12, scene: S.Scene05, anchors: [[b.s05, 67.4], [at('вручают'), 68], [b.s06, 72.5]]},
			// «Марианская впадина забрала себе титул по чистой глубине».
			{start: b.s06, xIn: 12, scene: S.Scene06, anchors: [[b.s06, 74], [at('глубине'), 78], [b.s07, 81.5]]},
			// «Но именно желоб Тонга забрал себе всю силу, динамику и небывалую мощь нашей живой планеты»: триптих.
			{start: b.s07, xIn: 12, scene: S.Scene07, anchors: [[b.s07, 86.95], [at('силу'), 87.6], [at('динамику'), 89.2], [at('живой'), 94], [b.second, 97]]},
			// «Второе место океана оказалось одним из самых грандиозных…»: коралловый лес в глубине.
			{start: b.second, xIn: 12, stock: {src: 'заросли-кораллов-на-плато-манихики.mp4', credit: NOAA, opts: {startFromSeconds: 5, zoom: [1.04, 1.14], origin: '45% 60%', panX: 0, dim: 0}}},
			// «…беспокойных и опасных мест на Земле»: подъём к ночной поверхности, затем к звёздам, название, затемнение.
			{start: b.s08, xIn: 15, scene: S.Scene08, anchors: [[b.s08, 99.3], [atEnd('земле'), 104.5], [b.end, 120]]},
		];
	},
	extraSfx: ({at}) => [
		// Смена в паузе перед «История желоба Тонга»: фортепиано уходит в ноль, оркестровая тема входит с нуля.
		{src: `${BASE}/music/02 Skye Cuillin.mp3`, atMs: Math.round((at('история') - 1.0) * 1000), startFromSeconds: 4, volume: MUSIC_2, crossfadeMusic: 2, fadeInSeconds: 3},
	],
	sceneSfx: [],
	music: {src: `${BASE}/music/01 Dreams Become Real.mp3`, volume: MUSIC_1, boostInPauses: false, once: true, startFromSeconds: 4},
	accents: [],
	stockTarget: 0.4,
	tailS: 7, // финал фильма: подъём к звёздам и затемнение в чёрное под затухание музыки
});

export const CREDITS_TONGA_CH18 = [
	'ROV in the water column, Windows to the Deep 2018 (video) — NOAA Ocean Exploration, public domain (https://oceanexplorer.noaa.gov/multimedia/video-playlist-column-waltz/)',
	'Science team filtering water samples for eDNA, Seascape Alaska (photo) — NOAA Ocean Exploration (https://oceanexplorer.noaa.gov/multimedia/filtering-water-samples/)',
	'Siphonophore, Deep-Sea Symphony: Exploring the Musicians Seamounts (video) — NOAA Ocean Exploration, public domain (https://oceanexplorer.noaa.gov/multimedia/video-shorts-ex1708-siphonophore/)',
	'Glass squid, Seascape Alaska 3 (video, cropped) — NOAA Ocean Exploration, public domain (https://oceanexplorer.noaa.gov/multimedia/video-playlist-ex2304-glass-squid/)',
	'Deep coral forest, Manihiki Plateau, Mountains in the Deep 2017 (video) — NOAA Ocean Exploration, public domain (https://oceanexplorer.noaa.gov/multimedia/video-playlist-deep-forest/)',
	'AI-generated reconstructions (ROV taking a water sample, autonomous lander on the seafloor, hadal snailfish swimming into darkness) — OpenAI ImageGen',
	'Animations — Ocean Animations (projects/tonga-trench, chapter 18)',
	'Music: «Dreams Become Real», «Skye Cuillin» — Kevin MacLeod (incompetech.com), CC BY 4.0',
	'Voice: Google Gemini TTS (Orus)',
	'Facts: environmental DNA is shed by organisms as cells, mucus and excreta and detects only part of a community — results depend on reference sequence databases, where many deep-sea species are missing (Taberlet et al. 2018 «Environmental DNA: For Biodiversity Research and Monitoring», Oxford Univ. Press); hadal sediments are already studied with DNA — Mariana, Yap trenches (MEER project, 1 648 sediment samples at 6–11 km, «Microbial ecosystems and ecological driving forces in the deepest ocean sediments», PubMed 40054447), nematode eDNA in the Aleutian and South Sandwich trenches (PMC8276468); autonomous landers and robots work for days to weeks on the hadal seafloor (Jamieson 2015 «The Hadal Zone»); Challenger Deep ≈ 10 924 m (Bongiovanni et al. 2021, Geoscience Data Journal)',
];
