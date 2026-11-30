import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {ease, mix, p, rand, wave, type TimeMap} from '../../../svg/motion';
import {fonts} from '../../../theme';
import {SpermWhale} from '../ch02/scenes';

/**
 * Глава 13 «Угроза из бездны — промышленный вакуум» (сценарий «Тайны глубоководных гигантов», 33:00–36:30).
 * Раскадровки в ocean-animations нет — сцены нарисованы здесь в стиле проекта
 * (глубокий синий, бирюзовые линии, коралловые акценты, морской снег). Тон — серьёзный, без паники.
 * Время — собственная шкала сцены, секунды (растягивается по якорям озвучки в ch13.config.tsx).
 * Числа и масштаб честные:
 *  - зона Кларион-Клиппертон: ≈ 160°–115° з. д., 5°–20° с. ш.; по 12° с. ш. 45° долготы ≈ 4 900 км («≈ 5 000 км»);
 *  - конкреция: рост ≈ 3 мм радиуса за 1 млн лет (оценки 1–10 мм / млн лет, USGS, ISA); 1 см = 80 px;
 *  - коллектор: прототип Patania II ≈ 10 м в длину, ≈ 4 м в высоту (DEME/GSR, Hydro International), автобус 12 м; 1 м = 60 px;
 *  - шлейф у дна: в опыте 2021 г. держался в нижних ≈ 2 м над грунтом (Muñoz-Royo et al. 2022, Science Advances);
 *  - шум: одна добыча слышна до ≈ 500 км (Williams et al. 2022, Science) — масштаб только по горизонтали.
 * Текст в кадре — только числа и единицы.
 */
type P = {tz: TimeMap};

const TURQ = '#46e0d4';
const CORAL = '#ff7a5c';
const INK = '#e6f7ff';
const MUD = '#8a6a4a';
const NODULE = '#2a2622';

const useT = (tz: TimeMap) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	return tz(f / fps);
};

const Snow: React.FC<{t: number; n?: number; o?: number; speed?: number; seed?: number}> = ({t, n = 80, o = 0.45, speed = 1, seed = 1300}) => (
	<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
		{Array.from({length: n}, (_, i) => {
			const x = (rand(i + seed) * 1920 + wave(t, 7 + rand(i + seed + 7) * 6, 16, rand(i + seed + 3))) % 1920;
			const y = ((((rand(i + seed + 11) * 1080 + t * (6 + rand(i + seed + 5) * 12) * speed) % 1180) + 1180) % 1180) - 50;
			return <circle key={i} cx={x} cy={y} r={0.8 + rand(i + seed + 13) * 2} fill="#cfefff" opacity={o * (0.3 + 0.7 * rand(i + seed + 17))} />;
		})}
	</svg>
);

const Txt: React.FC<{x: number; y: number; o: number; size?: number; color?: string; anchor?: 'start' | 'middle' | 'end'; display?: boolean; children: React.ReactNode}> = ({
	x,
	y,
	o,
	size = 34,
	color = INK,
	anchor = 'middle',
	display = false,
	children,
}) => (
	<text x={x} y={y} fontFamily={display ? fonts.display : fonts.body} fontSize={size} fontWeight={700} fill={color} textAnchor={anchor} opacity={o}>
		{children}
	</text>
);

const Deep: React.FC<{glow?: string; children?: React.ReactNode}> = ({glow = '50% 40%', children}) => (
	<AbsoluteFill style={{overflow: 'hidden', background: `radial-gradient(ellipse at ${glow}, #0a2a47 0%, #04162a 50%, #010409 92%)`}}>{children}</AbsoluteFill>
);

/** Школьный автобус, вид сбоку, контур; длина 1000 ед. = 12 м, колёса на y = 0. */
const BusOutline: React.FC<{color?: string}> = ({color = TURQ}) => (
	<g fill="none" stroke={color} strokeWidth={9} strokeDasharray="26 16">
		<rect x={0} y={-260} width={1000} height={230} rx={30} />
		{Array.from({length: 7}, (_, i) => (
			<rect key={i} x={150 + i * 115} y={-230} width={80} height={80} rx={8} strokeWidth={6} strokeDasharray="none" opacity={0.6} />
		))}
		{[180, 820].map((x) => (
			<circle key={x} cx={x} cy={-30} r={58} strokeDasharray="none" />
		))}
	</g>
);

/**
 * Гусеничный донный коллектор, вид сбоку, нос слева. Длина 600 = 10 м, высота 240 = 4 м (1 м = 60 px).
 * Начало координат — нижний левый угол (нос у грунта). run — фаза гусениц, light — фары 0…1.
 */
const Collector: React.FC<{run: number; light?: number}> = ({run, light = 1}) => (
	<g>
		{/* свет фар */}
		<path d="M10,-150 L-420,-40 L-420,40 L10,-90 Z" fill="#fff6d8" opacity={0.1 * light} />
		{/* гусеница */}
		<rect x={70} y={-70} width={510} height={70} rx={35} fill="#1b2128" stroke="#4a5866" strokeWidth={4} />
		{Array.from({length: 18}, (_, i) => {
			const x = 85 + ((i * 28 + run * 60) % 490);
			return <rect key={i} x={x} y={-6} width={14} height={8} fill="#56636f" />;
		})}
		{[110, 220, 330, 440, 545].map((x) => (
			<circle key={x} cx={x} cy={-35} r={22} fill="#2c3540" stroke="#6b7a88" strokeWidth={3} />
		))}
		{/* корпус-рама */}
		<rect x={90} y={-205} width={470} height={130} rx={10} fill="#c9cdd0" />
		<rect x={110} y={-190} width={200} height={100} fill="#aeb4b8" />
		<rect x={330} y={-240} width={180} height={60} rx={6} fill="#dfe2e3" />
		{[140, 200, 260, 380, 440, 500].map((x) => (
			<line key={x} x1={x} x2={x + 30} y1={-205} y2={-80} stroke="#8d969c" strokeWidth={5} />
		))}
		<rect x={90} y={-120} width={470} height={12} fill="#f0b429" />
		{/* сборная головка у носа */}
		<path d="M0,-6 L0,-110 C0,-130 30,-140 60,-140 L100,-140 L100,-40 L40,-6 Z" fill="#9aa3a9" stroke="#6b7a88" strokeWidth={3} />
		{Array.from({length: 5}, (_, i) => (
			<line key={i} x1={8 + i * 18} x2={4 + i * 18} y1={-20} y2={-2} stroke="#2c3540" strokeWidth={5} />
		))}
		{/* фары */}
		{[-120, -95].map((y) => (
			<circle key={y} cx={14} cy={y} r={7} fill="#fff6d8" opacity={0.6 + 0.4 * light} />
		))}
	</g>
);

/** Медуза: колокол шириной ≈ 2·s, щупальца вниз. */
const Jelly: React.FC<{t: number; s?: number; glow?: number; seed?: number}> = ({t, s = 40, glow = 1, seed = 0}) => {
	const pulse = 1 + 0.08 * Math.sin(t * 2.4 + seed);
	return (
		<g>
			<ellipse cx={0} cy={-s * 0.2} rx={s * 1.6} ry={s * 1.2} fill={TURQ} opacity={0.08 * glow} />
			<path
				d={`M${-s * pulse},0 C${-s * pulse},${-s * 1.2} ${s * pulse},${-s * 1.2} ${s * pulse},0 C${s * 0.5},${-s * 0.15} ${-s * 0.5},${-s * 0.15} ${-s * pulse},0 Z`}
				fill="#bdf6f0"
				opacity={0.25 + 0.35 * glow}
				stroke={TURQ}
				strokeWidth={2}
				strokeOpacity={0.3 + 0.6 * glow}
			/>
			{Array.from({length: 6}, (_, k) => {
				const x0 = -s * 0.75 + (k * s * 1.5) / 5;
				const d = Array.from({length: 7}, (_, j) => `${j ? 'L' : 'M'}${x0 + 8 * Math.sin(t * 1.6 + j * 0.8 + k + seed)},${j * s * 0.45}`).join(' ');
				return <path key={k} d={d} fill="none" stroke="#bdf6f0" strokeWidth={1.6} opacity={0.2 + 0.5 * glow} />;
			})}
		</g>
	);
};

/** Сифонофора: цепочка колоколов и длинные ловчие нити; длина ≈ len. */
const Siphonophore: React.FC<{t: number; len?: number; glow?: number}> = ({t, len = 520, glow = 1}) => {
	const pts = Array.from({length: 14}, (_, i) => [i * (len / 13), 14 * Math.sin(t * 0.9 + i * 0.5)]);
	return (
		<g>
			<path d={pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x},${y}`).join(' ')} fill="none" stroke="#bdf6f0" strokeWidth={3} opacity={0.3 + 0.5 * glow} />
			{pts.slice(0, 3).map(([x, y], i) => (
				<ellipse key={i} cx={x} cy={y} rx={16} ry={11} fill="#bdf6f0" opacity={0.25 + 0.45 * glow} />
			))}
			{pts.slice(3).map(([x, y], i) => (
				<g key={i}>
					<circle cx={x} cy={y} r={4} fill={CORAL} opacity={0.3 + 0.6 * glow} />
					<path
						d={Array.from({length: 6}, (_, j) => `${j ? 'L' : 'M'}${x + 6 * Math.sin(t * 1.3 + i + j * 0.7)},${y + j * 26}`).join(' ')}
						fill="none"
						stroke={CORAL}
						strokeWidth={1.2}
						opacity={0.2 + 0.4 * glow}
					/>
				</g>
			))}
		</g>
	);
};

// ─── Сцена 1 — карта: зона Кларион-Клиппертон (0–22) ─────────────
// Равнопромежуточная проекция: 175° з. д. … 75° з. д., 40° с. ш. … 10° ю. ш.; 19,2 px на градус.
const DEG = 19.2;
const X = (lon: number) => (lon + 175) * DEG;
const Y = (lat: number) => (40 - lat) * DEG + 60;
const COAST: [number, number][] = [
	[-124.5, 41.5], [-124.3, 40.4], [-122.5, 37.8], [-121.9, 36.5], [-120.6, 34.5], [-118.4, 34], [-117.2, 32.7],
	[-116.4, 31.5], [-115.8, 30.4], [-114.6, 28.6], [-114.2, 27.8], [-112.1, 24.6], [-109.9, 22.9], [-110.3, 24.2],
	[-112.2, 27.2], [-113.4, 29.5], [-114.7, 31.6], [-113.0, 31.2], [-110.9, 27.9], [-109.0, 25.8], [-106.4, 23.2],
	[-105.3, 20.6], [-104.3, 19.1], [-101.5, 17.6], [-99.9, 16.8], [-96.5, 15.7], [-94.5, 16.1], [-92.2, 14.5],
	[-90, 13.9], [-87.5, 13.2], [-85.8, 11.2], [-85.7, 10], [-84.0, 9.4], [-83, 8.2], [-80.0, 7.4], [-79.5, 9.0],
	[-78, 7.6], [-77.4, 4], [-78.9, 1.5], [-80.5, -1], [-81.2, -4.5], [-79.6, -7.5], [-78.2, -10], [-77, -11.5],
];
const COAST_D = COAST.map(([lo, la], i) => `${i ? 'L' : 'M'}${X(lo).toFixed(1)},${Y(la).toFixed(1)}`).join(' ');
const LAND_D = `${COAST_D} L${X(-70)},${Y(-11.5)} L${X(-70)},${Y(41.5)} Z`;
const CCZ: [number, number][] = [
	[-158, 9], [-156, 12.5], [-150, 16], [-140, 18.5], [-128, 19], [-118, 17.5], [-115, 13], [-117, 8],
	[-125, 5.5], [-138, 4], [-150, 5],
];
const CCZ_D = CCZ.map(([lo, la], i) => `${i ? 'L' : 'M'}${X(lo).toFixed(1)},${Y(la).toFixed(1)}`).join(' ') + ' Z';
const inPoly = (x: number, y: number, poly: [number, number][]) => {
	let inside = false;
	for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
		const [xi, yi] = poly[i];
		const [xj, yj] = poly[j];
		if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
	}
	return inside;
};
const CCZ_PX = CCZ.map(([lo, la]) => [X(lo), Y(la)] as [number, number]);
const DOTS = Array.from({length: 520}, (_, i) => ({x: X(-160) + rand(i + 3100) * (X(-113) - X(-160)), y: Y(20) + rand(i + 3200) * (Y(3) - Y(20)), k: rand(i + 3300)})).filter((d) =>
	inPoly(d.x, d.y, CCZ_PX),
);
const HAWAII: [number, number, number][] = [
	[-155.5, 19.6, 16], [-156.3, 20.8, 8], [-157.0, 21.1, 5], [-158.0, 21.5, 7], [-159.5, 22.05, 7],
];

export const SceneMap: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const grid = p(t, 0, 2.2, ease.outCubic);
	const coast = p(t, 0.4, 3.2, ease.inOutCubic);
	const land = p(t, 1.6, 3.2);
	const hawaii = p(t, 2.8, 3.6, ease.outBack(1.4));
	const zone = p(t, 4.2, 6.4, ease.inOutCubic);
	const zoneFill = p(t, 5.4, 7);
	const span = p(t, 8.6, 10, ease.inOutCubic);
	const spanOff = p(t, 12, 12.8);
	const zoom = p(t, 11.5, 15.5, ease.inOutSine);
	const ships = p(t, 14, 19, ease.outCubic);
	const sc = mix(1, 1.55, zoom) * (1 + 0.012 * t * 0.1);
	const cx = mix(960, X(-136), zoom);
	const cy = mix(540, Y(12), zoom);
	const drift = wave(t, 14, 8);
	return (
		<Deep glow="35% 55%">
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
				<g transform={`translate(${960 + drift} ${540}) scale(${sc}) translate(${-cx} ${-cy})`}>
					{/* градусная сетка */}
					<g stroke={TURQ} strokeWidth={1} opacity={0.14 * grid}>
						{Array.from({length: 11}, (_, i) => (
							<line key={`v${i}`} x1={X(-170 + i * 10)} x2={X(-170 + i * 10)} y1={0} y2={1080} />
						))}
						{Array.from({length: 6}, (_, i) => (
							<line key={`h${i}`} x1={0} x2={1920} y1={Y(40 - i * 10)} y2={Y(40 - i * 10)} />
						))}
					</g>
					{/* экватор чуть ярче */}
					<line x1={0} x2={1920 * grid} y1={Y(0)} y2={Y(0)} stroke={TURQ} strokeWidth={2} opacity={0.3} strokeDasharray="10 10" />
					{/* суша Северной и Южной Америки */}
					<path d={LAND_D} fill="#123247" opacity={land} />
					<path d={COAST_D} fill="none" stroke={TURQ} strokeWidth={3} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - coast} />
					{/* Гавайи */}
					{HAWAII.map(([lo, la, r], i) => (
						<g key={i} transform={`translate(${X(lo)} ${Y(la)}) scale(${hawaii})`}>
							<circle r={r * 0.6} fill="#123247" stroke={TURQ} strokeWidth={2} />
						</g>
					))}
					{/* зона Кларион-Клиппертон */}
					<path d={CCZ_D} fill={CORAL} opacity={0.14 * zoneFill * (1 + 0.25 * Math.sin(t * 1.6))} />
					<path d={CCZ_D} fill="none" stroke={CORAL} strokeWidth={3} pathLength={1} strokeDasharray={`${zone} 1`} opacity={0.95} />
					{/* конкреции — россыпь точек внутри зоны */}
					{DOTS.map((d, i) => {
						const o = p(t, 6 + d.k * 3, 6.6 + d.k * 3);
						return <circle key={i} cx={d.x} cy={d.y} r={(1.6 + 1.6 * rand(i + 3400)) * (0.85 + 0.15 * Math.sin(t * 2 + i))} fill="#ffb59f" opacity={0.75 * o} />;
					})}
					{/* размер зоны: ≈ 5 000 км по 12° с. ш. */}
					<g opacity={span * (1 - spanOff)}>
						<line x1={X(-158)} x2={mix(X(-158), X(-114), span)} y1={Y(22.5)} y2={Y(22.5)} stroke={INK} strokeWidth={3} />
						<line x1={X(-158)} x2={X(-158)} y1={Y(22.5) - 14} y2={Y(22.5) + 14} stroke={INK} strokeWidth={3} />
						<line x1={X(-114)} x2={X(-114)} y1={Y(22.5) - 14} y2={Y(22.5) + 14} stroke={INK} strokeWidth={3} opacity={span > 0.98 ? 1 : 0} />
						<Txt x={X(-136)} y={Y(22.5) - 24} o={p(t, 9.4, 10.2)} size={52} display>
							≈ 5 000 км
						</Txt>
					</g>
					{/* суда-разведчики подходят к границе зоны и ждут */}
					{[
						[-108, 22, -117.5, 15.5],
						[-104, 12, -116, 9.5],
						[-150, 28, -146, 17.2],
					].map(([lo0, la0, lo1, la1], i) => {
						const k = p(t, 14 + i * 0.8, 19 + i * 0.6, ease.outCubic);
						const x = mix(X(lo0), X(lo1), k);
						const y = mix(Y(la0), Y(la1), k) + wave(t, 3, 1.5, i * 0.3);
						return (
							<g key={i} opacity={Math.min(1, ships * 3)} transform={`translate(${x} ${y})`}>
								<circle r={10 + 10 * ((t * 0.6 + i * 0.3) % 1)} fill="none" stroke={INK} strokeWidth={1.4} opacity={0.6 * (1 - ((t * 0.6 + i * 0.3) % 1))} />
								<path d="M-9,-3 L9,-3 L6,4 L-6,4 Z" fill={INK} />
								<rect x={-2} y={-8} width={4} height={5} fill={INK} />
							</g>
						);
					})}
				</g>
			</svg>
			<Snow t={t} n={40} o={0.25} />
		</Deep>
	);
};

// ─── Сцена 2 — конкреция растёт слоями: ≈ 3 мм за миллион лет (0–16) ──
const NOD_R = 260; // радиус итоговой конкреции, px (1 см = 80 px → 3,25 см)
const RING = 24; // 3 мм = 24 px = 1 млн лет
const blob = (r: number, seed: number, t = 0) =>
	Array.from({length: 40}, (_, i) => {
		const a = (i / 40) * Math.PI * 2;
		const rr = r * (1 + 0.07 * Math.sin(a * 3 + seed) + 0.04 * Math.sin(a * 7 + seed * 2) + 0.004 * Math.sin(t + i));
		return `${i ? 'L' : 'M'}${(rr * Math.cos(a)).toFixed(1)},${(rr * 0.86 * Math.sin(a)).toFixed(1)}`;
	}).join(' ') + ' Z';

export const SceneNodule: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const appear = p(t, 0.3, 1.8, ease.outCubic);
	const cut = p(t, 2.4, 3.6, ease.inOutCubic);
	const grow = p(t, 4, 12, ease.inOutSine);
	const r = mix(14, NOD_R, grow);
	const myr = Math.max(0, Math.floor((r - 14) / RING + 0.02));
	const band = p(t, 12.6, 13.6, ease.outCubic);
	const cam = 1 + 0.03 * Math.sin(t * 0.35) + 0.04 * p(t, 0, 16);
	const nRings = Math.floor((NOD_R - 14) / RING);
	return (
		<Deep glow="50% 45%">
			<Snow t={t} n={50} o={0.3} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
				<g transform={`translate(${820} ${560}) scale(${cam}) rotate(${wave(t, 12, 1.5)})`}>
					{/* целая конкреция (снаружи — бугристая, тёмная) */}
					<g opacity={appear * (1 - cut)} transform={`scale(${mix(0.8, 1, appear)})`}>
						<path d={blob(NOD_R, 1, t)} fill={NODULE} stroke="#4a443d" strokeWidth={3} />
						{Array.from({length: 30}, (_, i) => (
							<circle key={i} cx={(rand(i + 500) - 0.5) * 380} cy={(rand(i + 600) - 0.5) * 300} r={6 + rand(i + 700) * 14} fill="#3b352f" opacity={0.7} />
						))}
					</g>
					{/* линия разреза */}
					<line x1={-320} x2={mix(-320, 320, p(t, 2.2, 3))} y1={0} y2={0} stroke={TURQ} strokeWidth={4} opacity={1 - p(t, 3.2, 3.8)} />
					{/* разрез: слои нарастают от ядра наружу */}
					<g opacity={cut}>
						<path d={blob(NOD_R, 1)} fill="none" stroke="#4a443d" strokeWidth={2} strokeDasharray="6 8" opacity={0.6} />
						<path d={blob(r, 1)} fill="#3a2f26" />
						{Array.from({length: nRings}, (_, k) => {
							const rk = 14 + (k + 1) * RING;
							if (rk > r) return null;
							const hl = k === 6 ? band : 0;
							return (
								<path
									key={k}
									d={blob(rk, 1)}
									fill="none"
									stroke={hl > 0 ? CORAL : k % 2 ? '#8b7660' : '#5f5144'}
									strokeWidth={mix(3, 7, hl)}
									opacity={0.95}
								/>
							);
						})}
						{/* ядро — обломок раковины */}
						<path d="M-10,-6 L8,-10 L12,4 L-4,10 Z" fill="#d9cdb8" />
						{/* свежий растущий край */}
						<path d={blob(r, 1)} fill="none" stroke={TURQ} strokeWidth={3} opacity={0.5 + 0.4 * Math.sin(t * 3)} />
					</g>
				</g>
				{/* счётчик времени */}
				<g opacity={p(t, 4, 4.6)}>
					<Txt x={1560} y={470} o={1} size={130} display color={INK}>
						{myr}
					</Txt>
					<Txt x={1560} y={540} o={1} size={44} color={TURQ}>
						млн лет
					</Txt>
				</g>
				{/* выделенный слой: ≈ 3 мм = 1 млн лет */}
				<g opacity={band}>
					<line x1={820 + 14 + 6 * RING} x2={820 + 14 + 7 * RING} y1={300} y2={300} stroke={CORAL} strokeWidth={4} />
					<line x1={820 + 14 + 6.5 * RING} x2={1250} y1={300} y2={210} stroke={CORAL} strokeWidth={2} />
					<Txt x={1260} y={200} o={1} size={46} display color={CORAL} anchor="start">
						≈ 3 мм
					</Txt>
				</g>
				{/* масштабная линейка: 1 см */}
				<g opacity={p(t, 4.4, 5.2)} transform="translate(160 960)">
					<line x1={0} x2={80} y1={0} y2={0} stroke={INK} strokeWidth={4} />
					<line x1={0} x2={0} y1={-12} y2={12} stroke={INK} strokeWidth={4} />
					<line x1={80} x2={80} y1={-12} y2={12} stroke={INK} strokeWidth={4} />
					<Txt x={40} y={-24} o={1} size={30}>
						1 см
					</Txt>
				</g>
			</svg>
		</Deep>
	);
};

// ─── Сцена 3 — коллектор рядом с автобусом, сбор конкреций, шлейф у дна (0–26) ──
const MPX = 60; // px на метр
const GROUND = 880;
const NODS = Array.from({length: 90}, (_, i) => ({x: -400 + i * 32 + rand(i + 800) * 18, r: 6 + rand(i + 900) * 9}));
const CRITTERS = [
	{x: 1380, kind: 0},
	{x: 1620, kind: 1},
	{x: 1830, kind: 2},
];

export const SceneCollector: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const bus = p(t, 1, 2.6, ease.outCubic);
	const busOff = p(t, 6, 7);
	const land = p(t, 2.4, 5, ease.inOutCubic);
	const dim = p(t, 4.6, 5.4);
	const dimOff = p(t, 6, 7);
	const crawl = p(t, 7, 22, ease.inOutSine);
	const camX = mix(0, -260, p(t, 14, 24, ease.inOutSine));
	const cx = mix(980, 200, crawl); // нос коллектора
	const cy = mix(-300, GROUND, land);
	const startFront = 980;
	const plume = p(t, 7.5, 12);
	const settle = p(t, 15, 25);
	const h2 = p(t, 16, 17) * (1 - p(t, 23, 24));
	return (
		<Deep glow="50% 70%">
			<Snow t={t} o={0.3} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
				<g transform={`translate(${camX + wave(t, 9, 6)} 0)`}>
					{/* грунт */}
					<rect x={-600} y={GROUND} width={3200} height={260} fill="#4d4434" />
					<rect x={-600} y={GROUND} width={3200} height={8} fill="#7a6a50" />
					{/* след коллектора: голый перепаханный грунт */}
					{land >= 1 && <rect x={cx + 10} y={GROUND - 2} width={Math.max(0, startFront - cx)} height={16} fill="#2e2820" opacity={0.9} />}
					{/* конкреции на грунте; под головкой исчезают и уходят вверх по шлангу */}
					{NODS.map((n, i) => {
						const taken = land >= 1 && n.x > cx - 4 && n.x < startFront;
						const since = taken ? Math.min(1, (n.x - cx) / 60) : 0;
						if (since >= 1) return null;
						const x = mix(n.x, cx + 50, since);
						const y = mix(GROUND - n.r * 0.6, GROUND - 120, since);
						return <ellipse key={i} cx={x} cy={y} rx={n.r} ry={n.r * 0.7} fill={NODULE} stroke="#4a443d" strokeWidth={1.5} opacity={1 - since} />;
					})}
					{/* обитатели грунта: голотурия, губка на стебле, ксенофиофора */}
					{CRITTERS.map((c, i) => {
						const cover = p(t, 18 + i * 1.5, 23 + i * 1.5);
						return (
							<g key={i} transform={`translate(${c.x} ${GROUND})`}>
								<g opacity={1 - 0.75 * cover}>
									{c.kind === 0 && <ellipse cx={0} cy={-14} rx={46} ry={16} fill="#c86a7a" />}
									{c.kind === 1 && (
										<g>
											<line x1={0} x2={wave(t, 4, 4)} y1={0} y2={-90} stroke="#d7e2c8" strokeWidth={3} />
											<ellipse cx={wave(t, 4, 4)} cy={-110} rx={18} ry={26} fill="#e8ecd8" opacity={0.8} />
										</g>
									)}
									{c.kind === 2 && <path d="M-30,0 C-34,-30 -10,-40 0,-26 C10,-44 36,-30 30,0 Z" fill="#d9b48a" />}
								</g>
								{/* оседающий ил укрывает */}
								<ellipse cx={0} cy={0} rx={70} ry={mix(0, 34, cover)} fill={MUD} opacity={0.85 * cover} />
							</g>
						);
					})}
					{/* шлейф мути у дна: стелется низко, тянется назад и оседает */}
					<g>
						{Array.from({length: 46}, (_, i) => {
							const born = 7.5 + i * 0.32;
							const age = t - born;
							if (age < 0) return null;
							const bx = mix(980, 200, p(born, 7, 22, ease.inOutSine)) + 600;
							const x = bx + age * (16 + rand(i + 1000) * 14);
							const rise = Math.min(1, age / 4) * (10 + rand(i + 1100) * 40);
							const y = GROUND - 40 - rise + age * age * 0.12 * settle;
							const r = 30 + age * 8;
							return (
								<ellipse
									key={i}
									cx={x}
									cy={Math.min(GROUND - 8, y)}
									rx={r * 1.6}
									ry={Math.min(r * 0.6, 62)}
									fill={MUD}
									opacity={Math.max(0, 0.3 * plume * (1 - age / 26))}
								/>
							);
						})}
					</g>
					{/* коллектор и шланг-райзер */}
					<path d={`M${cx + 450},${cy - 240} C${cx + 450},${cy - 520} ${cx + 650},${cy - 700} ${cx + 700},-40`} fill="none" stroke="#283440" strokeWidth={26} />
					<path d={`M${cx + 450},${cy - 240} C${cx + 450},${cy - 520} ${cx + 650},${cy - 700} ${cx + 700},-40`} fill="none" stroke="#f0b429" strokeWidth={4} strokeDasharray="20 30" strokeDashoffset={-t * 60} opacity={0.5} />
					<g transform={`translate(${cx} ${cy})`}>
						<Collector run={t * (crawl > 0 && crawl < 1 ? 1 : 0.1)} light={0.7 + 0.3 * Math.sin(t * 5) * 0.2} />
					</g>
					{/* размер: ≈ 10 м */}
					<g opacity={dim * (1 - dimOff)}>
						<line x1={980} x2={980 + 10 * MPX} y1={GROUND + 60} y2={GROUND + 60} stroke={CORAL} strokeWidth={4} />
						<line x1={980} x2={980} y1={GROUND + 44} y2={GROUND + 76} stroke={CORAL} strokeWidth={4} />
						<line x1={980 + 10 * MPX} x2={980 + 10 * MPX} y1={GROUND + 44} y2={GROUND + 76} stroke={CORAL} strokeWidth={4} />
						<Txt x={980 + 5 * MPX} y={GROUND + 130} o={1} size={48} display color={CORAL}>
							≈ 10 м
						</Txt>
					</g>
					{/* автобус 12 м — для масштаба */}
					<g opacity={bus * (1 - busOff)} transform={`translate(${mix(40, 100, bus)} ${GROUND})`}>
						<g transform={`scale(${(12 * MPX) / 1000})`}>
							<BusOutline />
						</g>
						<line x1={0} x2={12 * MPX} y1={60} y2={60} stroke={TURQ} strokeWidth={4} />
						<Txt x={6 * MPX} y={130} o={1} size={48} display color={TURQ}>
							12 м
						</Txt>
					</g>
					{/* высота шлейфа: ≈ 2 м над дном */}
					<g opacity={h2} transform={`translate(${1500} ${GROUND})`}>
						<line x1={0} x2={0} y1={0} y2={-2 * MPX} stroke={INK} strokeWidth={4} />
						<line x1={-14} x2={14} y1={-2 * MPX} y2={-2 * MPX} stroke={INK} strokeWidth={4} />
						<Txt x={24} y={-2 * MPX + 12} o={1} size={42} display anchor="start">
							≈ 2 м
						</Txt>
					</g>
				</g>
			</svg>
		</Deep>
	);
};

// ─── Сцена 4 — шум расходится на сотни километров (0–14) ─────────
const SURF = 150;
const FLOOR = 940;
export const SceneNoise: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const est = p(t, 0, 1.6, ease.outCubic);
	const noise = p(t, 1.8, 4, ease.inOutCubic);
	const scale = p(t, 5, 6.4, ease.inOutCubic);
	const drown = p(t, 7.5, 10);
	const whaleX = 1180 + wave(t, 10, 20) - t * 6;
	const whaleY = 520 + wave(t, 6, 10);
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: 'linear-gradient(180deg, #0e4a70 0%, #072a45 22%, #031427 60%, #01060d 100%)'}}>
			<Snow t={t} o={0.3} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
				{/* поверхность и судно */}
				<rect x={0} y={0} width={1920} height={SURF} fill="#0a1622" />
				<path d={Array.from({length: 49}, (_, k) => `${k ? 'L' : 'M'}${k * 40},${SURF + 5 * Math.sin(k * 0.6 + t * 2)}`).join(' ')} fill="none" stroke="#9fe8ff" strokeWidth={3} opacity={0.7} />
				<g transform={`translate(${440} ${SURF + wave(t, 3, 3)})`} opacity={est}>
					<path d="M-120,-10 L130,-10 L105,30 L-100,30 Z" fill="#c9cdd0" />
					<rect x={-40} y={-60} width={60} height={50} fill="#dfe2e3" />
					<rect x={40} y={-90} width={10} height={80} fill="#f0b429" />
				</g>
				{/* райзер до дна */}
				<line x1={460} x2={470} y1={SURF + 30} y2={FLOOR - 40} stroke="#283440" strokeWidth={10} opacity={est} />
				{/* дно и коллектор */}
				<rect x={0} y={FLOOR} width={1920} height={140} fill="#1d1d18" />
				<g transform={`translate(${380} ${FLOOR}) scale(0.32)`} opacity={est}>
					<Collector run={t} />
				</g>
				{/* волны шума от коллектора и судна */}
				{[0, 1].map((src) =>
					Array.from({length: 9}, (_, i) => {
						const per = 1.4;
						const ph = (t / per + i / 9 + src * 0.05) % 1;
						const R = ph * 1700;
						const cxs = src ? 440 : 470;
						const cys = src ? SURF + 20 : FLOOR - 40;
						return (
							<circle
								key={`${src}-${i}`}
								cx={cxs}
								cy={cys}
								r={R}
								fill="none"
								stroke={src ? '#ffd2c4' : CORAL}
								strokeWidth={mix(6, 2, ph)}
								opacity={noise * (1 - ph) * (src ? 0.35 : 0.6)}
							/>
						);
					}),
				)}
				{/* кашалот: его щелчки тонут в шуме */}
				<g transform={`translate(${whaleX} ${whaleY}) scale(0.36)`}>
					<SpermWhale t={t} color="#5b6b78" />
				</g>
				{Array.from({length: 4}, (_, i) => {
					const ph = (t / 0.9 + i / 4) % 1;
					return (
						<path
							key={i}
							d={`M${whaleX - 20 - ph * 260},${whaleY - 70 - ph * 60} q${-30},${70 + ph * 60} 0,${140 + ph * 120}`}
							fill="none"
							stroke={TURQ}
							strokeWidth={4}
							opacity={(1 - ph) * mix(0.9, 0.08, drown)}
						/>
					);
				})}
				{/* масштаб по горизонтали: до ≈ 500 км */}
				<g opacity={scale}>
					<line x1={470} x2={mix(470, 1860, scale)} y1={1010} y2={1010} stroke={INK} strokeWidth={4} />
					<line x1={470} x2={470} y1={995} y2={1025} stroke={INK} strokeWidth={4} />
					<path d={`M${mix(470, 1860, scale)},1010 l-24,-14 l0,28 Z`} fill={INK} />
					<Txt x={1160} y={990} o={p(t, 5.8, 6.6)} size={48} display>
						до ≈ 500 км
					</Txt>
				</g>
			</svg>
		</AbsoluteFill>
	);
};

// ─── Сцена 5 — сброс отработанной воды в толщу, к желатиновым существам (0–14) ──
export const SceneDischarge: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const est = p(t, 0, 1.5, ease.outCubic);
	const flow = p(t, 1.5, 3);
	const reach = p(t, 7, 11);
	const pipeEnd = 470;
	const cam = 1 + 0.04 * p(t, 0, 14, ease.inOutSine);
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: 'linear-gradient(180deg, #0e4a70 0%, #072a45 18%, #041a30 55%, #02080f 100%)'}}>
			<Snow t={t} o={0.3} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
				<g transform={`translate(960 540) scale(${cam}) translate(-960 -540)`}>
					<path d={Array.from({length: 49}, (_, k) => `${k ? 'L' : 'M'}${k * 40},${110 + 5 * Math.sin(k * 0.6 + t * 2)}`).join(' ')} fill="none" stroke="#9fe8ff" strokeWidth={3} opacity={0.7} />
					<rect x={0} y={0} width={1920} height={108} fill="#0a1622" />
					<g transform={`translate(${300} ${110 + wave(t, 3, 3)})`} opacity={est}>
						<path d="M-120,-10 L130,-10 L105,30 L-100,30 Z" fill="#c9cdd0" />
						<rect x={-40} y={-60} width={60} height={50} fill="#dfe2e3" />
					</g>
					{/* сбросная труба */}
					<line x1={340} x2={340} y1={140} y2={mix(140, pipeEnd, est)} stroke="#283440" strokeWidth={14} />
					{/* течение — тонкие линии */}
					{Array.from({length: 7}, (_, i) => {
						const y = 300 + i * 90;
						const off = (t * 50 + i * 130) % 400;
						return <line key={i} x1={off - 200} x2={1920} y1={y} y2={y + wave(t, 8, 6, i * 0.2)} stroke={TURQ} strokeWidth={1.5} strokeDasharray="60 340" strokeDashoffset={-off} opacity={0.18} />;
					})}
					{/* желатиновые обитатели толщи */}
					{[
						[1180, 560, 46, 0],
						[1420, 420, 34, 1],
						[1650, 640, 54, 2],
						[1300, 760, 30, 3],
					].map(([x, y, s, k]) => {
						const hit = p(reach, 0.1 + k * 0.15, 0.5 + k * 0.15);
						return (
							<g key={k} transform={`translate(${x + wave(t, 9, 14, k * 0.3)} ${y + wave(t, 5, 12, k * 0.2)})`}>
								<Jelly t={t * mix(1, 0.4, hit)} s={s} glow={1 - 0.75 * hit} seed={k} />
							</g>
						);
					})}
					<g transform={`translate(${900 + wave(t, 12, 20)} ${330})`}>
						<Siphonophore t={t} len={620} glow={1 - 0.7 * p(reach, 0, 0.5)} />
					</g>
					{/* облако мутной воды из трубы уходит по течению */}
					{Array.from({length: 60}, (_, i) => {
						const born = 1.5 + i * 0.2;
						const age = t - born;
						if (age < 0) return null;
						const x = 340 + age * (70 + rand(i + 1500) * 40);
						const y = pipeEnd + (rand(i + 1600) - 0.5) * age * 26 + wave(t, 6, 10, rand(i));
						const r = 16 + age * 9;
						return <circle key={i} cx={x} cy={y} r={r} fill={MUD} opacity={Math.max(0, 0.22 * flow * (1 - age / 22))} />;
					})}
					{/* на дне — тонкий слой мути, далеко внизу */}
					<rect x={0} y={1030} width={1920} height={60} fill="#1d1d18" />
					<rect x={0} y={1010} width={1920} height={24} fill={MUD} opacity={0.25 + 0.05 * Math.sin(t)} />
				</g>
			</svg>
		</AbsoluteFill>
	);
};
