import {AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {musicVolumeFor} from '../../../chapter/build';
import {fonts} from '../../../theme';
import {FootageLayer} from '../../../templates/Footage';
import {PUSH_FRAMES, SubscribePush} from '../../../intro/SubscribePush';
import {ChapterArt} from './ChapterArt';
import {cuts, durationInFrames, fadeMusicAt, FPS, wordFrame, type Cut} from './Timeline';

const base = 'projects/deepwater-sharks/ch02';
const limit = (n: number) => Math.max(0, Math.min(1, n));
const crossfade = 6 * FPS;

const Credit: React.FC<{text: string; left?: boolean}> = ({text, left}) => <div style={{
	position:'absolute', bottom:24, ...(left ? {left:36} : {right:36}), fontFamily:fonts.body, fontSize:20,
	background:'rgba(2,10,18,.65)', padding:'5px 12px', borderRadius:3, color:'#e0e8e8',
}}>{text}</div>;

const Shot: React.FC<{shot: Cut; duration: number}> = ({shot, duration}) => {
	const frame = useCurrentFrame();
	if (shot.kind === 'animation') return <><ChapterArt shot={shot} length={duration}/><Credit text="Ocean Animations · схема"/></>;
	if (shot.id === 'echogram') return <AbsoluteFill style={{background:'linear-gradient(140deg,#0b2935,#030c17)',fontFamily:fonts.body,color:'#eff6f5'}}>
		<div style={{position:'absolute',top:180,left:96,fontSize:51}}>Слой организмов на эхограмме</div>
		<div style={{position:'absolute',top:325,left:96,width:1728,height:405,overflow:'hidden'}}>
			<Img src={staticFile(`${base}/stock/${shot.src}`)} style={{width:'100%',height:'100%',objectFit:'cover',transformOrigin:'left center',transform:`scale(${1+.035*frame/duration})`}}/>
		</div>
		<div style={{position:'absolute',top:785,left:100,fontSize:34,color:'#ddafa7'}}>Красная линия — путь аппарата</div>
		<Credit text={shot.credit!}/>
	</AbsoluteFill>;
	const scientific = ['photophores', 'study'].includes(shot.id);
	return <><FootageLayer showCredit={false} footage={{
		src: `${base}/stock/${shot.src}`, credit: shot.credit ?? '', kind: shot.kind === 'video' ? 'video' : 'image',
		startFromSeconds: shot.offset, dim: scientific ? 0 : .025,
		fit: scientific ? 'contain' : 'cover', zoom: scientific ? [1, 1.012] : [1.015, 1.075],
		origin: shot.origin, panX: scientific ? 0 : -10,
		label: shot.kind === 'reconstruction' ? 'ИИ-реконструкция'
			: shot.id === 'study' && frame >= wordFrame('2021') - shot.start ? '2021 · Dalatias licha' : undefined,
	}}/><Credit text={shot.credit!} left={shot.id === 'photophores'}/></>;
};

export const ChapterTwo: React.FC = () => <AbsoluteFill style={{background:'#020811'}}>
	{cuts.map((shot, i) => {
		const duration = (cuts[i + 1]?.start ?? durationInFrames) - shot.start;
		return <Sequence key={shot.id} name={shot.id} from={shot.start} durationInFrames={duration}>
			<Shot shot={shot} duration={duration} />
		</Sequence>;
	})}
	<Sequence from={wordFrame('жертвы')} durationInFrames={PUSH_FRAMES} name="Подписка"><SubscribePush/></Sequence>
	<Audio src={staticFile(`${base}/voice-edit.wav`)}/>
	<Sequence durationInFrames={fadeMusicAt+crossfade} name="Unwritten Return">
		<Audio src={staticFile(`${base}/audio/unwritten.mp3`)}
			volume={f => musicVolumeFor(-17.8)*Math.cos(Math.PI/2*limit((f-fadeMusicAt)/crossfade))}/>
	</Sequence>
	<Sequence from={fadeMusicAt} durationInFrames={durationInFrames-fadeMusicAt} name="Ossuary 4 — Animate">
		<Audio src={staticFile(`${base}/audio/ossuary.mp3`)}
			volume={f => musicVolumeFor(-16.1)*Math.sin(Math.PI/2*limit(f/crossfade))*limit((durationInFrames-fadeMusicAt-f)/(3*FPS))}/>
	</Sequence>
</AbsoluteFill>;
