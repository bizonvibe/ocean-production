import {AbsoluteFill, Img, Easing, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

type Layer = {
	file: string;
	from?: number;
	fade?: number;
	x?: number;
	y?: number;
	travel?: number;
	drift?: number;
	sway?: number;
	period?: number;
	scale?: number;
	push?: number;
	dim?: number;
	recede?: number;
	origin?: string;
};

type Scene = {folder: string; ink: string; layers: Layer[]};
const water = '#071722';
const scenes = {
	galileo: {folder: '01_galileo', ink: water, layers: [
		{file: '00_background', scale: 1.04, push: .055},
		{file: '08_scattered_light', x: -35, travel: 49, dim: .65},
		{file: '40_lens', from: 2.65, x: -570, y: -38, travel: 22, scale: 1.24, origin: '79% 54%'},
		{file: '80_bubbles', x: 8, y: 70, drift: -245, dim: .66},
	]},
	slow: {folder: '02_slow-shark', ink: '#081c27', layers: [
		{file: '00_background', scale: 1.04, push: .055, dim: .52},
		{file: '10_tracks', from: 0},
		{file: '20_markers', from: .08, x: 0, travel: 36},
		{file: '40_person', from: .08, x: -46, travel: 171, sway: 4, period: .65},
		{file: '90_labels', from: .3},
	]},
	eye: {folder: '09_eye', ink: '#07131c', layers: [
		{file: '20_skin', scale: 1.03, push: .19, origin: '50% 48%', recede: 2.75},
		{file: '30_eye', scale: 1.03, push: .19, origin: '50% 48%', recede: 2.65},
		{file: '35_reflection', from: .18, x: -22, travel: 35, dim: .64, recede: 2.6},
		{file: '40_lens', from: 2.25, fade: .65, scale: .77, push: .39, origin: '50% 48%'},
	]},
	reef: {folder: '03_reef', ink: '#136071', layers: [
		{file: '00_background', scale: 1.07, x: 25, travel: -52},
		{file: '10_reef', scale: 1.05, x: -16, travel: 29},
		{file: '20_caustics', x: -58, travel: 124, sway: 4, dim: .76},
		{file: '30_reef_tail', x: -704, y: 17, travel: 1408, drift: -93, sway: 9, period: .74, origin: '24% 52%'},
		{file: '40_shark', x: -704, y: 17, travel: 1408, drift: -93, sway: 9, period: .74, origin: '24% 52%'},
	]},
	conditions: {folder: '04_reef-conditions', ink: '#14323d', layers: [
		{file: '20_card', from: 4.10, y: 20, drift: -23},
		{file: '30_card', from: 5.76, y: 28, drift: -27},
		{file: '40_card', from: 7.52, y: 34, drift: -33},
		{file: '90_labels', from: .1, dim: .9},
	]},
	light: {folder: '05_light-depth', ink: water, layers: [
		{file: '00_background', scale: 1.04, y: 25, drift: -58},
		{file: '10_water', scale: 1.08, y: 30, drift: -96, dim: .9},
		{file: '15_light', y: 12, drift: -293, recede: 6.65, dim: .85},
		{file: '20_fields', from: 1.15, fade: 1.2, dim: .83},
		{file: '40_guide', from: .30, y: -14, drift: 124},
	]},
	cold: {folder: '06_cold-food', ink: water, layers: [
		{file: '00_background', scale: 1.08, y: 12, drift: -42},
		{file: '20_temperature', from: .14, fade: .28, y: 31, drift: -41},
		{file: '30_snow', from: 1.72, x: -42, travel: 47, drift: 31},
		{file: '40_pressure', from: 3.9, x: 15, travel: -34, dim: .68},
		{file: '90_labels', from: .15, dim: .82},
	]},
	sleeper: {folder: '07_sleeper', ink: '#031017', layers: [
		{file: '08_scattered_light', from: .72, fade: 2, x: 64, travel: -114, dim: .57},
		{file: '30_tail', from: .1, fade: 2.1, x: -223, travel: 397, scale: .78, push: .29, sway: 5, period: 7},
		{file: '40_shark', from: .1, fade: 2.1, x: -223, travel: 397, scale: .78, push: .29, sway: 2, period: 7},
		{file: '70_near_water', x: 63, travel: -124, drift: 48, dim: .8},
	]},
	adaptations: {folder: '08_adaptations', ink: '#102833', layers: [
		{file: '20_liver', from: .22, x: -31, travel: 34},
		{file: '30_jaw', from: 2.68, x: -20, travel: 28},
		{file: '40_photophore', from: 4.46, x: -12, travel: 18},
		{file: '50_protein', from: 6.65, y: 24, drift: -24},
		{file: '90_labels', from: .18, dim: .86},
	]},
} satisfies Record<string, Scene>;

export type SharkScene = keyof typeof scenes;

const ease = Easing.bezier(.23, .72, .26, 1);
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const SharkLayers: React.FC<{scene: SharkScene}> = ({scene}) => {
	const frame = useCurrentFrame();
	const {fps, durationInFrames} = useVideoConfig();
	const seconds = frame / fps;
	const t = frame / Math.max(1, durationInFrames - 1);
	const {folder, ink, layers}: Scene = scenes[scene];
	return <AbsoluteFill style={{background: ink, overflow: 'hidden'}}>
		{layers.map(layer => {
			const {file, from, fade = .44, x = 0, y = 0, travel = 0, drift = 0, sway = 0, period = 5,
				scale = 1, push = 0, dim = 1, recede, origin = '50% 50%'} = layer;
			const enter = from === undefined ? 1 : interpolate(seconds, [from, from + fade], [0, 1], {...clamp, easing: ease});
			const exit = recede === undefined ? 1 : interpolate(seconds, [recede, recede + .75], [1, 0], clamp);
			const swayAngle = Math.sin(seconds * Math.PI * 2 / period) * sway;
			return <Img key={file} src={staticFile(`projects/deepwater-sharks/ch01/svg/scene-${folder}/layers/${file}.svg`)}
				style={{position: 'absolute', width: '100%', height: '100%', transformOrigin: origin,
					transform: `translate(${x + t * travel}px, ${y + t * drift}px) scale(${scale + t * push}) rotate(${swayAngle}deg)`,
					opacity: dim * enter * exit}} />;
		})}
	</AbsoluteFill>;
};
