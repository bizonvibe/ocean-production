import {OffthreadVideo, staticFile} from 'remotion';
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
const repositoryAnimation = (end: number, file: string): Plan => ({
	category: 'animation',
	endFrame: at(end),
	shot: {
		type: 'custom',
		component: () => <OffthreadVideo src={staticFile(`${base}/anim/${file}`)} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />,
	},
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

export const plans: Plan[] = [
	photo(6, 'ai/reef.png', reconstruction, 'generated', [1.1, 1.02]),
	footage(14, 'noaa-hawaii-reef.mp4', noaa, 71),
	repositoryAnimation(17, 'scene-03_reef.mp4'),
	animated(21, 'hud'),
	animated(25, 'dive'),
	repositoryAnimation(31, 'scene-01_galileo.mp4'),
	animated(36, 'emerge'),
	photo(42, 'ai/eye.png', reconstruction, 'generated', [1.02, 1.14]),
	repositoryAnimation(47, 'scene-09_eye.mp4'),
	animated(51, 'lens'),
	footage(59, 'noaa-reef-sharks.mp4', noaa, 33),
	photo(65, 'stock/noaa-gray-reef-shark.png', 'NOAA Fisheries / Baker Island, 2023', 'photo', [1.01, 1.1]),
	animated(71, 'warmth'),
	repositoryAnimation(78, 'scene-05_light-depth.mp4'),
	repositoryAnimation(86, 'scene-06_cold-food.mp4'),
	footage(94, 'гренландская-акула-в-глубине.mp4', 'NOAA Ocean Exploration / Northeast U.S. Canyons 2013', 47),
	repositoryAnimation(102, 'scene-08_adaptations.mp4'),
	animated(108, 'threshold'),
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
