import type {ChapterConfig} from '../../../chapter/types';
import type {SceneSpec} from '../../../templates/types';
import {musicVolumeFor} from '../../../chapter/build';
import {AI, BASE, Beak, Reconstruction, Sonar, Sucker, stock} from './scenes';
import voice from './voice.json';
import quiet from './voice.silences.json';

const dive = 'три-кашалота-начинают-глубокое-погружение-съемка-с-дрона.mp4';
const recording = 'кашалот-эхолокация-щелчки-и-жужжание-спектрограмма.mp4';
const scars = 'рубцы-от-присосок-на-коже-кашалота-историческая-фотография.jpg';
const diveCredit = 'Melissa Cook / NOAA Fisheries, Permit #25867';
const recordingCredit = 'M. Bowers, L. Dias, G. Rappucci, L. Hodge / NOAA Fisheries, Permit #27867';
const historical = 'Murray & Hjort, The Depths of the Ocean (1912) / Biodiversity Heritage Library';

type Plan = Omit<Extract<SceneSpec, {type: 'footage'}>, 'durationInFrames'> |
	Omit<Extract<SceneSpec, {type: 'custom'}>, 'durationInFrames'>;

const image = (file: string, credit: string, zoom: [number, number], fit: 'cover' | 'contain' = 'cover'): Plan => ({
	type: 'footage', footage: {kind: 'image', src: stock(file), credit, zoom, fit},
});
const video = (file: string, credit: string, startFromSeconds: number): Plan => ({
	type: 'footage', footage: {kind: 'video', src: stock(file), credit, startFromSeconds, fit: 'contain'},
});
const scene = (component: React.FC, credit?: string): Plan => ({type: 'custom', component, credit});

const diveImage = 'ии-кашалот-ныряет-под-углом.jpg';
const fightImage = 'ии-кашалот-и-кальмар-в-глубине-реконструкция.jpg';
const scarImage = 'ии-круглые-рубцы-на-коже-кашалота.jpg';
const beakImage = 'ии-клювы-кальмаров-на-лотке.jpg';
const lead = 60;
const tail = 90;
const pauses = [
	{atMs: 20200, padMs: 1300},
	{atMs: 40550, padMs: 7200},
	{atMs: 53800, padMs: 2300},
	{atMs: 64700, padMs: 2700},
	{atMs: 85400, padMs: 2700},
	{atMs: 108550, padMs: 1900},
	{atMs: 117600, padMs: 1238},
];
const hydrophoneIn = 44.1;
const hydrophoneDuration = 6.5;
const hydrophoneSourceStart = 7.25;

const edit: [number, Plan][] = [
	[7.5, video(dive, diveCredit, 1)],
	[15, scene(() => <Reconstruction file={diveImage} depth />, AI)],
	[22, scene(() => <Reconstruction file={fightImage} motion="pan-left" />, AI)],
	[29, scene(() => <Sonar />)],
	[36.5, scene(() => <Sonar returning />)],
	[hydrophoneIn, scene(() => <Reconstruction file={diveImage} motion="pull-out" />, AI)],
	[hydrophoneIn + hydrophoneDuration, video(recording, recordingCredit, hydrophoneSourceStart)],
	[57, scene(() => <Reconstruction file={fightImage} motion="pull-out" />, AI)],
	[64.5, image(scarImage, AI, [1, 1.15])],
	[72, scene(() => <Sucker />)],
	[79, image(scars, historical, [1, 1.08], 'contain')],
	[86, scene(() => <Reconstruction file={fightImage} motion="rise" />, AI)],
	[93, scene(() => <Sucker scar />)],
	[100, image(scarImage, AI, [1.19, 1.05])],
	[107, scene(() => <Sucker />)],
	[114, scene(Beak, AI)],
	[121, image(beakImage, AI, [1.13, 1.02])],
	[128, scene(() => <Reconstruction file={fightImage} motion="pan-right" />, AI)],
	[135.5, video(dive, diveCredit, 17)],
	[143, scene(() => <Sonar returning />)],
	[150, image(diveImage, AI, [1.14, 1.02])],
];

const inserted = pauses.reduce((sum, gap) => sum + gap.padMs, 0);
const total = lead + Math.round((voice.durationMs + inserted) * 30 / 1000) + tail;

export const deepSeaGiantsCh02: ChapterConfig = {
	id: 'DeepSeaGiants-ch02',
	voiceover: {src: `${BASE}/voice.wav`, durationMs: voice.durationMs, gaps: pauses, silences: quiet as [number, number][]},
	leadInFrames: lead,
	tailFrames: tail,
	crossfadeFrames: 0,
	stockTarget: 0.4,
	shots: edit.map(([end, plan], index) => ({
		...plan,
		durationInFrames: Math.round(end * total / 150) - Math.round((edit[index - 1]?.[0] ?? 0) * total / 150),
	})),
	music: {src: `${BASE}/audio/01 Spacial Winds.mp3`, volume: musicVolumeFor(-21.1), once: true},
	sfx: [
		{src: stock(recording), atMs: hydrophoneIn * 1000, startFromSeconds: hydrophoneSourceStart, durationSeconds: hydrophoneDuration, volume: 1},
		{src: `${BASE}/audio/02 Dark Walk.mp3`, atMs: 70000, durationSeconds: 80, volume: musicVolumeFor(-16.2)},
	],
};
