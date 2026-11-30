import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

export const BASE = 'projects/deep-sea-giants/ch01';
const stock = (file: string) => staticFile(`${BASE}/stock/${file}`);

export const OceanApproach: React.FC = () => {
	const frame = useCurrentFrame();
	const {durationInFrames} = useVideoConfig();
	const t = frame / durationInFrames;
	const horizon = interpolate(t, [0.24, 0.8], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	return <AbsoluteFill style={{background: '#010915', overflow: 'hidden'}}>
		<Img src={stock('ии-земля-и-тихий-океан-из-космоса.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1 + 2.5 * t ** 2})`}} />
		<AbsoluteFill style={{opacity: horizon, transform: `scale(${1.08 + t * 0.23})`}}>
			<Img src={stock('ии-темная-гладь-тихого-океана-у-поверхности.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
		</AbsoluteFill>
		<AbsoluteFill style={{background: `radial-gradient(ellipse at center, #c7f3ff ${8 + 12 * t}%, transparent 70%)`, opacity: 0.75 * Math.sin(Math.PI * horizon) ** 4}} />
	</AbsoluteFill>;
};

export const OceanSection: React.FC<{mode: 'scan' | 'volume' | 'scale'}> = ({mode}) => {
	const frame = useCurrentFrame();
	const {durationInFrames} = useVideoConfig();
	const t = frame / durationInFrames;
	const turn = Math.sin(t * 1.7);
	const reveal = Math.min(1, t * 3);
	const scan = 110 + t * 830;
	const isVolume = mode === 'volume';
	const isScale = mode === 'scale';
	return <AbsoluteFill style={{background: 'radial-gradient(ellipse at 55% 36%, #102c42, #020811 75%)', color: '#d4f7fa', fontFamily: 'Arial, sans-serif'}}>
		<div style={{position: 'absolute', top: 118, left: 112, letterSpacing: 5, color: '#66d4cf', fontSize: 24}}>ТИХИЙ ОКЕАН</div>
		<svg viewBox="0 0 1920 1080" width="100%" height="100%" aria-hidden="true">
			<defs>
				<linearGradient id="water" x2="0" y2="1">
					<stop stopColor="#176171" stopOpacity=".72" />
					<stop offset="1" stopColor="#030914" stopOpacity=".98" />
				</linearGradient>
				<radialGradient id="moon">
					<stop stopColor="#c6d2d8" />
					<stop offset=".78" stopColor="#778a96" />
					<stop offset="1" stopColor="#293945" />
				</radialGradient>
			</defs>
			<g transform={`translate(${isVolume ? 580 : 310} ${235 + 8 * turn}) skewY(${-4 + 4 * turn})`}>
				<path d="M0 110 L190 0 H1100 L910 110Z" fill="#0f3e51" stroke="#67d8d0" strokeWidth="2" />
				{Array.from({length: 9}, (_, i) => <path key={i} d={`M${i * 110} 110 l190 -110 M${i * 21} ${110 - i * 12} h910`} stroke="#51c4c5" opacity=".4" fill="none" />)}
				<path d="M0 110 H910 V607 L780 571 665 618 560 579 470 530 335 548 210 463 100 452 0 409Z" fill="url(#water)" stroke="#316779" strokeWidth="2" />
				<path d="M910 110 L1100 0 V494 L910 607Z" fill="#081a29" stroke="#316779" strokeWidth="2" />
				{Array.from({length: 7}, (_, i) => <path key={i} d={`M0 ${409 - i * 15} L100 ${452 - i * 15} 210 ${463 - i * 12} 335 ${548 - i * 13} 470 ${530 - i * 15} 560 ${579 - i * 11} 665 ${618 - i * 13} 780 ${571 - i * 13} 910 ${607 - i * 13}`} opacity={mode === 'scan' ? .72 - i * .08 : .24} fill="none" stroke="#51c4c5" strokeWidth="2" />)}
				{mode === 'scan' && <path d={`M${scan - 135} 110 l190 -110 M${scan - 135} 110 v390`} stroke="#9dfaf1" strokeWidth="3" opacity=".6" />}
				{isScale && <g transform={`translate(${620 + t * 18} ${360 - t * 20})`} opacity={reveal}>
					<circle r={16 - t * 10} fill="none" stroke="#ff9279" opacity=".6" />
					<circle r="4" fill="#ff9279" />
					<path d="M16 -10 L92 -73 H204" stroke="#ff9279" fill="none" />
					<text x="95" y="-90" fill="#ffc3b1" fontSize="24">КАЛЬМАР</text>
				</g>}
			</g>
			{isVolume && <g opacity={reveal}>
				<circle cx="365" cy="514" r="88" fill="url(#moon)" />
				<circle cx="342" cy="489" r="22" fill="#83919c" opacity=".7" />
				<circle cx="397" cy="538" r="14" fill="#435465" opacity=".6" />
				<text x="365" y="654" textAnchor="middle" fill="#cce4ea" fontSize="30">ПОВЕРХНОСТЬ ЛУНЫ</text>
				<text x="1060" y="515" textAnchor="middle" fill="#e4fcff" fontSize="66" fontWeight="700">1,3 млрд км³</text>
				<text x="1060" y="571" textAnchor="middle" fill="#8ed9dc" fontSize="28">ОБЪЁМ ОКЕАНА</text>
				<text x="365" y="710" textAnchor="middle" fill="#9aacb8" fontSize="23">Схема без масштаба</text>
			</g>}
		</svg>
	</AbsoluteFill>;
};

const particles = Array.from({length: 60}, (_, i) => ({
	x: (i * 431) % 1920,
	y: (i * 193) % 1080,
	size: 1 + (i % 5) * 0.5,
}));

export const SquidDescent: React.FC<{vanish?: boolean}> = ({vanish = false}) => {
	const frame = useCurrentFrame();
	const {durationInFrames} = useVideoConfig();
	const t = frame / durationInFrames;
	return <AbsoluteFill style={{background: 'radial-gradient(ellipse at 47% 38%, #0c2235, #020610 74%)', overflow: 'hidden'}}>
		<AbsoluteFill style={{opacity: vanish ? Math.max(0, 1 - 1.4 * t) : 0.75 + t * 0.25, transform: `scale(${vanish ? 1.05 - 0.17 * t : 1 + 0.23 * t}) translate(${t * 24}px, ${-t * 18}px)`}}>
			<Img src={stock('ии-силуэт-кальмара-в-толще-океана.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
		</AbsoluteFill>
		<svg width="1920" height="1080" aria-hidden="true">
			{particles.map(({x, y, size}, i) => <circle key={i} cx={(x + frame * (0.18 + i % 4 * 0.17)) % 1920} cy={(y + frame * .26) % 1080} r={size} fill="#97e4ec" opacity={.10 + (i % 7) * .045} />)}
		</svg>
	</AbsoluteFill>;
};
