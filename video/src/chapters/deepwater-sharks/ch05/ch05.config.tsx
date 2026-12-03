import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {musicVolumeFor} from '../../../chapter/build';
import {FootageLayer} from '../../../templates/Footage';
import {fonts} from '../../../theme';
import {HungerArt} from './layers';

type Art = {from: number; scene: number};
type Media = {from: number; src: string; credit: string; trim?: number; rate?: number; zoom?: [number, number]};
const stock = (from: number, src: string, credit: string, trim?: number, rate?: number, zoom?: [number, number]): Media =>
	({from, src, credit, trim, rate, zoom});
const generated = (from: number, src: string): Media => stock(from, src, 'Сгенерировано OpenAI');

const base = 'projects/deepwater-sharks/ch05';
export const hungerFrames = 3327;
const edit: (Art | Media)[] = [
	stock(0, 'обитатели-дна-в-свете-аппарата.mp4', 'NOAA Ocean Exploration', 10),
	{from: 200, scene: 1},
	generated(276, 'ии-морской-снег-в-свете-глубоководной-камеры.jpg'),
	{from: 418, scene: 2},
	stock(554, 'глубоководный-кальмар-в-луче-аппарата.mp4', 'NOAA Ocean Exploration · North Atlantic Stepping Stones', 15, .7, [1.25, 1.4]),
	{from: 863, scene: 3},
	stock(1000, 'акула-домовой-иллюстрация-каталога.jpg', 'Edgar R. Waite · Wikimedia Commons'),
	{from: 1111, scene: 4},
	generated(1302, 'ии-акула-домовой-с-вытянутым-рылом.jpg'),
	{from: 1413, scene: 5},
	{from: 1701, scene: 6},
	stock(1939, 'акула-домовой-графики-скорости-челюстей.jpg', 'K. Nakaya и соавт. · Scientific Reports'),
	{from: 2050, scene: 6},
	stock(2179, 'гигантский-кальмар-подходит-к-medusa-мексиканский-залив-2019.mp4', 'NOAA Ocean Exploration · Widder и Robinson', 12, .65),
	{from: 2221, scene: 7},
	stock(2270, 'плащеносная-акула-наблюдение-noaa.jpg', 'NOAA · Wikimedia Commons'),
	{from: 2381, scene: 8},
	{from: 2486, scene: 9},
	generated(2590, 'ии-плащеносная-акула-над-дном.jpg'),
	stock(2670, 'glass-giants.mp4', 'NOAA Ocean Exploration · Deep-Sea Symphony', 5.7, .8, [1.42, 1.53]),
	{from: 2784, scene: 10},
	{from: 2871, scene: 11},
	{from: 3068, scene: 12},
];

const transition = 2270;
const fade = 150;
const ramp = (value: number) => Math.max(0, Math.min(1, value));

export const ChapterFive: React.FC = () => <AbsoluteFill style={{background: '#050e19'}}>
	{edit.map((shot, index) => {
		const duration = (edit[index + 1]?.from ?? hungerFrames) - shot.from;
		return <Sequence key={shot.from} from={shot.from} durationInFrames={duration}>
			{'scene' in shot ? <HungerArt scene={shot.scene} start={shot.from} duration={duration}/> : <>
				<FootageLayer showCredit={false} footage={{
					src: `${base}/stock/${shot.src}`, credit: shot.credit, kind: shot.trim === undefined ? 'image' : 'video',
					startFromSeconds: shot.trim, playbackRate: shot.rate, fit: 'cover', zoom: shot.zoom ?? [1, 1.07],
				}}/>
				<div style={{position: 'absolute', right: 36, bottom: 24, color: '#fff', fontFamily: fonts.body, fontSize: 20}}>{shot.credit}</div>
			</>}
		</Sequence>;
	})}
	<Audio src={staticFile(`${base}/voice-edit.wav`)}/>
	<Sequence durationInFrames={transition}>
		<Audio src={staticFile(`${base}/audio/01 Ossuary 2 - Turn.mp3`)}
			volume={f => musicVolumeFor(-17.2) * ramp((transition - 1 - f) / fade)}/>
	</Sequence>
	<Sequence from={transition} durationInFrames={hungerFrames - transition}>
		<Audio src={staticFile(`${base}/audio/02 Interloper.mp3`)}
			volume={f => musicVolumeFor(-21.2) * ramp(f / fade) * ramp((hungerFrames - transition - 1 - f) / (fade - 1))}/>
	</Sequence>
</AbsoluteFill>;
