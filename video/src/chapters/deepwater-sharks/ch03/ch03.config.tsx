import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {FootageLayer} from '../../../templates/Footage';
import {musicVolumeFor} from '../../../chapter/build';
import {fonts} from '../../../theme';
import {SensesArt} from './layers';
import {at, edit, frames, fps, total} from './timeline';
import music from './music.json';

const base='projects/deepwater-sharks/ch03';
const transition=at('нечего');
const fade=5*fps;
const factor=(v:number)=>Math.max(0,Math.min(v,1));
const Closing: React.FC = () => {
	const f=useCurrentFrame();
	return <AbsoluteFill style={{background:'#000',opacity:factor(f/(fps-1))}}/>;
};
export const ChapterThree: React.FC = () => <AbsoluteFill style={{background:'#040c16'}}>
	{edit.map((shot,i)=><Sequence key={shot.frame} from={shot.frame} durationInFrames={frames[i]}
		name={shot.kind==='animation' ? shot.phase : shot.src}>
		{shot.kind==='animation' ? <SensesArt shot={shot} duration={frames[i]}/> : <>
			<FootageLayer showCredit={false} footage={{
				src:`${base}/stock/${shot.src}`,credit:shot.credit,kind:shot.kind==='video'?'video':'image',
				startFromSeconds:shot.trim,playbackRate:shot.src==='eyes.mp4'?.35:1,fit:shot.src==='rov.jpg'?'contain':'cover',
				zoom:shot.kind==='video'?[1,1.016]:[1.01,1.073],origin:'center',panX:0,dim:.025,
			}}/>
			<div style={{position:'absolute',right:36,bottom:24,color:'#fff',fontFamily:fonts.body,fontSize:20}}>{shot.credit}</div>
		</>}
	</Sequence>)}
	<Sequence from={total-fps} durationInFrames={fps}><Closing/></Sequence>
	<Audio src={staticFile(`${base}/voice-edit.wav`)}/>
	<Sequence durationInFrames={transition} name="The Snow Queen">
		<Audio src={staticFile(`${base}/audio/01 The Snow Queen.mp3`)}
			volume={f=>musicVolumeFor(music.snowQueen)*factor(f/fps)*factor((transition-1-f)/fade)}/>
	</Sequence>
	<Sequence from={transition} durationInFrames={total-transition} name="Ossuary 6 — Air">
		<Audio src={staticFile(`${base}/audio/02 Ossuary 6 - Air.mp3`)}
			volume={f=>musicVolumeFor(music.ossuary)*factor(f/fade)*factor((total-transition-1-f)/(fade-1))}/>
	</Sequence>
</AbsoluteFill>;
