import {AnimatedImage} from '../../../chapter/AnimatedImage';
import type {ChapterConfig} from '../../../chapter/types';
import type {SceneSpec} from '../../../templates/types';
import {BASE, OceanApproach, OceanSection, SquidDescent} from './scenes';
import voice from './voice.json';

const AI = 'AI-generated reconstruction';
const NASA = 'NASA / экипаж Artemis II';
const NOAA = 'NOAA Ocean Exploration / Seascape Alaska';
const BATHYMETRY = 'C. Bongiovanni, H. A. Stewart, A. J. Jamieson / CC BY 4.0';

const still = (file: string, credit: string, zoom: [number, number], panX = 0): Omit<Extract<SceneSpec, {type: 'footage'}>, 'durationInFrames'> => ({
	type: 'footage',
	footage: {src: `${BASE}/stock/${file}`, kind: 'image', credit, zoom, panX},
});

const lead = 45;
const tail = 75;
const gaps = [
	{atMs: 10350, padMs: 1800},
	{atMs: 33500, padMs: 3000},
	{atMs: 58950, padMs: 3200},
	{atMs: 83800, padMs: 3418},
];
const insertedMs = gaps.reduce((total, gap) => total + gap.padMs, 0);
const duration = lead + Math.round((voice.durationMs + insertedMs) * 30 / 1000) + tail;

// Position in the two-minute storyboard. These boundaries are scaled to the recorded narration.
const edit = [
	{end: 7, type: 'custom', component: OceanApproach, credit: AI},
	{end: 14, ...still('земля-и-луна-артемида-2.jpg', NASA, [1.02, 1.10], -27)},
	{end: 21, type: 'custom', component: () => <OceanSection mode="scan" />},
	{end: 28, ...still('батиметрическая-карта-блейк-плато.jpg', 'Jason Chaytor / USGS, NOAA Ocean Exploration', [1.01, 1.10], 20)},
	{end: 35, type: 'custom', component: () => <OceanSection mode="scan" />},
	{end: 42, type: 'footage', footage: {kind: 'video', src: `${BASE}/stock/глубоководная-экспедиция-на-аляске.mp4`, credit: NOAA, zoom: [1.01, 1.06]}},
	{end: 49, type: 'custom', component: () => <OceanSection mode="volume" />},
	{end: 56, ...still('полная-луна-с-борта-apollo-11.jpg', 'NASA / экипаж Apollo 11', [1.01, 1.09], 16)},
	{end: 63, type: 'custom', component: () => <OceanSection mode="volume" />},
	{end: 70, type: 'custom', component: () => <SquidDescent />, credit: AI},
	{end: 77, type: 'custom', component: () => <OceanSection mode="scale" />},
	{end: 84, ...still('батиметрия-бездны-челленджера-и-сирены.jpg', BATHYMETRY, [1.02, 1.14], -28)},
	{end: 91, type: 'custom', component: () => <SquidDescent vanish />, credit: AI},
	{end: 98, ...still('глубоководная-экспедиция-на-аляске-стоп-кадр.jpg', NOAA, [1.02, 1.12], 24)},
	{end: 105, type: 'custom', component: () => <OceanSection mode="scale" />},
	{end: 112, ...still('ии-темная-гладь-тихого-океана-у-поверхности.jpg', AI, [1.12, 1.03], 15)},
	{end: 120, type: 'custom', component: () => <AnimatedImage src={`${BASE}/stock/ии-темная-гладь-тихого-океана-у-поверхности.jpg`} motion="rise" style={{filter: 'brightness(.6)'}} />, credit: AI},
] satisfies ((Omit<Extract<SceneSpec, {type: 'custom'}>, 'durationInFrames'> | Omit<Extract<SceneSpec, {type: 'footage'}>, 'durationInFrames'>) & {end: number})[];

const musicChange = Math.min(60, duration / 60);

export const deepSeaGiantsCh01: ChapterConfig = {
	id: 'DeepSeaGiants-ch01',
	voiceover: {src: `${BASE}/voice.wav`, durationMs: voice.durationMs, gaps},
	leadInFrames: lead,
	tailFrames: tail,
	crossfadeFrames: 0,
	stockTarget: 0.4,
	shots: edit.map(({end, ...shot}, index) => ({
		...shot,
		durationInFrames: Math.round(end * duration / 120) - Math.round((edit[index - 1]?.end ?? 0) * duration / 120),
	})),
	music: {src: `${BASE}/audio/01 Long Note Two.mp3`, volume: 0.13, once: true, durationSeconds: musicChange},
	sfx: [{
		src: `${BASE}/audio/02 Echoes of Time v2.mp3`,
		atMs: musicChange * 1000,
		durationSeconds: Math.min(60, duration / 30 - musicChange),
		volume: 0.13,
	}],
};
