import {AbsoluteFill, Easing, Img, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

type Key = [second: number, value: number];
type Motion = {
	x?: Key[];
	y?: Key[];
	scale?: Key[];
	opacity?: Key[];
	clipTop?: Key[];
	clipRight?: Key[];
	clipBottom?: Key[];
	origin?: string;
	linear?: boolean;
};
type Layer = [file: string, motion?: Motion];
type Scene = {folder: string; start: number; layers: Layer[]};

const water: Layer = ['00_background'];
const labels: Layer = ['90_labels'];
const reveal = (start: number, end: number, max = 1): Key[] => [[start, 0], [end, max]];
const scenes: Scene[] = [
	{folder: '01_twilight-depth', start: 0, layers: [
		water, ['10_column', {y: [[0, -28], [4, 0]], opacity: reveal(0, 4)}],
		['30_pitches', {clipBottom: [[3.3, 856], [4.3, 724], [6.3, 196]], linear: true}],
		['50_depth-scale', {clipBottom: [[3.3, 856], [4.3, 724], [6.3, 196]], linear: true}], labels,
	]},
	{folder: '02_false-bottom', start: 22, layers: [
		water, ['10_vessel'], ['20_seabed'], ['30_scatterers', {opacity: [[25, .38], [27, 1]]}],
		['50_ping', {opacity: [[22.99, 0], [23, 1]], clipBottom: [[23, 743], [25, 0]], linear: true}],
		['55_early-echo', {opacity: [[24.99, 0], [25, 1]], clipTop: [[25, 558], [26, 0]], linear: true}],
		['60_bottom-echo', {opacity: [[26.49, 0], [26.5, 1]], clipTop: [[26.5, 795], [28, 0]], linear: true}], labels,
	]},
	{folder: '03_vertical-migration', start: 42, layers: [
		water, ['45_migration-path', {opacity: reveal(47, 50)}],
		['10_distant-school', {y: [[49.7, 160], [54.9, 0], [57, 0], [63, 160]]}],
		['30_near-school', {y: [[49.7, 170], [54.9, -105], [57, -105], [63, 170]]}], labels,
	]},
	{folder: '04_silhouette', start: 64, layers: [
		water, ['10_surface-light', {scale: [[66, 1], [70, 1.06]], origin: '50% 31.3%'}],
		['30_fish-side', {x: [[64, -36], [73, 32]], opacity: [[70.9, 1], [74.9, 0]]}],
		['40_shadow-fish', {x: [[70.9, -320], [74.9, 145]], opacity: reveal(70.9, 72.3)}], labels,
	]},
	{folder: '05_counter-light', start: 84, layers: [
		water, ['20_shark-shadow', {opacity: [[90.5, 1], [93.5, .38]]}],
		['30_ventral-light', {opacity: reveal(90.5, 93.5, .72)}],
		['40_shark-lit', {opacity: reveal(90.5, 93.5, .75)}], labels,
	]},
	{folder: '06_cookiecutter-scale', start: 105, layers: [
		water, ['20_cookiecutter', {opacity: reveal(109.5, 111.5)}],
		['30_ruler', {opacity: reveal(109.5, 111.5), clipRight: [[109.5, 1540], [111.5, 0]]}],
		['50_photophore-macro', {scale: [[117, .94], [119, 1]], origin: '75.9% 49.7%', opacity: reveal(117, 119)}], labels,
	]},
	{folder: '07_matching-light', start: 126, layers: [
		water, ['20_before', {opacity: reveal(127, 130)}], ['40_after', {opacity: reveal(133.3, 135.3)}], labels,
	]},
	{folder: '08_collar-hypothesis', start: 147, layers: [
		water, ['20_collar-shark', {x: [[147, -30], [162, 13]]}],
		['30_tuna', {x: [[160, 174], [164, 0]], scale: [[160, .94], [164, 1]], origin: '78.6% 50.5%', opacity: reveal(159.5, 161)}],
		['50_collar-callout', {opacity: reveal(155.1, 157.1), clipRight: [[155.1, 1920], [157.1, 0]]}], labels,
	]},
	{folder: '09_bite-mechanics', start: 169, layers: [
		water, ['20_contact', {y: [[174.3, 35], [175.5, 0]], opacity: reveal(174.3, 175.5)}],
		['35_teeth', {opacity: reveal(181.5, 183.2), scale: [[181.5, .95], [183.2, 1]], origin: '49% 47.7%'}],
		['50_round-mark', {opacity: reveal(184.2, 187.2), scale: [[184.2, .96], [187.2, 1]]}], labels,
	]},
	{folder: '10_sonar-dome', start: 192, layers: [
		water, ['10_archive-frame'], ['20_fallback'],
		['30_reconstruction', {opacity: reveal(194.5, 196.5), scale: [[194.5, .985], [196.5, 1]], origin: '50% 49.5%'}],
		['50_marks', {opacity: reveal(200, 202)}], labels,
	]},
	{folder: '11_lanternshark', start: 214, layers: [
		water, ['20_lanternshark'], ['40_spine-light', {opacity: reveal(221.7, 224.7, .8)}],
		['50_spine-callout', {opacity: reveal(221.7, 224.7)}], labels,
	]},
	{folder: '12_ninja-lanternshark', start: 237, layers: [
		water, ['20_ninja', {x: [[238, -355], [251, 150]], y: [[238, 12], [251, -22]]}],
		['60_particles', {x: [[237, 0], [254, -66]], y: [[237, 0], [254, 28]], linear: true}], labels,
	]},
	{folder: '13_kitefin-scale', start: 254, layers: [
		water, ['20_kitefin', {opacity: reveal(260.5, 262.7)}], ['30_person', {opacity: reveal(260.5, 262.7)}],
		['50_rulers', {opacity: reveal(260.5, 262.7), clipRight: [[260.5, 1690], [262.7, 0]]}], labels,
	]},
	{folder: '14_kitefin-glow', start: 277, layers: [
		water, ['20_kitefin', {x: [[278, -155], [298, 180]], y: [[278, 15], [298, -23]]}],
		['40_belly-light', {x: [[278, -155], [298, 180]], y: [[278, 15], [298, -23]], opacity: [[282.3, .1], [285.3, .67]]}],
		['70_particles', {x: [[277, 0], [300, -90]], linear: true}], labels,
	]},
];

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const SVGScene: React.FC<{scene: Scene; end: number}> = ({scene, end}) => {
	const frame = useCurrentFrame();
	const {durationInFrames} = useVideoConfig();
	const second = scene.start + frame / Math.max(1, durationInFrames - 1) * (end - scene.start);
	const fade = end === 300 ? interpolate(second, [297, 300], [1, 0], {...clamp, easing: Easing.in(Easing.sin)}) : 1;
	return <AbsoluteFill style={{background: '#01050a', overflow: 'hidden'}}>
		<AbsoluteFill style={{opacity: fade}}>
			{scene.layers.map(([file, motion = {}]) => {
				const read = (keys: Key[] | undefined, fallback: number) => keys
					? interpolate(second, keys.map(([time]) => time), keys.map(([, value]) => value),
						{...clamp, easing: motion.linear ? Easing.linear : Easing.inOut(Easing.sin)})
					: fallback;
				const clip = motion.clipTop || motion.clipRight || motion.clipBottom
					? `inset(${read(motion.clipTop, 0)}px ${read(motion.clipRight, 0)}px ${read(motion.clipBottom, 0)}px 0)`
					: undefined;
				return <Img key={file}
					src={staticFile(`projects/deepwater-sharks/ch02/svg/scene-${scene.folder}/layers/${file}.svg`)}
					style={{position: 'absolute', width: '100%', height: '100%', opacity: read(motion.opacity, 1),
						transformOrigin: motion.origin, clipPath: clip,
						transform: `translate(${read(motion.x, 0)}px,${read(motion.y, 0)}px) scale(${read(motion.scale, 1)})`}} />;
			})}
		</AbsoluteFill>
	</AbsoluteFill>;
};

export const TwilightAnimation: React.FC<{test: boolean}> = ({test}) => {
	const {fps} = useVideoConfig();
	return <AbsoluteFill>{scenes.map((scene, i) => {
		const end = scenes[i + 1]?.start ?? 300;
		return <Sequence key={scene.folder} name={scene.folder}
			from={(test ? i * 5 : scene.start) * fps} durationInFrames={(test ? 5 : end - scene.start) * fps}>
			<SVGScene scene={scene} end={end} />
		</Sequence>;
	})}</AbsoluteFill>;
};
