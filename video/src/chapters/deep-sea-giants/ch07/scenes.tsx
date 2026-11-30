import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {ease, mix, p, rand, wave, type TimeMap} from '../../../svg/motion';
import {fonts} from '../../../theme';

/**
 * Глава 7 «Желатиновые титаны — кальций против воды» (сценарий «Тайны глубоководных гигантов»).
 * Раскадровки в ocean-animations нет — сцены нарисованы здесь в стиле глав 1–6
 * (глубокий синий, бирюзовые линии, коралловые акценты, «морской снег»).
 * Время — собственная шкала сцены в секундах (растягивается по якорям озвучки).
 * Текст в кадре — только цифры и единицы сравнений.
 */
type P = {tz: TimeMap};

const TURQ = '#46e0d4';
const CORAL = '#ff7a5c';
const GLASS = '#bfefff';

const useT = (tz: TimeMap) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	return tz(f / fps);
};

const BG = 'radial-gradient(ellipse at 50% 40%, #0a2a47 0%, #04162a 50%, #010409 92%)';

const Snow: React.FC<{t: number; n?: number; o?: number; seed?: number}> = ({t, n = 90, o = 0.45, seed = 700}) => (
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
	size = 40,
	color = '#e6f7ff',
	anchor = 'middle',
	children,
}) => (
	<text x={x} y={y} fontFamily={fonts.display} fontSize={size} fontWeight={700} fill={color} textAnchor={anchor} opacity={o}>
		{children}
	</text>
);

type Pt = [number, number];
const pathOf = (pts: Pt[]) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ');

/**
 * Сифонофора вдоль ломаной pts: стебель, «бусины»-зооиды и свисающие щупальца.
 * every — шаг зооидов в точках ломаной; tent — длина щупалец (px); glow — яркость.
 */
const Siph: React.FC<{t: number; pts: Pt[]; every?: number; tent?: number; glow?: number; o?: number; bead?: number; seed?: number}> = ({
	t,
	pts,
	every = 6,
	tent = 40,
	glow = 1,
	o = 1,
	bead = 6,
	seed = 0,
}) => (
	<g opacity={o} style={{filter: `drop-shadow(0 0 ${8 * glow}px rgba(70,224,212,0.7))`}}>
		<path d={pathOf(pts)} fill="none" stroke={GLASS} strokeWidth={2.4} strokeLinecap="round" opacity={0.85} />
		{pts.map(([x, y], i) => {
			if (i % every !== 0) return null;
			const sway = wave(t, 2.6 + rand(i + seed) * 1.5, 6, rand(i + seed + 3));
			const tl = tent * (0.6 + 0.6 * rand(i + seed + 9));
			return (
				<g key={i}>
					{tent > 0 ? <path d={`M${x},${y} q${sway},${tl * 0.5} ${sway * 1.8},${tl}`} stroke={GLASS} strokeWidth={1} fill="none" opacity={0.45} /> : null}
					<ellipse cx={x} cy={y + bead * 0.6} rx={bead * 0.7} ry={bead} fill={i % (every * 3) === 0 ? CORAL : GLASS} opacity={0.55 + 0.35 * Math.sin(t * 2 + i)} />
				</g>
			);
		})}
	</g>
);

// ─── Сцена 1 — «голливудский» бронированный монстр против желатина (0–19) ───
/** Бронированная рыба-монстр, нос вправо; длина ≈ 760 px. */
const Monster: React.FC<{t: number; draw: number; fillO: number; xray: number; jaw: number}> = ({t, draw, fillO, xray, jaw}) => {
	const j = 18 + 30 * jaw * (0.6 + 0.4 * Math.sin(t * 3));
	const tail = wave(t, 1.4, 14);
	const body = 'M-380,0 C-300,-70 -120,-150 80,-150 C220,-150 330,-100 380,-30 L380,0 C330,90 220,140 80,140 C-120,140 -300,70 -380,0 Z';
	return (
		<g>
			{/* хвост */}
			<path d={`M-370,0 L-470,${-110 + tail} L-440,0 L-470,${110 + tail} Z`} fill="#3a2b2b" fillOpacity={fillO} stroke={CORAL} strokeWidth={4} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
			<path d={body} fill="#3a2b2b" fillOpacity={fillO * (1 - 0.7 * xray)} stroke={CORAL} strokeWidth={5} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
			{/* костяные пластины на спине и боку */}
			{Array.from({length: 7}, (_, i) => {
				const x = -260 + i * 85;
				const k = p(draw, 0.4 + i * 0.06, 0.6 + i * 0.06);
				return (
					<g key={i} opacity={k * (1 - 0.6 * xray)}>
						<path d={`M${x - 40},${-118 + Math.abs(i - 3) * 8} L${x},${-178 + Math.abs(i - 3) * 10} L${x + 40},${-118 + Math.abs(i - 3) * 8}`} fill="#5a4038" stroke={CORAL} strokeWidth={3} strokeLinejoin="round" />
						<path d={`M${x - 38},-30 C${x - 20},-80 ${x + 20},-80 ${x + 38},-30 C${x + 20},10 ${x - 20},10 ${x - 38},-30 Z`} fill="none" stroke={CORAL} strokeWidth={2.5} opacity={0.7} />
					</g>
				);
			})}
			{/* пасть с зубами */}
			<g opacity={p(draw, 0.7, 1)}>
				<path d={`M250,0 L390,${-j * 0.3} L390,${j} Z`} fill="#0a0506" />
				{Array.from({length: 5}, (_, i) => (
					<path key={i} d={`M${270 + i * 24},${-j * 0.25 + i * 1} l8,${14 + jaw * 8} l8,${-14 - jaw * 8} Z`} fill="#f2e6d8" />
				))}
				<circle cx={300} cy={-62} r={14} fill="#ffcf9a" />
				<circle cx={303} cy={-62} r={6} fill="#120808" />
			</g>
			{/* «рентген»: скелет и мышцы */}
			<g opacity={xray}>
				{Array.from({length: 6}, (_, i) => (
					<path key={i} d={`M${-220 + i * 80},-90 C${-200 + i * 80},-40 ${-200 + i * 80},40 ${-220 + i * 80},90`} stroke={CORAL} strokeWidth={22} fill="none" opacity={0.35 + 0.15 * Math.sin(t * 4 + i)} strokeLinecap="round" />
				))}
				<path d="M-360,0 C-200,-10 0,-14 260,-20" stroke="#f4f1e8" strokeWidth={10} fill="none" strokeLinecap="round" />
				{Array.from({length: 12}, (_, i) => {
					const x = -300 + i * 46;
					return <path key={i} d={`M${x},-6 q14,-60 30,-100 M${x},-6 q14,60 30,100`} stroke="#f4f1e8" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.9} />;
				})}
				<path d="M200,-90 C280,-100 350,-60 370,-20 L300,30 C260,40 210,20 200,-90 Z" fill="none" stroke="#f4f1e8" strokeWidth={6} />
			</g>
		</g>
	);
};

/** Шкала-«батарейка» энергии (без подписи): level 0…1. */
const Battery: React.FC<{x: number; y: number; level: number; o: number}> = ({x, y, level, o}) => {
	const c = level > 0.45 ? TURQ : level > 0.2 ? '#ffc35c' : CORAL;
	return (
		<g transform={`translate(${x} ${y})`} opacity={o}>
			<rect x={-50} y={-180} width={100} height={360} rx={16} fill="#031424" stroke="#9fd8e6" strokeWidth={4} />
			<rect x={-22} y={-200} width={44} height={20} rx={6} fill="#9fd8e6" />
			<rect x={-38} y={168 - 336 * level} width={76} height={336 * level} rx={8} fill={c} opacity={0.9} />
			<path d="M8,-60 L-18,10 L4,10 L-6,70 L22,-10 L0,-10 Z" fill="#031424" opacity={0.75} />
		</g>
	);
};

export const SceneArmor: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const draw = p(t, 0.2, 2.8, ease.inOutSine);
	const fillO = p(t, 1.6, 3.2);
	const jaw = p(t, 3.4, 4.4, ease.outBack(1.2)) * (1 - p(t, 6, 6.8));
	const xray = p(t, 6.4, 7.8, ease.inOutCubic) * (1 - p(t, 12.6, 13.6));
	const batO = p(t, 8.4, 9.2);
	const drain = p(t, 9, 12.8, ease.inQuad);
	const gone = p(t, 12.8, 15, ease.inOutCubic);
	const jelly = p(t, 13.6, 16.2, ease.outCubic);
	const level = mix(1, 0.12, drain) + mix(0, 0.78, p(t, 14.5, 16.5, ease.inOutSine));
	const push = 1 + 0.06 * p(t, 0, 19);
	// желатиновая цепочка поднимается снизу и разворачивается дугой
	const jPts: Pt[] = Array.from({length: 120}, (_, i) => {
		const u = i / 119;
		const x = mix(120, 1500, u);
		const y = mix(1240, 560, jelly) + 120 * Math.sin(u * 5.5 + t * 0.6) - 140 * u;
		return [x, y];
	});
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: BG}}>
			<Snow t={t} n={70} o={0.35} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, transform: `scale(${push})`}}>
				{/* редкие крошки пищи — калорий мало */}
				{Array.from({length: 6}, (_, i) => {
					const x = 200 + rand(i + 51) * 1500 + wave(t, 6, 20, rand(i));
					const y = ((rand(i + 61) * 1080 + t * 18) % 1100) - 10;
					return <circle key={i} cx={x} cy={y} r={5} fill="#ffd9a0" opacity={0.7 * p(t, 9, 10) * (0.6 + 0.4 * Math.sin(t * 3 + i))} />;
				})}
				<g transform={`translate(${mix(860, 760, gone) + wave(t, 6, 20)} ${mix(520, 760, gone) + wave(t, 3.2, 10)}) scale(${mix(1.25, 0.8, gone)}) rotate(${mix(0, 14, gone)})`} opacity={1 - 0.88 * gone}>
					<Monster t={t} draw={draw} fillO={fillO} xray={xray} jaw={jaw} />
				</g>
				<Siph t={t} pts={jPts} every={4} tent={70} glow={1.3} o={jelly} bead={7} />
				<Battery x={1700} y={480} level={Math.min(1, level)} o={batO} />
			</svg>
		</AbsoluteFill>
	);
};

// ─── Сцена 2 — каньоны Нингалу, 2020: робот находит спираль (0–12) ───
const AU: Pt[] = [
	[113.6, -22.0], [114.2, -21.8], [116.7, -20.6], [118.8, -20.3], [121, -19.5], [122.2, -18], [122.9, -16.4], [124.4, -16.3], [125.2, -14.6], [126.9, -13.8],
	[128.2, -14.9], [129.6, -14.9], [130.2, -13.2], [131, -12.2], [132.6, -12.1], [132.6, -11.4], [135.9, -12.1], [136.7, -12.3], [135.5, -14.9], [137.8, -16.4],
	[139.3, -17.4], [140.8, -17.4], [141.6, -15], [141.6, -12.7], [142.5, -10.7], [143.5, -12.8], [144.5, -14.3], [145.4, -15], [145.4, -16.8], [146.3, -19],
	[148.8, -20.3], [150.8, -22.6], [153.1, -25.3], [153.6, -28.6], [153, -31], [151.3, -33.9], [150.1, -36.5], [149.9, -37.5], [147.7, -37.9], [146.3, -39.1],
	[144.9, -37.9], [143.5, -38.8], [141.6, -38.3], [140.6, -38], [139.7, -37.2], [139.6, -35.9], [138.1, -35.6], [138.5, -34.8], [137.8, -35.1], [137.5, -34],
	[136, -34.8], [135.3, -34.5], [134.2, -32.7], [131.3, -31.5], [129, -31.7], [126, -32.3], [124, -33.5], [121.9, -33.8], [119.9, -34], [118, -35],
	[116.6, -35], [115.1, -34.3], [115, -33.5], [115.7, -32], [115.1, -30.5], [114.6, -28.8], [113.5, -26.5], [113.4, -24.4], [113.8, -23.5], [113.6, -22.0],
];
const TAS: Pt[] = [[144.6, -40.7], [148.3, -40.9], [148.3, -42.2], [147, -43.6], [145.9, -43.5], [145.2, -42.2], [144.6, -40.7]];
const NING: Pt = [113.6, -22.4];
const geo = ([lon, lat]: Pt): Pt => [960 + (lon - 133.5) * 26, 560 - (lat + 26) * 28];

export const SceneMap: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const drawMap = p(t, 0, 1.4, ease.inOutSine);
	const year = p(t, 1.1, 1.8, ease.outBack(1.4));
	const zoom = p(t, 2.6, 4.8, ease.inOutCubic);
	const dive = p(t, 5.2, 6.6, ease.inOutCubic);
	const lamp = p(t, 6.6, 7.6);
	const spiral = p(t, 7.6, 10.4, ease.inOutSine);
	const [nx, ny] = geo(NING);
	const k = mix(1, 5.5, zoom);
	// камера: от всей Австралии к точке Нингалу
	const camX = mix(-80, 960 - nx * k, zoom);
	const camY = mix(0, 540 - ny * k, zoom);
	// спираль в свете прожектора
	const sPts: Pt[] = Array.from({length: 160}, (_, i) => {
		const u = (i / 159) * spiral;
		const a = u * Math.PI * 5.2 + t * 0.15;
		const r = 40 + 300 * u;
		return [1120 + r * Math.cos(a), 600 + r * Math.sin(a) * 0.55];
	});
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: BG}}>
			<Snow t={t} n={60} o={0.25 + 0.3 * dive} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}} opacity={1 - dive}>
				<g transform={`translate(${camX + wave(t, 9, 6)} ${camY}) scale(${k})`}>
					<path d={pathOf(AU.map(geo)) + ' Z'} fill="#0d3a5c" fillOpacity={0.8 * drawMap} stroke={TURQ} strokeWidth={3 / k} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - drawMap} strokeLinejoin="round" />
					<path d={pathOf(TAS.map(geo)) + ' Z'} fill="#0d3a5c" fillOpacity={0.8 * drawMap} stroke={TURQ} strokeWidth={3 / k} opacity={drawMap} />
					{/* каньоны у шельфа — изолинии глубины */}
					{[1, 2, 3, 4].map((i) => (
						<path
							key={i}
							d={`M${nx - 6 - i * 5},${ny - 40} C${nx - 14 - i * 6},${ny - 15} ${nx - 2 - i * 7},${ny + 5} ${nx - 12 - i * 5},${ny + 40}`}
							fill="none"
							stroke={TURQ}
							strokeWidth={1.6 / k * 3}
							opacity={0.5 * zoom * (0.7 + 0.3 * Math.sin(t * 2 + i))}
						/>
					))}
					{[0, 1].map((q) => {
						const s = (t * 0.6 + q * 0.5) % 1;
						return <circle key={q} cx={nx} cy={ny} r={(8 + 40 * s) / Math.sqrt(k)} fill="none" stroke={CORAL} strokeWidth={3 / k} opacity={(1 - s) * p(t, 1.2, 1.8)} />;
					})}
					<circle cx={nx} cy={ny} r={8 / k} fill={CORAL} opacity={p(t, 1.2, 1.6)} />
				</g>
				<Txt x={nx + 40} y={ny - 30} o={year * (1 - zoom)} size={64} color={CORAL} anchor="start">
					2020
				</Txt>
				<Txt x={1000} y={300} o={zoom * (1 - dive)} size={72} color={CORAL} anchor="start">
					2020
				</Txt>
			</svg>
			{/* погружение: подводный робот, конус света, спираль сифонофоры */}
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}} opacity={dive}>
				<defs>
					<linearGradient id="dsg7-beam" x1="0" y1="0" x2="1" y2="0">
						<stop offset="0" stopColor="#d8f6ff" stopOpacity={0.5} />
						<stop offset="1" stopColor="#d8f6ff" stopOpacity={0} />
					</linearGradient>
				</defs>
				<g transform={`translate(${mix(260, 330, p(t, 5.2, 12)) + wave(t, 5, 6)} ${mix(240, 520, dive) + wave(t, 4, 8)})`}>
					<path d="M60,-60 L1500,-380 L1500,420 L60,60 Z" fill="url(#dsg7-beam)" opacity={lamp * (0.85 + 0.1 * Math.sin(t * 5))} />
					<rect x={-120} y={-70} width={190} height={130} rx={14} fill="#f3c74a" stroke="#1d2833" strokeWidth={4} />
					<rect x={-120} y={-70} width={190} height={34} rx={10} fill="#d8d8d8" />
					<rect x={-104} y={64} width={160} height={22} rx={6} fill="#2d3c48" />
					<circle cx={62} cy={0} r={16} fill="#fff8d8" opacity={lamp} />
					<path d="M-20,86 l-30,40 M30,86 l20,40" stroke="#9aa8b2" strokeWidth={6} strokeLinecap="round" />
				</g>
				<Siph t={t} pts={sPts} every={3} tent={34} glow={1.4} o={spiral > 0 ? 0.95 * lamp : 0} bead={5} seed={40} />
			</svg>
		</AbsoluteFill>
	);
};

// ─── Сцена 3 — колония: двигатели, желудки, ловчие щупальца (0–11) ───
export const SceneColony: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const build = p(t, 0, 1.6, ease.outCubic);
	const hiNecto = p(t, 1.4, 2.2) * (1 - p(t, 3.8, 4.4));
	const hiGastro = p(t, 4, 4.8) * (1 - p(t, 6.8, 7.4));
	const tent = p(t, 7, 9, ease.outCubic);
	const camS = 1 + 0.08 * p(t, 0, 11, ease.inOutSine);
	const swim = t * 14;
	const stemY = (x: number) => 380 + 26 * Math.sin(x / 210 + t * 0.9);
	const cormX = Array.from({length: 11}, (_, i) => 700 + i * 130);
	// добыча: рачок дрейфует к желудку, потом — в щупальца
	const prey1 = p(t, 4.4, 6.4, ease.inOutSine);
	const prey2 = p(t, 8.4, 10.2, ease.inOutSine);
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: BG}}>
			<Snow t={t} n={80} o={0.35} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, transform: `scale(${camS}) translate(${-swim * 0.4}px, 0)`, transformOrigin: '40% 45%'}}>
				<g style={{clipPath: `inset(0 ${(1 - build) * 100}% 0 0)`}}>
					{/* стебель */}
					<path d={pathOf(Array.from({length: 90}, (_, i) => [180 + i * 24, stemY(180 + i * 24)] as Pt))} stroke={GLASS} strokeWidth={4} fill="none" opacity={0.8} />
					{/* нектофоры — «двигатели» */}
					{Array.from({length: 4}, (_, i) =>
						[-1, 1].map((sd) => {
							const x = 260 + i * 95;
							const y = stemY(x) + sd * 34;
							const pulse = 1 + 0.12 * Math.sin(t * 5 - i * 0.8);
							return (
								<g key={`${i}${sd}`} transform={`translate(${x} ${y}) scale(${pulse} ${2 - pulse})`}>
									<path d="M-44,0 C-44,-40 44,-40 44,0 C44,30 -44,30 -44,0 Z" fill={GLASS} fillOpacity={0.12 + 0.25 * hiNecto} stroke={hiNecto > 0.1 ? TURQ : GLASS} strokeWidth={2 + 3 * hiNecto} opacity={0.9} style={{filter: `drop-shadow(0 0 ${14 * hiNecto}px ${TURQ})`}} />
									<ellipse cx={0} cy={0} rx={18} ry={10} fill="none" stroke={GLASS} strokeWidth={1.5} opacity={0.6} />
								</g>
							);
						}),
					)}
					{/* струи воды за нектофорами */}
					{Array.from({length: 6}, (_, i) => {
						const s = (t * 0.9 + i / 6) % 1;
						return <circle key={i} cx={240 - 160 * s} cy={stemY(240) + (i % 2 ? 30 : -30)} r={4 + 6 * s} fill="none" stroke={TURQ} strokeWidth={2} opacity={(1 - s) * 0.8 * hiNecto} />;
					})}
					{/* кормидии: прицветник, желудок (гастрозооид), ловчее щупальце */}
					{cormX.map((x, i) => {
						const y = stemY(x);
						const sway = wave(t, 2.8, 10, i * 0.13);
						const L = mix(60, 300 + 60 * rand(i + 5), tent);
						return (
							<g key={i}>
								<path d={`M${x - 10},${y} C${x - 50},${y - 70} ${x + 40},${y - 90} ${x + 30},${y - 10}`} fill={GLASS} fillOpacity={0.12} stroke={GLASS} strokeWidth={1.6} opacity={0.75} />
								<path
									d={`M${x},${y} q${sway * 0.5},${L * 0.5} ${sway},${L}`}
									stroke={tent > 0.1 ? '#e9fbff' : GLASS}
									strokeWidth={1.6 + 1.2 * tent}
									fill="none"
									opacity={0.55 + 0.35 * tent}
								/>
								{Array.from({length: 7}, (_, j) => {
									const f = (j + 1) / 8;
									const tx = x + sway * f * f;
									const ty = y + L * f;
									return <path key={j} d={`M${tx},${ty} q12,8 18,22`} stroke={CORAL} strokeWidth={2} fill="none" opacity={0.75 * tent} />;
								})}
								<path
									d={`M${x + 22},${y + 2} C${x + 50},${y + 30} ${x + 46},${y + 90} ${x + 26},${y + 96} C${x + 10},${y + 90} ${x + 6},${y + 30} ${x + 22},${y + 2} Z`}
									fill={CORAL}
									fillOpacity={0.35 + 0.5 * hiGastro}
									stroke={CORAL}
									strokeWidth={2 + 2 * hiGastro}
									style={{filter: `drop-shadow(0 0 ${16 * hiGastro}px ${CORAL})`}}
								/>
							</g>
						);
					})}
				</g>
				{/* рачок-добыча 1 → в желудок */}
				<g transform={`translate(${mix(1500, cormX[4] + 28, prey1)} ${mix(900, stemY(cormX[4]) + 60, prey1)})`} opacity={p(t, 4.2, 4.6) * (1 - p(t, 6.2, 6.6))}>
					<ellipse rx={12} ry={6} fill="#ffd27a" />
					<path d="M-10,0 l-12,-8 M-10,0 l-12,8" stroke="#ffd27a" strokeWidth={2} />
				</g>
				{/* рачок-добыча 2 → в щупальца */}
				<g transform={`translate(${mix(1900, cormX[7] + 20, prey2)} ${mix(560, stemY(cormX[7]) + 260, prey2)})`} opacity={p(t, 8.2, 8.6)}>
					<ellipse rx={14} ry={7} fill="#ffd27a" />
					<path d="M-12,0 l-14,-9 M-12,0 l-14,9" stroke="#ffd27a" strokeWidth={2} />
					<circle r={28} fill="none" stroke={CORAL} strokeWidth={3} opacity={p(t, 10, 10.4) * (0.6 + 0.4 * Math.sin(t * 6))} />
				</g>
			</svg>
		</AbsoluteFill>
	);
};

// ─── Сцена 4 — кольцо 15 м = 47 м; синий кит 30 м, динозавр ≈ 35 м (0–16) ───
const PX = 32; // пикселей на метр (честный масштаб)
const X0 = 290;
/** Синий кит, вид сбоку, нос вправо; длина len px. */
const BlueWhale: React.FC<{len: number; t: number}> = ({len, t}) => {
	const s = len / 1000;
	const fl = wave(t, 3, 14);
	return (
		<g transform={`scale(${s})`}>
			<path
				d={`M0,${fl} L-60,${-60 + fl} L-40,${fl} L-60,${60 + fl} Z M10,0 C120,-30 300,-70 560,-80 C760,-88 900,-70 990,-20 C1000,-6 1000,10 985,22 C900,60 760,82 560,82 C300,78 120,40 10,0 Z`}
				transform="translate(60 0) scale(0.94 1)"
				fill="#5d86a8"
				stroke="#cfe6ff"
				strokeWidth={3 / s}
			/>
			<path d="M620,40 C600,90 560,120 520,120 C540,90 560,60 560,40 Z" fill="#4b7192" />
			<circle cx={880} cy={-6} r={8} fill="#0d1a26" />
		</g>
	);
};
/** Завропод, вид сбоку, хвост слева, голова справа; длина len px, опора — y=0. */
const Sauropod: React.FC<{len: number; t: number}> = ({len, t}) => {
	const s = len / 1000;
	const neck = wave(t, 5, 8);
	return (
		<g transform={`scale(${s})`}>
			<path
				d={`M0,-150 C120,-170 260,-230 380,-260 C460,-280 560,-280 620,-240 C700,-290 800,-${330 + neck} 900,-${345 + neck} C950,-${352 + neck} 1000,-${340 + neck} 1000,-${326 + neck} C980,-${314 + neck} 940,-${318 + neck} 900,-${308 + neck} C820,-300 740,-250 690,-170 C670,-140 650,-120 640,-110 L640,0 L590,0 L585,-100 L470,-100 L465,0 L415,0 L410,-110 C330,-130 200,-140 0,-150 Z`}
				fill="#7c6a55"
				stroke="#f0dcc0"
				strokeWidth={3 / s}
			/>
		</g>
	);
};

export const SceneLength: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const ring = p(t, 0, 1.6, ease.inOutSine);
	const dia = p(t, 1.6, 2.6) * (1 - p(t, 3.4, 3.9));
	const unroll = p(t, 3.8, 7, ease.inOutCubic);
	const lift = p(t, 7.6, 9, ease.inOutCubic);
	const whale = p(t, 9.6, 10.8, ease.outCubic);
	const dino = p(t, 12.6, 13.8, ease.outCubic);
	const L = 47 * PX;
	const R = (15 * PX) / 2;
	const y0 = mix(560, 190, lift);
	const u = unroll;
	const N = 160;
	const pts: Pt[] = Array.from({length: N}, (_, i) => {
		const a = (i / (N - 1)) * L * ring;
		const s = u * L;
		if (a <= s) return [X0 + a, y0 + wave(t + a / 300, 4, 6)];
		const th = (a - s) / R;
		return [X0 + s + R * Math.sin(th), y0 - R + R * Math.cos(th)];
	});
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: BG}}>
			<Snow t={t} n={70} o={0.3} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, transform: `scale(${1.03 - 0.03 * p(t, 0, 16)})`}}>
				<Siph t={t} pts={pts} every={4} tent={mix(26, 16, lift)} glow={1.2} bead={5} seed={77} />
				{/* диаметр кольца 15 м */}
				<g opacity={dia}>
					<line x1={X0 - R} x2={X0 + R} y1={y0 - R} y2={y0 - R} stroke={CORAL} strokeWidth={4} strokeDasharray="14 10" />
					<Txt x={X0 + 40} y={y0 - R - 24} o={1} size={52} color={CORAL}>
						15 м
					</Txt>
				</g>
				{/* длина 47 м */}
				<g opacity={p(t, 6.6, 7.4)}>
					<path d={`M${X0},${y0 + 50} v20 H${X0 + L} v-20`} fill="none" stroke={TURQ} strokeWidth={4} />
					<Txt x={X0 + L / 2} y={y0 + 126} o={1} size={64} color={TURQ}>
						47 м
					</Txt>
				</g>
				{/* синий кит 30 м */}
				<g transform={`translate(${X0 + mix(-300, 0, whale) + wave(t, 7, 6)} 400)`} opacity={whale}>
					<BlueWhale len={30 * PX} t={t} />
				</g>
				<g opacity={p(t, 10.4, 11)}>
					<path d={`M${X0},500 v16 H${X0 + 30 * PX} v-16`} fill="none" stroke="#cfe6ff" strokeWidth={3} />
					<Txt x={X0 + 15 * PX} y={566} o={1} size={48} color="#cfe6ff">
						30 м
					</Txt>
				</g>
				{/* завропод ≈ 35 м */}
				<g transform={`translate(${X0 + mix(-300, 0, dino)} 990)`} opacity={dino}>
					<Sauropod len={35 * PX} t={t} />
				</g>
				<g opacity={p(t, 13.4, 14)}>
					<path d={`M${X0},1008 v14 H${X0 + 35 * PX} v-14`} fill="none" stroke="#f0dcc0" strokeWidth={3} />
					<Txt x={X0 + 35 * PX + 30} y={1000} o={1} size={52} color="#f0dcc0" anchor="start">
						≈35 м
					</Txt>
				</g>
				{/* «лишние» метры сифонофоры подсвечены */}
				<rect x={X0 + 35 * PX} y={y0 - 14} width={12 * PX} height={28} rx={14} fill={CORAL} opacity={0.22 * p(t, 14, 15) * (0.7 + 0.3 * Math.sin(t * 3))} />
			</svg>
		</AbsoluteFill>
	);
};

// ─── Сцена 5 — пустая витрина, 95 % воды, подъём и распад (0–14) ───
export const SceneWater: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const vit = p(t, 0, 1.6, ease.inOutSine);
	const vitOut = p(t, 3.4, 4.4);
	const chain = p(t, 3.6, 5, ease.outCubic);
	const bar = p(t, 4.6, 6.6, ease.inOutCubic);
	const barOut = p(t, 8, 8.8);
	const rise = p(t, 8.4, 11.2, ease.inOutSine);
	const brk = p(t, 10.6, 13, ease.outCubic);
	// цепочка-спираль из фрагментов: при распаде фрагменты расходятся и оплывают
	const frags = 12;
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: `linear-gradient(180deg, ${rise > 0 ? `rgba(60,170,210,${0.5 * rise})` : 'transparent'} 0%, transparent 40%), ${BG}`}}>
			<Snow t={t} n={80} o={0.3} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, transform: `scale(${1.04 + 0.04 * Math.sin(t * 0.3)})`}}>
				{/* поверхность моря */}
				<path d={`M0,${mix(-40, 90, rise)} ${Array.from({length: 25}, (_, i) => `L${i * 80},${mix(-40, 90, rise) + wave(t + i * 0.3, 2.4, 8)}`).join(' ')} L1920,${mix(-40, 90, rise)}`} stroke="#d8f6ff" strokeWidth={3} fill="none" opacity={rise} />
				{/* пустая музейная витрина */}
				<g opacity={vit * (1 - vitOut)} transform={`translate(960 560) scale(${1 + 0.05 * p(t, 0, 4)})`}>
					<rect x={-420} y={-300} width={840} height={520} rx={6} fill="#bfefff" fillOpacity={0.04} stroke={TURQ} strokeWidth={4} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - vit} />
					<path d="M-420,-300 L-380,-340 L460,-340 L420,-300 M420,-300 L460,-340 L460,180 L420,220" fill="none" stroke={TURQ} strokeWidth={3} opacity={0.6} />
					<rect x={-470} y={220} width={940} height={60} fill="#0d3a5c" stroke={TURQ} strokeWidth={3} />
					<rect x={-90} y={150} width={180} height={50} rx={6} fill="#0a2a40" stroke="#7fb6cf" strokeWidth={2} />
					{/* блик на стекле */}
					<path d={`M${-300 + 500 * ((t * 0.25) % 1)},-280 l-120,480`} stroke="#ffffff" strokeWidth={30} opacity={0.06} />
				</g>
				{/* сифонофора из фрагментов */}
				<g opacity={chain} transform={`translate(0 ${-mix(0, 520, rise)})`}>
					{Array.from({length: frags}, (_, f) => {
						const seg: Pt[] = Array.from({length: 14}, (_, i) => {
							const u = (f * 13 + i) / (frags * 13);
							const x = mix(180, 1200, u);
							const y = 640 + 150 * Math.sin(u * 7 + t * 0.7) * (1 - 0.3 * brk);
							return [x, y];
						});
						const dx = (rand(f + 300) - 0.5) * 260 * brk;
						const dy = (rand(f + 310) * 0.8 + 0.2) * 220 * brk;
						const rot = (rand(f + 320) - 0.5) * 70 * brk;
						const [cx, cy] = seg[7];
						return (
							<g key={f} transform={`translate(${dx} ${dy}) rotate(${rot} ${cx} ${cy})`} opacity={1 - 0.75 * p(t, 11.8, 14)}>
								<Siph t={t} pts={seg} every={3} tent={mix(40, 6, brk)} glow={1.2 * (1 - brk) + 0.2} bead={mix(6, 9, brk)} seed={f * 20} />
								{/* «клочья слизи» */}
								<ellipse cx={cx} cy={cy + 10} rx={mix(0, 46, brk)} ry={mix(0, 18, brk)} fill={GLASS} opacity={0.18 * brk} />
							</g>
						);
					})}
				</g>
				{/* стрелка вверх — подъём */}
				<g opacity={p(t, 8.4, 9) * (1 - p(t, 11, 11.6))} transform={`translate(1600 ${mix(700, 420, p(t, 8.4, 11))})`}>
					<path d="M0,120 V-60 M-40,-20 L0,-70 L40,-20" stroke={TURQ} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
				</g>
				{/* 95 % воды */}
				<g opacity={bar * (1 - barOut)} transform="translate(1600 300)">
					<rect x={-70} y={0} width={140} height={500} rx={12} fill="#031424" stroke="#9fd8e6" strokeWidth={4} />
					<rect x={-58} y={12 + 476 * (1 - 0.95 * bar)} width={116} height={476 * 0.95 * bar} rx={6} fill="#2f8fd0" opacity={0.85} />
					<path d={`M-58,${12 + 476 * (1 - 0.95 * bar)} ${Array.from({length: 7}, (_, i) => `L${-58 + i * 19.3},${12 + 476 * (1 - 0.95 * bar) + wave(t + i * 0.4, 1.6, 4)}`).join(' ')}`} stroke="#d8f6ff" strokeWidth={3} fill="none" />
					<rect x={-58} y={12} width={116} height={476 * 0.05} rx={6} fill={CORAL} opacity={0.9 * p(t, 6.2, 6.8)} />
					<Txt x={-110} y={300} o={p(t, 6, 6.8)} size={72} color="#cfe6ff" anchor="end">
						95 %
					</Txt>
				</g>
			</svg>
		</AbsoluteFill>
	);
};
