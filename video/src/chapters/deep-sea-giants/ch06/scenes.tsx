import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {ease, mix, p, rand, wave, type TimeMap} from '../../../svg/motion';
import {fonts} from '../../../theme';
import {Squid} from '../ch01/scenes';

/**
 * Глава 6 «Революция eDNA — генетические призраки в литре воды» (сценарий «Тайны глубоководных гигантов»).
 * Раскадровки в ocean-animations нет — сцены нарисованы здесь в стиле глав 1–2
 * (глубокий синий, бирюзовые линии, коралловые акценты, морской снег). Время — собственная шкала сцены, секунды.
 */
type P = {tz: TimeMap};

const TURQ = '#46e0d4';
const CORAL = '#ff7a5c';
const KNOWN = '#5fd68a';
const PALE = '#e6f7ff';
/** Цвета нуклеотидов A, C, G, T. */
const BASES = [TURQ, CORAL, '#ffd166', '#8fa8ff'];
const LETTERS = ['A', 'C', 'G', 'T'];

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

const BG = 'radial-gradient(ellipse at 50% 40%, #0b2b45 0%, #05182b 55%, #010409 100%)';

/** Двойная спираль ДНК, горизонтальная, центр в (0,0); len — длина, turn — фаза вращения. */
const Helix: React.FC<{len: number; amp: number; turn: number; o?: number; draw?: number}> = ({len, amp, turn, o = 1, draw = 1}) => {
	const N = 28;
	const shown = Math.round(N * draw);
	const xs = Array.from({length: N + 1}, (_, k) => -len / 2 + (len * k) / N);
	const strand = (ph: number) =>
		'M' +
		xs
			.slice(0, shown + 1)
			.map((x, k) => `${x.toFixed(1)},${(amp * Math.sin(k * 0.55 + turn + ph)).toFixed(1)}`)
			.join(' L');
	return (
		<g opacity={o}>
			{xs.slice(0, shown).map((x, k) => {
				const y1 = amp * Math.sin(k * 0.55 + turn);
				const y2 = amp * Math.sin(k * 0.55 + turn + Math.PI);
				return <line key={k} x1={x} x2={x} y1={y1} y2={y2} stroke={BASES[k % 4]} strokeWidth={6} strokeLinecap="round" opacity={0.75} />;
			})}
			<path d={strand(0)} fill="none" stroke={TURQ} strokeWidth={7} strokeLinecap="round" />
			<path d={strand(Math.PI)} fill="none" stroke={CORAL} strokeWidth={7} strokeLinecap="round" />
		</g>
	);
};

// ─── Сцена 1 — след невидимки: клетки, слизь, ДНК оседают в воде (0–20) ──────
const TRAIL = Array.from({length: 90}, (_, i) => ({s: rand(i + 40), dy: (rand(i + 70) - 0.5) * 160, r: 3 + rand(i + 90) * 6, d: rand(i + 110)}));
const CELLS = Array.from({length: 14}, (_, i) => ({x: 180 + rand(i + 200) * 1560, y: 160 + rand(i + 220) * 760, r: 26 + rand(i + 240) * 34, k: i % 3}));
export const SceneTrace: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	// фаза 1: силуэт кальмара проходит справа налево и растворяется, за ним — светящийся след
	const pass = p(t, 0, 6.5, ease.inOutSine);
	const sx = mix(1250, -900, pass);
	const ghost = 0.8 * p(t, 0, 0.6) * (1 - p(t, 3.2, 5.6, ease.inOutSine));
	const trail = p(t, 0.5, 5);
	// фаза 2: наезд в облако следа — клетки, слизь, комочки
	const zoomIn = p(t, 6.5, 8.5, ease.inOutCubic);
	const cells = p(t, 7.2, 9.2, ease.outCubic);
	const mucus = p(t, 9.6, 11, ease.outCubic);
	// фаза 3: из клетки раскручивается ДНК
	const helix = p(t, 12.6, 14.4, ease.inOutCubic);
	// фаза 4: всё распадается на фрагменты и оседает
	const sink = p(t, 16, 20, ease.inOutSine);
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: BG}}>
			<Snow t={t} o={0.35} />
			{/* фаза 1 */}
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: 1 - zoomIn, transform: `translate(${-60 * p(t, 0, 7)}px, 0) scale(${1.02 + 0.1 * p(t, 0, 7, ease.inOutSine) + 1.5 * zoomIn})`, transformOrigin: '50% 55%'}}>
				{TRAIL.map((q, i) => {
					const born = q.s; // доля пути, где частица отделилась
					if (pass < born * 0.85) return null;
					const age = t - born * 5.5;
					const x = mix(1250, -900, born * 0.9) + 560 + wave(t, 6 + q.d * 4, 14, q.d);
					const y = 560 + q.dy + age * (6 + q.d * 8);
					return <circle key={i} cx={x} cy={y} r={q.r} fill={i % 5 === 0 ? CORAL : TURQ} opacity={trail * (0.35 + 0.5 * q.d) * (0.7 + 0.3 * Math.sin(t * 2 + i))} />;
				})}
				<g transform={`translate(${sx} ${540 + wave(t, 5, 16)}) rotate(${wave(t, 6, 3)}) scale(1.35)`} opacity={ghost}>
					<Squid t={t} color="#8fb6cf" />
				</g>
			</svg>
			{/* фазы 2–4 */}
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: zoomIn, transform: `scale(${1.0 + 0.05 * p(t, 7, 20)})`}}>
				{CELLS.map((c, i) => {
					const fall = sink * (180 + 260 * rand(i + 260));
					const x = c.x + wave(t, 7 + i, 18, rand(i));
					const y = c.y + wave(t, 5 + i * 0.5, 12, rand(i + 1)) + fall;
					const o = (c.k === 1 ? mucus : cells) * (1 - 0.6 * sink) * (Math.abs(x - 960) < 230 && Math.abs(y - 540) < 170 ? 1 - helix * 0.85 : 1);
					if (c.k === 0)
						return (
							<g key={i} opacity={o} transform={`translate(${x} ${y}) rotate(${t * 6 + i * 40})`}>
								<ellipse rx={c.r} ry={c.r * 0.78} fill={TURQ} fillOpacity={0.12} stroke={TURQ} strokeWidth={3} />
								<circle cx={c.r * 0.15} cy={-c.r * 0.1} r={c.r * 0.32} fill={CORAL} opacity={0.8} />
							</g>
						);
					if (c.k === 1)
						return (
							<path
								key={i}
								opacity={o * 0.8}
								d={`M${x - c.r * 2},${y} C${x - c.r},${y - 40 + wave(t, 3, 14, i * 0.1)} ${x + c.r},${y + 40 - wave(t, 3, 14, i * 0.1)} ${x + c.r * 2},${y}`}
								fill="none"
								stroke="#b7e9e2"
								strokeWidth={10}
								strokeLinecap="round"
								strokeOpacity={0.45}
							/>
						);
					return <circle key={i} cx={x} cy={y} r={c.r * 0.35} fill="#c9b48a" opacity={o * 0.75} />;
				})}
				{/* клетка в центре раскрывается, из неё — двойная спираль */}
				<g opacity={cells * (1 - p(t, 13, 14))} transform={`translate(960 540) scale(${1 + 0.5 * helix})`}>
					<ellipse rx={110} ry={86} fill={TURQ} fillOpacity={0.12} stroke={TURQ} strokeWidth={4} />
					<circle r={36} fill={CORAL} opacity={0.85} />
				</g>
				{/* спираль: сначала целая, затем рвётся на короткие фрагменты, которые оседают */}
				{Array.from({length: 6}, (_, k) => {
					const split = p(t, 15.4, 17, ease.outCubic);
					const seg = 900 / 6;
					const x = 960 - 450 + seg * (k + 0.5) + (k - 2.5) * 70 * split;
					const y = 540 + split * (rand(k + 900) - 0.5) * 220 + sink * (220 + 180 * rand(k + 910));
					return (
						<g key={k} transform={`translate(${x} ${y}) rotate(${split * (rand(k + 920) - 0.5) * 70 + wave(t, 4, 3, k * 0.2)})`}>
							<g transform={`translate(${-seg * (k + 0.5) + 450} 0)`}>
								<g clipPath={`url(#hx-${k})`}>
									<Helix len={900} amp={70} turn={t * 1.4} draw={helix} o={helix * (1 - 0.4 * sink)} />
								</g>
							</g>
							<defs>
								<clipPath id={`hx-${k}`}>
									<rect x={-450 + seg * k + 2} y={-120} width={seg - 4} height={240} />
								</clipPath>
							</defs>
						</g>
					);
				})}
			</svg>
		</AbsoluteFill>
	);
};

// ─── Сцена 2 — батометр уходит на глубину и закрывается (0–6) ─────────
const Bottle: React.FC<{t: number; shut: number; fill: number}> = ({t, shut, fill}) => (
	<g>
		<line x1={0} x2={0} y1={-1400} y2={-170} stroke="#9bb3c4" strokeWidth={4} />
		{/* корпус */}
		<rect x={-70} y={-150} width={140} height={300} rx={18} fill="#c9d6df" fillOpacity={0.18} stroke="#d8e6ef" strokeWidth={5} />
		{/* вода с частицами внутри */}
		<clipPath id="bottle-in">
			<rect x={-64} y={-144} width={128} height={288} rx={14} />
		</clipPath>
		<g clipPath="url(#bottle-in)">
			<rect x={-70} y={150 - 300 * fill} width={140} height={300} fill={TURQ} opacity={0.22} />
			{Array.from({length: 14}, (_, i) => (
				<circle key={i} cx={-50 + rand(i + 700) * 100} cy={-130 + rand(i + 720) * 270 + wave(t, 3 + i * 0.3, 6)} r={2.5 + rand(i) * 2} fill={i % 4 ? TURQ : CORAL} opacity={fill * 0.9} />
			))}
		</g>
		{/* крышки: открыты (подняты на тросиках) → захлопываются */}
		<line x1={0} x2={0} y1={-150 - 60 * (1 - shut)} y2={150 + 60 * (1 - shut)} stroke="#9bb3c4" strokeWidth={2} opacity={0.5} />
		<rect x={-74} y={-168 - 60 * (1 - shut)} width={148} height={18} rx={6} fill={TURQ} />
		<rect x={-74} y={150 + 60 * (1 - shut)} width={148} height={18} rx={6} fill={TURQ} />
		<rect x={-12} y={-190} width={24} height={40} rx={4} fill="#9bb3c4" />
	</g>
);

export const SceneBottle: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const down = p(t, 0, 4.2, ease.inOutSine);
	const shut = p(t, 4.2, 4.7, ease.outBack(1.6));
	const fill = p(t, 4.4, 5.6, ease.outCubic);
	const depth = Math.round(2000 * down);
	const bgY = mix(0, -2400, down);
	return (
		<AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#010409'}}>
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
				<defs>
					<linearGradient id="bot-g" x1="0" y1="0" x2="0" y2="1">
						<stop offset="0" stopColor="#1b78a8" />
						<stop offset="0.25" stopColor="#0b3f63" />
						<stop offset="0.55" stopColor="#041a30" />
						<stop offset="1" stopColor="#010409" />
					</linearGradient>
				</defs>
				<rect x={0} y={bgY} width={1920} height={3600} fill="url(#bot-g)" />
				{/* шкала глубины уезжает вверх */}
				{Array.from({length: 11}, (_, k) => {
					const yy = 300 + bgY + k * 240;
					return (
						<g key={k} opacity={0.7}>
							<line x1={70} x2={110} y1={yy} y2={yy} stroke={TURQ} strokeWidth={3} />
							<text x={130} y={yy + 11} fontFamily={fonts.body} fontSize={30} fontWeight={700} fill={TURQ}>{`${k * 200} м`}</text>
						</g>
					);
				})}
				<g transform={`translate(${960 + wave(t, 4, 10)} ${540 + wave(t, 2.6, 6)}) rotate(${wave(t, 3.2, 1.5)}) scale(1.45)`}>
					<Bottle t={t} shut={shut} fill={fill} />
				</g>
				{/* щелчок крышек — кольцо */}
				{shut > 0 && shut < 1 && <circle cx={960} cy={540} r={260 + 300 * p(t, 4.2, 5)} fill="none" stroke={TURQ} strokeWidth={4} opacity={1 - p(t, 4.2, 5)} />}
				<text x={1820} y={150} fontFamily={fonts.display} fontSize={80} fontWeight={700} fill={PALE} textAnchor="end" opacity={p(t, 0.2, 0.8)}>
					{depth} м
				</text>
			</svg>
			<AbsoluteFill style={{opacity: 0.4 + 0.6 * down}}>
				<Snow t={t} o={0.4} />
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

// ─── Сцена 3 — секвенатор: миллионы фрагментов сверяются с базой (0–8) ────
const FRAGS = Array.from({length: 22}, (_, i) => ({row: i % 11, col: Math.floor(i / 11), seq: Array.from({length: 9}, (_, k) => Math.floor(rand(i * 13 + k) * 4)), known: rand(i + 77) > 0.42}));
export const SceneSequence: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const stream = p(t, 0, 1.2);
	const compare = p(t, 3, 4, ease.inOutCubic);
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: BG}}>
			<Snow t={t} n={40} o={0.25} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, transform: `scale(${1.02 + 0.04 * p(t, 0, 8)})`}}>
				{/* поток букв-нуклеотидов слева */}
				<g opacity={stream * (1 - 0.65 * compare)}>
					{Array.from({length: 16}, (_, c) =>
						Array.from({length: 14}, (_, r) => {
							const k = Math.floor(rand(c * 31 + r * 7 + Math.floor(t * 6 + c)) * 4);
							const y = ((r * 80 + t * (140 + c * 9)) % 1120) - 40;
							return (
								<text key={`${c}-${r}`} x={70 + c * 52} y={y} fontFamily={fonts.body} fontSize={34} fontWeight={700} fill={BASES[k]} opacity={0.3 + 0.5 * rand(c + r * 3)}>
									{LETTERS[k]}
								</text>
							);
						}),
					)}
				</g>
				{/* короткие фрагменты выезжают к базе справа и сверяются */}
				{FRAGS.map((f, i) => {
					const t0 = 0.6 + i * 0.12;
					const go = p(t, t0, t0 + 1.4, ease.outCubic);
					const x = mix(-500, 720 + f.col * 420, go) + mix(0, 30, compare) * (f.col ? 1 : -1);
					const y = 150 + f.row * 78;
					const check = p(t, 3.6 + i * 0.15, 4.2 + i * 0.15);
					const col = f.known ? KNOWN : CORAL;
					return (
						<g key={i} transform={`translate(${x} ${y + wave(t, 4, 3, i * 0.1)})`}>
							{f.seq.map((b, k) => (
								<rect key={k} x={k * 38} y={-22} width={32} height={44} rx={6} fill={BASES[b]} opacity={0.85} />
							))}
							{/* рамка сверки: зелёная — найдено в базе, коралловая — не найдено */}
							<rect x={-8} y={-30} width={9 * 38 + 10} height={60} rx={10} fill="none" stroke={col} strokeWidth={4} opacity={check} />
							<circle cx={9 * 38 + 30} cy={0} r={12} fill={col} opacity={check * (f.known ? 1 : 0.5 + 0.5 * Math.sin(t * 6 + i))} />
						</g>
					);
				})}
				{/* сканирующая линия */}
				<rect x={mix(680, 1600, ((t - 3) / 2.2) % 1)} y={110} width={6} height={880} fill={TURQ} opacity={0.6 * compare} />
			</svg>
		</AbsoluteFill>
	);
};

// ─── Сцена 4 — круговая диаграмма: известные виды и неопознанная eDNA (0–14) ─
const MICRO = Array.from({length: 9}, (_, i) => ({a: (i / 9) * Math.PI * 2, r: 120 + rand(i + 50) * 110, k: i % 3, s: 0.8 + rand(i + 60) * 0.6}));
const arc = (cx: number, cy: number, r: number, a0: number, a1: number): string => {
	if (a1 - a0 > Math.PI * 2 - 0.01) return `M${cx},${cy - r} A${r},${r} 0 1 1 ${cx},${cy + r} A${r},${r} 0 1 1 ${cx},${cy - r} Z`;
	if (a1 - a0 <= 0) return '';
	const x0 = cx + r * Math.sin(a0);
	const y0 = cy - r * Math.cos(a0);
	const x1 = cx + r * Math.sin(a1);
	const y1 = cy - r * Math.cos(a1);
	return `M${cx},${cy} L${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${x1.toFixed(1)},${y1.toFixed(1)} Z`;
};
/** Микроскопический организм: 0 — фораминифера (камеры спиралью), 1 — диатомея, 2 — радиолярия. */
const Micro: React.FC<{k: number; t: number}> = ({k, t}) => {
	if (k === 0)
		return (
			<g fill="none" stroke={CORAL} strokeWidth={3}>
				{Array.from({length: 6}, (_, j) => (
					<circle key={j} cx={Math.cos(j * 1.1) * (6 + j * 5)} cy={Math.sin(j * 1.1) * (6 + j * 5)} r={7 + j * 3} />
				))}
			</g>
		);
	if (k === 1)
		return (
			<g transform={`rotate(${t * 10})`}>
				<ellipse rx={44} ry={16} fill={CORAL} fillOpacity={0.15} stroke={CORAL} strokeWidth={3} />
				{Array.from({length: 7}, (_, j) => (
					<line key={j} x1={-30 + j * 10} x2={-30 + j * 10} y1={-11} y2={11} stroke={CORAL} strokeWidth={2} />
				))}
			</g>
		);
	return (
		<g transform={`rotate(${-t * 14})`}>
			<circle r={20} fill={CORAL} fillOpacity={0.15} stroke={CORAL} strokeWidth={3} />
			{Array.from({length: 12}, (_, j) => (
				<line key={j} x1={Math.cos(j * 0.52) * 20} y1={Math.sin(j * 0.52) * 20} x2={Math.cos(j * 0.52) * 38} y2={Math.sin(j * 0.52) * 38} stroke={CORAL} strokeWidth={2} />
			))}
		</g>
	);
};
export const ScenePie: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const draw = p(t, 0.3, 2.6, ease.inOutCubic);
	const quarter = p(t, 4.1, 4.8, ease.outBack(1.3));
	const half = p(t, 4.9, 5.8, ease.inOutCubic);
	const more = p(t, 6.2, 7.2, ease.inOutSine);
	// доля неопознанного: 0 → 25 % → 50 % → «порой и больше» (пульс до ~58 %)
	const share = 0.25 * quarter + 0.25 * half + more * (0.04 + 0.04 * Math.sin((t - 6.2) * 2.4));
	const pop = p(t, 9.2, 10.2, ease.outCubic); // неопознанный сектор выдвигается
	const zoom = p(t, 11, 12.6, ease.inOutCubic); // лупа: внутри — микроскопические организмы
	const CX = 760;
	const CY = 560;
	const R = 300;
	const A = Math.PI * 2;
	const known = A * (1 - share);
	const mid = known + (A * share) / 2;
	const off = 60 * pop;
	const ox = Math.sin(mid) * off;
	const oy = -Math.cos(mid) * off;
	const label = share < 0.01 ? '' : half < 0.5 ? '25 %' : '50 %';
	const lx = CX + ox + Math.sin(mid) * (R + 200);
	const ly = CY + oy - Math.cos(mid) * (R + 200);
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: BG}}>
			<Snow t={t} n={50} o={0.3} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, transform: `scale(${1.02 + 0.04 * p(t, 0, 14)})`}}>
				{/* обводка рисуется по кругу */}
				<circle cx={CX} cy={CY} r={R + 14} fill="none" stroke={TURQ} strokeWidth={3} strokeDasharray={`${A * (R + 14) * draw} 9999`} transform={`rotate(-90 ${CX} ${CY})`} opacity={0.7} />
				{/* известные виды */}
				<path d={arc(CX, CY, R, 0, Math.min(known, A * draw - 1e-4))} fill={KNOWN} opacity={0.85 * (1 - 0.35 * zoom)} />
				{/* неопознанная ДНК */}
				{share > 0.002 && (
					<g transform={`translate(${ox} ${oy})`}>
						<path d={arc(CX, CY, R + 10 * pop, known, A - 1e-4)} fill={CORAL} opacity={0.9} />
						<path d={arc(CX, CY, R + 10 * pop, known, A - 1e-4)} fill="none" stroke="#ffd2c4" strokeWidth={3} opacity={0.4 + 0.4 * Math.sin(t * 3)} />
					</g>
				)}
				<circle cx={CX} cy={CY} r={R * 0.38} fill="#05182b" opacity={draw} />
				{label && (
					<text x={lx} y={ly + 26} fontFamily={fonts.display} fontSize={76} fontWeight={700} fill={CORAL} textAnchor="middle" opacity={quarter * (1 - zoom)}>
						{label}
					</text>
				)}
				{/* лупа: «призраки» — в основном микроскопические организмы */}
				<g opacity={zoom}>
					<line x1={CX + ox + Math.sin(mid) * R * 0.8} y1={CY + oy - Math.cos(mid) * R * 0.8} x2={1420} y2={540} stroke="#ffd2c4" strokeWidth={3} strokeDasharray="10 10" />
					<circle cx={1420} cy={540} r={mix(40, 330, zoom)} fill="#04121f" stroke="#ffd2c4" strokeWidth={6} />
					<clipPath id="lens">
						<circle cx={1420} cy={540} r={mix(40, 324, zoom)} />
					</clipPath>
					<g clipPath="url(#lens)">
						{MICRO.map((m, i) => (
							<g key={i} transform={`translate(${1420 + Math.cos(m.a + t * 0.12) * m.r} ${540 + Math.sin(m.a + t * 0.12) * m.r * 0.8 + wave(t, 3, 8, i * 0.1)}) scale(${m.s})`}>
								<Micro k={m.k} t={t} />
							</g>
						))}
					</g>
				</g>
			</svg>
		</AbsoluteFill>
	);
};

// ─── Сцена 5 — генетические штрихкоды существ, которых никто не видел (0–11) ─
const CODE = Array.from({length: 46}, (_, i) => ({b: Math.floor(rand(i + 1000) * 4), w: 6 + rand(i + 1050) * 12}));
const Barcode: React.FC<{draw: number; glow: number; w?: number}> = ({draw, glow, w = 900}) => {
	let x = -w / 2;
	const step = w / CODE.length;
	return (
		<g>
			{CODE.map((c, i) => {
				const xx = x;
				x += step;
				return i / CODE.length < draw ? <rect key={i} x={xx} y={-70} width={c.w * (w / 900)} height={140} rx={2} fill={BASES[c.b]} opacity={0.6 + 0.4 * glow} /> : null;
			})}
		</g>
	);
};
export const SceneBarcode: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const draw = p(t, 0.2, 1.6, ease.inOutCubic);
	const glow = 0.5 + 0.5 * Math.sin(t * 2.5) * p(t, 0.6, 1.2);
	const descend = p(t, 2.6, 5.4, ease.inOutCubic);
	const shrink = p(t, 2.6, 4.2, ease.inOutCubic);
	const ghost = p(t, 4.4, 6, ease.outCubic) * (1 - p(t, 8, 10, ease.inOutSine));
	const pin = p(t, 5.8, 6.6, ease.outBack(1.6));
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: 'radial-gradient(ellipse at 50% 55%, #072036 0%, #03101e 55%, #010307 100%)'}}>
			<Snow t={t} o={0.3 + 0.2 * descend} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, transform: `scale(${1.02 + 0.05 * p(t, 0, 11)})`}}>
				{/* смутный силуэт гиганта в глубине: виден лишь контур, лица нет */}
				<g opacity={0.7 * ghost} transform={`translate(${mix(1350, 1150, p(t, 4, 11))} ${640 + wave(t, 5, 14)}) scale(1.1)`} style={{filter: 'blur(6px)'}}>
					<Squid t={t * 0.7} color="#6f97b2" />
				</g>
				{/* «адрес»: метка на глубине с пульсирующими кругами */}
				<g opacity={pin} transform={`translate(1420 640)`}>
					{[0, 1, 2].map((k) => {
						const s = ((t * 0.6 + k / 3) % 1 + 1) % 1;
						return <circle key={k} r={20 + 160 * s} fill="none" stroke={TURQ} strokeWidth={3 * (1 - s)} opacity={0.8 * (1 - s)} />;
					})}
					<circle r={12} fill={TURQ} />
				</g>
				<line x1={mix(960, 700, shrink) + 160} y1={mix(540, 300, shrink)} x2={1420} y2={640} stroke={TURQ} strokeWidth={2.5} strokeDasharray="8 10" opacity={pin * 0.7} />
				{/* штрихкод ДНК: в центре → уходит к метке */}
				<g transform={`translate(${mix(960, 700, shrink)} ${mix(540, 300, shrink)}) scale(${mix(1, 0.36, shrink)})`}>
					<Barcode draw={draw} glow={glow} />
				</g>
				{/* шкала: километры вниз */}
				<g opacity={descend * 0.8}>
					<line x1={110} x2={110} y1={140} y2={980} stroke={TURQ} strokeWidth={2} />
					{[0, 1, 2, 3, 4].map((k) => (
						<g key={k}>
							<line x1={90} x2={130} y1={140 + k * 210} y2={140 + k * 210} stroke={TURQ} strokeWidth={3} />
							<text x={150} y={151 + k * 210} fontFamily={fonts.body} fontSize={30} fontWeight={700} fill={TURQ}>{`${k} км`}</text>
						</g>
					))}
				</g>
			</svg>
		</AbsoluteFill>
	);
};
