import {AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {fonts} from '../../../theme';
import cues from './animation-cues.json';

type Layer = {name: string; cue?: number; drift?: number; scale?: number};
const art: Record<number, Layer[]> = {
	1: [{name: '20_subject'}, {name: '45_flake', cue: 19}],
	2: [{name: '20_subject', drift: 26}],
	3: [{name: '20_subject', drift: 20, scale: 1.5}],
	4: [{name: '20_subject', scale: 1.4}, {name: '40_pores', cue: 80}],
	5: [{name: '20_skull'}, {name: '40_jaw', cue: 89}, {name: '50_teeth'}],
	6: [{name: '20_skull'}, {name: '40_jaw'}, {name: '50_teeth'}, {name: '65_speed-scale', cue: 120}],
	7: [{name: '20_subject', drift: 18}, {name: '35_skull'}, {name: '40_jaw'}, {name: '50_teeth', cue: 149}],
	8: [{name: '20_subject', drift: 20}, {name: '50_length', cue: 160}],
	9: [{name: '20_tooth'}, {name: '40_tips', cue: 172}, {name: '60_annotation', cue: 172}],
	10: [{name: '20_tooth'}, {name: '40_tips'}, {name: '60_annotation', cue: 190}],
	11: [{name: '20_subject', drift: 25, scale: 1.4}, {name: '90_labels'}],
	12: [{name: '20_calendar'}, {name: '60_estimate', cue: 212}],
};

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const assetRoot = 'projects/deepwater-sharks/ch05/svg';

export const HungerArt: React.FC<{scene: number; start: number; duration: number}> = ({scene, start, duration}) => {
	const frame = useCurrentFrame();
	const absolute = start + frame;
	const directory = `${assetRoot}/scene-${String(scene).padStart(2, '0')}/layers`;
	const anchors = cues.find(item => item.scene === scene)?.cues ?? [];
	const at = (wordIndex: number) => anchors.find(item => item.wordIndex === wordIndex)?.frame ?? Infinity;
	const progress = frame / Math.max(1, duration - 1);
	const layers = [...art[scene], {name: '80_particles', drift: 28}];

	return <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 37%, #153042, #050e19 81%)', overflow: 'hidden'}}>
		{layers.map(({name, cue, drift = 0, scale = 1}) => {
			const anchor = cue === undefined ? 0 : at(cue);
			const opacity = cue === undefined ? 1 : interpolate(absolute, [anchor, anchor + 10], [.6, 1], {...clamp, easing: Easing.out(Easing.quad)});
			const strike = scene === 6 && (name === '40_jaw' || name === '50_teeth')
				? Math.max(...[116, 142].map(wordIndex => {
					const t = at(wordIndex);
					return interpolate(absolute, [t - 3, t + 4, t + 28, t + 51], [0, 122, 122, 0], clamp);
				}))
				: 0;
			const fall = scene === 1 && name === '45_flake' ? -95 + 180 * progress : 0;
			const reveal = scene === 12 && name === '20_calendar'
				? `inset(0 ${interpolate(absolute, [at(208), at(215)], [58, 0], clamp)}% 0 0)`
				: undefined;
			return <Img key={name} src={staticFile(`${directory}/${name}.svg`)}
				style={{
					position: 'absolute', inset: 0, width: '100%', height: '100%',
					opacity: absolute < anchor ? 0 : opacity, clipPath: reveal,
					transform: `translate(${drift * progress + strike}px,${fall}px) scale(${scale})`,
				}}/>;
		})}
		{scene === 11 && <div style={{position: 'absolute', left: 116, top: 165, color: '#e4f2f6', fontFamily: fonts.body, fontSize: 26}}>Реконструкция</div>}
	</AbsoluteFill>;
};
