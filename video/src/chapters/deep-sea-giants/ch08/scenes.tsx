import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {ease, mix, p, rand, wave, type TimeMap} from '../../../svg/motion';
import {fonts} from '../../../theme';
import {Squid} from '../ch01/scenes';

/**
 * Глава 8 «Проект "Медуза" — торжество тишины» (сценарий «Тайны глубоководных гигантов»).
 * Раскадровки в ocean-animations нет — сцены нарисованы здесь в стиле глав 1–5
 * (глубокий синий, бирюзовые линии, коралловые акценты, «морской снег»).
 * Время — собственная шкала сцены в секундах (растягивается по якорям озвучки).
 * Текст в кадре — только цифры и единицы.
 */
type P = {tz: TimeMap};

const TURQ = '#46e0d4';
const CORAL = '#ff7a5c';
const BLUE = '#3d8bff';
const BG = 'radial-gradient(ellipse at 50% 40%, #0a2a47 0%, #04162a 55%, #010409 95%)';

const useT = (tz: TimeMap) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	return tz(f / fps);
};

const Snow: React.FC<{t: number; n?: number; o?: number; seed?: number}> = ({t, n = 90, o = 0.45, seed = 800}) => (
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

/**
 * Камера «Медуза» (схема): рама с камерой, красные фонари, внизу кольцо приманки.
 * Начало координат — точка крепления троса (верх рамы). glow — свечение приманки 0…1, phase — бег вспышек.
 */
export const MedusaRig: React.FC<{t: number; glow?: number; red?: number}> = ({t, glow = 0, red = 0}) => (
	<g>
		{/* красные фонари — конусы света */}
		<path d="M-60,110 L-260,330 L-40,330 Z" fill={CORAL} opacity={0.18 * red} />
		<path d="M60,110 L260,330 L40,330 Z" fill={CORAL} opacity={0.18 * red} />
		{/* рама */}
		<rect x={-90} y={0} width={180} height={150} rx={10} fill="none" stroke={TURQ} strokeWidth={6} />
		<line x1={-90} y1={75} x2={90} y2={75} stroke={TURQ} strokeWidth={4} opacity={0.7} />
		{/* камера-купол */}
		<rect x={-40} y={20} width={80} height={46} rx={8} fill="#123a57" stroke={TURQ} strokeWidth={3} />
		<circle cx={0} cy={43} r={16} fill="#06121f" stroke="#9fe9ff" strokeWidth={3} />
		{/* фонари */}
		<circle cx={-62} cy={112} r={12} fill={red > 0 ? CORAL : '#30455a'} />
		<circle cx={62} cy={112} r={12} fill={red > 0 ? CORAL : '#30455a'} />
		{/* штанга и кольцо приманки */}
		<line x1={0} y1={150} x2={0} y2={250} stroke={TURQ} strokeWidth={4} />
		<circle cx={0} cy={285} r={34} fill="none" stroke="#1d3f66" strokeWidth={10} />
		{Array.from({length: 16}, (_, i) => {
			const a = (i / 16) * Math.PI * 2;
			const run = 0.5 + 0.5 * Math.cos(a - t * 7);
			return <circle key={i} cx={34 * Math.cos(a)} cy={285 + 34 * Math.sin(a)} r={5} fill={BLUE} opacity={glow * (0.25 + 0.75 * run * run)} />;
		})}
		<circle cx={0} cy={285} r={70} fill={BLUE} opacity={0.12 * glow * (0.7 + 0.3 * Math.sin(t * 9))} />
	</g>
);

/** Силуэт подлодки с винтом. */
const Sub: React.FC<{t: number}> = ({t}) => (
	<g>
		<path d="M-220,0 C-220,-60 -120,-80 40,-80 C180,-80 240,-40 240,0 C240,40 180,80 40,80 C-120,80 -220,60 -220,0 Z" fill="#d9a441" />
		<rect x={-40} y={-130} width={110} height={60} rx={14} fill="#c08f33" />
		<circle cx={140} cy={0} r={26} fill="#fff8dc" opacity={0.9} />
		<circle cx={60} cy={0} r={22} fill="#7a5a1d" />
		{/* винт */}
		<g transform="translate(-232 0)">
			<rect x={-14} y={-6} width={16} height={12} fill="#7a5a1d" />
			<g transform={`scale(1 ${Math.cos(t * 30)})`}>
				<ellipse cx={-18} cy={-34} rx={10} ry={30} fill="#a98642" />
				<ellipse cx={-18} cy={34} rx={10} ry={30} fill="#a98642" />
			</g>
		</g>
	</g>
);

// ─── Сцена 1 — шумная субмарина распугивает; тишина и неподвижность (0–9) ───
export const SceneNoise: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const subOut = p(t, 4.5, 6.5, ease.inOutCubic); // субмарина уходит
	const rigIn = p(t, 5.5, 8, ease.outCubic); // камера тихо опускается
	const back = p(t, 6.5, 9.5, ease.inOutSine); // животные возвращаются
	const flee = p(t, 1, 4.5, ease.inOutCubic);
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: BG}}>
			<Snow t={t} n={100} o={0.4} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, transform: `scale(${1.02 + 0.03 * p(t, 0, 10)})`}}>
				{/* шумовые кольца от винта */}
				{Array.from({length: 6}, (_, i) => {
					const ph = (t * 0.6 + i / 6) % 1;
					return (
						<circle
							key={i}
							cx={520 - 230}
							cy={560}
							r={60 + ph * 900}
							fill="none"
							stroke={CORAL}
							strokeWidth={5}
							opacity={(1 - ph) * 0.55 * (1 - subOut)}
						/>
					);
				})}
				<g transform={`translate(${mix(520, -500, subOut) + wave(t, 3, 6)} ${560 + wave(t, 2.4, 8)})`}>
					<Sub t={t} />
				</g>
				{/* животные: убегают вправо в темноту, потом медленно возвращаются */}
				{[
					{x: 1350, y: 380, s: 0.42, d: 0},
					{x: 1500, y: 700, s: 0.32, d: 0.4},
					{x: 1200, y: 820, s: 0.26, d: 0.8},
				].map((a, i) => {
					const away = flee * (1 - back);
					const x = a.x + mix(0, 900, p(away, a.d / 2, 1)) - 220 * back + wave(t, 6, 14, i / 3);
					return (
						<g key={i} transform={`translate(${x} ${a.y + wave(t, 5, 12, i / 4)}) scale(${-a.s} ${a.s})`} opacity={0.75 - 0.35 * away}>
							<Squid t={t + i * 2} color="#a8402f" />
						</g>
					);
				})}
				{/* тихая неподвижная камера */}
				<g opacity={rigIn}>
					<line x1={860} y1={-20} x2={860} y2={mix(-200, 330, rigIn)} stroke="#7fb6cf" strokeWidth={3} opacity={0.6} />
					<g transform={`translate(860 ${mix(-200, 330, rigIn) + wave(t, 6, 5)}) scale(0.9)`}>
						<MedusaRig t={t} glow={0} red={0} />
					</g>
				</g>
			</svg>
		</AbsoluteFill>
	);
};

// ─── Сцена 2 — схема: поплавок, трос, камера без моторов и насосов (0–10) ───
export const SceneRig: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const draw = p(t, 0.2, 2.2, ease.inOutCubic); // трос прорисовывается сверху вниз
	const icons = p(t, 1.5, 2.5, ease.outCubic);
	const x1 = p(t, 2.6, 3.4, ease.outCubic); // мотор перечёркнут
	const x2 = p(t, 3.6, 4.4, ease.outCubic); // насос перечёркнут
	const iconsOut = p(t, 6, 7, ease.inCubic);
	const dive = p(t, 5.5, 10, ease.inOutSine); // камера едет вниз вдоль троса
	const sway = wave(t, 7, 2.2);
	const RY = mix(820, 560, dive);
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: 'linear-gradient(#1b6f99 0%, #0a3556 18%, #04162a 55%, #010409 100%)'}}>
			<Snow t={t} n={90} o={0.35} seed={830} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
				<g transform={`translate(0 ${mix(0, -620, dive)})`}>
					{/* поверхность и поплавок */}
					<path
						d={`M0,140 ${Array.from({length: 25}, (_, i) => `L${i * 80},${140 + 8 * Math.sin(t * 1.5 + i * 0.8)}`).join(' ')} L1920,0 L0,0 Z`}
						fill="#2b8fbf"
						opacity={0.5}
					/>
					<g transform={`translate(960 ${136 + 6 * Math.sin(t * 1.5 + 9.6)})`}>
						<rect x={-80} y={-26} width={160} height={46} rx={14} fill="#f2c94c" />
					</g>
					{/* трос */}
					<g transform={`rotate(${sway} 960 160)`}>
						<line x1={960} y1={160} x2={960} y2={mix(160, RY + 620 * dive, draw)} stroke="#cfefff" strokeWidth={3} strokeDasharray="14 10" opacity={0.75} />
						<g opacity={p(t, 1.6, 2.4)} transform={`translate(960 ${RY + 620 * dive})`}>
							<MedusaRig t={t} glow={0} red={0} />
						</g>
					</g>
				</g>
				{/* мотор и насос — перечёркнуты */}
				<g opacity={icons * (1 - iconsOut)}>
					<g transform="translate(470 520)">
						<circle r={110} fill="#0d3a5c" stroke={TURQ} strokeWidth={4} />
						<g transform={`rotate(${t * 220})`}>
							{[0, 120, 240].map((a) => (
								<ellipse key={a} cx={0} cy={-45} rx={18} ry={44} fill="#9fe9ff" transform={`rotate(${a})`} />
							))}
						</g>
						<circle r={14} fill="#06121f" />
						<path d={`M-80,-80 L${mix(-80, 80, x1)},${mix(-80, 80, x1)}`} stroke={CORAL} strokeWidth={16} strokeLinecap="round" opacity={x1 > 0 ? 1 : 0} />
					</g>
					<g transform="translate(1450 520)">
						<circle r={110} fill="#0d3a5c" stroke={TURQ} strokeWidth={4} />
						{/* насос: цилиндр с поршнем */}
						<rect x={-34} y={-62} width={68} height={110} rx={8} fill="none" stroke="#9fe9ff" strokeWidth={6} />
						<rect x={-26} y={-40 + 22 * Math.abs(Math.sin(t * 6))} width={52} height={14} fill="#9fe9ff" />
						<line x1={0} y1={-90} x2={0} y2={-40 + 22 * Math.abs(Math.sin(t * 6))} stroke="#9fe9ff" strokeWidth={6} />
						<path d={`M-80,-80 L${mix(-80, 80, x2)},${mix(-80, 80, x2)}`} stroke={CORAL} strokeWidth={16} strokeLinecap="round" opacity={x2 > 0 ? 1 : 0} />
					</g>
				</g>
			</svg>
		</AbsoluteFill>
	);
};

// ─── Сцена 3 — спектр: глаз глубоководных видит синее, подсветка — дальний красный (0–10) ───
const L0 = 380;
const L1 = 760;
const SX0 = 260;
const SX1 = 1660;
const lx = (nm: number) => mix(SX0, SX1, (nm - L0) / (L1 - L0));
/** Чувствительность типичного глубоководного глаза (один пигмент, пик ≈ 480 нм) — приближённая кривая. */
const sens = (nm: number) => Math.exp(-Math.pow((nm - 480) / 48, 2));
export const SceneLight: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const bar = p(t, 0, 1, ease.outCubic);
	const curve = p(t, 0.8, 3.2, ease.inOutCubic);
	const beam = p(t, 4.2, 5.4, ease.outCubic);
	const blink = p(t, 6.6, 7.4);
	const BY = 820;
	const CH = 420;
	const pts = Array.from({length: 121}, (_, i) => {
		const nm = L0 + ((L1 - L0) * i) / 120;
		return [lx(nm), BY - 40 - CH * sens(nm)] as const;
	});
	const shown = Math.max(2, Math.round(pts.length * curve));
	const d = 'M' + pts.slice(0, shown).map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' L');
	const gradStops: [number, string][] = [
		[380, '#3b1a7a'],
		[440, '#2433d8'],
		[480, '#1f8fff'],
		[510, '#14c8a0'],
		[560, '#8ad62a'],
		[585, '#f2d22c'],
		[620, '#ff8a1f'],
		[660, '#ff2b1f'],
		[700, '#9a0d10'],
		[760, '#2a0306'],
	];
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: BG}}>
			<Snow t={t} n={70} o={0.3} seed={860} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, transform: `scale(${1 + 0.03 * p(t, 0, 11)})`}}>
				<defs>
					<linearGradient id="dsg8-spec" x1={SX0} x2={SX1} y1="0" y2="0" gradientUnits="userSpaceOnUse">
						{gradStops.map(([nm, c]) => (
							<stop key={nm} offset={(nm - L0) / (L1 - L0)} stopColor={c} />
						))}
					</linearGradient>
					<linearGradient id="dsg8-under" x1="0" y1="0" x2="0" y2="1">
						<stop offset="0" stopColor={TURQ} stopOpacity={0.35} />
						<stop offset="1" stopColor={TURQ} stopOpacity={0} />
					</linearGradient>
				</defs>
				{/* полоса спектра — раскрывается слева направо */}
				<g style={{clipPath: `inset(0 ${(1 - bar) * 100}% 0 0)`}}>
					<rect x={SX0} y={BY} width={SX1 - SX0} height={56} rx={8} fill="url(#dsg8-spec)" />
				</g>
				{[400, 500, 600, 700].map((nm) => (
					<g key={nm} opacity={bar}>
						<line x1={lx(nm)} x2={lx(nm)} y1={BY + 56} y2={BY + 74} stroke="#cfefff" strokeWidth={3} />
						<Txt x={lx(nm)} y={BY + 116} o={0.85} size={36} color="#9cc7dc">
							{nm === 700 ? '700 нм' : `${nm}`}
						</Txt>
					</g>
				))}
				{/* кривая чувствительности глаза */}
				<path d={`${d} L${pts[shown - 1][0].toFixed(1)},${BY - 40} L${pts[0][0]},${BY - 40} Z`} fill="url(#dsg8-under)" opacity={curve} />
				<path d={d} fill="none" stroke={TURQ} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
				{/* глаз над пиком */}
				<g transform={`translate(${lx(480)} ${BY - 40 - CH - 70 + wave(t, 4, 6)})`} opacity={p(t, 2.6, 3.4)}>
					<ellipse rx={70} ry={42} fill="#e6f7ff" />
					<circle r={30} fill="#06121f" />
					<circle cx={10} cy={-10} r={8} fill="#e6f7ff" opacity={0.8} />
				</g>
				{/* подсветка «Медузы»: дальний красный — далеко за пределом кривой */}
				<g opacity={beam}>
					<rect x={lx(690) - 30} y={mix(BY, 220, beam)} width={60} height={BY - mix(BY, 220, beam)} fill={CORAL} opacity={0.22 + 0.1 * Math.sin(t * 3)} />
					<line x1={lx(690)} x2={lx(690)} y1={mix(BY, 220, beam)} y2={BY} stroke={CORAL} strokeWidth={6} />
					<Txt x={lx(690)} y={190} o={p(t, 4.8, 5.6)} size={46} color={CORAL}>
						690 нм
					</Txt>
				</g>
				{/* глаз «не видит» — на линии подсветки чувствительность ≈ 0: мигает ноль */}
				<circle cx={lx(690)} cy={BY - 40} r={16 + 8 * Math.sin(t * 5)} fill="none" stroke="#e6f7ff" strokeWidth={4} opacity={blink * (0.6 + 0.4 * Math.sin(t * 5))} />
			</svg>
		</AbsoluteFill>
	);
};

// ─── Сцена 4 — «охранная сигнализация» медузы: хищник → вспышки → хищник крупнее (0–14) ───
const Atolla: React.FC<{t: number; alarm: number}> = ({t, alarm}) => (
	<g>
		{/* купол */}
		<path d="M-150,0 C-150,-120 150,-120 150,0 C100,18 -100,18 -150,0 Z" fill="#7a1b2a" opacity={0.85} />
		<path d="M-150,0 C-150,-120 150,-120 150,0" fill="none" stroke="#e07a8a" strokeWidth={3} opacity={0.6} />
		{/* щупальца */}
		{Array.from({length: 14}, (_, i) => {
			const x = -140 + i * 21.5;
			return (
				<path
					key={i}
					d={`M${x},6 q${wave(t, 3, 14, i / 7)},60 ${wave(t, 4, 10, i / 5)},140`}
					fill="none"
					stroke="#c4566a"
					strokeWidth={3}
					opacity={0.6}
				/>
			);
		})}
		{/* кольцо огней: «вертушка» бегущих синих вспышек */}
		{Array.from({length: 24}, (_, i) => {
			const a = (i / 24) * Math.PI * 2;
			const run = Math.pow(0.5 + 0.5 * Math.cos(a - t * 6), 3);
			return <circle key={i} cx={132 * Math.cos(a)} cy={-40 + 40 * Math.sin(a)} r={7} fill={BLUE} opacity={0.08 + alarm * 0.92 * run} />;
		})}
		<ellipse cx={0} cy={-40} rx={260} ry={130} fill={BLUE} opacity={alarm * 0.14 * (0.7 + 0.3 * Math.sin(t * 8))} />
	</g>
);
export const SceneAlarm: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const attack = p(t, 0.5, 3, ease.inOutCubic); // мелкий хищник подплывает
	const alarm = p(t, 3, 4, ease.outCubic) * (1 - 0.6 * p(t, 11.5, 13.5));
	const big = p(t, 6, 10, ease.inOutSine); // из темноты выходит крупный хищник
	const flee = p(t, 7.5, 9.5, ease.inOutCubic); // мелкий бросает добычу и удирает
	const catchP = p(t, 9.8, 11.2, ease.inOutCubic); // и попадает в щупальца
	const push = p(t, 0, 14, ease.inOutSine);
	// мелкий хищник (рыбка): подлетает к медузе, потом удирает влево — но щупальца быстрее
	const fx = mix(mix(-120, 760, attack), 640, flee) + mix(0, 260, catchP);
	const fy = mix(560, 600, attack) - 180 * flee - mix(0, 40, catchP) + wave(t, 1.2, 6);
	const ripples = Array.from({length: 4}, (_, i) => (t * 0.5 + i / 4) % 1);
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: 'radial-gradient(ellipse at 50% 50%, #071d33 0%, #030c18 60%, #000205 100%)'}}>
			<Snow t={t} n={80} o={0.3} seed={880} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, transform: `scale(${1.04 + 0.06 * push})`, transformOrigin: '1000px 560px'}}>
				{/* световые волны тревоги расходятся далеко в темноту */}
				{ripples.map((ph, i) => (
					<circle key={i} cx={980} cy={540} r={160 + ph * 950} fill="none" stroke={BLUE} strokeWidth={4} opacity={alarm * (1 - ph) * 0.4} />
				))}
				{/* крупный хищник — кальмар — выплывает из темноты справа */}
				<g transform={`translate(${mix(2700, 1500, big) + mix(0, -120, catchP)} ${300 + wave(t, 6, 10)}) scale(-0.85 0.85)`} opacity={big}>
					<Squid t={t} color="#b5452f" />
				</g>
				<g transform={`translate(980 ${560 + wave(t, 5, 12)})`}>
					<Atolla t={t} alarm={alarm} />
				</g>
				{/* мелкий хищник */}
				<g transform={`translate(${fx} ${fy}) scale(${flee > 0.05 ? -1 : 1} 1)`} opacity={1 - p(t, 10.8, 11.6)}>
					<path d="M60,0 C30,-26 -30,-26 -50,0 C-30,26 30,26 60,0 Z" fill="#9fb8c8" />
					<path d="M-50,0 L-80,-20 L-80,20 Z" fill="#9fb8c8" />
					<circle cx={36} cy={-5} r={6} fill="#06121f" />
				</g>
			</svg>
		</AbsoluteFill>
	);
};

// ─── Сцена 5 — глубина 700 м: честный масштаб — две Эйфелевы башни (330 м) (0–9) ───
const Eiffel: React.FC<{h: number; o: number}> = ({h, o}) => {
	// пропорции башни: 330 м высоты, основание 125 м, платформы на 57, 115 и 276 м
	const w = h * 0.38;
	const lvl = [
		[0, 0.5],
		[0.17, 0.31],
		[0.35, 0.15],
		[0.84, 0.035],
		[1, 0.005],
	];
	const side = (sg: number) => lvl.map(([y, x]) => `${(sg * x * w).toFixed(1)},${(-y * h).toFixed(1)}`).join(' L');
	return (
		<g opacity={o}>
			<path d={`M${side(-1)} L${side(1).split(' L').reverse().join(' L')} Z`} fill={TURQ} fillOpacity={0.12} stroke={TURQ} strokeWidth={4} strokeLinejoin="round" />
			{/* арка между опорами */}
			<path d={`M${-0.36 * w},0 Q0,${-0.2 * h} ${0.36 * w},0`} fill="#04162a" stroke={TURQ} strokeWidth={3} />
			{[0.17, 0.35, 0.84].map((y, i) => (
				<line key={y} x1={-lvl[i + 1][1] * w * 1.15} x2={lvl[i + 1][1] * w * 1.15} y1={-y * h} y2={-y * h} stroke={TURQ} strokeWidth={5} />
			))}
		</g>
	);
};
export const SceneDepth: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const TOP = 150; // уровень моря
	const PX = 0.85; // пикселей на метр: 700 м = 595 px
	const down = p(t, 0.5, 5.5, ease.inOutCubic);
	const depth = 700 * down;
	const towers = p(t, 5.5, 7.5, ease.outCubic);
	const RX = 780;
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: 'linear-gradient(#1b6f99 0%, #0a3556 14%, #04162a 45%, #010409 90%)'}}>
			<Snow t={t} n={90} o={0.35} seed={900} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, transform: `scale(${1.02 + 0.03 * p(t, 0, 10)})`}}>
				{/* поверхность */}
				<path
					d={`M0,${TOP} ${Array.from({length: 25}, (_, i) => `L${i * 80},${TOP + 6 * Math.sin(t * 1.5 + i * 0.8)}`).join(' ')} L1920,0 L0,0 Z`}
					fill="#2b8fbf"
					opacity={0.45}
				/>
				{/* шкала глубины */}
				<line x1={360} x2={360} y1={TOP} y2={TOP + 800 * PX} stroke="#7fb6cf" strokeWidth={3} opacity={0.6} />
				{[0, 200, 400, 600, 800].map((m) => (
					<g key={m}>
						<line x1={340} x2={360} y1={TOP + m * PX} y2={TOP + m * PX} stroke="#7fb6cf" strokeWidth={3} />
						<Txt x={326} y={TOP + m * PX + 11} o={0.7} size={30} anchor="end" color="#7fb6cf">{`${m}`}</Txt>
					</g>
				))}
				{/* «Медуза» уходит вниз на тросе */}
				<line x1={RX} y1={TOP} x2={RX} y2={TOP + depth * PX} stroke="#cfefff" strokeWidth={3} strokeDasharray="14 10" opacity={0.7} />
				<g transform={`translate(${RX} ${TOP + depth * PX - 30 + wave(t, 6, 4)}) scale(0.32)`}>
					<MedusaRig t={t} glow={p(t, 5, 6)} red={p(t, 5, 6)} />
				</g>
				{/* отметка 700 м */}
				<g opacity={p(t, 5, 6)}>
					<line x1={360} x2={1700} y1={TOP + 700 * PX} y2={TOP + 700 * PX} stroke={CORAL} strokeWidth={3} strokeDasharray="10 10" />
					<Txt x={1700} y={TOP + 700 * PX - 20} o={1} size={56} anchor="end" color={CORAL}>
						700 м
					</Txt>
				</g>
				{/* две Эйфелевы башни (по 330 м) вершиной вниз — честный масштаб */}
				<g transform={`translate(1240 ${TOP}) scale(1 -1)`}>
					<Eiffel h={330 * PX} o={towers} />
				</g>
				<g transform={`translate(1240 ${TOP + 330 * PX}) scale(1 -1)`}>
					<Eiffel h={330 * PX} o={p(t, 6.5, 8, ease.outCubic)} />
				</g>
				<Txt x={1420} y={TOP + 165 * PX + 12} o={towers * 0.9} size={36} anchor="start" color={TURQ}>
					330 м
				</Txt>
			</svg>
		</AbsoluteFill>
	);
};

// ─── Сцена 6 — история встреч: мёртвые находки → фото 2004 → у поверхности 2006 → видео в глубине 2012 (0–10) ───
export const SceneHistory: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const line = p(t, 0.2, 1.6, ease.inOutCubic);
	const nodes = [
		{x: 330, at: 0.8, year: ''},
		{x: 760, at: 3, year: '2004'},
		{x: 1190, at: 5, year: '2006'},
		{x: 1620, at: 7, year: '2012'},
	];
	const Y = 640;
	const hi = p(t, 7, 8.5, ease.outCubic);
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: BG}}>
			<Snow t={t} n={80} o={0.3} seed={940} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, transform: `scale(${1 + 0.04 * p(t, 0, 11)})`, transformOrigin: `${mix(700, 1500, hi)}px 560px`}}>
				<line x1={200} x2={mix(200, 1760, line)} y1={Y} y2={Y} stroke={TURQ} strokeWidth={5} strokeLinecap="round" />
				{nodes.map((n, i) => {
					const o = p(t, n.at, n.at + 0.8, ease.outCubic);
					const dim = i < 3 ? 1 - 0.45 * hi : 1;
					return (
						<g key={i} opacity={o * dim}>
							<circle cx={n.x} cy={Y} r={i === 3 ? 18 + 4 * Math.sin(t * 4) : 14} fill={i === 3 ? CORAL : TURQ} />
							{n.year ? (
								<Txt x={n.x} y={Y + 80} o={1} size={44} color={i === 3 ? CORAL : '#e6f7ff'}>
									{n.year}
								</Txt>
							) : null}
							<g transform={`translate(${n.x} ${Y - 200 + wave(t, 5, 6, i / 4)})`}>
								{i === 0 ? (
									// выброшенный на берег мёртвый кальмар: серый, лежит на песке
									<g>
										<path d="M-150,90 Q0,70 150,90" stroke="#c9a970" strokeWidth={8} fill="none" />
										<g transform="translate(-190 66) scale(0.34 0.2)">
											<Squid t={0} color="#7d8a96" />
										</g>
									</g>
								) : i === 1 ? (
									// фотокамера со вспышкой
									<g>
										<rect x={-80} y={-50} width={160} height={110} rx={14} fill="none" stroke="#e6f7ff" strokeWidth={6} />
										<circle cx={0} cy={6} r={32} fill="none" stroke="#e6f7ff" strokeWidth={6} />
										<rect x={-40} y={-72} width={50} height={22} rx={4} fill="#e6f7ff" />
										<circle cx={52} cy={-28} r={8} fill="#fff8dc" opacity={0.4 + 0.6 * Math.max(0, Math.sin(t * 2.5))} />
									</g>
								) : i === 2 ? (
									// у поверхности: волна, кальмар под ней
									<g>
										<path d={`M-150,-60 ${Array.from({length: 7}, (_, k) => `L${-150 + k * 50},${-60 + 8 * Math.sin(t * 2 + k)}`).join(' ')}`} stroke="#9fe9ff" strokeWidth={6} fill="none" />
										<g transform="translate(-120 10) scale(0.2)">
											<Squid t={t} color="#b5452f" />
										</g>
									</g>
								) : (
									// в глубине: «Медуза» и кальмар у приманки
									<g>
										<g transform="translate(0 -70) scale(0.32)">
											<MedusaRig t={t} glow={1} red={1} />
										</g>
										<g transform={`translate(${150 + wave(t, 4, 6)} 40) scale(-0.2 0.2)`}>
											<Squid t={t} color="#b5452f" />
										</g>
									</g>
								)}
							</g>
						</g>
					);
				})}
				{/* видеокадр-рамка вокруг 2012 */}
				<rect x={1620 - 190} y={Y - 330} width={380} height={270} rx={12} fill="none" stroke={CORAL} strokeWidth={4} opacity={hi * (0.7 + 0.3 * Math.sin(t * 3))} />
			</svg>
		</AbsoluteFill>
	);
};

