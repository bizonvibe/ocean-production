import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {ease, mix, p, rand, wave, type TimeMap} from '../../../svg/motion';
import {fonts} from '../../../theme';
import {Squid} from '../ch01/scenes';

/**
 * Глава 2 «Улики из бездны — загадка шрамов кашалота» (сценарий «Тайны глубоководных гигантов»).
 * Для главы в ocean-animations ещё нет раскадровки — сцены нарисованы здесь в стиле главы 1
 * (глубокий синий, бирюзовые линии, коралловые акценты). Время — собственная шкала сцены, секунды.
 */
type P = {tz: TimeMap};

const TURQ = '#46e0d4';
const CORAL = '#ff7a5c';
const WHALE = '#3b4a57';

const useT = (tz: TimeMap) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	return tz(f / fps);
};

const Snow: React.FC<{t: number; n?: number; o?: number}> = ({t, n = 80, o = 0.45}) => (
	<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
		{Array.from({length: n}, (_, i) => {
			const x = (rand(i + 300) * 1920 + wave(t, 7 + rand(i + 7) * 6, 16, rand(i + 3))) % 1920;
			const y = ((((rand(i + 311) * 1080 + t * (6 + rand(i + 5) * 12)) % 1180) + 1180) % 1180) - 50;
			return <circle key={i} cx={x} cy={y} r={0.8 + rand(i + 13) * 2} fill="#cfefff" opacity={o * (0.3 + 0.7 * rand(i + 17))} />;
		})}
	</svg>
);

const Txt: React.FC<{x: number; y: number; o: number; size?: number; color?: string; anchor?: 'start' | 'middle' | 'end'; display?: boolean; children: React.ReactNode}> = ({
	x,
	y,
	o,
	size = 34,
	color = '#e6f7ff',
	anchor = 'middle',
	display = false,
	children,
}) => (
	<text x={x} y={y} fontFamily={display ? fonts.display : fonts.body} fontSize={size} fontWeight={display ? 700 : 700} fill={color} textAnchor={anchor} opacity={o}>
		{children}
	</text>
);

/** Кашалот, вид сбоку, голова слева; длина ≈ 1000 ед., начало координат — кончик головы. */
export const SpermWhale: React.FC<{t: number; color?: string; fluke?: number}> = ({t, color = WHALE, fluke = 1}) => {
	const tail = 18 * Math.sin(t * 2.2) * fluke;
	return (
		<g>
			{/* тело: прямоугольная голова переходит в сужающееся тело */}
			<path
				d={`M0,-70 C0,-118 40,-130 120,-130 L380,-128 C520,-124 640,-100 760,-60 C840,-34 900,-18 950,${-8 + tail * 0.3} L950,${8 + tail * 0.3} C880,30 780,60 640,84 C520,104 380,112 240,110 L120,108 C40,104 0,80 0,40 Z`}
				fill={color}
			/>
			{/* нижняя челюсть */}
			<path d="M40,96 C120,118 260,120 330,112" fill="none" stroke="#c7d3dc" strokeWidth={6} strokeLinecap="round" opacity={0.7} />
			{/* грудной плавник */}
			<path d="M300,90 C330,150 380,180 420,176 C400,140 370,110 340,92 Z" fill={color} />
			{/* хвостовые лопасти */}
			<g transform={`translate(950 ${tail * 0.3}) rotate(${tail})`}>
				<path d="M0,0 C40,-20 90,-80 120,-90 C110,-50 80,-20 40,0 C80,20 110,50 120,90 C90,80 40,20 0,0 Z" fill={color} />
			</g>
			{/* глаз */}
			<circle cx={260} cy={10} r={7} fill="#0d1419" />
			{/* морщинистая кожа */}
			{Array.from({length: 8}, (_, i) => (
				<path key={i} d={`M${420 + i * 50},-110 q20,40 0,${150 - i * 8}`} fill="none" stroke="#2c3843" strokeWidth={4} opacity={0.6} />
			))}
		</g>
	);
};

// ─── Сцена 1 — погружение кашалота (0–14) ─────────────────────────
export const SceneDive: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const dive = p(t, 0.5, 9, ease.inOutSine);
	const depth = Math.round(1500 * dive);
	const SURF = 200;
	const BOTTOM = 980;
	const y = mix(SURF + 40, 860, dive);
	const x = mix(420, 1250, dive);
	const sonar = t > 9.5 ? ((t - 9.5) % 0.9) / 0.9 : -1;
	const dark = p(t, 2, 8);
	return (
		<AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#010409'}}>
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, transform: `scale(${1.02 + 0.03 * p(t, 0, 14)})`}}>
				<defs>
					<linearGradient id="depth-g" x1="0" y1="0" x2="0" y2="1">
						<stop offset="0" stopColor="#1b78a8" />
						<stop offset="0.22" stopColor="#0d4c73" />
						<stop offset="0.5" stopColor="#06243d" />
						<stop offset="0.8" stopColor="#020c18" />
						<stop offset="1" stopColor="#000" />
					</linearGradient>
				</defs>
				<rect x={0} y={SURF} width={1920} height={1080 - SURF} fill="url(#depth-g)" />
				<rect x={0} y={0} width={1920} height={SURF} fill="#0a1a2a" />
				<path d={Array.from({length: 49}, (_, k) => `${k ? 'L' : 'M'}${k * 40},${SURF + 6 * Math.sin(k * 0.7 + t * 2)}`).join(' ')} fill="none" stroke="#9fe8ff" strokeWidth={3} />
				{/* лучи света гаснут с глубиной */}
				{Array.from({length: 6}, (_, i) => (
					<path key={i} d={`M${200 + i * 260},${SURF} L${120 + i * 300},${SURF + 520} L${190 + i * 300},${SURF + 520} Z`} fill="#bff3ff" opacity={0.07 + 0.03 * Math.sin(t + i)} />
				))}
				{/* шкала глубины */}
				{[0, 500, 1000, 1500, 2000].map((d) => {
					const yy = mix(SURF, BOTTOM, d / 2000);
					return (
						<g key={d} opacity={0.8}>
							<line x1={70} x2={110} y1={yy} y2={yy} stroke={TURQ} strokeWidth={3} />
							<Txt x={130} y={yy + 11} o={1} size={30} anchor="start" color={TURQ}>{`${d} м`}</Txt>
						</g>
					);
				})}
				<line x1={90} x2={90} y1={SURF} y2={BOTTOM} stroke={TURQ} strokeWidth={2} opacity={0.6} />
				{/* граница, где гаснет солнечный свет (~1000 м) */}
				<line x1={110} x2={1920} y1={mix(SURF, BOTTOM, 0.5)} y2={mix(SURF, BOTTOM, 0.5)} stroke="#9fe8ff" strokeWidth={2} strokeDasharray="14 12" opacity={0.35 * p(t, 4, 5)} />
				{/* кашалот уходит вниз под углом ~45° */}
				<g transform={`translate(${x} ${y}) rotate(${mix(30, 38, dive)}) scale(0.42)`}>
					<g transform="scale(-1 1)">
						<SpermWhale t={t} />
					</g>
				</g>
				{/* щелчки сонара из головы */}
				{sonar >= 0 &&
					[0, 1, 2].map((k) => {
						const s = (sonar + k / 3) % 1;
						return (
							<circle
								key={k}
								cx={x + 150}
								cy={y + 110}
								r={30 + 380 * s}
								fill="none"
								stroke={TURQ}
								strokeWidth={4 * (1 - s)}
								opacity={0.8 * (1 - s)}
							/>
						);
					})}
				{/* счётчик глубины */}
				<g opacity={p(t, 0.5, 1.2)}>
					<text x={1820} y={150} fontFamily={fonts.display} fontSize={80} fontWeight={700} fill="#e6f7ff" textAnchor="end">
						{depth} м
					</text>
				</g>
			</svg>
			<AbsoluteFill style={{opacity: 0.5 + 0.5 * dark}}>
				<Snow t={t} o={0.35} />
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

// ─── Сцена 2 — схватка: присоски оставляют круглые метки (0–12) ───
const MARKS = Array.from({length: 16}, (_, i) => ({x: 120 + rand(i + 500) * 520, y: -100 + rand(i + 530) * 190, r: 14 + rand(i + 560) * 12}));
export const SceneFight: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const wrap = p(t, 1, 4, ease.inOutCubic);
	const leave = p(t, 6, 8.5, ease.inOutCubic);
	const marks = p(t, 6.5, 8);
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: 'radial-gradient(ellipse at 45% 45%, #0a2a47 0%, #04162a 50%, #010409 90%)'}}>
			<Snow t={t} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, transform: `scale(${1.03 + 0.05 * p(t, 0, 12)})`}}>
				<g transform={`translate(${280 + wave(t, 5, 10)} ${560 + wave(t, 3.4, 8)}) scale(1.25)`}>
					<SpermWhale t={t} />
					{/* круглые метки от присосок */}
					{MARKS.map((m, i) => (
						<g key={i} opacity={marks * (0.6 + 0.4 * rand(i + 600))}>
							<circle cx={m.x} cy={m.y} r={m.r} fill="none" stroke="#e8eef2" strokeWidth={3} />
							<circle cx={m.x} cy={m.y} r={m.r * 0.6} fill="none" stroke="#e8eef2" strokeWidth={1.5} strokeDasharray="3 3" />
						</g>
					))}
				</g>
				{/* кальмар обхватывает голову кита и уходит */}
				<g
					opacity={1 - p(t, 8, 9.5)}
					transform={`translate(${mix(1500, 1180, wrap) + 600 * leave} ${mix(300, 470, wrap) - 200 * leave}) rotate(${mix(-20, 8, wrap)}) scale(${mix(0.55, 0.7, wrap)}) scale(-1 1)`}
				>
					<Squid t={t * 1.6} />
				</g>
			</svg>
		</AbsoluteFill>
	);
};

// ─── Сцена 3 — замер шрамов (0–16) ────────────────────────────────
export const SceneScars: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const a = p(t, 0.5, 1.5, ease.outBack(1.4));
	const b = p(t, 3, 4.2, ease.outBack(1.2));
	const naive = p(t, 6.5, 8.5, ease.inOutCubic);
	const grow = p(t, 11, 14, ease.inOutCubic);
	const phase3 = p(t, 10.4, 11);
	// масштаб: 1 см = 10 px
	const CM = 10;
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: 'radial-gradient(ellipse at 50% 40%, #0d2d44 0%, #061b2c 55%, #020a14 100%)'}}>
			<svg
				width={1920}
				height={1080}
				style={{
					position: 'absolute',
					inset: 0,
					// крупный план обычного шрама, на «блюдце» — отъезд к обоим шрамам
					transform: `translate(${400 * (1 - p(t, 2.6, 3.6, ease.inOutCubic))}px, ${40 * (1 - p(t, 2.6, 3.6, ease.inOutCubic))}px) scale(${mix(2.3 + 0.15 * p(t, 0, 2.8), 1, p(t, 2.6, 3.6, ease.inOutCubic)) * (1.02 + 0.03 * p(t, 0, 16))})`,
					transformOrigin: '560px 500px',
				}}
			>
				{/* фаза 1–2: два шрама и линейка */}
				<g opacity={1 - phase3}>
					<g opacity={1 - 0.7 * naive}>
						<g transform={`translate(560 430) scale(${a})`}>
							<circle r={2 * CM * 4} fill="#2d3a45" />
							<circle r={2 * CM} fill="none" stroke="#e8eef2" strokeWidth={4} />
							<circle r={1.2 * CM} fill="none" stroke="#e8eef2" strokeWidth={2} strokeDasharray="3 3" />
						</g>
						<Txt x={560} y={560} o={a} size={40} display>
							≈ 4 см
						</Txt>
						<Txt x={560} y={610} o={a} size={28} color="#9fc3dc">
							обычный шрам
						</Txt>
						<g transform={`translate(1250 430) scale(${b})`}>
							<circle r={150} fill="#2d3a45" />
							<circle r={7.5 * CM} fill="none" stroke="#e8eef2" strokeWidth={6} />
							<circle r={5 * CM} fill="none" stroke="#e8eef2" strokeWidth={3} strokeDasharray="5 5" />
						</g>
						<Txt x={1250} y={640} o={b} size={40} display>
							≈ 15 см
						</Txt>
						<Txt x={1250} y={690} o={b} size={28} color="#9fc3dc">
							шрам «с блюдце»
						</Txt>
						{/* линейка под шрамами */}
						<g opacity={a}>
							<line x1={330} x2={1590} y1={800} y2={800} stroke={TURQ} strokeWidth={3} />
							{Array.from({length: 22}, (_, i) => (
								<line key={i} x1={330 + i * 60} x2={330 + i * 60} y1={800} y2={i % 5 === 0 ? 772 : 786} stroke={TURQ} strokeWidth={2} />
							))}
						</g>
					</g>
					{/* наивный пересчёт: кальмар растёт до «30 м?» */}
					<g opacity={naive}>
						<g transform={`translate(${mix(1300, 260, naive)} 900) scale(${mix(0.2, 1.05, naive)})`}>
							<Squid t={t} color={CORAL} />
						</g>
						<Txt x={1500} y={300} o={naive} size={84} display color={CORAL}>
							30 м?
						</Txt>
					</g>
				</g>
				{/* фаза 3: шрам растёт вместе с кожей кита */}
				<g opacity={phase3}>
					<g transform={`translate(${mix(560, 260, grow)} 560) scale(${mix(0.45, 1.05, grow)})`}>
						<SpermWhale t={t} color="#4a5966" />
						{[
							[200, -40],
							[280, 20],
							[160, 40],
						].map(([x, y], i) => (
							<g key={i}>
								<circle cx={x} cy={y} r={22} fill="none" stroke="#e8eef2" strokeWidth={3 / mix(0.45, 1.05, grow)} />
							</g>
						))}
					</g>
					<Txt x={960} y={180} o={p(t, 11, 12)} size={44} display>
						молодой кит → взрослый
					</Txt>
					<Txt x={960} y={240} o={p(t, 12.5, 13.5)} size={32} color={TURQ}>
						шрам растягивается вместе с кожей
					</Txt>
				</g>
			</svg>
		</AbsoluteFill>
	);
};

// ─── Сцена 4 — клювы в желудке кита (0–12) ────────────────────────
const BEAK = 'M0,0 C10,-30 40,-46 70,-40 C50,-30 36,-14 34,8 C24,4 10,4 0,0 Z';
export const SceneBeaks: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const count = Math.floor(mix(0, 1000, p(t, 1, 6, ease.inCubic)));
	const n = Math.floor(mix(0, 140, p(t, 1, 6)));
	const odd = p(t, 7.5, 8.5);
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: 'radial-gradient(ellipse at 50% 55%, #1d1712 0%, #0d0a08 60%, #050403 100%)'}}>
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, transform: `scale(${1.02 + 0.04 * p(t, 0, 12)})`}}>
				{/* «лоток» с клювами */}
				<rect x={260} y={300} width={1400} height={600} rx={40} fill="#2a2420" stroke="#5a4c40" strokeWidth={4} />
				{Array.from({length: 140}, (_, i) => {
					const x = 320 + rand(i + 700) * 1260;
					const y = 360 + rand(i + 740) * 480;
					const s = 0.6 + rand(i + 780) * 0.7;
					const isOdd = i === 61;
					return (
						<g key={i} transform={`translate(${x} ${y}) rotate(${rand(i + 820) * 360}) scale(${isOdd ? 1.6 : s})`} opacity={i < n ? 1 - (isOdd ? 0 : 0.55 * odd) : 0}>
							<path d={BEAK} fill={isOdd ? '#e0b070' : '#1a120c'} stroke={isOdd ? CORAL : '#6b5440'} strokeWidth={isOdd ? 4 : 2} />
						</g>
					);
				})}
				{/* неопознанный клюв */}
				<g opacity={odd}>
					<circle cx={320 + rand(61 + 700) * 1260} cy={360 + rand(61 + 740) * 480} r={80 + 6 * Math.sin(t * 4)} fill="none" stroke={CORAL} strokeWidth={5} />
					<text x={320 + rand(61 + 700) * 1260 + 100} y={360 + rand(61 + 740) * 480 - 70} fontFamily={fonts.display} fontSize={110} fontWeight={700} fill={CORAL}>
						?
					</text>
				</g>
				{/* счётчик */}
				<text x={960} y={220} fontFamily={fonts.display} fontSize={86} fontWeight={700} fill="#f2e6d6" textAnchor="middle" opacity={p(t, 1, 1.5)}>
					{count >= 1000 ? '1000+' : count}
				</text>
				<Txt x={960} y={268} o={p(t, 2, 3)} size={30} color="#c9b49a">
					клювов кальмаров в желудке одного кашалота
				</Txt>
			</svg>
		</AbsoluteFill>
	);
};
