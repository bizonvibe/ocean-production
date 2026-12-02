import {AbsoluteFill, Audio, Img, Sequence, staticFile} from 'remotion';
import {musicVolumeFor} from '../../../chapter/build';
import {FootageLayer} from '../../../templates/Footage';
import {fonts} from '../../../theme';
import {PressureArt} from './layers';

type Art = {start: number; scene: number};
type Media = {start: number; src: string; credit: string; trim?: number; rate?: number; zoom?: [number, number]};
const video = (start: number, src: string, credit: string, trim: number, rate?: number, zoom?: [number, number]): Media => ({start, src, credit, trim, rate, zoom});
const photo = (start: number, src: string, credit: string): Media => ({start, src, credit});
const generated = (start: number, src: string): Media => photo(start, src, 'Сгенерировано OpenAI');

const base = 'projects/deepwater-sharks/ch04';
export const pressureFrames = 4440;
const arctic = 'NOAA Ocean Exploration · Oceaneering-DSSI';
const edit: (Art | Media)[] = [
	video(0, 'ледокол-раскалывает-морской-лед.mp4', arctic, 10),
	{start: 334, scene: 2},
	{start: 681, scene: 3},
	video(861, 'жизнь-арктических-глубин.mp4', arctic, 15.8, .48, [1.28, 1.33]),
	{start: 1111, scene: 3},
	{start: 1219, scene: 4},
	{start: 1590, scene: 5},
	generated(1903, 'ии-гренландская-акула-у-каменистого-дна.jpg'),
	{start: 2051, scene: 6},
	photo(2162, 'хаукарль-сушка-мяса.jpg', 'David Stanley · CC BY 2.0'),
	photo(2310, 'хаукарль-исландское-блюдо.jpg', 'Audrey · CC BY 2.0'),
	video(2458, 'глубоководная-экспедиция-на-аляске.mp4', 'NOAA Ocean Exploration · Seascape Alaska', 8.5, .55),
	{start: 2618, scene: 7},
	video(2850, 'обыкновенный-тюлень-наблюдение-2024.webm', 'Alexis Lours · CC BY 4.0', 2),
	photo(2994, 'обыкновенные-тюлени-на-берегу.jpg', 'NOAA Fisheries'),
	generated(3142, 'ии-тюлень-отдыхает-под-водой-силуэт.jpg'),
	{start: 3290, scene: 8},
	{start: 3372, scene: 9},
	generated(3680, 'ии-гренландская-акула-плывет-в-ледяной-воде.jpg'),
	{start: 3828, scene: 10},
	{start: 3884, scene: 11},
	{start: 4235, scene: 12},
];

// The hypothesis starts with «полагают» in the retimed narration.
const hypothesisStart = 3029;
const hypothesisEnd = 3290;
const transition = 2441;
const fade = 150;
const ramp = (v: number) => Math.max(0, Math.min(1, v));

export const ChapterFour: React.FC = () => <AbsoluteFill style={{background: '#050e19'}}>
	{edit.map((shot, i) => {
		const duration = (edit[i + 1]?.start ?? pressureFrames) - shot.start;
		return <Sequence key={shot.start} from={shot.start} durationInFrames={duration}>
			{'scene' in shot ? <PressureArt scene={shot.scene} start={shot.start} duration={duration}/> : <>
				<FootageLayer showCredit={false} footage={{
					src: `${base}/stock/${shot.src}`, credit: shot.credit, kind: shot.trim === undefined ? 'image' : 'video',
					startFromSeconds: shot.trim, playbackRate: shot.rate, fit: 'cover', zoom: shot.zoom ?? [1, 1.07], origin: 'center', panX: 0,
				}}/>
				<div style={{position: 'absolute', right: 36, bottom: 24, color: '#fff', fontFamily: fonts.body, fontSize: 20}}>{shot.credit}</div>
			</>}
		</Sequence>;
	})}
	<Sequence from={hypothesisStart} durationInFrames={hypothesisEnd - hypothesisStart}>
		<Img src={staticFile(`${base}/svg/scene-08/layers/60_hypothesis.svg`)}
			style={{width: '100%', height: '100%'}}/>
	</Sequence>
	<Audio src={staticFile(`${base}/voice-edit.wav`)}/>
	<Sequence durationInFrames={transition}>
		<Audio src={staticFile(`${base}/audio/01 Dark Fog.mp3`)}
			volume={f => musicVolumeFor(-13.9) * ramp((transition - 1 - f) / fade)}/>
	</Sequence>
	<Sequence from={transition} durationInFrames={pressureFrames - transition}>
		<Audio src={staticFile(`${base}/audio/02 Lost Time.mp3`)}
			volume={f => musicVolumeFor(-17.6) * ramp(f / fade) * ramp((pressureFrames - transition - 1 - f) / (fade - 1))}/>
	</Sequence>
</AbsoluteFill>;
