import type {ChapterConfig} from '../../../chapter/types';
import type {SceneSpec} from '../../../templates/types';
import {musicVolumeFor} from '../../../chapter/build';
import {OceanAnimation} from './scenes';
import voice from './voice.json';

const base = 'projects/deepwater-sharks/ch01';
const noaa = 'NOAA Fisheries';
const reconstruction = 'AI-generated reconstruction';
type Category = 'animation' | 'video' | 'photo' | 'generated';
type Plan = {category: Category; endFrame: number; shot: Omit<Extract<SceneSpec, {type: 'custom'}>, 'durationInFrames'> |
	Omit<Extract<SceneSpec, {type: 'footage'}>, 'durationInFrames'>};

const at = (seconds: number) => Math.round(seconds * 30);
const animated = (end: number, scene: React.ComponentProps<typeof OceanAnimation>['scene']): Plan => ({
	category: 'animation', endFrame: at(end), shot: {type: 'custom', component: () => <OceanAnimation scene={scene} />},
});
const footage = (end: number, file: string, credit: string, startFromSeconds: number): Plan => ({
	category: 'video', endFrame: at(end),
	shot: {type: 'footage', footage: {kind: 'video', src: `${base}/stock/${file}`, credit, startFromSeconds}},
});
const photo = (end: number, file: string, credit: string, category: 'photo' | 'generated', zoom: [number, number]): Plan => ({
	category, endFrame: at(end),
	shot: {type: 'footage', footage: {kind: 'image', src: `${base}/${file}`, credit, zoom}},
});

const leadInFrames = 565;
const tailFrames = 45;
const total = leadInFrames + at(voice.durationMs / 1000) + tailFrames;

// The cold open follows the prescribed reef–HUD–descent order before the first spoken line.
export const plans: Plan[] = [
	footage(8, 'noaa-hawaii-reef.mp4', noaa, 71),
	animated(13, 'hud'),
	animated(leadInFrames / 30, 'dive'),
	animated(23, 'emerge'),
	footage(31, 'гренландская-акула-в-глубине.mp4', 'NOAA Ocean Exploration / Northeast U.S. Canyons 2013', 47),
	photo(37, 'ai/eye.png', reconstruction, 'generated', [1.02, 1.14]),
	animated(43, 'lens'),
	footage(51, 'noaa-reef-sharks.mp4', noaa, 33),
	photo(57, 'ai/reef.png', reconstruction, 'generated', [1.1, 1.02]),
	photo(63, 'stock/noaa-gray-reef-shark.png', 'NOAA Fisheries / Baker Island, 2023', 'photo', [1.01, 1.1]),
	animated(68.5, 'light'),
	animated(73.5, 'warmth'),
	animated(79, 'energy'),
	animated(84.5, 'dark'),
	animated(90, 'cold'),
	animated(95.5, 'scarcity'),
	animated(101.5, 'threshold'),
	animated(109, 'adaptations'),
	animated(114, 'abyss'),
	photo(total / 30, 'stock/земля-из-космоса-артемида-2.jpg', 'NASA / экипаж Artemis II', 'photo', [1.12, 1.02]),
];

export const deepwaterSharksCh01: ChapterConfig = {
	id: 'DeepwaterSharks-ch01',
	voiceover: {src: `${base}/voice.wav`, durationMs: voice.durationMs},
	leadInFrames,
	tailFrames,
	crossfadeFrames: 0,
	stockTarget: 0.4,
	shots: plans.map(({endFrame, shot}, index) => ({
		...shot,
		durationInFrames: endFrame - (plans[index - 1]?.endFrame ?? 0),
	})),
	music: {
		src: `${base}/audio/01 Inspired.mp3`,
		volume: musicVolumeFor(-13.3),
		once: true,
		fadeOutAtMs: 18833,
		fadeOutSeconds: 5,
	},
	sfx: [{
		src: `${base}/audio/02 Shadowlands 1 - Horizon.mp3`,
		atMs: 13833,
		durationSeconds: total / 30 - 13.833,
		volume: musicVolumeFor(-16.4),
		fadeInSeconds: 5,
	}],
};
