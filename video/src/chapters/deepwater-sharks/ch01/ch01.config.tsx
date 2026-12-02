import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {musicVolumeFor} from '../../../chapter/build';
import {FootageLayer} from '../../../templates/Footage';
import {fonts} from '../../../theme';
import {SharkLayers} from './layers';
import {durations, edit, total} from './timeline';

const base = 'projects/deepwater-sharks/ch01';
const transition = 12 * 30;
const fadeFrames = 5 * 30;
const clamp = (n: number) => Math.max(0, Math.min(1,n));

export const ChapterOne: React.FC = () => <AbsoluteFill style={{background:'#04101b'}}>
	{edit.map((shot,i) => <Sequence key={shot.frame} from={shot.frame} durationInFrames={durations[i]}
		name={shot.kind === 'animation' ? shot.scene : shot.src}>
		{shot.kind === 'animation' ? <SharkLayers shot={shot} duration={durations[i]} /> : <>
			<FootageLayer showCredit={false} footage={{
				src:`${base}/stock/${shot.src}`, credit:shot.credit,
				kind:shot.kind === 'video' ? 'video' : 'image', startFromSeconds:shot.offset,
				zoom:shot.kind === 'video' ? [1,1.025] : [1.01,1.075], panX:-9, dim:.025,
			}}/>
			<div style={{position:'absolute',bottom:24,right:36,fontFamily:fonts.body,fontSize:20,color:'#fff'}}>{shot.credit}</div>
		</>}
	</Sequence>)}
	<Audio src={staticFile(`${base}/voice-trim-230ms.wav`)}/>
	<Sequence durationInFrames={transition} name="Inspired">
		<Audio src={staticFile(`${base}/audio/01 Inspired.mp3`)}
			volume={f => musicVolumeFor(-13.3)*clamp((transition-1-f)/fadeFrames)}/>
	</Sequence>
	<Sequence from={transition} durationInFrames={total-transition} name="Shadowlands 1 — Horizon">
		<Audio src={staticFile(`${base}/audio/02 Shadowlands 1 - Horizon.mp3`)}
			volume={f => musicVolumeFor(-16.4)*clamp(f/fadeFrames)*clamp((total-transition-1-f)/(fadeFrames-1))}/>
	</Sequence>
</AbsoluteFill>;
