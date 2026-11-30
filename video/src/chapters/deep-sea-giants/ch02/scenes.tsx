import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {AnimatedImage, type ImageMotion} from '../../../chapter/AnimatedImage';

export const BASE = 'projects/deep-sea-giants/ch02';
export const AI = 'AI-generated reconstruction';
export const stock = (file: string) => `${BASE}/stock/${file}`;

const theme = {
	color: '#dcf4f5',
	background: 'radial-gradient(ellipse at 38% 30%, #153346, #030a13 76%)',
	fontFamily: 'Arial, sans-serif',
};

const heading: React.CSSProperties = {
	position: 'absolute', left: 120, top: 95, color: '#81d8d4',
	fontSize: 28, letterSpacing: 5, fontWeight: 700,
};

export const Reconstruction: React.FC<{
	file: string;
	motion?: ImageMotion;
	depth?: boolean;
}> = ({file, motion = 'push-in', depth}) => {
	const frame = useCurrentFrame();
	const {durationInFrames} = useVideoConfig();
	const progress = frame / durationInFrames;
	return <AbsoluteFill style={{background: '#020710'}}>
		<AnimatedImage src={stock(file)} motion={motion} strength={1.5} />
		<AbsoluteFill style={{background: 'linear-gradient(90deg, #02091612, transparent 50%, #02091688)'}} />
		{depth && <div style={{position: 'absolute', right: 100, top: 190, width: 210, height: 640, color: '#dffafa', font: '25px Arial'}}>
			<div style={{height: '100%', borderLeft: '2px solid #71d9d6', display: 'flex', justifyContent: 'space-between', flexDirection: 'column', paddingLeft: 21}}>
				<span>Поверхность</span><span>500 м</span><span>1 000 м</span>
			</div>
			<div style={{position: 'absolute', left: -8, top: `${6 + progress * 84}%`, width: 16, height: 16, borderRadius: '50%', background: '#ff9879', boxShadow: '0 0 24px #ff9879'}} />
		</div>}
	</AbsoluteFill>;
};

export const Sonar: React.FC<{returning?: boolean}> = ({returning}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const speed = returning ? 1.8 : 1;
	return <AbsoluteFill style={theme}>
		<div style={heading}>{returning ? 'ЭХО ОТ ДОБЫЧИ' : 'ЭХОЛОКАЦИЯ КАШАЛОТА'}</div>
		<svg viewBox="0 0 1920 1080" width="100%" height="100%">
			<path d="M166 603 Q263 496 418 482 L611 466 Q737 468 775 525 L777 612 Q758 664 658 678 L502 674 Q375 655 296 608 Q207 690 139 659 Q206 636 166 603Z" fill="#26495a" stroke="#6dbec1" strokeWidth="4" />
			<path d="M519 641 Q611 615 758 627" fill="none" stroke="#76c2c4" strokeWidth="2" />
			<circle cx="708" cy="609" r="4" fill="#d2f8ee" />
			<circle cx="759" cy="548" r="9" fill="#84eee1" />
			{[0, 1, 2, 3].map(i => {
				const t = (frame / fps * .47 * speed + i / 4) % 1;
				const x = returning ? 1460 - 665 * t : 799 + 665 * t;
				const spread = 14 + t * 105;
				return <path key={i} d={`M${x} ${548 - spread} Q${x + (returning ? -48 : 48)} 548 ${x} ${548 + spread}`} fill="none" stroke={returning ? '#ff9b81' : '#78e0db'} strokeWidth="4" opacity={.78 * (1 - t)} />;
			})}
			<g transform={`translate(1500 ${547 + Math.sin(frame / 30) * 14})`} fill="none" stroke="#ff9b81" strokeWidth="4">
				<path d="M0 -33 Q25 -4 0 19 Q-25 -4 0 -33ZM0 17 Q-27 30 -23 61 M0 17 Q24 35 18 67 M3 17 Q2 37 0 79" />
			</g>
			<text x="160" y="824" fill="#87b5bf" fontSize="27">Схема распространения сигнала</text>
		</svg>
	</AbsoluteFill>;
};

export const Sucker: React.FC<{scar?: boolean}> = ({scar}) => {
	const frame = useCurrentFrame();
	const {durationInFrames} = useVideoConfig();
	const t = frame / durationInFrames;
	const reveal = interpolate(t, [0, .45], [0, 1], {extrapolateRight: 'clamp'});
	return <AbsoluteFill style={theme}>
		<div style={heading}>{scar ? 'КАК МЕНЯЕТСЯ РУБЕЦ' : 'ПРИСОСКА КАЛЬМАРА'}</div>
		<svg viewBox="0 0 1920 1080" width="100%" height="100%">
			<g transform={`translate(${scar ? 650 : 745} 540) rotate(${-12 + t * 21})`}>
				<circle r="240" fill="#142c3e" stroke="#325a6c" strokeWidth="2" />
				<circle r={scar ? 120 + t * 76 : 150} fill="#071521" stroke="#ff9b81" strokeWidth={scar ? 8 : 20} strokeDasharray={scar ? '7 10' : undefined} />
				{!scar && Array.from({length: 28}, (_, i) => <path key={i} d="M-9 -146 L0 -121 L9 -146" fill="#ffbea7" transform={`rotate(${i * 360 / 28})`} />)}
			</g>
			<g opacity={reveal} fill="#d6f3f1" strokeWidth="2">
				<path d={scar ? 'M803 500 L1040 393 H1330' : 'M850 442 L1060 340 H1330'} fill="none" stroke="#84d9d4" />
				<text x="1080" y={scar ? 370 : 316} fontSize="37">{scar ? 'След на растущей коже' : 'Кольцо с зубцами'}</text>
				<text x="1080" y={scar ? 448 : 394} fill="#8cb6c3" fontSize="27">{scar ? 'Схема. Размер условный' : 'Схема строения'}</text>
			</g>
		</svg>
	</AbsoluteFill>;
};

export const Beak: React.FC = () => {
	const frame = useCurrentFrame();
	const {durationInFrames} = useVideoConfig();
	const t = frame / durationInFrames;
	return <AbsoluteFill style={theme}>
		<div style={heading}>КЛЮВ КАЛЬМАРА</div>
		<Img src={staticFile(stock('ии-клювы-кальмаров-на-лотке.jpg'))} style={{position: 'absolute', left: 115, top: 200, width: 1080, height: 680, objectFit: 'cover', borderRadius: 8, transform: `scale(${1 + t * .04})`}} />
		<svg viewBox="0 0 1920 1080" width="100%" height="100%" style={{position: 'absolute'}}>
			<g transform={`translate(1255 375) rotate(${-7 + t * 12} 220 170)`}>
				<path d="M40 260 Q109 33 349 38 Q429 57 456 120 Q318 85 239 186 Q185 258 40 260Z" fill="#332630" stroke="#ffb59b" strokeWidth="4" />
				<path d="M97 295 Q215 296 309 183 Q327 161 351 164 Q338 265 263 301 Q187 337 97 295Z" fill="#2b3944" stroke="#73d2d0" strokeWidth="4" />
			</g>
			<text x="1270" y="757" fill="#a0c3cb" fontSize="27">Условная схема</text>
		</svg>
	</AbsoluteFill>;
};
