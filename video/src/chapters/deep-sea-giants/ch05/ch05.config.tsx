import {buildChapter, musicVolumeFor} from '../../../chapter/build';
import type {Word} from '../../../chapter/types';
import {BASE} from './paths';
import * as S from './scenes';
import meta from './voice.json';
import words from './voice.captions.json';
import silences from './voice.silences.json';

/**
 * Глава 5 «Анатомия пелагического стелса» (сценарий «Тайны глубоководных гигантов», 09:30–12:00).
 * 6 анимационных сцен (нарисованы здесь, раскадровки в ocean-animations нет) + стоки ≈ 40 %:
 * видео NOAA (красный кальмар-мастиготеутис на 900 м, стеклянный кальмар на 500 м), фото стеклянного кальмара
 * (NOAA, Seascape Alaska), ИИ-реконструкции. Не взят стоп-кадр красного кальмара (640×360, с титром).
 * Музыка: «Floating Cities» → «Mesmerize» (на стеклянных кальмарах), обе Kevin MacLeod.
 */
const MUSIC_1 = musicVolumeFor(-20.8); // «Floating Cities»
const MUSIC_2 = musicVolumeFor(-29.0); // «Mesmerize»
const AI = 'AI-generated reconstruction (OpenAI ImageGen)';
const RED = 'красный-глубоководный-кальмар.mp4';
const RED_CREDIT = 'NOAA Ocean Exploration, Windows to the Deep 2021, Public domain';
const GLASS = 'стеклянный-кальмар-прозрачное-тело.mp4';
const GLASS_CREDIT = 'NOAA Ocean Exploration, Deep-Sea Symphony 2017, Public domain';

export const deepSeaGiantsCh05 = buildChapter({
	id: 'DeepSeaGiants-ch05',
	label: 'Глубоководные гиганты, глава 5',
	words: words as Word[],
	silences: silences as [number, number][],
	durationMs: meta.durationMs,
	base: BASE,
	leadS: 2.0,
	gaps: [
		['обитания', 400],
		['дна', 500],
		['темноты', 700],
		['камня', 300],
		['механизмы', 900],
		['пятно', 700],
		['воды', 600, 2],
		['меньше', 900],
	],
	plans: ({at, END}) => {
		const b = {
			void: at('устройстве') - 0.3,
			empty: at('пустыня') - 0.3,
			reef: at('если') - 0.3,
			red: at('многие') - 0.3,
			spec: at('вода') - 0.3,
			rb: at('красному') - 0.3,
			sil: at('черное') - 0.3,
			glassV: at('другие') - 0.3,
			tissue: at('их', 2) - 0.2,
			glass: at('коэффициент') - 0.3,
			photo: at('заметными') - 0.3,
			glass2: at('кальмар') - 0.3,
			hunt: at('найти') - 0.3,
			search: at('пространстве') - 0.3,
		};
		return [
			{start: 0, stock: {src: 'ии-солнечный-свет-угасает-с-глубиной.jpg', credit: AI, opts: {zoom: [1.02, 1.16], panX: 0, origin: 'center 30%'}}},
			{
				start: b.void,
				xIn: 15,
				scene: S.SceneVoid,
				anchors: [[b.void, 0], [at('ботипилогиале'), 1.2], [at('1'), 2], [at('километров'), 4.2], [at('стен'), 7], [at('потолка'), 8.6], [at('дна'), 10], [at('бескрайняя'), 11.5], [b.empty, 13.5]],
			},
			// пустая синяя толща: вдали едва заметный стеклянный кальмар (титр сверху срезан кадрированием)
			{start: b.empty, xIn: 15, stock: {src: GLASS, credit: GLASS_CREDIT, opts: {startFromSeconds: 0, zoom: [1.18, 1.24], panX: 0, origin: 'center 100%'}}},
			{
				start: b.reef,
				xIn: 15,
				scene: S.SceneReef,
				anchors: [[b.reef, 0], [at('камня'), 4.2], [at('но'), 5], [at('спрятаться'), 8.6], [at('невидимым'), 10], [at('механизмы'), 13], [b.red, 14.4]],
			},
			{start: b.red, xIn: 15, stock: {src: RED, credit: RED_CREDIT, opts: {startFromSeconds: 9, zoom: [1.05, 1.12], panX: 0}}},
			{start: b.spec, xIn: 12, scene: S.SceneSpectrum, anchors: [[b.spec, 0], [at('красную'), 1.0], [at('двухстах'), 2.2], [at('километровой'), 5], [b.rb, 7.5]]},
			{start: b.rb, xIn: 12, scene: S.SceneRedBlack, anchors: [[b.rb, 0], [at('отражать'), 3.2], [at('глаза'), 5.5], [at('такое'), 8], [b.sil, 9.5]]},
			{start: b.sil, xIn: 12, stock: {src: 'ии-темный-силуэт-кальмара-в-синей-воде.jpg', credit: AI, opts: {zoom: [1.04, 1.16], panX: 20}}},
			{start: b.glassV, xIn: 15, stock: {src: GLASS, credit: GLASS_CREDIT, opts: {startFromSeconds: 3.8, zoom: [1.04, 1.1], panX: 0, origin: '90% 55%'}}},
			{start: b.tissue, xIn: 12, stock: {src: 'ии-прозрачные-ткани-стеклянного-кальмара.jpg', credit: AI, opts: {zoom: [1.02, 1.14], panX: -20}}},
			{start: b.glass, xIn: 12, scene: S.SceneGlass, anchors: [[b.glass, 0.5], [at('коэффициенту'), 4.5], [at('воды', 2), 7.5], [b.photo, 8.4]]},
			// фото NOAA: видны только глаза и вертикальная пищеварительная железа; логотип в углу срезан
			{start: b.photo, xIn: 12, stock: {src: 'стеклянный-кальмар-наблюдение.jpg', credit: 'NOAA Ocean Exploration, Seascape Alaska, Public domain', opts: {zoom: [1.45, 1.55], panX: 0, origin: '40% 35%'}}},
			{start: b.glass2, xIn: 12, scene: S.SceneGlass, anchors: [[b.glass2, 10], [at('вертикально'), 12.6], [at('меньше'), 15], [b.hunt, 16.6]]},
			// крошечный кальмар в огромной синей толще
			{start: b.hunt, xIn: 15, stock: {src: RED, credit: RED_CREDIT, opts: {startFromSeconds: 27, zoom: [1.0, 1.06], panX: 0}}},
			{start: b.search, xIn: 15, scene: S.SceneSearch, anchors: [[b.search, 0], [at('фонаря'), 4.5], [at('вероятностью'), 10.5], [END, 13]]},
		];
	},
	extraSfx: ({at}) => [
		// Вторая часть музыки входит на стеклянных кальмарах, пока первый трек затухает.
		{src: `${BASE}/music/02 Mesmerize.mp3`, atMs: Math.round((at('другие') - 2.5) * 1000), volume: MUSIC_2},
	],
	sceneSfx: [],
	music: {src: `${BASE}/music/01 Floating Cities.mp3`, volume: MUSIC_1, boostInPauses: false, once: true},
	accents: [],
	stockTarget: 0.4,
});

export const CREDITS_DSG_CH05 = [
	'Mastigoteuthid squid at 900 m (video) — NOAA Ocean Exploration, Windows to the Deep 2021, Public domain',
	'Glass squid at 500 m, Central Pacific (video) — NOAA Ocean Exploration, Deep-Sea Symphony: Exploring the Musicians Seamounts (2017), Public domain',
	'Glass squid (photo) — NOAA Ocean Exploration, Seascape Alaska, Public domain',
	'AI-generated reconstructions (sunlight fading with depth, dark squid silhouette, transparent glass squid tissues) — OpenAI ImageGen',
	'Music: «Floating Cities», «Mesmerize» — Kevin MacLeod (incompetech.com), CC BY 4.0',
	'Voice: Google Gemini TTS (Orus)',
];
