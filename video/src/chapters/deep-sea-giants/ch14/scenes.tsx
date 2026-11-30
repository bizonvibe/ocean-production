import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {ease, mix, p, rand, wave, type TimeMap} from '../../../svg/motion';
import {fonts} from '../../../theme';
import {MedusaRig} from '../ch08/scenes';

/**
 * Глава 14 «Философия бездны — Зачем миру нераскрытые тайны» (финал фильма «Тайны глубоководных гигантов»).
 * Раскадровки в ocean-animations нет — сцены нарисованы здесь в стиле глав 1–13
 * (глубокий синий, бирюзовые линии, коралловые акценты, «морской снег»).
 * Перекличка с главой 1 (Земля, Луна над океаном) и главой 8 (камера «Медуза»).
 * Время — собственная шкала сцены в секундах (растягивается по якорям озвучки).
 * Текст в кадре — только цифры и единицы.
 */
type P = {tz: TimeMap};

const TURQ = '#46e0d4';
const CORAL = '#ff7a5c';
const GLASS = '#bfefff';
const BLUE = '#5fb4ff';
const BG = 'radial-gradient(ellipse at 50% 40%, #0a2a47 0%, #04162a 55%, #010409 95%)';
const SPACE = 'radial-gradient(ellipse at 50% 55%, #0b1f3a 0%, #050d1c 50%, #010208 95%)';
const ABYSS = 'radial-gradient(ellipse at 50% 30%, #06182c 0%, #020a15 55%, #000204 95%)';

const useT = (tz: TimeMap) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	return tz(f / fps);
};

/** «Морской снег»: медленно дрейфующие частицы. */
const Snow: React.FC<{t: number; n?: number; o?: number; seed?: number}> = ({t, n = 90, o = 0.45, seed = 1400}) => (
	<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
		{Array.from({length: n}, (_, i) => {
			const x = (rand(i + seed) * 1920 + wave(t, 7 + rand(i + 7) * 6, 16, rand(i + 3))) % 1920;
			const y = ((((rand(i + seed + 11) * 1080 + t * (6 + rand(i + 5) * 12)) % 1180) + 1180) % 1180) - 50;
			return <circle key={i} cx={x} cy={y} r={0.8 + rand(i + 13) * 2} fill="#cfefff" opacity={o * (0.3 + 0.7 * rand(i + 17))} />;
		})}
	</svg>
);

/** Звёзды космоса: мерцают. */
const Stars: React.FC<{t: number; n?: number; o?: number}> = ({t, n = 140, o = 1}) => (
	<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
		{Array.from({length: n}, (_, i) => (
			<circle
				key={i}
				cx={rand(i + 2100) * 1920}
				cy={rand(i + 2200) * 1080}
				r={0.6 + rand(i + 2300) * 1.6}
				fill="#e8f4ff"
				opacity={o * (0.25 + 0.5 * rand(i + 2400)) * (0.7 + 0.3 * Math.sin(t * (1 + rand(i) * 2) + i))}
			/>
		))}
	</svg>
);

/** Далёкие огоньки глубоководных животных: редкие вспышки в темноте. */
const Photophores: React.FC<{t: number; n?: number; o?: number; seed?: number; box?: [number, number, number, number]}> = ({
	t,
	n = 40,
	o = 1,
	seed = 3000,
	box = [0, 0, 1920, 1080],
}) => (
	<g>
		{Array.from({length: n}, (_, i) => {
			const per = 3 + rand(i + seed) * 4;
			const ph = ((t / per + rand(i + seed + 1)) % 1 + 1) % 1;
			const blink = Math.pow(Math.max(0, Math.sin(ph * Math.PI)), 6);
			const x = box[0] + rand(i + seed + 2) * box[2] + wave(t, 9 + i % 5, 10, rand(i + seed + 3));
			const y = box[1] + rand(i + seed + 4) * box[3] + wave(t, 11 + i % 7, 8, rand(i + seed + 5));
			const c = i % 4 === 0 ? CORAL : i % 3 === 0 ? BLUE : TURQ;
			return (
				<g key={i} opacity={o * (0.12 + 0.88 * blink)}>
					<circle cx={x} cy={y} r={9} fill={c} opacity={0.18} />
					<circle cx={x} cy={y} r={2.6} fill={c} />
				</g>
			);
		})}
	</g>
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

/** Сифонофора вдоль ломаной: стебель, светящиеся зооиды, щупальца. reveal — доля, проявленная от начала колонии. */
const Siph: React.FC<{t: number; pts: Pt[]; every?: number; tent?: number; glow?: number; o?: number; bead?: number; seed?: number; reveal?: number}> = ({
	t,
	pts,
	every = 5,
	tent = 36,
	glow = 1,
	o = 1,
	bead = 6,
	seed = 0,
	reveal = 1,
}) => {
	const shown = pts.slice(0, Math.max(2, Math.round(pts.length * reveal)));
	return (
		<g opacity={o} style={{filter: `drop-shadow(0 0 ${8 * glow}px rgba(70,224,212,0.75))`}}>
			<path d={pathOf(shown)} fill="none" stroke={GLASS} strokeWidth={2.4} strokeLinecap="round" opacity={0.8} />
			{shown.map(([x, y], i) => {
				if (i % every !== 0) return null;
				const sway = wave(t, 2.6 + rand(i + seed) * 1.5, 6, rand(i + seed + 3));
				const tl = tent * (0.6 + 0.6 * rand(i + seed + 9));
				const pulse = 0.5 + 0.5 * Math.sin(t * 1.6 - i * 0.25);
				return (
					<g key={i}>
						{tent > 0 ? <path d={`M${x},${y} q${sway},${tl * 0.5} ${sway * 1.8},${tl}`} stroke={GLASS} strokeWidth={1} fill="none" opacity={0.4} /> : null}
						<ellipse cx={x} cy={y + bead * 0.6} rx={bead * 0.7} ry={bead} fill={i % (every * 3) === 0 ? CORAL : GLASS} opacity={(0.45 + 0.45 * pulse) * Math.min(1, glow)} />
					</g>
				);
			})}
		</g>
	);
};

/** Подводный аппарат (ROV) — нос вправо, фонарь в (70, 0). */
const Rov: React.FC<{t: number; light?: number; prop?: number}> = ({t, light = 1, prop = 1}) => (
	<g>
		<rect x={-70} y={-40} width={140} height={80} rx={10} fill="#d9a441" />
		<rect x={-70} y={-40} width={140} height={22} rx={8} fill="#f0c25a" />
		<rect x={-58} y={40} width={116} height={14} rx={4} fill="#7a5a1d" />
		<circle cx={52} cy={6} r={14} fill="#0b1a2a" stroke="#9fe9ff" strokeWidth={3} />
		<circle cx={74} cy={-20} r={7} fill="#fff6d0" opacity={0.3 + 0.7 * light} />
		{/* винт */}
		<g transform="translate(-82 6)">
			<g transform={`scale(1 ${prop > 0 ? Math.cos(t * 28) : 1})`}>
				<ellipse cx={0} cy={-18} rx={6} ry={16} fill="#a98642" />
				<ellipse cx={0} cy={18} rx={6} ry={16} fill="#a98642" />
			</g>
		</g>
	</g>
);

// ─── Сцена 1 — Земля в сетке, спутник различает отдельные машины (0–8) ───
export const SceneOrbit: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const CX = 760;
	const CY = 560;
	const R = 330;
	const grid = p(t, 0, 2.4, ease.inOutCubic);
	const beam = p(t, 2.2, 3.0, ease.outCubic) * (1 - p(t, 7.4, 8));
	const lens = p(t, 2.8, 3.8, ease.outBack(1.2));
	const cam = p(t, 0, 8, ease.inOutSine);
	const rot = t * 0.18;
	const sa = -2.2 + t * 0.32;
	const sx = CX + 560 * Math.cos(sa);
	const sy = CY - 210 + 120 * Math.sin(sa);
	const TX = CX + 150;
	const TY = CY - 120;
	const LX = 1480;
	const LY = 360;
	const LR = 230;
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: SPACE}}>
			<Stars t={t} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, transformOrigin: `${CX}px ${CY}px`, transform: `scale(${mix(1.0, 1.08, cam)})`}}>
				<defs>
					<radialGradient id="dsg14-earth" cx="0.38" cy="0.35" r="0.75">
						<stop offset="0" stopColor="#1f6fa6" />
						<stop offset="0.6" stopColor="#0b3a66" />
						<stop offset="1" stopColor="#041a33" />
					</radialGradient>
					<clipPath id="dsg14-globe">
						<circle cx={CX} cy={CY} r={R} />
					</clipPath>
				</defs>
				{/* атмосфера */}
				<circle cx={CX} cy={CY} r={R + 26} fill={TURQ} opacity={0.08} />
				<circle cx={CX} cy={CY} r={R} fill="url(#dsg14-earth)" />
				<g clipPath="url(#dsg14-globe)">
					{/* меридианы — вращаются */}
					{Array.from({length: 12}, (_, i) => {
						const ph = ((i / 12) * Math.PI + rot) % Math.PI;
						const rx = R * Math.abs(Math.cos(ph));
						return (
							<ellipse key={i} cx={CX} cy={CY} rx={rx} ry={R} fill="none" stroke={TURQ} strokeWidth={1.6} opacity={0.55} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - grid} />
						);
					})}
					{/* параллели */}
					{Array.from({length: 9}, (_, i) => {
						const yy = ((i - 4) / 4.6) * R;
						const hw = Math.sqrt(Math.max(0, R * R - yy * yy));
						return (
							<line key={i} x1={CX - hw} x2={CX - hw + 2 * hw * grid} y1={CY + yy} y2={CY + yy} stroke={TURQ} strokeWidth={1.6} opacity={0.55} />
						);
					})}
					{/* тень ночной стороны */}
					<circle cx={CX + 180} cy={CY + 120} r={R * 1.05} fill="#010409" opacity={0.35} />
				</g>
				{/* орбита и спутник */}
				<ellipse cx={CX} cy={CY - 210} rx={560} ry={120} fill="none" stroke="#9fd8ff" strokeWidth={1.5} strokeDasharray="6 10" opacity={0.45} />
				<g transform={`translate(${sx} ${sy})`}>
					<rect x={-46} y={-8} width={30} height={16} fill="#3a6fb0" stroke="#9fd8ff" strokeWidth={1.5} />
					<rect x={16} y={-8} width={30} height={16} fill="#3a6fb0" stroke="#9fd8ff" strokeWidth={1.5} />
					<rect x={-14} y={-12} width={28} height={24} rx={4} fill="#e6c36a" />
				</g>
				{/* луч съёмки */}
				<path d={`M${sx},${sy} L${TX - 16},${TY} L${TX + 16},${TY} Z`} fill={TURQ} opacity={0.22 * beam} />
				<circle cx={TX} cy={TY} r={10} fill="none" stroke={CORAL} strokeWidth={3} opacity={beam} />
				{/* лупа: стоянка с отдельными машинами */}
				<g opacity={lens}>
					<line x1={TX + 10} y1={TY - 6} x2={LX - LR * 0.9} y2={LY - LR * 0.4} stroke={CORAL} strokeWidth={2} opacity={0.6} />
					<line x1={TX + 10} y1={TY + 6} x2={LX - LR * 0.7} y2={LY + LR * 0.7} stroke={CORAL} strokeWidth={2} opacity={0.6} />
					<g transform={`translate(${LX} ${LY}) scale(${mix(0.2, 1, lens)})`}>
						<clipPath id="dsg14-lens">
							<circle r={LR} />
						</clipPath>
						<g clipPath="url(#dsg14-lens)">
							<rect x={-LR} y={-LR} width={LR * 2} height={LR * 2} fill="#3b4148" />
							{[-1, 0, 1].map((row) =>
								Array.from({length: 7}, (_, k) => {
									const x = -LR + 36 + k * 62;
									const y = row * 120 - 40;
									const show = p(t, 3.6 + (k + (row + 1) * 7) * 0.09, 3.9 + (k + (row + 1) * 7) * 0.09);
									const col = ['#d8d8d8', '#b03a2e', '#2f5d8a', '#e9e3d5', '#1d1d1d', '#8a8f96', '#c9a227'][(k * 3 + row + 7) % 7];
									return (
										<g key={`${row}-${k}`}>
											<line x1={x - 6} x2={x - 6} y1={y - 8} y2={y + 82} stroke="#e8e8e8" strokeWidth={2} opacity={0.7} />
											{rand(k * 5 + row + 40) > 0.25 ? (
												<g opacity={show} transform={`translate(${x + 25} ${y + 37})`}>
													<rect x={-18} y={-34} width={36} height={68} rx={9} fill={col} />
													<rect x={-14} y={-18} width={28} height={16} rx={3} fill="#1a2530" opacity={0.8} />
												</g>
											) : null}
										</g>
									);
								}),
							)}
						</g>
						<circle r={LR} fill="none" stroke={CORAL} strokeWidth={5} />
					</g>
				</g>
			</svg>
		</AbsoluteFill>
	);
};

// ─── Сцена 2 — карта дна: подробно снята лишь немногим больше четверти (0–9) ───
export const SceneSeafloor: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const COLS = 10;
	const ROWS = 10;
	const X0 = 250;
	const Y0 = 190;
	const W = 1200;
	const H = 700;
	const cw = W / COLS;
	const ch = H / ROWS;
	const panel = p(t, 0, 1, ease.outCubic);
	const cam = p(t, 0, 9, ease.inOutSine);
	// 27 клеток из 100 — полосы вдоль маршрутов судов (как реальные треки эхолотов)
	const order = Array.from({length: 100}, (_, i) => i).sort((a, b) => {
		const sa = (Math.abs((a % 10) - (Math.floor(a / 10) * 0.6 + 1)) < 1.2 ? 0 : 1) + rand(a + 500) * 1.6;
		const sb = (Math.abs((b % 10) - (Math.floor(b / 10) * 0.6 + 1)) < 1.2 ? 0 : 1) + rand(b + 500) * 1.6;
		return sa - sb;
	});
	const mapped = new Map(order.slice(0, 27).map((c, k) => [c, k]));
	const shipX = X0 + ((t * 120) % (W + 200)) - 100;
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: BG}}>
			<Snow t={t} n={60} o={0.3} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, transformOrigin: '960px 540px', transform: `scale(${mix(1.04, 0.98, cam)}) translateY(${mix(10, -10, cam)}px)`}}>
				<defs>
					<clipPath id="dsg14-panel">
						<rect x={X0} y={Y0} width={W} height={H} rx={14} />
					</clipPath>
				</defs>
				<g opacity={panel} clipPath="url(#dsg14-panel)">
					<rect x={X0} y={Y0} width={W} height={H} fill="#03101e" />
					{/* рельеф дна: тусклые изолинии */}
					{Array.from({length: 26}, (_, i) => {
						const y0 = Y0 + 20 + i * 27;
						const d = Array.from({length: 61}, (_, k) => {
							const x = X0 + k * 20;
							const y = y0 + 16 * Math.sin(k * 0.21 + i * 0.7) + 22 * Math.sin(k * 0.07 - i * 0.3) * Math.cos(i * 0.4);
							return `${k ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`;
						}).join(' ');
						return <path key={i} d={d} fill="none" stroke="#2c4a66" strokeWidth={1.6} opacity={0.55} />;
					})}
					{/* снятые клетки: рельеф проступает ярко */}
					{Array.from({length: 100}, (_, c) => {
						const k = mapped.get(c);
						const x = X0 + (c % COLS) * cw;
						const y = Y0 + Math.floor(c / COLS) * ch;
						if (k === undefined) {
							return <rect key={c} x={x + 2} y={y + 2} width={cw - 4} height={ch - 4} fill="#010409" opacity={0.55 + 0.1 * Math.sin(t * 1.2 + c)} />;
						}
						const on = p(t, 1.2 + k * 0.14, 1.6 + k * 0.14, ease.outCubic);
						return (
							<g key={c}>
								<rect x={x + 2} y={y + 2} width={cw - 4} height={ch - 4} fill="#010409" opacity={0.6 * (1 - on)} />
								<rect x={x + 2} y={y + 2} width={cw - 4} height={ch - 4} fill={TURQ} opacity={0.22 * on} />
								<rect x={x + 2} y={y + 2} width={cw - 4} height={ch - 4} fill="none" stroke={TURQ} strokeWidth={2} opacity={0.8 * on} />
							</g>
						);
					})}
				</g>
				<rect x={X0} y={Y0} width={W} height={H} rx={14} fill="none" stroke={TURQ} strokeWidth={3} opacity={panel} />
				{/* судно с эхолотом над картой */}
				<g transform={`translate(${shipX} ${Y0 - 34 + wave(t, 3, 3)})`} opacity={panel * p(t, 0.6, 1.4)}>
					<path d="M-44,0 L44,0 L34,18 L-34,18 Z" fill="#e6f7ff" />
					<rect x={-16} y={-18} width={30} height={18} fill="#e6f7ff" />
					<path d="M0,22 L-26,64 L26,64 Z" fill={TURQ} opacity={0.25 + 0.15 * Math.sin(t * 6)} />
				</g>
				{/* доля */}
				<g opacity={p(t, 5.4, 6.2)}>
					<Txt x={X0 + W + 190} y={Y0 + H / 2 + 30} o={1} size={84} color={TURQ}>
						&gt; 25 %
					</Txt>
				</g>
			</svg>
		</AbsoluteFill>
	);
};

// ─── Сцена 3 — прямо под нами: сифонофора ≈ 47 м и человек 1,8 м; ускользает от луча (0–12) ───
export const SceneUnder: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const PX = 30; // px на метр — честный масштаб
	const L = 47 * PX;
	const X0 = (1920 - L) / 2;
	const SY = 160; // поверхность
	const Y = 700;
	const grow = p(t, 0.2, 4, ease.inOutCubic);
	const bracket = p(t, 4, 4.8);
	const human = p(t, 0.4, 1.4, ease.outCubic);
	const rov = p(t, 6, 9.6, ease.inOutSine);
	const ghost = p(t, 6.2, 7.4) * (1 - p(t, 9.8, 11.2)); // в луче — прозрачна, почти не видна
	const cam = p(t, 0, 12, ease.inOutSine);
	const pts: Pt[] = Array.from({length: 140}, (_, i) => {
		const x = X0 + (i / 139) * L;
		return [x, Y + wave(t + i * 0.05, 7, 18) + 30 * Math.sin(i * 0.05)];
	});
	const rx = mix(1990, -120, rov);
	const ry = 440 + wave(t, 5, 10);
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: BG}}>
			<Snow t={t} n={80} o={0.35} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, transformOrigin: '960px 640px', transform: `scale(${mix(1.0, 1.06, cam)})`}}>
				{/* поверхность со светом сверху */}
				<rect x={0} y={0} width={1920} height={SY} fill="#0d4a72" opacity={0.55} />
				<path d={pathOf(Array.from({length: 49}, (_, k) => [k * 40, SY + wave(t + k * 0.3, 3, 5)] as Pt))} fill="none" stroke="#9fe9ff" strokeWidth={3} opacity={0.7} />
				{/* человек на поверхности — для честного масштаба 1,8 м */}
				<g transform={`translate(${X0 + 60} ${SY - 4 + wave(t, 3, 3)})`} opacity={human}>
					<g transform={`scale(${(1.8 * PX) / 100})`}>
						<circle cx={0} cy={-88} r={12} fill="#e6f7ff" />
						<path d="M-10,-74 L10,-74 L14,-30 L8,0 L2,0 L0,-28 L-2,0 L-8,0 L-14,-30 Z" fill="#e6f7ff" />
						<path d="M-10,-70 L-26,-40 M10,-70 L26,-40" stroke="#e6f7ff" strokeWidth={7} strokeLinecap="round" />
					</g>
					<Txt x={44} y={-16} o={1} size={40} color="#e6f7ff" anchor="start">
						1,8 м
					</Txt>
				</g>
				{/* сифонофора */}
				<Siph t={t} pts={pts} every={4} tent={40} glow={1.6} bead={8} seed={140} reveal={grow} o={1 - 0.8 * ghost} />
				{/* длина */}
				<g opacity={bracket * (1 - 0.6 * ghost)}>
					<path d={`M${X0},${Y + 110} v20 H${X0 + L} v-20`} fill="none" stroke={CORAL} strokeWidth={4} />
					<Txt x={960} y={Y + 196} o={1} size={70} color={CORAL}>
						≈ 47 м
					</Txt>
				</g>
				{/* аппарат с лучом проходит мимо: колония прозрачна и почти не видна */}
				<g opacity={p(t, 6, 6.6) * (1 - p(t, 9.4, 10))}>
					<path d={`M${rx - 70},${ry - 20} L${rx - 620},${ry - 220} L${rx - 620},${ry + 200} Z`} fill="#fff6d0" opacity={0.1} />
					<g transform={`translate(${rx} ${ry}) scale(-1 1)`}>
						<Rov t={t} />
					</g>
				</g>
			</svg>
		</AbsoluteFill>
	);
};

// ─── Сцена 4 — слабый фонарик в бесконечной трёхмерной тьме (0–10) ───
export const SceneFlashlight: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const on = p(t, 0.3, 1.2) * (0.92 + 0.08 * Math.sin(t * 13) * (1 - p(t, 0, 1.6)));
	const pull = p(t, 3, 9, ease.inOutCubic); // камера отъезжает
	const grid = p(t, 4, 8, ease.inOutSine);
	const sweep = wave(t, 8, 10);
	const scale = mix(1.7, 0.55, pull);
	const RX = 700;
	const RY = 560;
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: ABYSS}}>
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
				{/* бесконечный объём: перспективная решётка уходит в темноту */}
				<g opacity={0.35 * grid}>
					{Array.from({length: 17}, (_, i) => {
						const a = (i / 16) * Math.PI * 2;
						return <line key={`r${i}`} x1={960} y1={540} x2={960 + Math.cos(a) * 1400} y2={540 + Math.sin(a) * 1400} stroke={TURQ} strokeWidth={1} opacity={0.35} />;
					})}
					{Array.from({length: 7}, (_, i) => {
						const k = (((i + t * 0.12) % 7) + 7) % 7;
						const s = Math.pow(1.55, k) * 40;
						return <rect key={`q${i}`} x={960 - s * 1.78} y={540 - s} width={s * 3.56} height={s * 2} fill="none" stroke={TURQ} strokeWidth={1.2} opacity={0.15 + 0.5 * (k / 7)} />;
					})}
				</g>
				<Photophores t={t} n={60} o={0.4 + 0.6 * pull} seed={3100} />
			</svg>
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, transformOrigin: `${RX}px ${RY}px`, transform: `scale(${scale})`}}>
				<defs>
					<linearGradient id="dsg14-cone" x1="0" x2="1" y1="0" y2="0">
						<stop offset="0" stopColor="#fff6d0" stopOpacity={0.5} />
						<stop offset="1" stopColor="#fff6d0" stopOpacity={0} />
					</linearGradient>
					<clipPath id="dsg14-conec">
						<path d={`M${RX + 74},${RY - 20} L${RX + 760},${RY - 20 - 230 + sweep * 6} L${RX + 760},${RY - 20 + 200 + sweep * 6} Z`} />
					</clipPath>
				</defs>
				<g transform={`rotate(${sweep} ${RX + 74} ${RY - 20})`} opacity={on}>
					<path d={`M${RX + 74},${RY - 20} L${RX + 760},${RY - 250} L${RX + 760},${RY + 180} Z`} fill="url(#dsg14-cone)" />
					{/* в луче видны частицы — только там */}
					<g clipPath="url(#dsg14-conec)">
						{Array.from({length: 70}, (_, i) => {
							const x = RX + 80 + rand(i + 700) * 680;
							const y = ((RY - 260 + rand(i + 701) * 460 + t * (8 + rand(i) * 10)) % 520) + RY - 260;
							return <circle key={i} cx={x} cy={y} r={1 + rand(i + 702) * 2.2} fill="#fffbe8" opacity={0.7 * (1 - (x - RX) / 820)} />;
						})}
					</g>
				</g>
				<g transform={`translate(${RX} ${RY + wave(t, 4, 6)})`}>
					<Rov t={t} light={on} />
				</g>
			</svg>
		</AbsoluteFill>
	);
};

// ─── Сцена 5 — заглушить моторы и сидеть тихо: «Медуза» в темноте, к ней приплывают огоньки (0–12) ───
export const SceneQuiet: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const noise = 1 - p(t, 3, 5.6, ease.inOutSine); // шум винтов стихает
	const ringSpeed = mix(0.25, 1, noise);
	const red = p(t, 5.8, 6.8);
	const glow = p(t, 6.6, 7.6);
	const come = p(t, 7, 12, ease.inOutSine); // животные подплывают
	const rovGo = p(t, 2.6, 6, ease.inOutCubic); // аппарат с шумным винтом уходит
	const cam = p(t, 0, 12, ease.inOutSine);
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: ABYSS}}>
			<Snow t={t} n={70} o={0.28} seed={1500} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, transformOrigin: '960px 520px', transform: `scale(${mix(1.0, 1.1, cam)})`}}>
				{/* шумный аппарат и кольца шума */}
				<g transform={`translate(${mix(420, -260, rovGo)} ${560 + wave(t, 3, 6)})`}>
					{Array.from({length: 6}, (_, i) => {
						const k = (((t * ringSpeed * 0.9 + i / 6) % 1) + 1) % 1;
						return <circle key={i} r={60 + k * 640} fill="none" stroke={CORAL} strokeWidth={5 - 3 * k} opacity={noise * (1 - k) * 0.6} />;
					})}
					<Rov t={t} light={0.4} prop={noise > 0.05 ? 1 : 0} />
				</g>
				{/* камера «Медуза» на тросе — тихо, только красный свет */}
				<line x1={1060} y1={-20} x2={1060} y2={300 + wave(t, 6, 6)} stroke="#6f8aa3" strokeWidth={2} />
				<g transform={`translate(${1060} ${300 + wave(t, 6, 6)})`} opacity={p(t, 0, 0.8)}>
					<MedusaRig t={t} glow={glow} red={red} />
				</g>
				{/* животные, привлечённые тишиной и приманкой */}
				{Array.from({length: 12}, (_, i) => {
					const a = rand(i + 820) * Math.PI * 2;
					const r0 = 900 + rand(i + 821) * 300;
					const r1 = 220 + rand(i + 822) * 220;
					const rr = mix(r0, r1, come * (0.6 + 0.4 * rand(i + 823)));
					const x = 1060 + Math.cos(a + t * 0.05) * rr;
					const y = 585 + Math.sin(a + t * 0.05) * rr * 0.6;
					const blink = 0.4 + 0.6 * Math.pow(Math.max(0, Math.sin(t * (1.2 + rand(i) * 1.5) + i)), 3);
					const c = i % 3 === 0 ? CORAL : i % 2 ? BLUE : TURQ;
					return (
						<g key={i} opacity={p(t, 6.6, 8) * blink}>
							<circle cx={x} cy={y} r={16} fill={c} opacity={0.15} />
							<circle cx={x} cy={y} r={4} fill={c} />
							<circle cx={x + 12} cy={y + 4} r={2.5} fill={c} opacity={0.8} />
						</g>
					);
				})}
			</svg>
		</AbsoluteFill>
	);
};

// ─── Сцена 6 — финал: свет «Медузы» угасает, остаётся светящаяся спираль сифонофоры, затухание в чёрное (0–16) ───
export const SceneFinale: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const beam = 1 - p(t, 1.5, 6.5, ease.inOutSine); // лучик света медленно угасает
	const coil = p(t, 0, 13, ease.inOutSine); // спираль сворачивается
	const glow = 0.5 + 0.6 * p(t, 2, 7, ease.inOutSine);
	const dim = p(t, 9.5, 13.2, ease.inOutSine); // всё, кроме свечения, уходит в темноту
	const black = p(t, 13.2, 15.8, ease.inOutSine); // финальное затухание в чёрное
	const cam = p(t, 0, 16, ease.inOutSine);
	const CX = 960;
	const CY = 640;
	const N = 260;
	const turns = mix(1.6, 3.6, coil);
	const pts: Pt[] = Array.from({length: N}, (_, i) => {
		const u = i / (N - 1);
		const th = u * turns * Math.PI * 2 + t * 0.08;
		const r = mix(360, 30, Math.pow(u, mix(0.9, 0.75, coil)));
		return [CX + Math.cos(th) * r + wave(t + u * 3, 9, 6), CY + Math.sin(th) * r * 0.62 + wave(t + u * 4, 11, 5)];
	});
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: ABYSS}}>
			{/* лунный свет с поверхности (перекличка с главой 1) */}
			<AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% -10%, rgba(140,190,230,0.22) 0%, rgba(40,90,140,0.08) 30%, rgba(0,0,0,0) 55%)', opacity: 1 - dim}} />
			<Snow t={t} n={70} o={0.3 * (1 - 0.7 * dim)} seed={1600} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, transformOrigin: `${CX}px ${CY}px`, transform: `scale(${mix(1.12, 0.94, cam)}) rotate(${mix(-2, 2, cam)}deg)`}}>
				{/* «Медуза» наверху: лучик света вниз угасает */}
				<g opacity={1 - dim}>
					<line x1={CX - 420} y1={-20} x2={CX - 420} y2={120} stroke="#6f8aa3" strokeWidth={2} opacity={0.7} />
					<g transform={`translate(${CX - 420} 120) scale(0.6)`}>
						<MedusaRig t={t} glow={0.3 * beam} red={beam} />
					</g>
					<path d={`M${CX - 440},190 L${CX - 160},1080 L${CX + 140},1080 L${CX - 400},190 Z`} fill={CORAL} opacity={0.12 * beam * (0.85 + 0.15 * Math.sin(t * 2))} />
				</g>
				{/* дальние огоньки */}
				<Photophores t={t} n={30} o={0.6 * (1 - dim)} seed={3300} />
				{/* спираль сифонофоры — главный свет */}
				<ellipse cx={CX} cy={CY} rx={420} ry={260} fill={TURQ} opacity={0.06 * glow * (1 - 0.5 * black)} />
				<Siph t={t} pts={pts} every={3} tent={mix(30, 18, coil)} glow={glow} bead={5.5} seed={1414} o={1 - black} />
			</svg>
			<AbsoluteFill style={{backgroundColor: '#000', opacity: black}} />
		</AbsoluteFill>
	);
};
