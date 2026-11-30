import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {ease, mix, p, rand, wave, type TimeMap} from '../../../svg/motion';
import {fonts} from '../../../theme';

/**
 * Глава 4 «Ирония открытий — когда помогает только случай» (сценарий «Тайны глубоководных гигантов»).
 * Раскадровки в ocean-animations нет — сцены нарисованы здесь в стиле глав 1–2
 * (глубокий синий, бирюзовые линии, коралловые акценты, «морской снег»).
 * Время — собственная шкала сцены, секунды (растягивается по якорям озвучки в ch04.config.tsx).
 * Текст в кадре — только годы, метры и подписи сравнений.
 */
type P = {tz: TimeMap};

const TURQ = '#46e0d4';
const CORAL = '#ff7a5c';
const SHARK = '#3d4a58';
const PALE = '#e6f7ff';

const useT = (tz: TimeMap) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	return tz(f / fps);
};

const Snow: React.FC<{t: number; n?: number; o?: number}> = ({t, n = 80, o = 0.45}) => (
	<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
		{Array.from({length: n}, (_, i) => {
			const x = (rand(i + 900) * 1920 + wave(t, 7 + rand(i + 7) * 6, 16, rand(i + 3))) % 1920;
			const y = ((((rand(i + 911) * 1080 + t * (6 + rand(i + 5) * 12)) % 1180) + 1180) % 1180) - 50;
			return <circle key={i} cx={x} cy={y} r={0.8 + rand(i + 13) * 2} fill="#cfefff" opacity={o * (0.3 + 0.7 * rand(i + 17))} />;
		})}
	</svg>
);

const Txt: React.FC<{x: number; y: number; o: number; size?: number; color?: string; anchor?: 'start' | 'middle' | 'end'; display?: boolean; children: React.ReactNode}> = ({
	x,
	y,
	o,
	size = 34,
	color = PALE,
	anchor = 'middle',
	display = false,
	children,
}) => (
	<text x={x} y={y} fontFamily={display ? fonts.display : fonts.body} fontSize={size} fontWeight={700} fill={color} textAnchor={anchor} opacity={o}>
		{children}
	</text>
);

// ─── Персонажи ────────────────────────────────────────────────────

/** Большеротая акула, вид сбоку, голова слева; длина ≈ 1000 ед. (с хвостом), начало — кончик рыла. band — яркость светлой полосы. */
export const Megamouth: React.FC<{t: number; color?: string; band?: number; mouth?: number}> = ({t, color = SHARK, band = 0.5, mouth = 0}) => {
	const tail = 10 * Math.sin(t * 2);
	const jaw = 30 * mouth;
	return (
		<g>
			{/* хвост: верхняя лопасть длиннее */}
			<g transform={`translate(830 0) rotate(${tail})`}>
				<path d="M0,-18 C60,-60 130,-120 175,-150 C160,-90 120,-30 60,6 C100,30 120,60 125,92 C80,70 40,40 0,22 Z" fill={color} />
			</g>
			{/* тело */}
			<path
				d={`M0,10 C0,-60 60,-112 180,-122 C330,-132 480,-116 620,-82 C720,-56 790,-32 840,-18 L840,22 C760,50 620,96 450,110 C300,${122 + jaw * 0.3} 150,${118 + jaw} 70,${98 + jaw} C25,${84 + jaw} 0,${52 + jaw * 0.5} 0,10 Z`}
				fill={color}
			/>
			{/* первый и второй спинные плавники */}
			<path d="M380,-124 C410,-200 450,-216 472,-210 C470,-170 480,-132 505,-118 Z" fill={color} />
			<path d="M690,-70 C700,-100 714,-106 726,-101 C722,-86 728,-74 738,-64 Z" fill={color} />
			{/* грудной и брюшной плавники */}
			<path d="M250,92 C280,170 330,222 362,226 C352,170 332,120 302,96 Z" fill={color} />
			<path d="M640,86 C656,116 676,126 692,122 C684,106 678,92 670,80 Z" fill={color} />
			{/* пасть */}
			<path d={`M6,34 C80,${70 + jaw} 170,${74 + jaw} 246,54`} fill="none" stroke="#141c24" strokeWidth={12 + jaw * 0.6} strokeLinecap="round" />
			{/* светлая полоса на верхней челюсти */}
			<path d="M10,22 C80,48 168,52 236,40" fill="none" stroke="#e9f2f6" strokeWidth={7} strokeLinecap="round" opacity={0.35 + 0.65 * band} />
			{/* жаберные щели */}
			{[0, 1, 2, 3, 4].map((i) => (
				<path key={i} d={`M${262 + i * 16},-30 q8,40 0,${80 - i * 4}`} fill="none" stroke="#28323c" strokeWidth={4} />
			))}
			{/* глаз */}
			<circle cx={118} cy={-22} r={9} fill="#0b1117" />
			<circle cx={121} cy={-25} r={3} fill="#b9d3e2" />
		</g>
	);
};

/** Силуэт человека ростом h (начало — ступни). */
const Human: React.FC<{h: number; color?: string}> = ({h, color = '#9fc3dc'}) => {
	const s = h / 180;
	return (
		<g transform={`scale(${s})`} fill={color}>
			<circle cx={0} cy={-165} r={13} />
			<path d="M-17,-148 L17,-148 L22,-92 L14,-92 L12,-60 L9,0 L1,0 L0,-58 L-1,0 L-9,0 L-12,-60 L-14,-92 L-22,-92 Z" />
		</g>
	);
};

/** Большеперый кальмар Magnapinna: маленькая мантия с крупными плавниками, руки отходят в стороны и «на локтях» уходят вниз. len — длина нитей. */
export const Magnapinna: React.FC<{t: number; len: number; color?: string; grow?: number}> = ({t, len, color = '#f1d9cf', grow = 1}) => {
	const arms = Array.from({length: 10}, (_, i) => {
		const side = i < 5 ? -1 : 1;
		const k = i % 5;
		const ex = side * (26 + k * 20);
		const ey = 92 + k * 5;
		const L = len * (0.82 + 0.18 * rand(i + 40)) * grow;
		const pts = Array.from({length: 14}, (_, j) => {
			const s = j / 13;
			const sw = (14 + 26 * s) * s * Math.sin(t * 0.9 + i * 0.8 + s * 3);
			return [ex + side * k * 8 * s + sw, ey + s * L];
		});
		const d = `M${side * 6},86 Q${ex * 0.6},${ey - 14} ${ex},${ey} ` + pts.map(([x, y]) => `L${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
		return <path key={i} d={d} fill="none" stroke={color} strokeWidth={3 - k * 0.25} strokeLinecap="round" strokeLinejoin="round" opacity={0.92} />;
	});
	const flap = 6 * Math.sin(t * 1.4);
	return (
		<g>
			{arms}
			{/* плавники */}
			<path d={`M0,-6 C-60,${-48 - flap} -98,${-6 - flap} -88,30 C-60,40 -24,40 0,46 Z`} fill={color} opacity={0.72} />
			<path d={`M0,-6 C60,${-48 - flap} 98,${-6 - flap} 88,30 C60,40 24,40 0,46 Z`} fill={color} opacity={0.72} />
			{/* мантия */}
			<path d="M0,-30 C14,-20 18,30 12,80 C6,92 -6,92 -12,80 C-18,30 -14,-20 0,-30 Z" fill={color} />
			<circle cx={-5} cy={76} r={3.5} fill="#2a1712" />
		</g>
	);
};

// ─── Сцена 1 — полвека открытий: экспедиции ищут, находит случай (0–9) ─
const yearX = (y: number) => 260 + ((y - 1970) / 60) * 1400;
const EXPED = Array.from({length: 26}, (_, i) => ({year: 1972 + rand(i + 60) * 54, y: 300 + rand(i + 90) * 230, at: 0.8 + rand(i + 120) * 4.2}));
export const SceneLuck: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const line = p(t, 0.2, 1.8, ease.inOutCubic);
	const dimExp = p(t, 5.2, 6.2);
	const shark = p(t, 5.4, 6.4, ease.outBack(1.4));
	const squid = p(t, 6.6, 7.6, ease.outBack(1.4));
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: 'radial-gradient(ellipse at 50% 45%, #0a2a47 0%, #04162a 55%, #010409 95%)'}}>
			<Snow t={t} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, transform: `scale(${1.02 + 0.05 * p(t, 0, 9)})`}}>
				{/* ось времени */}
				<line x1={yearX(1970)} x2={mix(yearX(1970), yearX(2030), line)} y1={700} y2={700} stroke={TURQ} strokeWidth={3} />
				{[1980, 1990, 2000, 2010, 2020].map((y) => (
					<g key={y} opacity={p(t, 0.6 + (y - 1980) / 40, 1.2 + (y - 1980) / 40)}>
						<line x1={yearX(y)} x2={yearX(y)} y1={688} y2={712} stroke={TURQ} strokeWidth={3} />
						<Txt x={yearX(y)} y={756} o={0.75} size={28} color="#9fc3dc">
							{y}
						</Txt>
					</g>
				))}
				{/* плановые экспедиции: круги поиска, которые ничего не находят */}
				{EXPED.map((e, i) => {
					const a = p(t, e.at, e.at + 0.6, ease.outCubic);
					const ring = ((t - e.at) % 2.4) / 2.4;
					const x = yearX(e.year);
					return (
						<g key={i} opacity={a * (1 - 0.65 * dimExp)}>
							<line x1={x} x2={x} y1={e.y + 14} y2={698} stroke={TURQ} strokeWidth={1.5} opacity={0.25} />
							<circle cx={x} cy={e.y} r={9} fill="none" stroke={TURQ} strokeWidth={3} />
							{t > e.at && <circle cx={x} cy={e.y} r={10 + 50 * ring} fill="none" stroke={TURQ} strokeWidth={2} opacity={0.5 * (1 - ring)} />}
						</g>
					);
				})}
				{/* случайные находки — вспыхивают коралловым */}
				<g opacity={Math.min(1, shark * 1.3)} transform={`translate(${yearX(1976)} 470)`}>
					<circle r={120 * shark} fill={CORAL} opacity={0.12 + 0.05 * Math.sin(t * 3)} />
					<g transform={`scale(${0.17 * shark}) translate(-420 0)`}>
						<Megamouth t={t} color={CORAL} band={1} />
					</g>
					<line x1={0} x2={0} y1={60} y2={228} stroke={CORAL} strokeWidth={3} strokeDasharray="6 6" />
					<Txt x={0} y={-140} o={1} size={44} display color={CORAL}>
						1976
					</Txt>
				</g>
				<g opacity={Math.min(1, squid * 1.3)} transform={`translate(${yearX(2007)} 420)`}>
					<circle r={130 * squid} fill={CORAL} opacity={0.12 + 0.05 * Math.sin(t * 3 + 1)} />
					<g transform={`scale(${0.5 * squid}) translate(0 -140)`}>
						<Magnapinna t={t} len={260} color={CORAL} />
					</g>
					<line x1={0} x2={0} y1={110} y2={278} stroke={CORAL} strokeWidth={3} strokeDasharray="6 6" />
					<Txt x={0} y={-150} o={1} size={44} display color={CORAL}>
						2007
					</Txt>
				</g>
			</svg>
		</AbsoluteFill>
	);
};

// ─── Сцена 2 — плавучий якорь и запутавшаяся акула (0–16) ─────────
const SURF = 230;
const PX_M = 3.6; // 1 м глубины = 3,6 px
const Ship: React.FC = () => (
	<g fill="#0e1d2b">
		<path d="M-190,-40 L190,-40 L170,0 L165,14 L-160,14 L-178,0 Z" />
		<rect x={-40} y={-90} width={140} height={50} />
		<rect x={0} y={-128} width={70} height={38} />
		<rect x={28} y={-190} width={6} height={62} />
		<path d="M-150,-40 L-150,-110 L-60,-100 L-60,-92 L-142,-100 L-142,-40 Z" />
		<rect x={-90} y={-70} width={40} height={30} />
	</g>
);
export const SceneAnchor: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const sink = p(t, 0.4, 3.6, ease.inOutSine);
	const open = p(t, 3.4, 4.6, ease.outBack(1.3));
	const haul = p(t, 11.2, 15, ease.inOutCubic);
	const depthM = 160 * sink * (1 - haul);
	const cx = 1020;
	const cy = SURF + depthM * PX_M + 60;
	const bob = wave(t, 4, 5);
	const sx = 760;
	const sy = SURF + bob;
	const apexY = cy - 130;
	// акула подплывает справа и упирается в купол
	const swim = p(t, 5.8, 9.2, ease.outCubic);
	const caught = p(t, 9, 10.2);
	const wiggle = caught * (1 - haul * 0.6) * 6 * Math.sin(t * 9);
	const headX = mix(2050, cx + 30, swim);
	const w = mix(24, 190, open);
	const h = mix(90, 120, open);
	return (
		<AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#010409'}}>
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, transform: `scale(${1.02 + 0.04 * p(t, 0, 16)})`}}>
				<defs>
					<linearGradient id="dsg4-sky" x1="0" y1="0" x2="0" y2="1">
						<stop offset="0" stopColor="#24425c" />
						<stop offset="1" stopColor="#7aa2b8" />
					</linearGradient>
					<linearGradient id="dsg4-sea" x1="0" y1="0" x2="0" y2="1">
						<stop offset="0" stopColor="#1b78a8" />
						<stop offset="0.35" stopColor="#0d4c73" />
						<stop offset="1" stopColor="#031628" />
					</linearGradient>
				</defs>
				<rect x={0} y={0} width={1920} height={SURF} fill="url(#dsg4-sky)" />
				<rect x={0} y={SURF} width={1920} height={1080 - SURF} fill="url(#dsg4-sea)" />
				{/* лучи света */}
				{Array.from({length: 6}, (_, i) => (
					<path key={i} d={`M${200 + i * 300},${SURF} L${120 + i * 320},${SURF + 560} L${190 + i * 320},${SURF + 560} Z`} fill="#bff3ff" opacity={0.06 + 0.03 * Math.sin(t + i)} />
				))}
				{/* шкала глубины */}
				{[0, 50, 100, 150].map((d) => {
					const yy = SURF + d * PX_M;
					return (
						<g key={d} opacity={0.8}>
							<line x1={70} x2={110} y1={yy} y2={yy} stroke={TURQ} strokeWidth={3} />
							<Txt x={130} y={yy + 11} o={1} size={30} anchor="start" color={TURQ}>{`${d} м`}</Txt>
						</g>
					);
				})}
				<line x1={90} x2={90} y1={SURF} y2={SURF + 160 * PX_M} stroke={TURQ} strokeWidth={2} opacity={0.6} />
				{/* судно */}
				<g transform={`translate(${sx + 170} ${sy}) rotate(${wave(t, 5, 1.2)})`}>
					<Ship />
				</g>
				<path
					d={Array.from({length: 49}, (_, k) => `${k ? 'L' : 'M'}${k * 40},${SURF + 6 * Math.sin(k * 0.7 + t * 2)}`).join(' ')}
					fill="none"
					stroke="#9fe8ff"
					strokeWidth={3}
				/>
				{/* трос */}
				<path d={`M${sx},${sy + 6} Q${(sx + cx) / 2 - 40},${(sy + apexY) / 2} ${cx},${apexY}`} fill="none" stroke="#cfdbe3" strokeWidth={3} />
				{/* уровень якоря */}
				<g opacity={p(t, 4.2, 5) * (1 - haul)}>
					<line x1={110} x2={cx - 110} y1={SURF + 160 * PX_M} y2={SURF + 160 * PX_M} stroke={TURQ} strokeWidth={2} strokeDasharray="10 10" opacity={0.6} />
					<Txt x={cx - 140} y={SURF + 160 * PX_M - 18} o={1} size={40} anchor="end" display>
						≈ 160 м
					</Txt>
				</g>
				{/* парашют: стропы + купол */}
				<g transform={`rotate(${wiggle * 0.3} ${cx} ${apexY})`}>
					{Array.from({length: 7}, (_, k) => {
						const rx = cx - w / 2 + (w * k) / 6;
						return <line key={k} x1={cx} y1={apexY} x2={rx} y2={cy} stroke="#e8eef2" strokeWidth={1.5} opacity={0.8} />;
					})}
					<path d={`M${cx - w / 2},${cy} C${cx - w / 2},${cy + h} ${cx + w / 2},${cy + h} ${cx + w / 2},${cy} Z`} fill={TURQ} opacity={0.35} stroke={TURQ} strokeWidth={3} />
				</g>
				{/* акула */}
				<g transform={`translate(${headX} ${cy + 30 + wave(t, 3, 6) * (1 - caught)}) rotate(${-6 + wiggle}) scale(0.34)`}>
					<Megamouth t={t} mouth={0.6 * swim} />
				</g>
				{/* стропы обматывают голову */}
				<g opacity={caught}>
					{[0, 1, 2].map((k) => (
						<path
							key={k}
							d={`M${cx - 70 + k * 30},${cy - 10} C${cx + 20 + k * 20},${cy + 10 + k * 12} ${cx + 60 + k * 15},${cy + 60 + k * 8} ${cx + 110 + k * 12},${cy + 50 - k * 10}`}
							fill="none"
							stroke={CORAL}
							strokeWidth={3}
							strokeDasharray="300"
							strokeDashoffset={300 * (1 - p(t, 9.2 + k * 0.25, 10.4 + k * 0.25))}
						/>
					))}
				</g>
				{/* счётчик глубины */}
				<text x={1820} y={330} fontFamily={fonts.display} fontSize={80} fontWeight={700} fill={PALE} textAnchor="end" opacity={p(t, 0.4, 1)}>
					{Math.round(depthM)} м
				</text>
			</svg>
			<AbsoluteFill style={{opacity: 0.6}}>
				<Snow t={t} o={0.3} />
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

// ─── Сцена 3 — акула: размер, фильтрация, полоса отражает свет (0–16) ─
const PLANKTON = Array.from({length: 46}, (_, i) => ({y: rand(i + 200), sp: 0.6 + rand(i + 230) * 0.8, off: rand(i + 260)}));
const SPARKS = Array.from({length: 7}, (_, i) => ({x: 40 + rand(i + 300) * 360, y: 300 + rand(i + 330) * 260, at: 12.2 + i * 0.4}));
export const SceneMegamouth: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	// 1 м = 290 px: акула 4,46 м ≈ 1294 px, человек 1,8 м ≈ 522 px
	const M = 290;
	const showA = p(t, 0.3, 1.6, ease.outCubic);
	const ruler = p(t, 1.6, 3, ease.inOutCubic);
	const human = p(t, 2.6, 3.6, ease.outCubic);
	const zoom = p(t, 5, 7, ease.inOutCubic);
	const filt = p(t, 6.4, 7.4);
	const glow = p(t, 9.6, 10.4) * (1 - p(t, 11.8, 12.4));
	const cross = p(t, 11, 11.8);
	const sx = 140;
	const sy = 430;
	const scaleS = (4.46 * M) / 1000;
	// рот в координатах холста
	const mx = sx + 120 * scaleS;
	const my = sy + 40 * scaleS;
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: 'radial-gradient(ellipse at 40% 45%, #0d2d44 0%, #061b2c 55%, #020a14 100%)'}}>
			<Snow t={t} o={0.35} />
			<svg
				width={1920}
				height={1080}
				style={{
					position: 'absolute',
					inset: 0,
					// наезд на пасть: полоса челюсти переезжает в точку (760, 520)
					transform: `translate(${(760 - 2 * mx) * zoom}px, ${(520 - 2 * my) * zoom}px) scale(${mix(1, 2, zoom) * (1.02 + 0.03 * p(t, 0, 16))})`,
					transformOrigin: '0 0',
				}}
			>
				{/* планктон течёт в пасть */}
				<g opacity={filt}>
					{PLANKTON.map((q, i) => {
						const s = (((t * 0.25 * q.sp + q.off) % 1) + 1) % 1;
						const x = mix(-200, mx + 20, s);
						const y = mix(my - 200 + q.y * 400, my + 8 * (q.y - 0.5), s * s);
						return <circle key={i} cx={x} cy={y} r={2.5 + 2 * rand(i + 280)} fill="#d8fff6" opacity={0.7 * (1 - s * 0.5)} />;
					})}
				</g>
				<g opacity={showA} transform={`translate(${sx + 40 * (1 - showA) + wave(t, 6, 8)} ${sy + wave(t, 4, 6)})`}>
					<g transform={`scale(${scaleS})`}>
						<Megamouth t={t} band={0.4 + 0.6 * Math.max(glow, p(t, 12.6, 13.4))} mouth={0.5 + 0.5 * filt} />
					</g>
				</g>
				{/* «свечение», которое приписывали полосе */}
				<g opacity={glow}>
					{Array.from({length: 10}, (_, i) => {
						const a = (-150 + i * 22) * (Math.PI / 180);
						const r0 = 60;
						const r1 = 130 + 20 * Math.sin(t * 4 + i);
						return <line key={i} x1={mx + r0 * Math.cos(a)} y1={my + r0 * Math.sin(a)} x2={mx + r1 * Math.cos(a)} y2={my + r1 * Math.sin(a)} stroke="#fff6c8" strokeWidth={3} />;
					})}
					<ellipse cx={mx} cy={my - 6} rx={80} ry={34} fill="#fff6c8" opacity={0.25} />
				</g>
				{/* перечёркнуто: сама не светится */}
				<g opacity={cross * (1 - p(t, 12.2, 12.8))}>
					<line x1={mx - 110} y1={my - 90} x2={mx + 110} y2={my + 70} stroke={CORAL} strokeWidth={8} strokeLinecap="round" />
				</g>
				{/* светящийся планктон, свет отражается от полосы */}
				{SPARKS.map((s, i) => {
					const f = p(t, s.at, s.at + 0.5);
					const ray = p(t, s.at + 0.2, s.at + 1, ease.inOutSine);
					const back = p(t, s.at + 1, s.at + 1.8, ease.outCubic);
					const px = sx + s.x * 0.2 - 120;
					const py = s.y;
					const rx = mx + 20;
					const ry = my - 10;
					return (
						<g key={i} opacity={f}>
							<circle cx={px} cy={py} r={6 + 3 * Math.sin(t * 6 + i)} fill="#7ff6ff" />
							<circle cx={px} cy={py} r={16} fill="#7ff6ff" opacity={0.25} />
							<line x1={px} y1={py} x2={mix(px, rx, ray)} y2={mix(py, ry, ray)} stroke="#7ff6ff" strokeWidth={2} opacity={0.8 * (1 - back)} />
							<line x1={rx} y1={ry} x2={mix(rx, rx - 90 + i * 30, back)} y2={mix(ry, ry + 160 - i * 10, back)} stroke="#d5fbff" strokeWidth={2} opacity={0.8 * back * (1 - p(t, s.at + 2, s.at + 2.8))} />
						</g>
					);
				})}
				{/* сравнение: линейка 4,5 м и человек 1,8 м */}
				<g opacity={(1 - zoom) * showA}>
					<line x1={sx} x2={sx + 4.46 * M * ruler} y1={800} y2={800} stroke={TURQ} strokeWidth={4} />
					<line x1={sx} x2={sx} y1={780} y2={820} stroke={TURQ} strokeWidth={4} />
					<line x1={sx + 4.46 * M} x2={sx + 4.46 * M} y1={780} y2={820} stroke={TURQ} strokeWidth={4} opacity={ruler} />
					<Txt x={sx + (4.46 * M) / 2} y={866} o={p(t, 2.6, 3.2)} size={52} display>
						≈ 4,5 м
					</Txt>
				</g>
				<g opacity={human * (1 - zoom)} transform={`translate(${1660} ${800})`}>
					<Human h={1.8 * M} />
					<Txt x={0} y={66} o={1} size={40} display color="#9fc3dc">
						1,8 м
					</Txt>
				</g>
			</svg>
		</AbsoluteFill>
	);
};

// ─── Сцена 4 — робот у скважины на глубине > 2 км (0–16) ──────────
const SURF4 = 150;
const PX4 = 0.34; // 1 м = 0,34 px
const SEABED = SURF4 + 2385 * PX4; // ≈ 961
const BURJ = 828 * PX4;
/** Небоскрёб 828 м, перевёрнутый (основание сверху, шпиль вниз), высота hh. */
const Burj: React.FC<{hh: number}> = ({hh}) => (
	<path
		d={`M-22,0 L22,0 L22,${hh * 0.3} L16,${hh * 0.3} L16,${hh * 0.55} L10,${hh * 0.55} L10,${hh * 0.76} L4,${hh * 0.76} L1,${hh} L-1,${hh} L-4,${hh * 0.76} L-10,${hh * 0.76} L-10,${hh * 0.55} L-16,${hh * 0.55} L-16,${hh * 0.3} L-22,${hh * 0.3} Z`}
		fill="none"
		stroke="#9fc3dc"
		strokeWidth={2.5}
	/>
);
export const SceneRov: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const pipe = p(t, 0.4, 3.2, ease.inOutCubic);
	const towers = p(t, 2.4, 4.4);
	const rovY = mix(SURF4 + 40, SEABED - 90, p(t, 4, 9, ease.inOutSine));
	const zoom = p(t, 8.6, 10.6, ease.inOutCubic);
	const squid = p(t, 10.4, 12.4, ease.outCubic);
	const PX = 820;
	const rx = PX + 70 + wave(t, 3, 4);
	const ry = rovY + wave(t, 2.6, 3);
	const depth = Math.round(((rovY - SURF4) / PX4) * p(t, 4, 4.4));
	return (
		<AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#010409'}}>
			<svg
				width={1920}
				height={1080}
				style={{
					position: 'absolute',
					inset: 0,
					transform: `scale(${mix(1.02, 3.2, zoom) * (1 + 0.03 * p(t, 0, 16))})`,
					transformOrigin: `${mix(960, PX + 130, zoom)}px ${mix(540, SEABED - 70, zoom)}px`,
				}}
			>
				<defs>
					<linearGradient id="dsg4-gulf" x1="0" y1="0" x2="0" y2="1">
						<stop offset="0" stopColor="#1b78a8" />
						<stop offset="0.15" stopColor="#0d4c73" />
						<stop offset="0.45" stopColor="#04182c" />
						<stop offset="1" stopColor="#010409" />
					</linearGradient>
					<clipPath id="dsg4-seabed">
						<rect x={0} y={0} width={1920} height={SEABED} />
					</clipPath>
					<radialGradient id="dsg4-beam" cx="0" cy="0.5" r="1">
						<stop offset="0" stopColor="#fff8d8" stopOpacity={0.55} />
						<stop offset="1" stopColor="#fff8d8" stopOpacity={0} />
					</radialGradient>
				</defs>
				<rect x={0} y={0} width={1920} height={SURF4} fill="#0a1a2a" />
				<rect x={0} y={SURF4} width={1920} height={1080 - SURF4} fill="url(#dsg4-gulf)" />
				<path d={Array.from({length: 49}, (_, k) => `${k ? 'L' : 'M'}${k * 40},${SURF4 + 5 * Math.sin(k * 0.7 + t * 2)}`).join(' ')} fill="none" stroke="#9fe8ff" strokeWidth={3} />
				{/* дно */}
				<path d={`M0,${SEABED + 20} C400,${SEABED - 10} 700,${SEABED + 10} 1000,${SEABED} C1300,${SEABED - 8} 1600,${SEABED + 16} 1920,${SEABED + 4} L1920,1080 L0,1080 Z`} fill="#1a2430" />
				{/* шкала глубины */}
				{[0, 500, 1000, 1500, 2000].map((d) => (
					<g key={d} opacity={0.8}>
						<line x1={70} x2={110} y1={SURF4 + d * PX4} y2={SURF4 + d * PX4} stroke={TURQ} strokeWidth={3} />
						<Txt x={130} y={SURF4 + d * PX4 + 11} o={1} size={28} anchor="start" color={TURQ}>{`${d} м`}</Txt>
					</g>
				))}
				<line x1={90} x2={90} y1={SURF4} y2={SEABED} stroke={TURQ} strokeWidth={2} opacity={0.6} />
				{/* платформа */}
				<g transform={`translate(${PX} ${SURF4 + wave(t, 5, 2)})`} fill="#0e1d2b">
					<rect x={-60} y={-60} width={120} height={22} />
					<path d="M-14,-60 L0,-120 L14,-60 Z" fill="none" stroke="#0e1d2b" strokeWidth={6} />
					<rect x={-26} y={-38} width={52} height={110} />
				</g>
				{/* труба от платформы к скважине (отрисовка сверху вниз) */}
				<line x1={PX} x2={PX} y1={SURF4 + 70} y2={mix(SURF4 + 70, SEABED - 22, pipe)} stroke="#c9b48a" strokeWidth={5} />
				<rect x={PX - 22} y={SEABED - 30} width={44} height={34} rx={4} fill="#c9b48a" opacity={p(t, 2.8, 3.3)} />
				{/* сравнение: небоскрёбы 828 м вниз головой */}
				<g opacity={towers * (1 - zoom)}>
					<g clipPath="url(#dsg4-seabed)">
						{[0, 1, 2].map((k) => (
							<g key={k} transform={`translate(1520 ${SURF4 + k * BURJ})`} opacity={p(t, 2.4 + k * 0.5, 3 + k * 0.5)}>
								<Burj hh={BURJ} />
							</g>
						))}
					</g>
					<Txt x={1580} y={SURF4 + BURJ / 2} o={p(t, 3, 3.6)} size={30} anchor="start" color="#9fc3dc">
						828 м
					</Txt>
					<Txt x={1490} y={SEABED - 26} o={p(t, 3.6, 4.4)} size={44} anchor="end" display>
						2385 м
					</Txt>
				</g>
				{/* робот с прожекторами */}
				<g opacity={p(t, 3.8, 4.4)}>
					<path d={`M${rx + 46},${ry + 10} L${rx + 420},${ry - 90} L${rx + 420},${ry + 170} Z`} fill="url(#dsg4-beam)" opacity={0.8} />
					<g transform={`translate(${rx} ${ry})`}>
						<rect x={-50} y={-26} width={100} height={52} rx={6} fill="#e3b44a" />
						<rect x={-50} y={10} width={100} height={16} fill="#2a3138" />
						<rect x={-62} y={-14} width={12} height={22} rx={3} fill="#2a3138" />
						<circle cx={46} cy={-6} r={7} fill="#fff8d8" />
						<circle cx={46} cy={12} r={7} fill="#fff8d8" />
						<path d={`M-50,-10 Q${(PX - rx) / 2 - 60},${(SURF4 + 72 - ry) / 2 + wave(t, 3, 6)} ${PX - rx + 26},${SURF4 + 72 - ry}`} fill="none" stroke="#d0d6da" strokeWidth={2} opacity={0.6} />
					</g>
				</g>
				{/* кальмар в луче прожектора */}
				<g opacity={squid} transform={`translate(${rx + 260 + wave(t, 6, 6)} ${SEABED - 200 + wave(t, 5, 5)}) scale(${0.32 + 0.04 * squid})`}>
					<Magnapinna t={t} len={330} grow={0.6 + 0.4 * squid} />
				</g>
			</svg>
			<AbsoluteFill style={{opacity: 0.5}}>
				<Snow t={t} o={0.3} />
			</AbsoluteFill>
			{/* счётчик глубины */}
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
				<text x={1820} y={130} fontFamily={fonts.display} fontSize={76} fontWeight={700} fill={PALE} textAnchor="end" opacity={p(t, 4, 4.6) * (1 - p(t, 9.4, 10))}>
					{depth} м
				</text>
			</svg>
		</AbsoluteFill>
	);
};

// ─── Сцена 5 — масштаб: кальмар до 8 м и человек (0–10) ───────────
export const SceneSquidSize: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const M = 100; // 1 м = 100 px
	const TOP = 140;
	const grow = p(t, 0.3, 3.2, ease.inOutCubic);
	const ruler = p(t, 2.6, 4.2, ease.inOutCubic);
	const human = p(t, 4.2, 5.2, ease.outCubic);
	const cx = 820;
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: 'radial-gradient(ellipse at 45% 30%, #0b2a54 0%, #061a38 50%, #020814 100%)'}}>
			<Snow t={t} o={0.4} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, transform: `scale(${1.04 - 0.04 * p(t, 0, 10)})`, transformOrigin: '900px 560px'}}>
				{/* кальмар: от кончика мантии до концов рук ≈ 8 м (мантия ≈ 1,2 м, остальное — руки) */}
				<g transform={`translate(${cx + wave(t, 7, 10)} ${TOP + 30})`}>
					<g transform="scale(1)">
						<Magnapinna t={t} len={(8 * M - 120) * grow} />
					</g>
				</g>
				{/* вертикальная линейка 8 м */}
				<g opacity={ruler}>
					<line x1={600} x2={600} y1={TOP} y2={mix(TOP, TOP + 8 * M, ruler)} stroke={TURQ} strokeWidth={4} />
					{Array.from({length: 9}, (_, i) => (
						<line key={i} x1={584} x2={616} y1={TOP + i * M} y2={TOP + i * M} stroke={TURQ} strokeWidth={3} opacity={p(t, 2.6 + i * 0.15, 2.8 + i * 0.15)} />
					))}
					<Txt x={560} y={TOP + 4 * M + 16} o={p(t, 3.6, 4.2)} size={56} anchor="end" display>
						до 8 м
					</Txt>
				</g>
				{/* человек 1,8 м на той же шкале */}
				<g opacity={human} transform={`translate(1180 ${TOP + 8 * M})`}>
					<Human h={1.8 * M} />
					<Txt x={60} y={-80} o={1} size={40} anchor="start" display color="#9fc3dc">
						1,8 м
					</Txt>
				</g>
			</svg>
		</AbsoluteFill>
	);
};

/** Та же сцена крупным планом: акула в стропах парашюта (повтор на «попыталась проглотить парашют»). */
export const SceneAnchorClose: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	return (
		<AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#010409'}}>
			<AbsoluteFill style={{transform: `scale(${2.1 + 0.15 * p(t, 8, 11.6)})`, transformOrigin: '1110px 990px'}}>
				<SceneAnchor tz={tz} />
			</AbsoluteFill>
		</AbsoluteFill>
	);
};
