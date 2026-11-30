import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {ease, mix, p, rand, wave, type TimeMap} from '../../../svg/motion';
import {fonts} from '../../../theme';
import {Squid} from '../ch01/scenes';
import {SpermWhale} from '../ch02/scenes';
import {MedusaRig} from '../ch08/scenes';

/**
 * Глава 9 «Пассивные ловушки будущего — гипотеза макро-приманки» (сценарий «Тайны глубоководных гигантов»).
 * Раскадровки в ocean-animations нет — сцены нарисованы здесь в стиле глав 1–8
 * (глубокий синий, бирюзовые линии, коралловые акценты, «морской снег»).
 * Время — собственная шкала сцены в секундах (растягивается по якорям озвучки).
 * Текст в кадре — только цифры и единицы.
 * Масштабы честные: контейнер 12,2 м и автобус 12 м; гренландская акула 6,4 м и человек 1,8 м;
 * глубины 8 336 м (рыба-слизень, 2022) и Эверест 8 849 м; шлейф запаха ≈ 5 км против круга 300 км.
 */
type P = {tz: TimeMap};

const TURQ = '#46e0d4';
const CORAL = '#ff7a5c';
const BLUE = '#3d8bff';
const YELLOW = '#f2c94c';
const BG = 'radial-gradient(ellipse at 50% 40%, #0a2a47 0%, #04162a 55%, #010409 95%)';
const BG_DARK = 'radial-gradient(ellipse at 50% 60%, #072039 0%, #030f1e 55%, #010307 95%)';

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

/** Дно: неровная линия с заливкой; y — уровень дна. */
const Seabed: React.FC<{y: number; t?: number; color?: string}> = ({y, color = '#0b2236'}) => (
	<path
		d={`M0,${y} ${Array.from({length: 17}, (_, i) => `L${i * 120},${y + 14 * Math.sin(i * 1.7) + 8 * Math.cos(i * 0.9)}`).join(' ')} L1920,1080 L0,1080 Z`}
		fill={color}
	/>
);

/** Акула, вид сбоку, нос вправо; длина 100 ед. от хвоста (x=0) до носа (x=100), ось по y=0. */
export const Shark: React.FC<{t: number; color?: string; heavy?: number}> = ({t, color = '#5d7487', heavy = 1}) => {
	const tail = 10 * Math.sin(t * 2.4);
	const h = heavy;
	return (
		<g>
			<g transform={`rotate(${tail} 14 0)`}>
				<path d={`M16,${-3 * h} L0,${-16 * h} C4,-6 4,6 2,${12 * h} L16,${4 * h} Z`} fill={color} />
			</g>
			<path
				d={`M100,0 C96,${-8 * h} 84,${-12 * h} 66,${-12 * h} C46,${-12 * h} 28,${-8 * h} 14,${-3 * h} L14,${4 * h} C30,${9 * h} 50,${11 * h} 70,${10 * h} C86,${9 * h} 96,${6 * h} 100,0 Z`}
				fill={color}
			/>
			{/* спинной и грудной плавники */}
			<path d={`M40,${-10 * h} L33,${-19 * h} L50,${-11 * h} Z`} fill={color} />
			<path d={`M66,${8 * h} L58,${18 * h} L74,${9 * h} Z`} fill={color} />
			<circle cx={90} cy={-3} r={1.3} fill="#9fe9ff" opacity={0.8} />
		</g>
	);
};

/** Рачок-амфипода, нос вправо, длина ≈ 30 ед. */
const Amphipod: React.FC<{t: number; color?: string}> = ({t, color = '#f3d6c6'}) => (
	<g>
		<path d="M0,0 C4,-10 18,-14 30,-6 C26,-2 18,2 6,4 Z" fill={color} />
		{Array.from({length: 5}, (_, i) => (
			<line key={i} x1={8 + i * 4} y1={2} x2={6 + i * 4 + 2 * Math.sin(t * 12 + i)} y2={9} stroke={color} strokeWidth={1.4} />
		))}
		<path d={`M30,-6 q8,-6 ${12 + 2 * Math.sin(t * 6)},-4`} stroke={color} strokeWidth={1.2} fill="none" />
	</g>
);

/** Рыба-слизень (Pseudoliparis): большая голова, хвост-лента; нос вправо, длина ≈ 100 ед. */
const Snailfish: React.FC<{t: number}> = ({t}) => {
	const pts = Array.from({length: 9}, (_, k) => {
		const s = k / 8;
		return [70 - s * 70, 6 * s * Math.sin(t * 3 - s * 4)];
	});
	const top = pts.map(([x, y], k) => `${x.toFixed(1)},${(y - 14 * (1 - k / 9)).toFixed(1)}`).join(' L');
	const bot = [...pts].reverse().map(([x, y], k) => `${x.toFixed(1)},${(y + 14 * ((k + 1) / 9)).toFixed(1)}`).join(' L');
	return (
		<g>
			<path d={`M${top} L${bot} Z`} fill="#f4cfd6" opacity={0.85} />
			<ellipse cx={80} cy={0} rx={24} ry={17} fill="#f6dbe0" />
			<circle cx={92} cy={-4} r={3} fill="#1a2733" />
		</g>
	);
};

/**
 * Лендер (схема): поплавки сверху, рама с камерой, балласт снизу, штанга с приманкой-рыбой.
 * Начало координат — низ рамы (точка касания дна). parts 0…1 — сборка, bait — рыба на штанге, ballast — груз на месте.
 */
const Lander: React.FC<{t: number; parts?: number; bait?: number; ballast?: number; light?: number}> = ({
	t,
	parts = 1,
	bait = 0,
	ballast = 1,
	light = 0,
}) => {
	const a = (k: number) => p(parts, k * 0.2, k * 0.2 + 0.35, ease.outBack(1.3));
	return (
		<g>
			{/* свет камеры на приманку */}
			<path d="M40,-170 L330,-20 L330,40 Z" fill="#cfefff" opacity={0.08 * light} />
			{/* рама */}
			<g opacity={a(0)} transform={`scale(1 ${a(0)})`}>
				<path d="M-90,0 L-70,-260 M90,0 L70,-260 M-70,-260 L70,-260 M-85,-120 L85,-120" stroke={TURQ} strokeWidth={6} fill="none" strokeLinecap="round" />
			</g>
			{/* камера */}
			<g opacity={a(1)} transform={`translate(30 -170) scale(${a(1)})`}>
				<rect x={-30} y={-18} width={60} height={36} rx={8} fill="#123a57" stroke={TURQ} strokeWidth={3} />
				<circle cx={22} cy={0} r={11} fill="#06121f" stroke="#9fe9ff" strokeWidth={3} />
			</g>
			{/* балласт */}
			<g opacity={a(2) * ballast} transform={`translate(0 ${mix(0, 120, 1 - ballast)})`}>
				<rect x={-70} y={-12} width={140} height={34} rx={4} fill="#41505c" stroke="#7e8f9c" strokeWidth={2} />
			</g>
			{/* поплавки */}
			<g opacity={a(3)} transform={`translate(0 -300) scale(${a(3)})`}>
				{[-60, 0, 60].map((x) => (
					<g key={x}>
						<circle cx={x} cy={0} r={30} fill={YELLOW} />
						<circle cx={x - 9} cy={-10} r={8} fill="#fff6c9" opacity={0.6} />
					</g>
				))}
			</g>
			{/* штанга с приманкой */}
			<g opacity={bait}>
				<line x1={85} y1={-40} x2={230} y2={-40} stroke={TURQ} strokeWidth={4} />
				<g transform={`translate(${230 + 4 * Math.sin(t * 2)} -40) scale(${0.6 + 0.4 * bait})`}>
					<path d="M-10,0 C0,-16 40,-18 60,0 C40,18 0,16 -10,0 Z M-10,0 L-28,-12 L-28,12 Z" fill="#c9d6de" />
					<circle cx={45} cy={-3} r={3} fill="#1a2733" />
				</g>
			</g>
		</g>
	);
};

/** Контейнерная станция: модуль 12,2 м; w — длина в px. glow — синие панели, pulse — фаза. */
const Station: React.FC<{w: number; glow?: number; t: number}> = ({w, glow = 0, t}) => {
	const h = w * (2.6 / 12.2);
	return (
		<g>
			<rect x={0} y={-h} width={w} height={h} rx={6} fill="#173b56" stroke={TURQ} strokeWidth={4} />
			{Array.from({length: 11}, (_, i) => (
				<line key={i} x1={(w / 12) * (i + 1)} y1={-h + 6} x2={(w / 12) * (i + 1)} y2={-6} stroke="#2b5f80" strokeWidth={3} />
			))}
			{Array.from({length: 4}, (_, i) => {
				const ph = 0.5 + 0.5 * Math.sin(t * 5 - i * 1.4);
				return (
					<g key={i}>
						<rect x={w * (0.12 + i * 0.21)} y={-h * 0.75} width={w * 0.13} height={h * 0.45} rx={4} fill={glow > 0 ? BLUE : '#21445e'} opacity={0.35 + 0.65 * glow * ph} />
						<circle cx={w * (0.185 + i * 0.21)} cy={-h * 0.52} r={w * 0.16} fill={BLUE} opacity={0.12 * glow * ph} />
					</g>
				);
			})}
			{/* мачта с излучателем */}
			<line x1={w * 0.85} y1={-h} x2={w * 0.85} y2={-h - 50} stroke={TURQ} strokeWidth={4} />
			<circle cx={w * 0.85} cy={-h - 56} r={10} fill={CORAL} />
		</g>
	);
};

/** Школьный автобус 12 м; w — длина в px. */
const Bus: React.FC<{w: number; t: number}> = ({w, t}) => {
	const h = w * (3.2 / 12);
	const r = w * 0.045;
	return (
		<g>
			<rect x={0} y={-h} width={w} height={h - r} rx={10} fill={YELLOW} />
			{Array.from({length: 8}, (_, i) => (
				<rect key={i} x={w * 0.08 + i * w * 0.105} y={-h * 0.85} width={w * 0.08} height={h * 0.3} rx={4} fill="#2b3e50" />
			))}
			<line x1={4} y1={-h * 0.42} x2={w - 4} y2={-h * 0.42} stroke="#1c2a36" strokeWidth={4} />
			{[0.18, 0.8].map((x) => (
				<g key={x} transform={`translate(${w * x} ${-r}) rotate(${t * 200})`}>
					<circle r={r} fill="#1c2a36" />
					<line x1={-r * 0.7} y1={0} x2={r * 0.7} y2={0} stroke="#58697a" strokeWidth={3} />
				</g>
			))}
		</g>
	);
};

/** Человек, рост h px, стоит на y=0. */
const Human: React.FC<{h: number}> = ({h}) => (
	<g fill="#d8e6ef">
		<circle cx={0} cy={-h + h * 0.07} r={h * 0.07} />
		<rect x={-h * 0.1} y={-h * 0.85} width={h * 0.2} height={h * 0.42} rx={h * 0.05} />
		<rect x={-h * 0.09} y={-h * 0.45} width={h * 0.08} height={h * 0.45} rx={h * 0.03} />
		<rect x={h * 0.01} y={-h * 0.45} width={h * 0.08} height={h * 0.45} rx={h * 0.03} />
	</g>
);

// ─── Сцена 1 — «Медуза» и масштабирование принципа (0–9) ───
export const SceneScale: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const glow = p(t, 0.3, 1.5);
	const zoom = p(t, 3, 7, ease.inOutCubic); // отъезд: «Медуза» становится крошечной
	const st = p(t, 4.2, 6.8, ease.outCubic); // контур станции прорисовывается
	const on = p(t, 6.5, 7.5); // панели станции загораются
	const W = 900;
	const perim = 2 * (W + W * (2.6 / 12.2));
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: BG}}>
			<Snow t={t} n={100} o={0.4} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
				{/* «Медуза» уменьшается и отходит в угол */}
				<g transform={`translate(${mix(960, 560, zoom)} ${mix(280, 520, zoom) + wave(t, 6, 6)}) scale(${mix(1.4, 0.28, zoom)})`}>
					<line x1={0} y1={-900} x2={0} y2={0} stroke="#7fb6cf" strokeWidth={3} opacity={0.5} />
					<MedusaRig t={t} glow={glow} red={0} />
				</g>
				{/* приманочные кольца-вспышки */}
				{Array.from({length: 3}, (_, i) => {
					const ph = (t * 0.45 + i / 3) % 1;
					const cx = mix(960, 560, zoom);
					const cy = mix(280 + 285 * 1.4, 520 + 285 * 0.28, zoom);
					return <circle key={i} cx={cx} cy={cy} r={(30 + ph * 300) * mix(1, 0.4, zoom)} fill="none" stroke={BLUE} strokeWidth={3} opacity={(1 - ph) * 0.5 * glow} />;
				})}
				{/* станция в десятки раз больше */}
				<g transform={`translate(${960 - W / 2 + 140} ${860 + wave(t, 7, 3)})`}>
					<rect
						x={0}
						y={-W * (2.6 / 12.2)}
						width={W}
						height={W * (2.6 / 12.2)}
						rx={6}
						fill="none"
						stroke={TURQ}
						strokeWidth={5}
						strokeDasharray={perim}
						strokeDashoffset={perim * (1 - st)}
					/>
					<g opacity={on}>
						<Station w={W} glow={on} t={t} />
					</g>
				</g>
				{/* волны света от станции */}
				{Array.from({length: 3}, (_, i) => {
					const ph = (t * 0.3 + i / 3) % 1;
					return <ellipse key={i} cx={1100} cy={760} rx={500 + ph * 700} ry={200 + ph * 300} fill="none" stroke={BLUE} strokeWidth={4} opacity={(1 - ph) * 0.35 * on} />;
				})}
			</svg>
		</AbsoluteFill>
	);
};

// ─── Сцена 2 — лендер: сборка, спуск на дно, приманка, всплытие (0–17) ───
export const SceneLander: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const parts = p(t, 0, 4, ease.linear); // рама → камера → груз → поплавки
	const drop = p(t, 5.5, 9, ease.inOutSine); // спуск
	const land = p(t, 8.6, 9.6);
	const bait = p(t, 9.6, 10.6, ease.outCubic);
	const release = p(t, 12.5, 13.2, ease.inCubic); // груз отцеплен
	const rise = p(t, 13.2, 17, ease.inOutSine); // всплытие
	const BOTTOM = 900;
	// камера едет вниз вместе с лендером: мир сдвигается вверх
	const world = mix(0, -1500, drop) + mix(0, 900, rise);
	const landerY = drop < 1 ? mix(520, BOTTOM + 1500, drop) : BOTTOM + 1500 - mix(0, 1300, rise);
	const dust = land > 0 && land < 1 ? land : 0;
	// наезд на приманку, пока лендер стоит на дне; при всплытии — обратно
	const push = p(t, 9.6, 12.4, ease.inOutSine) * (1 - p(t, 16, 17.5, ease.inOutSine));
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: 'linear-gradient(#0d4c73 0%, #06243d 30%, #020c18 70%, #010409 100%)'}}>
			<Snow t={t} n={90} o={0.35} seed={930} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, transform: `scale(${1 + 0.45 * push})`, transformOrigin: '55% 62%'}}>
				<g transform={`translate(0 ${world})`}>
					{/* поверхность и корабль */}
					<path d={`M0,120 ${Array.from({length: 25}, (_, i) => `L${i * 80},${120 + 6 * Math.sin(t * 1.5 + i * 0.8)}`).join(' ')} L1920,-400 L0,-400 Z`} fill="#2b8fbf" opacity={0.5} />
					<g transform={`translate(560 ${112 + wave(t, 5, 4)})`}>
						<path d="M-260,0 L260,0 L220,60 L-220,60 Z" fill="#c9d6de" />
						<rect x={-120} y={-50} width={160} height={50} fill="#e6eef3" />
						<path d="M150,0 L150,-120 L320,-20" stroke="#e6eef3" strokeWidth={8} fill="none" />
					</g>
					{/* дно */}
					<g transform={`translate(0 ${1500})`}>
						<Seabed y={BOTTOM} />
						{dust > 0 &&
							Array.from({length: 14}, (_, i) => (
								<circle key={i} cx={960 + (i - 7) * 26 * (1 + dust * 3)} cy={BOTTOM - 10 - rand(i + 3) * 60 * dust} r={14 + 30 * dust} fill="#6b7f8c" opacity={0.25 * (1 - dust)} />
							))}
						{/* запах приманки — струйки по течению */}
						{Array.from({length: 18}, (_, i) => {
							const ph = (t * 0.25 + i / 18) % 1;
							return (
								<circle key={i} cx={1190 + ph * 700} cy={BOTTOM - 40 + wave(t + i, 4, 20) - ph * 60} r={6 + ph * 14} fill={CORAL} opacity={0.35 * (1 - ph) * bait * (1 - rise)} />
							);
						})}
						{/* брошенный груз остаётся на дне */}
						{release > 0 && <rect x={890} y={BOTTOM - 22} width={140} height={34} rx={4} fill="#41505c" stroke="#7e8f9c" strokeWidth={2} opacity={release} />}
					</g>
				</g>
				{/* лендер (в координатах экрана) */}
				<g transform={`translate(960 ${landerY + world + wave(t, 5, drop < 1 && rise === 0 ? 4 : 0)})`}>
					<Lander t={t} parts={parts} bait={bait} ballast={release > 0 ? 0 : 1} light={bait * (1 - rise)} />
				</g>
			</svg>
		</AbsoluteFill>
	);
};

// ─── Сцена 3 — у приманки: акулы, амфиподы; рекорд глубины (0–18) ───
export const SceneVisitors: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const s1 = p(t, 0, 4.5, ease.inOutSine); // шестижаберная акула подплывает
	const s2 = p(t, 2.5, 6, ease.inOutSine); // полярная акула из глубины
	const sharksOut = p(t, 6, 8, ease.inCubic);
	const amph = p(t, 6, 9);
	const depth = p(t, 9, 10.2, ease.inOutCubic); // переход к шкале глубины
	const dive = p(t, 10, 14, ease.inOutSine);
	const everest = p(t, 14, 16, ease.outCubic);
	const KM = 82;
	const TOP = 110;
	const yOf = (m: number) => TOP + (m / 1000) * KM;
	const fishY = mix(yOf(0), yOf(8336), dive);
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: BG}}>
			<Snow t={t} n={90} o={0.35} seed={960} />
			{/* у приманки */}
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: 1 - depth, transform: `scale(${1.02 + 0.06 * p(t, 0, 9)})`}}>
				<Seabed y={880} />
				<g transform="translate(760 880) scale(1.2)">
					<Lander t={t} bait={1} light={1} />
				</g>
				{/* шестижаберная: слева направо к приманке, потом уходит вниз-вправо */}
				<g transform={`translate(${mix(-500, 820, s1) + 900 * sharksOut} ${mix(520, 780, s1) + wave(t, 5, 10)}) scale(5.2)`} opacity={1 - sharksOut}>
					<Shark t={t} color="#6d7f8f" heavy={0.9} />
				</g>
				{/* полярная (короткоголовая, массивная) — из темноты сверху справа, разворот влево */}
				<g transform={`translate(${mix(2100, 1500, s2) + 700 * sharksOut} ${mix(300, 560, s2) + wave(t, 6, 8)}) scale(-6.5 6.5)`} opacity={0.8 * (1 - sharksOut)}>
					<Shark t={t + 1} color="#4b5b68" heavy={1.25} />
				</g>
				{/* туча амфипод облепляет рыбу-приманку */}
				{Array.from({length: 46}, (_, i) => {
					const d = p(amph, rand(i + 5) * 0.5, rand(i + 5) * 0.5 + 0.5, ease.outCubic);
					const sx = 1036 + rand(i) * 1100 - 300;
					const sy = 300 + rand(i + 9) * 700;
					const tx = 1036 + 30 + (rand(i + 1) - 0.5) * 120;
					const ty = 832 + (rand(i + 2) - 0.5) * 70;
					return (
						<g key={i} transform={`translate(${mix(sx, tx, d) + wave(t, 1.3, 4, rand(i))} ${mix(sy, ty, d)}) scale(${0.9 + rand(i + 4) * 0.6}) rotate(${(rand(i + 6) - 0.5) * 80})`} opacity={amph > 0 ? 0.9 : 0}>
							<Amphipod t={t + i} />
						</g>
					);
				})}
			</svg>
			{/* шкала глубины: рыба-слизень 8 336 м и перевёрнутый Эверест 8 849 м */}
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: depth}}>
				<defs>
					<linearGradient id="ch09-col" x1="0" y1="0" x2="0" y2="1">
						<stop offset="0" stopColor="#1b78a8" />
						<stop offset="0.3" stopColor="#0a3556" />
						<stop offset="1" stopColor="#01060d" />
					</linearGradient>
				</defs>
				<rect x={0} y={TOP} width={1920} height={1080 - TOP} fill="url(#ch09-col)" opacity={0.6} />
				<line x1={0} y1={TOP} x2={1920} y2={TOP} stroke="#9fe9ff" strokeWidth={3} opacity={0.7} />
				{/* засечки каждые 2 км */}
				{[0, 2, 4, 6, 8, 10].map((k) => (
					<g key={k}>
						<line x1={300} y1={yOf(k * 1000)} x2={340} y2={yOf(k * 1000)} stroke={TURQ} strokeWidth={3} />
						<Txt x={280} y={yOf(k * 1000) + 11} o={0.8} size={30} anchor="end" color="#9fe9ff">
							{`${k} км`}
						</Txt>
					</g>
				))}
				<line x1={320} y1={TOP} x2={320} y2={yOf(10500)} stroke={TURQ} strokeWidth={3} opacity={0.6} />
				{/* след спуска и рыба */}
				<line x1={760} y1={TOP} x2={760} y2={fishY} stroke={CORAL} strokeWidth={3} strokeDasharray="10 10" opacity={0.7} />
				<g transform={`translate(${720 + wave(t, 4, 10)} ${fishY}) scale(1.6)`}>
					<Snailfish t={t} />
				</g>
				<g opacity={p(t, 13.2, 14)}>
					<line x1={600} y1={yOf(8336)} x2={1700} y2={yOf(8336)} stroke={CORAL} strokeWidth={3} strokeDasharray="12 8" />
					<Txt x={900} y={yOf(8336) - 22} o={1} size={46} color={CORAL} anchor="start">
						8 336 м
					</Txt>
				</g>
				{/* Эверест вершиной вниз, от поверхности */}
				<g opacity={everest} transform={`translate(1380 ${TOP})`}>
					<path
						d={`M-330,0 L330,0 L120,${yOf(5000) - TOP} L60,${yOf(7000) - TOP} L0,${(yOf(8849) - TOP) * everest} L-80,${yOf(6500) - TOP} L-170,${yOf(4000) - TOP} Z`}
						fill="#c9d6de"
						opacity={0.35}
						stroke="#e6f7ff"
						strokeWidth={3}
					/>
					<Txt x={40} y={yOf(8849) - TOP + 50} o={p(t, 15.5, 16.3)} size={36} anchor="middle" color="#e6f7ff">
						8 849 м
					</Txt>
				</g>
			</svg>
		</AbsoluteFill>
	);
};

// ─── Сцена 4 — гипотеза: станция-контейнер, запах, свет, звук (0–21) ───
export const SceneStation: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const land = p(t, 0, 2.5, ease.outCubic); // станция опускается на дно желоба
	const bus = p(t, 1.8, 3.6, ease.outCubic); // автобус подъезжает рядом — масштаб
	const busOut = p(t, 6.5, 8, ease.inCubic);
	const smell = p(t, 7.5, 9.5); // аминокислоты
	const light = p(t, 11, 12.5); // светящиеся панели
	const sound = p(t, 14, 15); // низкий звук
	const doubt = p(t, 18, 19.5); // не проверено: волны гаснут, становятся пунктиром
	const W = 610; // 12,2 м → 50 px/м
	const X = 300;
	const FLOOR = 860;
	const cam = mix(1, 1.18, p(t, 7, 21, ease.inOutSine));
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: BG_DARK}}>
			<Snow t={t} n={90} o={0.35} seed={990} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, transform: `scale(${cam})`, transformOrigin: '30% 75%'}}>
				{/* стены желоба */}
				<path d="M0,0 L0,1080 L260,1080 L180,700 L120,300 L60,0 Z" fill="#06182a" />
				<path d="M1920,0 L1920,1080 L1600,1080 L1700,640 L1800,260 L1860,0 Z" fill="#06182a" />
				<Seabed y={FLOOR} color="#0a1e30" />
				{/* запах: облако частиц уходит по течению вправо */}
				{Array.from({length: 40}, (_, i) => {
					const ph = (t * 0.12 + rand(i + 2)) % 1;
					return (
						<circle
							key={i}
							cx={X + W * 0.5 + ph * 1200}
							cy={FLOOR - 80 - rand(i + 8) * 160 + wave(t, 5 + rand(i) * 3, 22, rand(i + 1)) - ph * 80}
							r={5 + ph * 18}
							fill={CORAL}
							opacity={0.4 * (1 - ph) * smell}
						/>
					);
				})}
				{/* свет панелей */}
				<ellipse cx={X + W / 2} cy={FLOOR - 70} rx={mix(300, 700, light)} ry={mix(120, 260, light)} fill={BLUE} opacity={0.14 * light * (0.7 + 0.3 * Math.sin(t * 5))} />
				{/* звук: низкие широкие кольца */}
				{Array.from({length: 5}, (_, i) => {
					const ph = (t * 0.22 + i / 5) % 1;
					return (
						<ellipse
							key={i}
							cx={X + W * 0.85}
							cy={FLOOR - 190}
							rx={40 + ph * 1300}
							ry={30 + ph * 700}
							fill="none"
							stroke={mix(0, 1, doubt) > 0.5 ? '#8aa0b0' : TURQ}
							strokeWidth={6 - 3 * doubt}
							strokeDasharray={doubt > 0 ? `${30 - 16 * doubt} ${18 * doubt}` : undefined}
							opacity={(1 - ph) * 0.6 * sound * (1 - 0.6 * doubt)}
						/>
					);
				})}
				{/* станция */}
				<g transform={`translate(${X} ${mix(-200, FLOOR, land) + wave(t, 7, 2)})`}>
					{land < 1 && <line x1={W / 2} y1={-1200} x2={W / 2} y2={-130} stroke="#7fb6cf" strokeWidth={3} opacity={0.5 * (1 - land)} />}
					<Station w={W} glow={light} t={t} />
				</g>
				{/* автобус 12 м — тот же масштаб */}
				<g opacity={bus * (1 - busOut)} transform={`translate(${mix(1900, X + W + 90, bus) + 900 * busOut} ${FLOOR})`}>
					<Bus w={600} t={t * (1 - bus) + t * busOut} />
					<Txt x={300} y={-200} o={p(t, 3, 4)} size={40}>
						12 м
					</Txt>
				</g>
				<Txt x={X + W / 2} y={FLOOR - 190} o={bus * (1 - busOut)} size={40}>
					12 м
				</Txt>
				{/* силуэты держатся на краю света — вопрос открыт */}
				{Array.from({length: 3}, (_, i) => {
					const a = p(t, 15 + i * 0.8, 17 + i * 0.8, ease.inOutSine) * (1 - 0.5 * doubt);
					return (
						<g key={i} opacity={0.35 * a} transform={`translate(${mix(2100, 1350 - i * 120, a) + wave(t, 6, 20, i / 3)} ${300 + i * 170}) scale(${-4 - i})`}>
							<Shark t={t + i} color="#203445" heavy={1.2} />
						</g>
					);
				})}
			</svg>
		</AbsoluteFill>
	);
};

// ─── Сцена 5 — туша кита на дне: месяцами собирает падальщиков (0–10) ───
export const SceneWhaleFall: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const sink = p(t, 0, 2.5, ease.outCubic);
	const come = p(t, 2.5, 7.5, ease.inOutSine);
	const months = p(t, 6, 10); // туша худеет: проступает скелет
	const FLOOR = 900;
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: BG_DARK}}>
			<Snow t={t} n={90} o={0.4} seed={1010} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, transform: `scale(${1.02 + 0.05 * p(t, 0, 10)})`}}>
				<Seabed y={FLOOR} color="#0a1e30" />
				<g transform={`translate(420 ${mix(500, FLOOR - 60, sink)}) rotate(${mix(-8, 4, sink)}) scale(1.05)`}>
					{/* скелет — позвонки и рёбра */}
					<g opacity={months}>
						{Array.from({length: 18}, (_, i) => (
							<g key={i}>
								<rect x={140 + i * 46} y={-12} width={30} height={24} rx={6} fill="#dfe8ec" />
								{i < 9 && <path d={`M${155 + i * 46},12 q-14,50 6,${80 - i * 4}`} stroke="#dfe8ec" strokeWidth={8} fill="none" strokeLinecap="round" />}
							</g>
						))}
						<path d="M0,-50 C0,-90 60,-100 130,-90 L130,60 C60,80 0,60 0,30 Z" fill="#dfe8ec" />
					</g>
					<g opacity={1 - 0.85 * months}>
						<SpermWhale t={0} color="#5b6670" fluke={0} />
					</g>
				</g>
				{/* падальщики: рыбы-макрурусы и миксины сходятся с краёв */}
				{Array.from({length: 16}, (_, i) => {
					const left = i % 2 === 0;
					const d = p(come, rand(i + 21) * 0.5, rand(i + 21) * 0.5 + 0.5, ease.outCubic);
					const sx = left ? -200 : 2120;
					const sy = 300 + rand(i + 3) * 500;
					const tx = 500 + rand(i + 7) * 900;
					const ty = FLOOR - 160 - rand(i + 9) * 120;
					const x = mix(sx, tx, d) + wave(t, 3 + rand(i), 30 * d, rand(i + 2));
					const dir = d < 1 ? (left ? 1 : -1) : Math.sin(t * 0.7 + i) > 0 ? 1 : -1;
					return (
						<g key={i} transform={`translate(${x} ${mix(sy, ty, d) + wave(t, 4, 8, rand(i))}) scale(${dir * (0.9 + rand(i) * 0.5)} 1)`} opacity={0.85}>
							<path d={`M40,0 C30,-12 10,-12 0,-4 L-50,${2 * Math.sin(t * 6 + i)} L0,6 C10,12 30,12 40,0 Z`} fill="#8fa3b3" />
							<circle cx={32} cy={-3} r={2.5} fill="#06121f" />
						</g>
					);
				})}
				{/* крабы и рачки ползут по дну */}
				{Array.from({length: 8}, (_, i) => {
					const d = p(come, 0.2 + rand(i + 40) * 0.4, 0.7 + rand(i + 40) * 0.3, ease.inOutSine);
					const left = i % 2 === 1;
					return (
						<g key={i} transform={`translate(${mix(left ? -60 : 1980, 520 + rand(i + 50) * 880, d)} ${FLOOR - 12})`} opacity={0.9}>
							<ellipse cx={0} cy={0} rx={20} ry={12} fill={CORAL} />
							{[-1, 1].map((s) => (
								<line key={s} x1={s * 16} y1={4} x2={s * (30 + 4 * Math.sin(t * 9 + i))} y2={14} stroke={CORAL} strokeWidth={3} />
							))}
						</g>
					);
				})}
			</svg>
		</AbsoluteFill>
	);
};

// ─── Сцена 6 — шлейф запаха: километры, а не сотни километров (0–12) ───
export const ScenePlume: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const grow = p(t, 0, 4, ease.outCubic); // шлейф растёт по течению
	const out = p(t, 4.5, 7, ease.inOutCubic); // отъезд камеры к масштабу сотен км
	const ring = p(t, 6.5, 8.2, ease.inOutCubic); // круг 300 км прорисовывается
	const fail = p(t, 8.5, 9.3); // круг гаснет
	const back = p(t, 9.3, 10.8, ease.inOutCubic); // возврат к шлейфу
	const come = p(t, 10.5, 13, ease.inOutSine); // гости сходятся вдоль шлейфа
	const PX_KM = 200; // при масштабе 1
	const scale = Math.exp(mix(0, Math.log(0.0075), out * (1 - back)));
	const SX = 640;
	const SY = 540;
	const plumeLen = 5 * PX_KM * grow;
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: 'radial-gradient(ellipse at 40% 50%, #0b2b45 0%, #051526 60%, #02070f 100%)'}}>
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
				<defs>
					<filter id="ch09-blur" x="-50%" y="-50%" width="200%" height="200%">
						<feGaussianBlur stdDeviation={Math.max(4, 30 * scale)} />
					</filter>
				</defs>
				{/* сетка дна (вид сверху) */}
				{Array.from({length: 13}, (_, i) => (
					<line key={`v${i}`} x1={i * 160 - ((t * 6) % 160)} y1={0} x2={i * 160 - ((t * 6) % 160)} y2={1080} stroke="#14405f" strokeWidth={1.5} opacity={0.5} />
				))}
				{Array.from({length: 8}, (_, i) => (
					<line key={`h${i}`} x1={0} y1={i * 160} x2={1920} y2={i * 160} stroke="#14405f" strokeWidth={1.5} opacity={0.5} />
				))}
				{/* течение */}
				{Array.from({length: 12}, (_, i) => {
					const ph = (t * 0.2 + rand(i + 3)) % 1;
					const y = 120 + rand(i + 11) * 840;
					return <path key={i} d={`M${ph * 2200 - 200},${y} l60,0 l-14,-10 m14,10 l-14,10`} stroke="#5fb6d6" strokeWidth={3} fill="none" opacity={0.35 * Math.sin(ph * Math.PI)} />;
				})}
				<g transform={`translate(${SX} ${SY}) scale(${scale})`}>
					{/* шлейф запаха — расширяется вниз по течению */}
					<path
						d={`M0,0 C${plumeLen * 0.3},${-40 - 20 * grow} ${plumeLen * 0.7},${-170 * grow} ${plumeLen},${-200 * grow + wave(t, 6, 20)} L${plumeLen},${200 * grow + wave(t, 6, 20)} C${plumeLen * 0.7},${170 * grow} ${plumeLen * 0.3},${40 + 20 * grow} 0,0 Z`}
						fill={CORAL}
						opacity={0.32 + 0.05 * Math.sin(t * 2)}
						filter="url(#ch09-blur)"
					/>
					{/* круг «сотни километров» */}
					<circle
						cx={0}
						cy={0}
						r={300 * PX_KM}
						fill="none"
						stroke={fail > 0 ? '#8aa0b0' : TURQ}
						strokeWidth={5 / scale}
						strokeDasharray={`${2 * Math.PI * 300 * PX_KM * ring} ${2 * Math.PI * 300 * PX_KM}`}
						opacity={ring * (1 - fail)}
					/>
					{/* гости сходятся вдоль шлейфа против течения */}
					{Array.from({length: 14}, (_, i) => {
						const s0 = 0.25 + rand(i + 4) * 0.75;
						const d = p(come, rand(i + 7) * 0.4, rand(i + 7) * 0.4 + 0.6, ease.inOutSine);
						const x = mix(plumeLen * s0, 30 + rand(i) * 60, d);
						const y = mix((rand(i + 2) - 0.5) * 300 * s0, (rand(i + 9) - 0.5) * 80, d);
						return <circle key={i} cx={x} cy={y} r={9} fill="#e6f7ff" opacity={come > 0 ? 0.85 : 0} />;
					})}
				</g>
				{/* маркер станции, когда она становится точкой */}
				<circle cx={SX} cy={SY} r={12} fill={TURQ} />
				<circle cx={SX} cy={SY} r={24 + 8 * Math.sin(t * 4)} fill="none" stroke={TURQ} strokeWidth={3} opacity={0.6} />
				{/* масштабные линейки */}
				<g opacity={1 - Math.min(1, out * 2) * (1 - back)}>
					<line x1={SX} y1={940} x2={SX + 5 * PX_KM} y2={940} stroke="#e6f7ff" strokeWidth={4} />
					<line x1={SX} y1={928} x2={SX} y2={952} stroke="#e6f7ff" strokeWidth={4} />
					<line x1={SX + 5 * PX_KM} y1={928} x2={SX + 5 * PX_KM} y2={952} stroke="#e6f7ff" strokeWidth={4} />
					<Txt x={SX + 2.5 * PX_KM} y={1000} o={grow} size={42}>
						5 км
					</Txt>
				</g>
				<g opacity={Math.max(0, out * 2 - 1) * (1 - back)}>
					<line x1={SX} y1={940} x2={SX + 100 * PX_KM * 0.0075} y2={940} stroke="#e6f7ff" strokeWidth={4} />
					<Txt x={SX + 75} y={1000} o={1} size={42}>
						100 км
					</Txt>
					<Txt x={SX + 300 * PX_KM * 0.0075 * 0.72} y={SY - 300 * PX_KM * 0.0075 * 0.72 - 10} o={ring * (1 - fail)} size={44} color={TURQ} anchor="start">
						300 км
					</Txt>
				</g>
			</svg>
		</AbsoluteFill>
	);
};

// ─── Сцена 7 — гренландская акула и граница в 3 км (0–15) ───
export const SceneSharks: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const swim = p(t, 0, 3, ease.outCubic); // акула вплывает к человеку
	const lbl = p(t, 2.5, 3.5);
	const ghost = p(t, 3.5, 5, ease.outCubic); // пунктирный «гигант крупнее» — вопрос
	const col = p(t, 6, 7.5, ease.inOutCubic); // переход к разрезу глубин
	const line3 = p(t, 8, 9.5, ease.outCubic);
	const fade = p(t, 9, 11); // ниже 3 км акулы исчезают
	const unknown = p(t, 11, 14, ease.inOutSine);
	const M = 120; // px на метр
	const KM = 78;
	const TOP = 130;
	const yOf = (km: number) => TOP + km * KM;
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: BG}}>
			<Snow t={t} n={80} o={0.35} seed={1040} />
			{/* сравнение размеров: 6,4 м и 1,8 м */}
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: 1 - col}}>
				<line x1={140} y1={800} x2={1780} y2={800} stroke="#2b5f80" strokeWidth={3} />
				<g transform="translate(300 800)">
					<Human h={1.8 * M} />
					<Txt x={0} y={-1.8 * M - 24} o={lbl} size={36}>
						1,8 м
					</Txt>
				</g>
				{/* пунктирный силуэт «крупнее» — гипотеза */}
				<g opacity={ghost * 0.45} transform={`translate(${470 + wave(t, 8, 10)} ${650}) scale(${9.5 * M * 0.01 * mix(0.8, 1, ghost)})`}>
					<g fill="none" stroke="#8aa0b0" strokeWidth={0.35} strokeDasharray="1.6 1.2">
						<path d="M100,0 C96,-11 84,-15 66,-15 C46,-15 28,-10 14,-4 L0,-20 C4,-6 4,6 2,15 L14,5 C30,11 50,14 70,12 C86,11 96,8 100,0 Z" />
					</g>
				</g>
				<g transform={`translate(${mix(1900, 560, swim)} ${640 + wave(t, 6, 8)}) scale(${6.4 * M * 0.01})`}>
					<Shark t={t} color="#62707a" heavy={1.25} />
				</g>
				<g opacity={lbl}>
					<line x1={560} y1={440} x2={560 + 6.4 * M} y2={440} stroke={TURQ} strokeWidth={3} />
					<line x1={560} y1={428} x2={560} y2={452} stroke={TURQ} strokeWidth={3} />
					<line x1={560 + 6.4 * M} y1={428} x2={560 + 6.4 * M} y2={452} stroke={TURQ} strokeWidth={3} />
					<Txt x={560 + 3.2 * M} y={418} o={1} size={40} color={TURQ}>
						6,4 м
					</Txt>
				</g>
			</svg>
			{/* разрез: акулы живут выше 3 км */}
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: col}}>
				<defs>
					<linearGradient id="ch09-sec" x1="0" y1="0" x2="0" y2="1">
						<stop offset="0" stopColor="#1b78a8" />
						<stop offset="0.3" stopColor="#0a3556" />
						<stop offset="1" stopColor="#010409" />
					</linearGradient>
				</defs>
				<rect x={0} y={TOP} width={1920} height={1080 - TOP} fill="url(#ch09-sec)" opacity={0.6} />
				<line x1={0} y1={TOP} x2={1920} y2={TOP} stroke="#9fe9ff" strokeWidth={3} opacity={0.7} />
				{/* дно с желобом до 11 км */}
				<path d={`M0,${yOf(4.5)} L700,${yOf(5)} L1100,${yOf(6)} L1300,${yOf(10.9)} L1380,${yOf(11)} L1480,${yOf(7)} L1920,${yOf(5.5)} L1920,1080 L0,1080 Z`} fill="#0a1e30" />
				{[0, 3, 6, 9].map((k) => (
					<Txt key={k} x={90} y={yOf(k) + 12} o={0.8} size={30} anchor="start" color="#9fe9ff">
						{`${k} км`}
					</Txt>
				))}
				{/* зона акул */}
				<rect x={0} y={TOP} width={1920} height={3 * KM * line3} fill={TURQ} opacity={0.08} />
				<line x1={220} y1={yOf(3)} x2={mix(220, 1920, line3)} y2={yOf(3)} stroke={CORAL} strokeWidth={4} strokeDasharray="16 10" />
				{Array.from({length: 7}, (_, i) => {
					const below = i >= 4;
					const y = below ? yOf(3.5 + (i - 4) * 0.7) : yOf(0.5 + i * 0.6);
					const x = ((rand(i + 30) * 1600 + t * (40 + rand(i) * 30) * (i % 2 ? 1 : -1)) % 1700 + 1700) % 1700 + 100;
					const o = below ? 0.8 * (1 - fade) : 0.8;
					return (
						<g key={i} transform={`translate(${x} ${y}) scale(${(i % 2 ? 1 : -1) * 1.1} 1.1)`} opacity={o}>
							<Shark t={t + i} color="#8fa3b3" />
						</g>
					);
				})}
				{/* глубже — неизвестные: рыбы, ракообразные, головоногие (контуры) */}
				<g opacity={unknown}>
					<g transform={`translate(${1000 + wave(t, 7, 30)} ${yOf(5.2)}) scale(-0.32 0.32)`} opacity={0.55}>
						<Squid t={t} color="#7fd8cf" />
					</g>
					<g transform={`translate(${520 + wave(t, 6, 20)} ${yOf(4.4)}) scale(3)`} opacity={0.6}>
						<Snailfish t={t} />
					</g>
					<g transform={`translate(${1330 + wave(t, 5, 10)} ${yOf(9.2)}) scale(2.6)`} opacity={0.7}>
						<Amphipod t={t} color="#f3d6c6" />
					</g>
				</g>
			</svg>
		</AbsoluteFill>
	);
};
