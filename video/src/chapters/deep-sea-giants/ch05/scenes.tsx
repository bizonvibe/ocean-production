import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {ease, mix, p, rand, wave, type TimeMap} from '../../../svg/motion';
import {fonts} from '../../../theme';
import {Squid} from '../ch01/scenes';

/**
 * Глава 5 «Анатомия пелагического стелса» (сценарий «Тайны глубоководных гигантов»).
 * Раскадровки в ocean-animations нет — сцены нарисованы здесь в стиле глав 1–2
 * (глубокий синий, бирюзовые линии, коралловые акценты, «морской снег»).
 * Время — собственная шкала сцены в секундах (растягивается по якорям озвучки).
 * Текст в кадре — только цифры и единицы.
 */
type P = {tz: TimeMap};

const TURQ = '#46e0d4';
const CORAL = '#ff7a5c';

const useT = (tz: TimeMap) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	return tz(f / fps);
};

const Snow: React.FC<{t: number; n?: number; o?: number; seed?: number}> = ({t, n = 90, o = 0.45, seed = 900}) => (
	<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
		{Array.from({length: n}, (_, i) => {
			const x = (rand(i + seed) * 1920 + wave(t, 7 + rand(i + 7) * 6, 16, rand(i + 3))) % 1920;
			const y = ((((rand(i + seed + 11) * 1080 + t * (6 + rand(i + 5) * 12)) % 1180) + 1180) % 1180) - 50;
			return <circle key={i} cx={x} cy={y} r={0.8 + rand(i + 13) * 2} fill="#cfefff" opacity={o * (0.3 + 0.7 * rand(i + 17))} />;
		})}
	</svg>
);

const Txt: React.FC<{x: number; y: number; o: number; size?: number; color?: string; anchor?: 'start' | 'middle' | 'end'; children: React.ReactNode}> = ({
	x,
	y,
	o,
	size = 34,
	color = '#e6f7ff',
	anchor = 'middle',
	children,
}) => (
	<text x={x} y={y} fontFamily={fonts.display} fontSize={size} fontWeight={700} fill={color} textAnchor={anchor} opacity={o}>
		{children}
	</text>
);

// ─── Сцена 1 — батипелагиаль: 1–4 км, нет стен, потолка и дна (0–15) ───
/** Куб-«комната» в перспективе; грани гаснут по одной. */
const CUBE_V = [-1, 1].flatMap((x) => [-1, 1].flatMap((y) => [-1, 1].map((z) => [x, y, z])));
const proj = (v: number[], a: number, tilt: number, s: number, cx: number, cy: number) => {
	const [x0, y0, z0] = v;
	const x1 = x0 * Math.cos(a) + z0 * Math.sin(a);
	const z1 = -x0 * Math.sin(a) + z0 * Math.cos(a);
	const y2 = y0 * Math.cos(tilt) - z1 * Math.sin(tilt);
	const z2 = y0 * Math.sin(tilt) + z1 * Math.cos(tilt);
	const k = 4.2 / (z2 + 4.2);
	return [cx + x1 * s * k, cy + y2 * s * k, z2] as const;
};
// индексы вершин по граням (обход по периметру); вершина i = (x, y, z) из CUBE_V
const FACES = {
	ceiling: [0, 1, 5, 4],
	floor: [2, 3, 7, 6],
	left: [0, 1, 3, 2],
	right: [4, 5, 7, 6],
	back: [1, 5, 7, 3],
	front: [0, 4, 6, 2],
};
export const SceneVoid: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	// фаза 1: колонка глубин, подсветка 1–4 км
	const col = p(t, 0.2, 1.4, ease.outCubic);
	const band = p(t, 1.4, 3.2, ease.inOutCubic);
	const toCube = p(t, 4.2, 5.6, ease.inOutCubic);
	// фаза 2: куб-комната, грани гаснут по словам
	const walls = p(t, 7, 8.2);
	const ceil = p(t, 8.6, 9.6);
	const floor = p(t, 10, 11);
	const endless = p(t, 11.2, 14, ease.inOutSine);
	const a = 0.55 + 0.12 * t;
	const s = mix(300, 420, endless);
	const cx = 1060;
	const cy = 540;
	const P3 = CUBE_V.map((v) => proj(v, a, 0.32, s, cx, cy));
	const poly = (ids: number[]) => ids.map((i) => `${P3[i][0].toFixed(1)},${P3[i][1].toFixed(1)}`).join(' ');
	const faceOp: Record<keyof typeof FACES, number> = {
		left: 1 - walls,
		right: 1 - walls,
		back: 1 - walls,
		front: 1 - walls,
		ceiling: 1 - ceil,
		floor: 1 - floor,
	};
	const fill: Record<keyof typeof FACES, string> = {left: '#0b3352', right: '#0b3352', back: '#08263f', front: '#0d3a5c', ceiling: '#1a6a8f', floor: '#05192b'};
	const H = (d: number) => mix(170, 960, d / 5000);
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: 'radial-gradient(ellipse at 55% 45%, #0a2a47 0%, #04162a 50%, #010409 90%)'}}>
			<Snow t={t} o={0.3 + 0.3 * endless} n={110} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, transform: `scale(${1.02 + 0.04 * p(t, 0, 15)})`}}>
				<defs>
					<linearGradient id="dsg5-col" x1="0" y1="0" x2="0" y2="1">
						<stop offset="0" stopColor="#2a9fd0" />
						<stop offset="0.2" stopColor="#0b4a72" />
						<stop offset="0.5" stopColor="#041d33" />
						<stop offset="1" stopColor="#010509" />
					</linearGradient>
				</defs>
				{/* колонка глубин 0–5000 м */}
				<g opacity={col * (1 - 0.75 * toCube) * (1 - p(t, 10, 11.5))} transform={`translate(${mix(560, 260, toCube)} 0)`}>
					<rect x={-70} y={170} width={140} height={790} rx={10} fill="url(#dsg5-col)" stroke={TURQ} strokeWidth={2} opacity={0.95} />
					{[0, 1000, 2000, 3000, 4000, 5000].map((d) => (
						<g key={d}>
							<line x1={-90} x2={-70} y1={H(d)} y2={H(d)} stroke={TURQ} strokeWidth={3} />
							<Txt x={-104} y={H(d) + 11} o={0.85} size={30} anchor="end" color={d === 1000 || d === 4000 ? '#e6f7ff' : '#7fb6cf'}>
								{`${d} м`}
							</Txt>
						</g>
					))}
					{/* батипелагиаль */}
					<rect x={-74} y={H(1000)} width={148} height={(H(4000) - H(1000)) * band} fill={CORAL} opacity={0.18} />
					<path
						d={`M90,${H(1000)} h40 v${(H(4000) - H(1000)) * band} h-40`}
						fill="none"
						stroke={CORAL}
						strokeWidth={5}
						strokeLinejoin="round"
					/>
					<Txt x={150} y={(H(1000) + H(4000)) / 2 + 18} o={p(t, 2.6, 3.4)} size={52} anchor="start" color={CORAL}>
						1–4 км
					</Txt>
				</g>
				{/* «комната» с гранями */}
				<g opacity={toCube}>
					{(['back', 'floor', 'left', 'right', 'ceiling', 'front'] as (keyof typeof FACES)[])
						.map((k) => ({k, z: FACES[k].reduce((acc, i) => acc + P3[i][2], 0)}))
						.sort((x, y) => y.z - x.z)
						.map(({k}) => (
							<polygon key={k} points={poly(FACES[k])} fill={fill[k]} fillOpacity={0.8 * faceOp[k]} stroke={TURQ} strokeWidth={3} strokeOpacity={0.9 * faceOp[k]} strokeLinejoin="round" />
						))}
				</g>
				{/* бескрайняя пустота: полёт сквозь частицы во все стороны */}
				<g opacity={p(t, 9.6, 11.4)}>
					{Array.from({length: 140}, (_, i) => {
						const X = (rand(i + 3100) - 0.5) * 2400;
						const Yv = (rand(i + 3200) - 0.5) * 1500;
						const z = (((rand(i + 3300) * 10 - (t - 9.6) * 1.1) % 10) + 10) % 10 + 0.4;
						const k = 1 / z;
						const x = cx + X * k;
						const y = cy + Yv * k;
						return <circle key={i} cx={x} cy={y} r={Math.min(7, 2.2 * k * 3)} fill={i % 9 === 0 ? TURQ : '#cfefff'} opacity={Math.min(0.85, 0.15 + 0.25 * k * 3) * (1 - p(z, 7, 10.4))} />;
					})}
				</g>
			</svg>
		</AbsoluteFill>
	);
};

// ─── Сцена 2 — риф с укрытием против открытой воды (0–14) ─────────
const Fish: React.FC<{t: number; color?: string; stroke?: string; fillO?: number}> = ({t, color = '#ffd27a', stroke = 'none', fillO = 1}) => {
	const tail = 10 * Math.sin(t * 6);
	return (
		<g>
			<path d={`M60,0 C40,-34 -30,-36 -60,0 C-30,36 40,34 60,0 Z`} fill={color} fillOpacity={fillO} stroke={stroke} strokeWidth={3} />
			<path d={`M-56,0 L-96,${-26 + tail} L-90,0 L-96,${26 + tail} Z`} fill={color} fillOpacity={fillO} stroke={stroke} strokeWidth={3} strokeLinejoin="round" />
			<circle cx={34} cy={-6} r={6} fill="#0b1620" opacity={Math.max(0.6, fillO)} />
		</g>
	);
};

export const SceneReef: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const swimIn = p(t, 0.4, 4, ease.inOutSine);
	const pan = p(t, 5, 8, ease.inOutCubic);
	const hideFail = p(t, 8.5, 9.5);
	const ghost = p(t, 10, 12, ease.inOutSine);
	const split = p(t, 12.2, 13.6, ease.outBack(1.2));
	// мир шире экрана: риф слева (0–1920), открытая вода справа (1920–3840)
	const camX = -1920 * pan;
	// рыба 1 прячется в расщелину; рыба 2 — в открытой воде
	const f1x = mix(1500, 700, swimIn);
	const f1y = mix(420, 640, swimIn) + wave(t, 3, 6);
	const f2x = 1920 + 960 + wave(t, 6, 30);
	const f2y = 520 + wave(t, 4, 14);
	return (
		<AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#021120'}}>
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, transform: `scale(${1 + 0.08 * p(t, 8, 14, ease.inOutSine)})`}}>
				<defs>
					<linearGradient id="dsg5-reef-bg" x1="0" y1="0" x2="1" y2="0">
						<stop offset="0" stopColor="#1b7da0" />
						<stop offset="0.5" stopColor="#0e4d73" />
						<stop offset="1" stopColor="#031427" />
					</linearGradient>
				</defs>
				<g transform={`translate(${camX} 0)`}>
					<rect x={0} y={0} width={3840} height={1080} fill="url(#dsg5-reef-bg)" />
					{/* лучи у рифа */}
					{Array.from({length: 5}, (_, i) => (
						<path key={i} d={`M${150 + i * 300},0 L${60 + i * 330},900 L${140 + i * 330},900 Z`} fill="#c9f4ff" opacity={0.06 + 0.03 * Math.sin(t * 0.8 + i)} />
					))}
					{/* риф: камни и кораллы */}
					<path d="M0,1080 L0,700 C120,640 200,560 330,580 C420,590 470,660 560,640 L600,760 L640,640 C760,600 820,520 960,560 C1080,600 1120,720 1260,760 C1400,800 1500,860 1700,900 L1900,1080 Z" fill="#2c3c4a" />
					<path d="M600,760 L560,640 C590,700 610,700 640,640 Z" fill="#0b141c" />
					<rect x={572} y={640} width={56} height={150} fill="#0b141c" rx={20} />
					{Array.from({length: 9}, (_, i) => {
						const x = 120 + i * 170;
						const h = 90 + rand(i + 40) * 90;
						const sway = wave(t, 3 + rand(i) * 2, 6, rand(i + 4));
						const base = 640 + 120 * Math.abs(Math.sin(i));
						return (
							<g key={i}>
								<path d={`M${x},${base} q${-20 + sway},${-h * 0.5} ${sway * 1.6},${-h}`} stroke={i % 2 ? CORAL : '#ff9eb5'} strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.85} />
								<path d={`M${x + 18},${base} q${10 + sway},${-h * 0.4} ${24 + sway * 1.4},${-h * 0.75}`} stroke={i % 2 ? '#ffb27a' : CORAL} strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.8} />
							</g>
						);
					})}
					{/* рыба на рифе уходит в расщелину */}
					<g transform={`translate(${f1x} ${f1y}) scale(${mix(1, 0.7, swimIn)}) scale(-1 1)`} opacity={1 - p(t, 3.4, 4.4)}>
						<Fish t={t} />
					</g>
					{/* открытая вода: ни одного укрытия */}
					<g transform={`translate(${f2x} ${f2y}) scale(1.6)`}>
						<g opacity={1 - ghost * 0.85}>
							<Fish t={t} />
						</g>
						<g opacity={ghost}>
							<Fish t={t} color="#bfe9ff" stroke="#bfe9ff" fillO={0.08} />
						</g>
					</g>
					{/* хищник проплывает мимо: укрыться негде */}
					<g transform={`translate(${1920 + mix(2400, 300, p(t, 6.8, 12.5, ease.inOutSine))} ${330 + wave(t, 5, 20)}) scale(2.6)`} opacity={0.75 * p(t, 6.8, 7.6) * (1 - p(t, 11.8, 12.5))}>
						<path d={`M-160,0 C-120,-40 0,-60 120,-30 L170,${-60 + wave(t, 1.2, 8)} L150,0 L170,${60 + wave(t, 1.2, 8)} L120,30 C0,60 -120,40 -160,0 Z`} fill="#06182a" />
						<path d="M-20,-44 L20,-100 L40,-46 Z" fill="#06182a" />
						<circle cx={-120} cy={-6} r={4} fill="#9fe8ff" opacity={0.8} />
					</g>
					{/* «нигде не спрятаться»: круги поиска вокруг рыбы */}
					{[0, 1].map((k) => {
						const s = ((t * 0.5 + k * 0.5) % 1) * hideFail * (1 - ghost);
						return <circle key={k} cx={f2x} cy={f2y} r={80 + 420 * s} fill="none" stroke={CORAL} strokeWidth={3 * (1 - s)} opacity={0.7 * (1 - s) * hideFail * (1 - ghost)} />;
					})}
					{/* два пути невидимости: красный и прозрачный */}
					<g opacity={split}>
						<g transform={`translate(${f2x - 380 * split} ${f2y + 260}) scale(1.1)`}>
							<Fish t={t + 1} color="#b3202a" />
						</g>
						<g transform={`translate(${f2x + 380 * split} ${f2y + 260}) scale(1.1)`}>
							<Fish t={t + 2} color="#bfe9ff" stroke="#d8f4ff" fillO={0.12} />
						</g>
					</g>
				</g>
			</svg>
			<Snow t={t} o={0.25 + 0.2 * pan} n={70} />
			{/* уходим глубже: толща темнеет, видны только «невидимки» */}
			<AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 62%, rgba(1,4,9,0) 0%, rgba(1,4,9,0.55) 45%, rgba(1,4,9,0.9) 100%)', opacity: p(t, 9.5, 13.5, ease.inOutSine)}} />
		</AbsoluteFill>
	);
};

// ─── Сцена 3 — спектр гаснет с глубиной (0–12) ─────────────────────
const SPECTRUM: {c: string; d: number}[] = [
	{c: '#ff3b30', d: 200},
	{c: '#ff9500', d: 300},
	{c: '#ffd60a', d: 420},
	{c: '#34c759', d: 620},
	{c: '#2f7bff', d: 1000},
];
export const SceneSpectrum: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const SURF = 150;
	const BOT = 1000;
	const Y = (d: number) => mix(SURF, BOT, d / 1200);
	const grow = p(t, 0.6, 6, ease.inOutSine);
	const depthNow = 1200 * grow;
	const mark200 = p(t, 1.6, 2.4);
	const dark = p(t, 6.5, 9, ease.inOutSine);
	const zoomIn = p(t, 8, 12, ease.inOutSine);
	return (
		<AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#010409'}}>
			<svg
				width={1920}
				height={1080}
				style={{position: 'absolute', inset: 0, transform: `scale(${1.02 + 0.06 * zoomIn}) translateY(${-60 * zoomIn}px)`, transformOrigin: '960px 900px'}}
			>
				<defs>
					<linearGradient id="dsg5-sea" x1="0" y1="0" x2="0" y2="1">
						<stop offset="0" stopColor="#14638f" />
						<stop offset="0.35" stopColor="#0a3456" />
						<stop offset="0.7" stopColor="#031427" />
						<stop offset="0.85" stopColor="#000" />
					</linearGradient>
					{SPECTRUM.map(({c, d}, i) => (
						<linearGradient key={i} id={`dsg5-beam-${i}`} x1="0" y1={SURF} x2="0" y2={Y(d)} gradientUnits="userSpaceOnUse">
							<stop offset="0" stopColor={c} stopOpacity={0.95} />
							<stop offset="0.75" stopColor={c} stopOpacity={0.55} />
							<stop offset="1" stopColor={c} stopOpacity={0} />
						</linearGradient>
					))}
				</defs>
				<rect x={0} y={SURF} width={1920} height={1080 - SURF} fill="url(#dsg5-sea)" />
				<rect x={0} y={0} width={1920} height={SURF} fill="#0b1c2e" />
				{/* солнце */}
				<circle cx={960} cy={30} r={70 + wave(t, 3, 4)} fill="#fff4c4" opacity={0.9} />
				<circle cx={960} cy={30} r={140} fill="#fff4c4" opacity={0.12} />
				<path d={Array.from({length: 49}, (_, k) => `${k ? 'L' : 'M'}${k * 40},${SURF + 6 * Math.sin(k * 0.7 + t * 2)}`).join(' ')} fill="none" stroke="#9fe8ff" strokeWidth={3} />
				{/* пять лучей спектра: каждый гаснет на своей глубине */}
				{SPECTRUM.map(({d}, i) => {
					const x = 700 + i * 130;
					const yEnd = Math.min(Y(d), Y(depthNow));
					return (
						<g key={i}>
							<rect x={x - 34} y={SURF} width={68} height={Math.max(0, yEnd - SURF)} fill={`url(#dsg5-beam-${i})`} />
							<rect x={x - 34} y={SURF} width={68} height={Math.max(0, yEnd - SURF)} fill={`url(#dsg5-beam-${i})`} opacity={0.25 + 0.15 * Math.sin(t * 2 + i)} style={{filter: 'blur(14px)'}} />
						</g>
					);
				})}
				{/* шкала глубины */}
				<line x1={300} x2={300} y1={SURF} y2={Y(1200)} stroke={TURQ} strokeWidth={2} opacity={0.6} />
				{[0, 200, 1000].map((d) => (
					<g key={d} opacity={d === 200 ? mark200 : d === 1000 ? p(t, 4.6, 5.4) : 0.9}>
						<line x1={280} x2={1640} y1={Y(d)} y2={Y(d)} stroke={d === 200 ? CORAL : TURQ} strokeWidth={2} strokeDasharray="12 12" opacity={d === 0 ? 0 : 0.7} />
						<Txt x={260} y={Y(d) + 12} o={1} size={38} anchor="end" color={d === 200 ? CORAL : '#e6f7ff'}>
							{`${d} м`}
						</Txt>
					</g>
				))}
				{/* ниже километра — темнота сгущается */}
				<rect x={0} y={Y(1000)} width={1920} height={1080 - Y(1000)} fill="#000" opacity={0.4 + 0.6 * dark} />
				<rect x={0} y={SURF} width={1920} height={Y(1000) - SURF} fill="#000" opacity={0.55 * dark} />
				{/* текущая глубина */}
				<Txt x={1820} y={120} o={p(t, 0.6, 1.2)} size={72} anchor="end">
					{`${Math.round(Math.min(1000, depthNow) / 10) * 10} м`}
				</Txt>
			</svg>
			<AbsoluteFill style={{opacity: 0.3 + 0.5 * dark}}>
				<Snow t={t} o={0.4} n={80} />
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

// ─── Сцена 4 — красный кальмар: в белом свете и в синей глубине (0–12) ───
export const SceneRedBlack: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const filter = p(t, 2, 5.5, ease.inOutCubic); // синий фильтр слева направо
	const deep = p(t, 7, 10.5, ease.inOutSine); // фон темнеет, пятно растворяется
	const FX = mix(-200, 2120, filter);
	const sx = 1350 + wave(t, 8, 30) - 40 * p(t, 0, 12);
	const sy = 520 + wave(t, 5, 14);
	const squid = (color: string) => (
		<g transform={`translate(${sx} ${sy}) rotate(${-6 + wave(t, 6, 3)}) scale(-0.78 0.78)`}>
			<Squid t={t} color={color} />
		</g>
	);
	return (
		<AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#010409'}}>
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, transform: `scale(${1.02 + 0.05 * p(t, 0, 12)})`}}>
				<defs>
					<radialGradient id="dsg5-white" cx="0.55" cy="0.48" r="0.6">
						<stop offset="0" stopColor="#5e6a74" />
						<stop offset="0.6" stopColor="#2b3238" />
						<stop offset="1" stopColor="#0d1013" />
					</radialGradient>
					<radialGradient id="dsg5-blue" cx="0.55" cy="0.48" r="0.6">
						<stop offset="0" stopColor="#0d3f73" />
						<stop offset="0.6" stopColor="#06213f" />
						<stop offset="1" stopColor="#010811" />
					</radialGradient>
					<clipPath id="dsg5-clip-white">
						<rect x={FX} y={-100} width={3000} height={1300} />
					</clipPath>
					<clipPath id="dsg5-clip-blue">
						<rect x={-1000} y={-100} width={FX + 1000} height={1300} />
					</clipPath>
				</defs>
				{/* белый свет: красный кальмар */}
				<g clipPath="url(#dsg5-clip-white)">
					<rect x={-100} y={-100} width={2120} height={1280} fill="url(#dsg5-white)" />
					{squid('#c22a24')}
				</g>
				{/* синий свет глубины: тот же кальмар — чёрный */}
				<g clipPath="url(#dsg5-clip-blue)">
					<rect x={-100} y={-100} width={2120} height={1280} fill="url(#dsg5-blue)" />
					<rect x={-100} y={-100} width={2120} height={1280} fill="#000" opacity={0.5 * deep} />
					{/* редкие голубые вспышки биолюминесценции вокруг */}
					{Array.from({length: 8}, (_, i) => (
						<circle key={i} cx={200 + rand(i + 1400) * 1500} cy={150 + rand(i + 1450) * 780} r={5 + 3 * rand(i)} fill="#7fd8ff" opacity={deep * Math.max(0, Math.sin(t * 1.3 + i * 2.1)) * 0.9} style={{filter: 'blur(2px)'}} />
					))}
					{squid('#030405')}
				</g>
				{/* граница фильтра */}
				<g opacity={p(t, 1.8, 2.2) * (1 - p(t, 5.4, 5.9))}>
					<rect x={FX - 4} y={-100} width={8} height={1300} fill="#7fc4ff" opacity={0.9} />
					<rect x={FX - 40} y={-100} width={80} height={1300} fill="#7fc4ff" opacity={0.12} />
				</g>
				{/* спектр-индикатор: остаётся только синий */}
				<g transform="translate(160 960)" opacity={p(t, 0.4, 1.2)}>
					{SPECTRUM.map(({c}, i) => (
						<rect key={i} x={i * 70} y={0} width={60} height={22} rx={6} fill={c} opacity={i === 4 ? 1 : 1 - 0.9 * filter} />
					))}
				</g>
			</svg>
			<AbsoluteFill style={{opacity: 0.4 + 0.3 * filter}}>
				<Snow t={t} o={0.35} n={70} seed={1300} />
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

// ─── Сцена 5 — показатель преломления и стеклянный кальмар (0–18) ───
/** Лучи через тело: при разнице показателей лучи ломаются, при равенстве идут прямо. */
export const SceneGlass: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const match = p(t, 4, 7.5, ease.inOutCubic); // показатели сравниваются
	const toSquid = p(t, 8.5, 10, ease.inOutCubic); // от схемы — к кальмару
	const organs = p(t, 10.5, 11.5);
	const turn = p(t, 12.5, 15, ease.inOutCubic); // железа встаёт вертикально
	const bend = 1 - match;
	const CX = 960;
	const CY = 500;
	const RX = 330;
	const RY = 170;
	const rays = Array.from({length: 9}, (_, i) => -150 + i * 37.5);
	const flow = (t * 220) % 80;
	// железа: угол от 70° (почти горизонтально) к 0° (вертикально)
	const ang = mix(72, 0, turn);
	const glen = 150;
	const shadowW = 30 + glen * Math.abs(Math.sin((ang * Math.PI) / 180)) * 1.1;
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: 'radial-gradient(ellipse at 50% 40%, #0d3456 0%, #061d33 55%, #01070f 100%)'}}>
			<Snow t={t} o={0.35} n={80} seed={1700} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, transform: `scale(${1.02 + 0.05 * p(t, 0, 18)})`}}>
				{/* фаза 1–2: лучи через тело */}
				<g opacity={1 - toSquid}>
					{rays.map((y0, i) => {
						const yIn = Math.sqrt(Math.max(0, 1 - (y0 / RY) ** 2));
						const xa = CX - RX * yIn;
						const xb = CX + RX * yIn;
						// внутри тело собирает лучи к оси (как линза), снаружи расходятся
						const yMid = y0 * (1 - 0.55 * bend);
						const yOut = y0 * (1 - 1.6 * bend);
						const d = `M120,${CY + y0} L${xa},${CY + y0} L${xb},${CY + yMid} L1800,${CY + yOut}`;
						return (
							<g key={i}>
								<path d={d} fill="none" stroke="#fff4c4" strokeWidth={3} opacity={0.75} />
								<path d={d} fill="none" stroke="#ffffff" strokeWidth={4} strokeDasharray="10 70" strokeDashoffset={-flow} opacity={0.9} />
							</g>
						);
					})}
					{/* тело: яркие края, пока показатели не совпали */}
					<ellipse cx={CX} cy={CY} rx={RX} ry={RY} fill="#bfe9ff" fillOpacity={0.12 * bend + 0.01} stroke="#d8f4ff" strokeWidth={6} strokeOpacity={0.9 * bend + 0.05} />
					<ellipse cx={CX - 60} cy={CY - 70} rx={120} ry={30} fill="#ffffff" opacity={0.18 * bend} />
					{/* столбики показателя преломления: вода и тело */}
					<g transform="translate(760 960)">
						<rect x={0} y={-60} width={140} height={60} rx={6} fill={TURQ} opacity={0.85} />
						<rect x={260} y={-60 - 90 * bend} width={140} height={60 + 90 * bend} rx={6} fill={bend > 0.05 ? CORAL : TURQ} opacity={0.85} />
						<Txt x={330} y={-80 - 90 * bend} o={1} size={44}>
							n
						</Txt>
						<Txt x={70} y={-80} o={1} size={44}>
							n
						</Txt>
						<Txt x={200} y={-12} o={match} size={56} color={TURQ}>
							=
						</Txt>
					</g>
				</g>
				{/* фаза 3: стеклянный кальмар — видны только глаза и пищеварительная железа */}
				<g opacity={toSquid} transform={`translate(${CX + wave(t, 7, 16)} ${560 + wave(t, 5, 10)}) scale(1.15)`}>
					{/* свет сверху */}
					{Array.from({length: 7}, (_, i) => (
						<line key={i} x1={-300 + i * 100} x2={-300 + i * 100} y1={-620} y2={-470} stroke="#fff4c4" strokeWidth={2} opacity={0.25} />
					))}
					{/* прозрачная мантия */}
					<path d="M0,-280 C120,-250 150,-60 120,120 C100,220 40,270 0,280 C-40,270 -100,220 -120,120 C-150,-60 -120,-250 0,-280 Z" fill="#bfe9ff" fillOpacity={0.05} stroke="#d8f4ff" strokeWidth={2} strokeOpacity={0.22} />
					{/* голова и руки сверху */}
					<path d="M-60,-280 C-40,-330 40,-330 60,-280" fill="none" stroke="#d8f4ff" strokeWidth={2} opacity={0.22} />
					{Array.from({length: 6}, (_, i) => (
						<path key={i} d={`M${-40 + i * 16},-320 q${wave(t, 3, 10, i / 6)},-60 ${-10 + i * 4},-140`} fill="none" stroke="#d8f4ff" strokeWidth={3} opacity={0.22} />
					))}
					{/* глаза */}
					<g opacity={0.4 + 0.6 * organs}>
						<circle cx={-48} cy={-290} r={26} fill="#1a1d22" stroke="#c9a46a" strokeWidth={4} />
						<circle cx={48} cy={-290} r={26} fill="#1a1d22" stroke="#c9a46a" strokeWidth={4} />
					</g>
					{/* пищеварительная железа (сигара) */}
					<g transform={`rotate(${ang})`} opacity={0.4 + 0.6 * organs}>
						<ellipse cx={0} cy={0} rx={22} ry={glen / 2} fill="#7a3a2a" stroke="#c9704f" strokeWidth={3} />
					</g>
					{/* обводка органов */}
					<g opacity={organs * (1 - p(t, 16, 17))}>
						<circle cx={0} cy={-290} r={100 + 4 * Math.sin(t * 4)} fill="none" stroke={CORAL} strokeWidth={3} strokeDasharray="10 8" />
						<circle cx={0} cy={0} r={110 + 4 * Math.sin(t * 4 + 1)} fill="none" stroke={CORAL} strokeWidth={3} strokeDasharray="10 8" />
					</g>
					{/* тень внизу (вид хищника снизу) */}
					<g opacity={organs}>
						<ellipse cx={0} cy={430} rx={shadowW} ry={18} fill="#000" opacity={0.75} />
						<line x1={-220} x2={220} y1={430} y2={430} stroke={TURQ} strokeWidth={2} opacity={0.4} />
					</g>
				</g>
			</svg>
		</AbsoluteFill>
	);
};

// ─── Сцена 6 — поиск узким лучом в пустоте (0–14) ─────────────────
const HIDDEN = Array.from({length: 7}, (_, i) => ({x: 300 + rand(i + 2100) * 1400, y: 180 + rand(i + 2130) * 720, red: i % 2 === 0, s: 0.18 + rand(i + 2160) * 0.12}));
export const SceneSearch: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const out = p(t, 6, 12, ease.inOutSine); // отъезд: луч — крошечная черта в огромном объёме
	const beamA = -10 + 28 * Math.sin(t * 0.45);
	const zeroO = p(t, 10.5, 11.5, ease.outCubic);
	const SX = 180;
	const SY = 560;
	const len = 1300;
	return (
		<AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#010409'}}>
			<AbsoluteFill style={{transform: `scale(${mix(1.04, 0.32, out)})`, transformOrigin: '960px 540px'}}>
				<Snow t={t} o={0.3} n={90} seed={2300} />
				<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
					<defs>
						<linearGradient id="dsg5-beam" x1="0" y1="0" x2="1" y2="0">
							<stop offset="0" stopColor="#fff8dc" stopOpacity={0.55} />
							<stop offset="1" stopColor="#fff8dc" stopOpacity={0} />
						</linearGradient>
					</defs>
					{/* огромная тьма вокруг — снег за пределами кадра при отъезде */}
					{Array.from({length: 260}, (_, i) => (
						<circle key={i} cx={-2200 + rand(i + 2500) * 6300} cy={-1300 + rand(i + 2600) * 3700 + wave(t, 9, 10, rand(i))} r={2 + rand(i + 2700) * 3} fill="#cfefff" opacity={0.25 * out * rand(i + 2800)} />
					))}
					{/* спрятанные животные: тёмно-красные и прозрачные, луч их почти не выдаёт */}
					{HIDDEN.map((h, i) => {
						const hx = h.x + wave(t, 8, 20, i / 7);
						const hy = h.y + wave(t, 6, 12, i / 5);
						const dAng = Math.abs((Math.atan2(hy - SY, hx - SX) * 180) / Math.PI - beamA);
						const lit = Math.max(0, 1 - dAng / 4) * (Math.hypot(hx - SX, hy - SY) < len ? 1 : 0);
						return (
						<g key={i} transform={`translate(${hx} ${hy}) scale(${h.s})`} opacity={0.5 + 1.2 * lit}>
							{h.red ? (
								<g opacity={0.5}>
									<Squid t={t + i} color="#0a0b0e" />
								</g>
							) : (
								<g opacity={0.25}>
									<ellipse cx={200} cy={0} rx={220} ry={70} fill="none" stroke="#bfe9ff" strokeWidth={6} opacity={0.35} />
									<circle cx={420} cy={0} r={22} fill="#1a1d22" />
								</g>
							)}
						</g>
						);
					})}
					{/* батискаф с узким лучом */}
					<g transform={`translate(${SX} ${SY})`}>
						<g transform={`rotate(${beamA})`}>
							<path d={`M20,0 L${len},-70 L${len},70 Z`} fill="url(#dsg5-beam)" />
						</g>
						<ellipse cx={-30} cy={0} rx={70} ry={42} fill="#d9a441" />
						<circle cx={20} cy={0} r={16} fill="#fff8dc" />
					</g>
				</svg>
			</AbsoluteFill>
			{/* «≈ 0» — шансы на находку */}
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
				<Txt x={1640} y={220} o={zeroO} size={120} color={CORAL}>
					≈ 0
				</Txt>
			</svg>
		</AbsoluteFill>
	);
};
