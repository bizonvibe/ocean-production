import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';

type SceneName = 'hud' | 'dive' | 'emerge' | 'lens' | 'reef' | 'light' | 'warmth' |
	'energy' | 'dark' | 'cold' | 'scarcity' | 'threshold' | 'adaptations' | 'abyss';

const cyan = '#90e4dd';
const ice = '#e2f7f4';
const coral = '#ffac89';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const years = [1620, 1750, 1900, 2026];

const Shark: React.FC<{t: number; thick?: boolean; color?: string}> = ({t, thick, color = cyan}) => {
	const tail = Math.sin(t * Math.PI * 2) * (thick ? 10 : 25);
	return <g fill={thick ? '#364952' : '#163948'} stroke={color} strokeWidth="4" strokeLinejoin="round">
		<path d={thick ? 'M206 20 Q313 -5 353 30 Q369 61 321 81 Q267 96 190 82 L134 124 L116 78 Q45 70 -62 34 L-104 38 L-125 18 L-60 17 Q13 -16 112 -7 L152 -37 L170 -5Z'
			: 'M197 13 Q282 -5 357 35 Q305 66 225 72 L134 113 L126 68 Q38 50 -66 27 L-104 30 L-119 11 L-60 9 Q31 -24 105 -9 L156 -85 L173 -1Z'} />
		<path d={`M-65 25 Q-123 ${15 + tail} -197 ${-77 + tail} L-180 ${22 + tail} L-210 ${84 + tail} Q-123 ${35 + tail} -65 27Z`} />
		<circle cx={thick ? 297 : 299} cy="32" r="6" fill={color} stroke="none" />
		{[0, 1, 2, 3, 4].map(i => <path key={i} d={`M${242 - i * 9} 34 l-4 17`} strokeWidth="2" opacity=".6" />)}
	</g>;
};

const field = Array.from({length: 48}, (_, i) => ({x: i * 421 % 1920, y: i * 187 % 1080, r: 1.2 + i % 4}));

const sceneLabels: Record<SceneName, string> = {
	hud: 'РИФ • ПОВЕРХНОСТЬ', dive: 'ПОГРУЖЕНИЕ', emerge: 'ГРЕНЛАНДСКАЯ АКУЛА', lens: 'ХРУСТАЛИК',
	reef: 'РЫВОК НА РИФЕ', light: 'СОЛНЕЧНЫЙ СВЕТ', warmth: 'ТЁПЛАЯ ВОДА',
	energy: 'ДОСТУПНАЯ ЭНЕРГИЯ', dark: 'СВЕТ ИСЧЕЗАЕТ', cold: 'ТЕПЛО УХОДИТ',
	scarcity: 'ПИЩИ СТАНОВИТСЯ МЕНЬШЕ', threshold: 'ПРАВИЛА МЕНЯЮТСЯ', adaptations: 'ВЫЖИВАНИЕ В ГЛУБИНЕ', abyss: 'ГРАНЬ ВОЗМОЖНОГО',
};

export const OceanAnimation: React.FC<{scene: SceneName}> = ({scene}) => {
	const frame = useCurrentFrame();
	const {fps, durationInFrames} = useVideoConfig();
	const t = frame / durationInFrames;
	const seconds = frame / fps;
	const tropic = ['hud', 'reef', 'light', 'warmth', 'energy'].includes(scene);
	const shade = tropic ? '#096576' : '#102538';
	const appetite = Math.max(1, Math.round(17 * (1 - t)));
	return <AbsoluteFill style={{background: `radial-gradient(ellipse at 47% ${tropic ? '5%' : '36%'}, ${shade}, #020610 82%)`, fontFamily: 'Arial, sans-serif'}}>
		{scene === 'lens' && <div style={{position: 'absolute', left: 600, width: 720, top: 210, height: 510, opacity: 1 - .55 * t}}>
			<div style={{position: 'absolute', inset: 0, perspective: 750}}>
				<div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `translateZ(${-240 + 610 * t}px) rotateY(${-38 + t * 19}deg) rotateX(12deg)`}}>
					{[-190, -138, -86, -34, 18, 70, 122, 174].map(depth => {
						const radius = Math.sqrt(1 - (depth / 235) ** 2);
						return <div key={depth} style={{position: 'absolute', width: 420 * radius, height: 360 * radius, left: 360 - 210 * radius, top: 250 - 180 * radius, border: `3px solid ${cyan}`, borderRadius: '50%', background: 'radial-gradient(ellipse, #85dfd633, transparent)', boxShadow: '0 0 20px #a4eee755', transform: `translateZ(${depth}px)`}} />;
					})}
				</div>
			</div>
		</div>}
		<svg viewBox="0 0 1920 1080" width="100%" height="100%">
			{field.map(({x, y, r}, i) => <circle key={i} cx={(x + seconds * (4 + i % 5)) % 1920} cy={(y + seconds * (scene === 'dive' ? -76 : 8) + 1800) % 1080} r={r} fill={cyan} opacity={tropic ? .18 : .10 + (i % 3) * .07} />)}
			<text x="115" y="130" fill={cyan} fontSize="26" fontWeight="700" letterSpacing="5">{sceneLabels[scene]}</text>

			{(scene === 'hud' || scene === 'reef' || scene === 'emerge') && <>
				<g transform={`translate(${scene === 'reef' ? 580 + 620 * t : scene === 'emerge' ? 745 + 90 * t : 690 + 180 * t} 560) scale(${scene === 'emerge' ? .6 + t * 1.26 : 1.25})`} opacity={scene === 'emerge' ? Math.min(1, t * 2.5) : 1}>
					{scene === 'emerge' ? <g transform="translate(140 0)">
						<path d={`M-30 -45 Q${-56 + 27 * Math.sin(seconds / 7 * Math.PI * 2)} -136 -18 -199 Q54 -120 33 -53Z`} fill="#163041" stroke="#436572" strokeWidth="3" />
						<path d="M-110 17 Q-191 7 -286 92 Q-191 78 -116 59 M110 17 Q191 7 286 92 Q191 78 116 59" fill="#253e4c" stroke="#476874" strokeWidth="4" />
						<path d="M-124 32 Q-122 -32 -62 -62 Q0 -93 62 -62 Q122 -32 124 32 Q113 103 0 108 Q-113 103 -124 32Z" fill="#47565e" stroke="#6b8a8d" strokeWidth="4" />
						<path d="M-61 65 Q0 90 61 65 Q0 82 -61 65Z" fill="#020915" stroke="#203842" strokeWidth="3" />
						<circle cx="-99" cy="9" r="8" fill="#a4ccaa" /><circle cx="99" cy="9" r="8" fill="#a4ccaa" />
						<path d={`M101 8 q26 ${5 + Math.sin(seconds) * 9} 34 28`} stroke="#e1eeea" strokeWidth="3" fill="none" opacity=".62" />
					</g> : <Shark t={seconds / .7} /> }
				</g>
				{scene === 'hud' && <g transform="translate(1260 365)">
					<path d="M38 194 A156 156 0 0 1 351 194" fill="none" stroke={cyan} strokeWidth="4" strokeDasharray="4 10" />
					<path d={`M194 193 l${28 + 90 * t} ${-135 + 72 * t}`} stroke={coral} strokeWidth="5" />
					<circle cx="194" cy="193" r="8" fill={coral} />
					<text x="194" y="267" textAnchor="middle" fill={ice} fontSize="30">СКОРОСТЬ</text>
					<text x="194" y="350" textAnchor="middle" fill={ice} fontSize="57">+24 °C</text>
					<text x="194" y="412" textAnchor="middle" fill={cyan} fontSize="25">ДОСТУПНАЯ ЭНЕРГИЯ</text>
					<path d="M54 445 H333" stroke="#214b53" strokeWidth="12" />
					<path d={`M54 445 h${240 - t * 44}`} stroke={coral} strokeWidth="12" />
				</g>}
			</>}

			{scene === 'dive' && <>
				<rect x="0" y="0" width="1920" height="1080" fill="#01020a" opacity={t * .63} />
				<path d="M380 250 V856 M380 250 h46 M380 452 h46 M380 654 h46 M380 856 h46" stroke={cyan} strokeWidth="3" opacity=".7" />
				<circle cx="380" cy={250 + t * 606} r="11" fill={coral} />
				<text x="495" y="273" fill={ice} fontSize="28">ПОВЕРХНОСТЬ</text>
				<text x="495" y="853" fill={ice} fontSize="28">ГЛУБИНА</text>
				<text x="1080" y="495" fill={ice} fontSize="86">{Math.round(24 * (1 - t))} °C</text>
				<text x="1084" y="586" fill={cyan} fontSize="31">ДАВЛЕНИЕ РАСТЁТ</text>
				<path d={`M1086 632 h${60 + t * 450}`} stroke={coral} strokeWidth="10" />
				<text x="1085" y="702" fill="#8aadbb" fontSize="24">Условная шкала</text>
			</>}

			{scene === 'lens' && <>

				<path d="M390 755 H1530" stroke="#617f8b" strokeWidth="3" />
				{years.map((year, index) => <g key={year} opacity={interpolate(t, [.08 + index * .17, .25 + index * .17], [.12, 1], clamp)}>
					<circle cx={390 + index * 380} cy="755" r="8" fill={coral} />
					<text x={390 + index * 380} y="824" fill={ice} textAnchor="middle" fontSize="54">{year}</text>
				</g>)}
				<text x="960" y="925" fill="#9ab5c2" textAnchor="middle" fontSize="24">Иллюстративная шкала</text>
			</>}

			{(scene === 'light' || scene === 'dark') && <>
				{[0, 1, 2, 3, 4].map(i => <path key={i} d={`M${540 + i * 200} 170 L${410 + i * 265 + 30 * t} ${scene === 'dark' ? 910 - 640 * t : 790} L${610 + i * 220} 170Z`} fill={scene === 'dark' ? '#444d95' : '#8bf7d1'} opacity={scene === 'dark' ? .33 - .30 * t : .16 + .1 * Math.sin(t * 6 + i)} />)}
				<path d="M0 924 Q460 802 960 920 T1920 892 V1080 H0Z" fill="#041218" />
			</>}

			{(scene === 'warmth' || scene === 'cold') && <g transform="translate(720 275)">
				<path d="M0 0 h58 v400 a78 78 0 1 1 -58 0Z" fill="#102732" stroke={cyan} strokeWidth="5" />
				<circle cx="29" cy="470" r="47" fill={scene === 'warmth' ? coral : '#82b4f2'} />
				<path d={`M29 466 V${scene === 'warmth' ? 148 - t * 65 : 135 + t * 239}`} stroke={scene === 'warmth' ? coral : '#82b4f2'} strokeWidth="18" strokeLinecap="round" />
				<text x="175" y="259" fill={ice} fontSize="105">{scene === 'warmth' ? '+24' : Math.round(24 * (1 - t))} °C</text>
			</g>}

			{(scene === 'energy' || scene === 'scarcity') && <>
				{field.slice(0, scene === 'energy' ? 45 : appetite).map(({x, y}, i) => <g key={i} transform={`translate(${145 + (x + t * 150) % 1630} ${295 + y % 520}) scale(${.55 + (i % 4) * .2})`}>
					<path d="M0 0 Q20 -18 51 0 Q20 18 0 0 L-17 -10 V10Z" fill={scene === 'energy' ? '#a6ead1' : '#6c89a3'} opacity={.55 + (i % 4) * .11} />
				</g>)}
			</>}

			{scene === 'threshold' && <g transform="translate(960 535)">
				{[0, 1, 2, 3, 4].map(i => <ellipse key={i} cx={70 * (1 - t)} rx={480 - i * 79 + t * 47} ry={229 - i * 32 + t * 28} fill="none" stroke={i === 3 ? coral : cyan} strokeWidth="3" opacity={.56 - i * .07} transform={`rotate(${-16 + i * (3 + t * 5)})`} />)}
				<circle cx={-310 + t * 410} cy={-110 + t * 122} r="8" fill={coral} />
			</g>}

			{scene === 'adaptations' && <g transform="translate(325 480)">
				{[
					['Химическая защита', 'M-55 32 L0 -48 L55 32Z M-53 33 L55 33'],
					['Подвижные челюсти', 'M-63 -37 Q0 -9 65 -27 M-63 39 Q0 8 65 28'],
					['Собственный свет', 'M0 -67 V67 M-67 0 H67 M-46 -47 L46 47 M46 -47 L-46 47'],
					['Жизнь под давлением', 'M-63 -44 L-31 -15 M63 -44 L31 -15 M-63 44 L-31 15 M63 44 L31 15'],
				].map(([label, path], i) => <g key={label} transform={`translate(${i * 415} 0)`} opacity={interpolate(t, [i * .14, .22 + i * .14], [.12, 1], clamp)}>
					<circle r="118" fill="#0a2533" stroke={cyan} strokeWidth="2" />
					<path d={path} stroke={i === 2 ? coral : ice} fill="none" strokeWidth="7" strokeLinecap="round" />
					<text y="181" fill={ice} fontSize="25" textAnchor="middle">{label}</text>
				</g>)}
			</g>}

			{scene === 'abyss' && <g transform={`translate(${965 + 280 * t} 556) scale(${1.3 - t * .5})`} opacity={1 - t * .85}>
				<Shark t={seconds / 7} thick color="#477c88" />
			</g>}
		</svg>
	</AbsoluteFill>;
};
