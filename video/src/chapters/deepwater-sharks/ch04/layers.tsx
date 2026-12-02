import {AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {fonts} from '../../../theme';
import cues from './animation-cues.json';

type Layer = {name: string; cue?: number; drift?: number; scale?: number};

const scenes: Record<number, Layer[]> = {
	1: [{name: '20_subject', drift: 20, scale: 1.7}, {name: '40_pressure', cue: 11}],
	2: [{name: '20_area', cue: 26}, {name: '30_loads', cue: 36}, {name: '60_annotation', cue: 36}],
	3: [{name: '20_protein', cue: 55, drift: 8}, {name: '30_solutes', cue: 68, drift: 12}],
	4: [{name: '20_protein', cue: 88, drift: 8}, {name: '30_solutes', cue: 96}, {name: '60_annotation', cue: 103}],
	5: [{name: '20_protein', drift: 8}, {name: '30_solutes', cue: 108}, {name: '60_annotation', cue: 118}],
	6: [{name: '20_subject', drift: 12}],
	7: [{name: '20_subject', drift: 20, scale: 1.75}, {name: '45_rhythm', cue: 175}],
	8: [{name: '20_subject', drift: 16, scale: 1.6}, {name: '60_hypothesis'}],
	9: [{name: '20_subject', drift: 8, scale: 1.85}],
	10: [{name: '20_ruler'}, {name: '40_segment', cue: 246}],
	11: [{name: '20_timeline'}, {name: '40_range', cue: 258}, {name: '60_annotation', cue: 258}, {name: '50_century', cue: 268}],
	12: [{name: '20_timeline'}, {name: '40_range', cue: 287}, {name: '60_annotation', cue: 290}],
};

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const PressureArt: React.FC<{scene: number; start: number; duration: number}> = ({scene, start, duration}) => {
	const frame = useCurrentFrame();
	const chapterFrame = start + frame;
	const folder = `scene-${String(scene).padStart(2, '0')}`;
	const sceneCues = cues.find(item => item.scene === scene)?.cues ?? [];
	const layers = [...scenes[scene], {name: '80_particles', drift: 18}];
	const phase = (wordIndex: number) => sceneCues.find(item => item.wordIndex === wordIndex)?.frame ?? Infinity;
	const depth = scene === 2 && chapterFrame >= phase(26);
	const speed = scene === 7 && chapterFrame >= phase(180);
	const metric: React.CSSProperties = {
		position: 'absolute', color: '#e4f2f6', fontFamily: fonts.body, fontSize: 40,
		top: 156, left: 0, right: 0, textAlign: 'center',
	};

	return <AbsoluteFill style={{background: 'radial-gradient(ellipse at 48% 38%, #152f43 0%, #050e19 78%)', overflow: 'hidden'}}>
		{layers.map(({name, cue, drift = 0, scale = 1}) => {
			const anchor = sceneCues.find(item => item.wordIndex === cue)?.frame;
			const visibility = anchor === undefined ? 1 : interpolate(chapterFrame, [anchor, anchor + 10], [.45, 1], {...clamp, easing: Easing.out(Easing.sin)});
			const opacity = anchor !== undefined && chapterFrame < anchor ? 0 : visibility;
			const progress = frame / Math.max(1, duration - 1);
			const pan = drift * (progress - .5);
			const formCue = phase(58);
			const deformation = scene === 3 && name === '20_protein' && chapterFrame >= formCue
				? interpolate(chapterFrame, [formCue, formCue + 32], [1, .83], clamp)
				: 1;
			const detailZoom = scale > 1 ? scale + .08 * progress : scale;
			const tailCycle = scene === 7 && name === '20_subject'
				? Math.sin(Math.PI * 2 * (chapterFrame - 2633) / 201) * 1.25
				: 0;
			const areaWord = phase(31);
			const clipPath = scene === 2 && name === '20_area' && chapterFrame < areaWord ? 'inset(0 0 20% 0)' : undefined;
			return <Img key={name} src={staticFile(`projects/deepwater-sharks/ch04/svg/${folder}/layers/${name}.svg`)}
				style={{position: 'absolute', inset: 0, width: '100%', height: '100%', opacity, clipPath, transform: `translateX(${pan}px) scale(${detailZoom}) scaleY(${deformation}) rotate(${tailCycle}deg)`}}/>;
		})}
		{depth && <div style={metric}>3 000 м</div>}
		{speed && <div style={{...metric, fontSize: 35}}>
			<div>За 5 с</div>
			<div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', width: 600, margin: '24px auto', gap: 14}}>
				<span>Акула</span><span>≈ 1,7 м</span>
				<span>Пешеход</span><span>≈ 7 м</span>
			</div>
		</div>}
	</AbsoluteFill>;
};
