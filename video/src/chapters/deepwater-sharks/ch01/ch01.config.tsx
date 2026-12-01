import {OffthreadVideo, staticFile} from 'remotion';
import type {ChapterConfig} from '../../../chapter/types';
import type {SceneSpec} from '../../../templates/types';
import {musicVolumeFor} from '../../../chapter/build';
import edit from './edit.json';

const base = 'projects/deepwater-sharks/ch01';
const totalSeconds = edit[edit.length - 1].end;
const voiceTrimSeconds = 0.23;
const voiceFile = `voice-trim-${Math.round(voiceTrimSeconds * 1000)}ms.wav`;
const tailFrames = 17;

export const deepwaterSharksCh01: ChapterConfig = {
	id: 'DeepwaterSharks-ch01',
	voiceover: {src: `${base}/${voiceFile}`, durationMs: 99421},
	leadInFrames: 0,
	tailFrames,
	fadeEdges: false,
	crossfadeFrames: 0,
	stockTarget: 0.52,
	shots: edit.map(({end, file, kind, credit, start}, index): SceneSpec => {
		const durationInFrames = Math.round((end - (edit[index - 1]?.end ?? 0)) * 30);
		const src = `${base}/${file}`;
		if (kind === 'animation') {
			return {
				type: 'custom',
				durationInFrames,
				component: () => <OffthreadVideo src={staticFile(src)} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />,
			};
		}
		return {
			type: 'footage',
			durationInFrames,
			footage: {src, kind: kind === 'image' ? 'image' : 'video', credit: credit ?? '', startFromSeconds: start},
		};
	}),
	music: {
		src: `${base}/audio/01 Inspired.mp3`, volume: musicVolumeFor(-13.3),
		once: true, fadeOutAtMs: 12000, fadeOutSeconds: 5,
	},
	sfx: [{
		src: `${base}/audio/02 Shadowlands 1 - Horizon.mp3`,
		atMs: 7000, durationSeconds: totalSeconds - 7,
		volume: musicVolumeFor(-16.4), fadeInSeconds: 5,
	}],
};
