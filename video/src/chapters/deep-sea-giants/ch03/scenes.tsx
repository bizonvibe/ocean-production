import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {ease, mix, p, rand, wave, type TimeMap} from '../../../svg/motion';
import {fonts} from '../../../theme';
import {Squid} from '../ch01/scenes';
import {SpermWhale} from '../ch02/scenes';

/**
 * Глава 3 «Парадокс субмарин — почему наука слепа» (сценарий «Тайны глубоководных гигантов»).
 * Раскадровки в ocean-animations для главы нет — сцены нарисованы здесь в стиле глав 1–2
 * (глубокий синий, бирюзовые линии, коралловые акценты, «морской снег»).
 * Время — собственная шкала каждой сцены в секундах (растягивается по якорям озвучки).
 * Текст в кадре — только годы и километры.
 */
type P = {tz: TimeMap};

const TURQ = '#46e0d4';
const CORAL = '#ff7a5c';
const INK = '#e6f7ff';

const useT = (tz: TimeMap) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	return tz(f / fps);
};

const Snow: React.FC<{t: number; n?: number; o?: number; seed?: number}> = ({t, n = 80, o = 0.45, seed = 900}) => (
	<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
		{Array.from({length: n}, (_, i) => {
			const x = (rand(i + seed) * 1920 + wave(t, 7 + rand(i + seed + 7) * 6, 16, rand(i + seed + 3))) % 1920;
			const y = ((((rand(i + seed + 11) * 1080 + t * (6 + rand(i + seed + 5) * 12)) % 1180) + 1180) % 1180) - 50;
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

// ─── Общие силуэты ─────────────────────────────────────────────────
/** Глубоководная рыба (вид сбоку, голова справа), длина ≈ 720 ед., центр тела в 0,0. Большой глаз в (220,-30). */
const FISH_BODY = 'M-300,0 C-200,-62 0,-118 170,-102 C255,-92 300,-46 312,0 C300,40 260,84 170,96 C0,114 -200,62 -300,0 Z';
const Fish: React.FC<{t: number; color?: string; eye?: number; line?: (i: number) => number}> = ({t, color = '#24435a', eye = 0, line}) => {
	const tail = 14 * Math.sin(t * 2.4);
	return (
		<g>
			<g transform={`translate(-292 0) rotate(${tail})`}>
				<path d="M0,0 L-120,-92 Q-92,0 -120,92 Z" fill={color} />
			</g>
			<path d="M-80,-92 C-40,-150 40,-150 70,-108 Z" fill={color} opacity={0.9} />
			<path d="M-60,80 C-30,130 20,128 40,96 Z" fill={color} opacity={0.9} />
			<path d={FISH_BODY} fill={color} />
			<path d="M200,48 L308,4" fill="none" stroke="#0b1a26" strokeWidth={5} strokeLinecap="round" />
			{[0, 1, 2, 3].map((k) => (
				<path key={k} d={`M${218 + k * 22},${41 - k * 9} l4,-14 l5,12`} fill="#dfe9ef" opacity={0.85} />
			))}
			{/* боковая линия: ряд невромастов от жабр до хвоста */}
			{Array.from({length: 18}, (_, i) => {
				const x = 150 - i * 25;
				const y = -8 + 0.00018 * x * x;
				const v = line ? line(i) : 0;
				return (
					<g key={i}>
						<circle cx={x} cy={y} r={5 + 5 * v} fill={v > 0.02 ? TURQ : '#5d7f96'} opacity={0.55 + 0.45 * v} />
						{v > 0.05 ? <circle cx={x} cy={y} r={14 + 16 * v} fill="none" stroke={TURQ} strokeWidth={2} opacity={0.6 * v} /> : null}
					</g>
				);
			})}
			{/* глаз: огромный, с отблеском */}
			<circle cx={220} cy={-30} r={42} fill="#0a121a" stroke="#9fc3dc" strokeWidth={3} />
			<circle cx={226} cy={-30} r={26} fill="#04080c" />
			<circle cx={226} cy={-30} r={26} fill={TURQ} opacity={0.85 * eye} />
			<circle cx={236} cy={-42} r={7} fill="#e6f7ff" opacity={0.7} />
		</g>
	);
};

/** Подводный аппарат (вид спереди): поплавок, рама, два боковых винта, два прожектора снизу. Центр — 0,0. */
const Sub: React.FC<{t: number; lights: number; spin: number; bubbles: number}> = ({t, lights, spin, bubbles}) => {
	const blade = (cx: number) => (
		<g>
			<circle cx={cx} cy={30} r={44} fill="#1b2630" stroke="#8a99a6" strokeWidth={6} />
			{[0, 1, 2].map((k) => (
				<ellipse key={k} cx={cx} cy={30} rx={34} ry={8} fill="#b8c4cd" transform={`rotate(${spin * 720 * t + k * 60} ${cx} 30)`} opacity={0.85} />
			))}
			<circle cx={cx} cy={30} r={8} fill="#5a6772" />
		</g>
	);
	return (
		<g>
			{/* лучи прожекторов */}
			{[-1, 1].map((s) => (
				<path
					key={s}
					d={`M${s * 90 - 14},92 L${s * 90 + 14},92 L${s * 260 + 260},${1100} L${s * 260 - 260},${1100} Z`}
					fill="url(#beam-g)"
					opacity={lights}
				/>
			))}
			<line x1={0} y1={-90} x2={0} y2={-1200} stroke="#c8d2da" strokeWidth={4} opacity={0.7} />
			{/* поплавок */}
			<rect x={-160} y={-92} width={320} height={64} rx={12} fill="#e5b62e" />
			<rect x={-160} y={-92} width={320} height={14} rx={7} fill="#f4d36a" opacity={0.7} />
			{/* рама */}
			<rect x={-140} y={-28} width={280} height={110} rx={8} fill="#2b3742" stroke="#6d7c88" strokeWidth={4} />
			<line x1={-140} y1={26} x2={140} y2={26} stroke="#6d7c88" strokeWidth={4} />
			<rect x={-40} y={-14} width={80} height={56} rx={10} fill="#0e161d" stroke="#8a99a6" strokeWidth={3} />
			<circle cx={0} cy={14} r={16} fill="#1f4b66" stroke="#9fe8ff" strokeWidth={3} />
			{blade(-196)}
			{blade(196)}
			{/* пузырьки кавитации у винтов */}
			{[-196, 196].map((cx) =>
				Array.from({length: 22}, (_, i) => {
					const life = (t * (0.9 + rand(i + 40) * 0.8) + rand(i + 50)) % 1;
					const ang = rand(i + 60) * Math.PI * 2;
					const d = 30 + life * (60 + rand(i + 70) * 90);
					return (
						<circle
							key={`${cx}-${i}`}
							cx={cx + Math.cos(ang) * d}
							cy={30 + Math.sin(ang) * d - life * 40}
							r={2 + rand(i + 80) * 5}
							fill="none"
							stroke="#dff6ff"
							strokeWidth={1.6}
							opacity={bubbles * (1 - life) * 0.9}
						/>
					);
				}),
			)}
			{/* прожекторы */}
			{[-90, 90].map((x) => (
				<g key={x}>
					<circle cx={x} cy={88} r={22} fill="#2b3742" stroke="#8a99a6" strokeWidth={3} />
					<circle cx={x} cy={88} r={16} fill="#ffffff" opacity={0.15 + 0.85 * lights} />
					<circle cx={x} cy={88} r={70} fill="url(#glare-g)" opacity={lights} />
				</g>
			))}
		</g>
	);
};

const SubDefs: React.FC = () => (
	<defs>
		<linearGradient id="beam-g" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0" stopColor="#ffffff" stopOpacity={0.55} />
			<stop offset="0.5" stopColor="#dff6ff" stopOpacity={0.16} />
			<stop offset="1" stopColor="#dff6ff" stopOpacity={0} />
		</linearGradient>
		<radialGradient id="glare-g">
			<stop offset="0" stopColor="#ffffff" stopOpacity={0.9} />
			<stop offset="0.4" stopColor="#ffffff" stopOpacity={0.25} />
			<stop offset="1" stopColor="#ffffff" stopOpacity={0} />
		</radialGradient>
	</defs>
);

// ─── Сцена 1 — каталог с пустыми ячейками (0–12) ──────────────────
/** 18 ячеек «каталога»: несколько известных силуэтов, остальные — пустые «?». */
const KNOWN: Record<number, 'fish' | 'squid' | 'whale' | 'jelly' | 'shark'> = {0: 'fish', 4: 'squid', 7: 'jelly', 9: 'whale', 14: 'shark'};
const CardIcon: React.FC<{kind: string; t: number}> = ({kind, t}) => {
	if (kind === 'fish') return <g transform="scale(0.2)"><Fish t={t} color={TURQ} /></g>;
	if (kind === 'squid') return <g transform="translate(-75 0) scale(0.13)"><Squid t={t} color={TURQ} /></g>;
	if (kind === 'whale') return <g transform="translate(-85 0) scale(0.16)"><SpermWhale t={t} color={TURQ} /></g>;
	if (kind === 'shark')
		return <path d="M-90,0 C-50,-24 30,-30 80,-8 L96,-30 L92,0 L96,26 L78,8 C30,26 -50,22 -90,0 Z M-10,-22 L6,-48 L20,-24 Z" fill={TURQ} />;
	return (
		<g>
			<path d={`M-40,-10 C-40,-50 40,-50 40,-10 Z`} fill={TURQ} />
			{Array.from({length: 6}, (_, k) => (
				<path key={k} d={`M${-32 + k * 13},-10 q${wave(t, 2, 6, k / 6)},25 0,${45 + (k % 2) * 10}`} fill="none" stroke={TURQ} strokeWidth={3} />
			))}
		</g>
	);
};
export const SceneCatalog: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const draw = p(t, 2.0, 4.6, ease.inOutCubic);
	const year = Math.round(mix(1872, 2026, draw));
	const pulse = p(t, 4.8, 6);
	const sweep = p(t, 6.4, 10, ease.inOutSine);
	const beamX = mix(-200, 2100, sweep);
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: 'radial-gradient(ellipse at 50% 40%, #0d2d44 0%, #061b2c 55%, #020a14 100%)'}}>
			<Snow t={t} o={0.3} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, transform: `scale(${1.02 + 0.06 * p(t, 0, 12)})`, transformOrigin: '960px 480px'}}>
				{Array.from({length: 18}, (_, i) => {
					const col = i % 6;
					const row = Math.floor(i / 6);
					const x = 225 + col * 250;
					const y = 150 + row * 190;
					const a = p(t, 0.2 + (col + row) * 0.12, 0.9 + (col + row) * 0.12, ease.outCubic);
					const kind = KNOWN[i];
					const inBeam = Math.max(0, 1 - Math.abs(x + 110 - beamX) / 260) * (sweep > 0 && sweep < 1 ? 1 : 0);
					const q = kind ? 0 : pulse * (0.6 + 0.4 * Math.sin(t * 3 + i));
					return (
						<g key={i} opacity={a} transform={`translate(${x} ${y + 30 * (1 - a)})`}>
							<rect width={220} height={160} rx={14} fill="#0b2236" stroke={kind ? TURQ : mix(0, 1, q) > 0.3 ? CORAL : '#2f5470'} strokeWidth={kind ? 3 : 2 + 2 * q} opacity={0.95} />
							<rect width={220} height={160} rx={14} fill="#dff6ff" opacity={0.12 * inBeam} />
							<g transform={`translate(110 ${80 + wave(t, 4, 3, i / 18)})`}>
								{kind ? (
									<CardIcon kind={kind} t={t} />
								) : (
									<text y={22} fontFamily={fonts.display} fontSize={60 + 10 * q} fontWeight={700} fill={CORAL} textAnchor="middle" opacity={0.25 + 0.6 * q}>
										?
									</text>
								)}
							</g>
						</g>
					);
				})}
				{/* шкала времени: 1872 (экспедиция «Челленджера») → сегодня */}
				<g opacity={p(t, 0.4, 1)}>
					<line x1={300} x2={mix(300, 1620, draw)} y1={860} y2={860} stroke={TURQ} strokeWidth={4} strokeLinecap="round" />
					{Array.from({length: 16}, (_, k) => {
						const x = 300 + (k * 1320) / 15;
						return x <= mix(300, 1620, draw) + 1 ? <line key={k} x1={x} x2={x} y1={860} y2={k % 5 === 0 ? 830 : 845} stroke={TURQ} strokeWidth={2} /> : null;
					})}
					<Txt x={300} y={920} o={1} size={34} display color="#9fc3dc">
						1872
					</Txt>
					<Txt x={mix(300, 1620, draw)} y={815} o={p(t, 2.0, 2.4)} size={44} display>
						{year}
					</Txt>
				</g>
				{/* поисковый луч скользит по каталогу */}
				<g opacity={sweep > 0 && sweep < 1 ? 1 : 0}>
					<path d={`M${beamX - 40},1080 L${beamX - 260},100 L${beamX + 260},100 L${beamX + 40},1080 Z`} fill="#dff6ff" opacity={0.06} />
				</g>
			</svg>
		</AbsoluteFill>
	);
};

// ─── Сцена 2 — органы чувств: глаз ловит фотоны, боковая линия — колебания (0–18) ──
const FX = 860;
const FY = 560;
const FS = 1.4;
const EYE = {x: FX + 220 * FS, y: FY - 30 * FS};
export const SceneSenses: React.FC<P> = ({tz}) => {
	// 0–2: общий план рыбы и наезд на глаз; дальше прежняя шкала со сдвигом на 2 с
	const raw = useT(tz);
	const t = raw - 2;
	const zin = p(raw, 0.2, 2, ease.inOutCubic);
	const zoomOut = p(t, 5, 7.2, ease.inOutCubic);
	const z = mix(1.02, mix(1.9 + 0.12 * p(t, 0, 5), 1, zoomOut), zin) * (1 + 0.04 * p(t, 7, 16));
	// фотоны: по одному летят в глаз
	const photons = Array.from({length: 6}, (_, k) => {
		const t0 = 0.6 + k * 0.7;
		const pr = p(t, t0, t0 + 0.75, ease.inQuad);
		const ang = -0.9 + rand(k + 200) * 1.4;
		const d = 760 * (1 - pr);
		return {x: EYE.x + Math.cos(ang) * d, y: EYE.y + Math.sin(ang) * d, live: t > t0 && pr < 1, hit: Math.max(0, 1 - Math.abs(t - (t0 + 0.75)) / 0.25)};
	});
	const flash = Math.max(...photons.map((ph) => ph.hit));
	// колебания воды от маленьких рачков → по невромастам бежит отклик
	const sources = [
		{x: 640, y: 860, t0: 7.6},
		{x: 1380, y: 240, t0: 9.4},
	];
	const line = (i: number) => {
		const lx = FX + (150 - i * 25) * FS;
		const ly = FY + (-8 + 0.00018 * (150 - i * 25) ** 2) * FS;
		let v = 0;
		for (const s of sources) {
			const r = (t - s.t0) * 420;
			if (r <= 0) continue;
			const dist = Math.hypot(lx - s.x, ly - s.y);
			const dd = r - dist;
			if (dd > 0 && dd < 260) v = Math.max(v, 1 - dd / 260);
		}
		return v * (1 - p(t, 11.5, 12.5));
	};
	const calm = p(t, 11.2, 14, ease.inOutSine);
	const swimIn = mix(-900, 0, p(raw, 0, 1.6, ease.outCubic));
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: 'radial-gradient(ellipse at 55% 45%, #0b2a44 0%, #04162a 55%, #01060d 100%)'}}>
			<Snow t={t} o={0.35} />
			<svg
				width={1920}
				height={1080}
				style={{position: 'absolute', inset: 0, transform: `scale(${z})`, transformOrigin: `${mix(EYE.x, 960, zoomOut)}px ${mix(EYE.y, 540, zoomOut)}px`}}
			>
				{/* колебания от рачков */}
				{sources.map((s, k) => {
					const age = t - s.t0;
					return (
						<g key={k} opacity={age > -1.5 && age < 3.2 ? 1 : 0}>
							<g transform={`translate(${s.x + wave(t, 0.4, 6)} ${s.y}) rotate(${k ? 160 : -20})`}>
								<path d="M0,0 C10,-14 34,-14 44,-4 C34,2 20,6 0,0 Z M44,-4 l26,-10 M44,-4 l26,4" fill="#ffb19d" stroke="#ffb19d" strokeWidth={2} opacity={0.85} />
							</g>
							{[0, 0.35, 0.7].map((d) => {
								const r = (age - d) * 420;
								return r > 0 ? <circle key={d} cx={s.x} cy={s.y} r={r} fill="none" stroke={TURQ} strokeWidth={3} opacity={Math.max(0, 0.55 - r / 1500)} /> : null;
							})}
						</g>
					);
				})}
				<g transform={`translate(${FX + swimIn + wave(t, 6, 10)} ${FY + wave(t, 4.2, 8)}) scale(${FS})`}>
					<Fish t={t} eye={flash} line={line} />
				</g>
				{/* фотоны */}
				{photons.map((ph, k) =>
					ph.live ? (
						<g key={k}>
							<circle cx={ph.x} cy={ph.y} r={12} fill="#fff7c2" opacity={0.25} />
							<circle cx={ph.x} cy={ph.y} r={5} fill="#fffbe6" />
						</g>
					) : null,
				)}
				{/* «тишина»: почти ровная линия звука внизу */}
				<g opacity={calm}>
					<path
						d={Array.from({length: 97}, (_, k) => `${k ? 'L' : 'M'}${360 + k * 12},${960 + 3 * Math.sin(k * 0.9 + t * 3) * Math.sin(k * 0.13)}`).join(' ')}
						fill="none"
						stroke={TURQ}
						strokeWidth={3}
						style={{clipPath: `inset(0 ${(1 - calm) * 100}% 0 0)`}}
					/>
				</g>
			</svg>
		</AbsoluteFill>
	);
};

// ─── Сцена 3 — аппарат: винты, прожекторы, звук на километры (0–20) ─
export const SceneSub: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const descend = p(t, 0, 4, ease.outCubic);
	const lights = p(t, 7, 7.6, ease.outExpo) * (1 - 0.08 * Math.abs(Math.sin(t * 11)) * p(t, 7, 9));
	const pull = p(t, 11, 14, ease.inOutCubic);
	const subScale = mix(1.35, 0.06, pull);
	const subY = mix(-500, 470, descend) + wave(t, 3, 6);
	const cy = mix(subY, 540, pull);
	const noise = p(t, 3.5, 4.5);
	const KM = 150; // 1 км = 150 px на дальнем плане
	// «ослепительный ревущий танк»: наезд на прожекторы, дрожь и вспышка перед отъездом
	const tank = p(t, 9.3, 10.8, ease.inOutCubic) * (1 - pull);
	const shake = tank * 6 * Math.sin(t * 37);
	const glare = 0.45 * p(t, 9.5, 10.6) * (1 - p(t, 10.8, 11.6));
	const ringPeriod = 1.6;
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: 'radial-gradient(ellipse at 50% 40%, #082238 0%, #031220 55%, #010409 100%)'}}>
			{/* засветка воды от прожекторов */}
			<AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 75%, rgba(220,246,255,0.32) 0%, rgba(220,246,255,0) 60%)', opacity: lights * (1 - pull)}} />
			<Snow t={t} o={0.35 + 0.4 * lights * (1 - pull)} />
			<svg
				width={1920}
				height={1080}
				style={{position: 'absolute', inset: 0, transform: `translate(${shake}px, ${shake * 0.6}px) scale(${(1.02 + 0.04 * p(t, 0, 20)) * (1 + 0.45 * tank)})`, transformOrigin: '960px 640px'}}
			>
				<SubDefs />
				{/* звуковые волны от винтов */}
				{Array.from({length: 5}, (_, k) => {
					const ph = ((t - 3.5) / ringPeriod + k / 5) % 1;
					if (t < 3.5 + (k / 5) * ringPeriod * 0) return null;
					const rMax = mix(1100, 3.4 * KM, pull);
					const r = 60 * mix(1, 0.1, pull) + ph * rMax;
					return <circle key={k} cx={960} cy={cy + 30 * subScale} r={r} fill="none" stroke={CORAL} strokeWidth={mix(5, 3, pull) * (1 - ph)} opacity={noise * 0.7 * (1 - ph)} />;
				})}
				<g transform={`translate(960 ${cy}) scale(${subScale})`}>
					<Sub t={t} lights={lights} spin={1} bubbles={p(t, 2, 3.5)} />
				</g>
				{/* дальний план: аппарат — яркая точка, звук расходится на километры */}
				<g opacity={pull}>
					<circle cx={960} cy={540} r={10} fill="#ffffff" />
					<circle cx={960} cy={540} r={40} fill="url(#glare-g)" />
					{[1, 2, 3].map((km) => {
						const a = p(t, 13.5 + km * 1.2, 14.3 + km * 1.2);
						return (
							<g key={km} opacity={a}>
								<circle cx={960} cy={540} r={km * KM} fill="none" stroke={TURQ} strokeWidth={2} strokeDasharray="10 10" opacity={0.7} />
								<Txt x={960 + km * KM * 0.7071 + 14} y={540 - km * KM * 0.7071 - 10} o={1} size={32} anchor="start" color={TURQ} display>
									{`${km} км`}
								</Txt>
							</g>
						);
					})}
				</g>
			</svg>
			<AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 60%, rgba(255,255,255,0.95) 0%, rgba(220,246,255,0.4) 35%, rgba(220,246,255,0) 70%)', opacity: glare}} />
		</AbsoluteFill>
	);
};

// ─── Сцена 4 — животные уходят от ревущего аппарата (0–16) ──────────
type Critter = {x: number; y: number; kind: 'fish' | 'squid' | 'jelly'; s: number};
const CRITTERS: Critter[] = Array.from({length: 18}, (_, i) => {
	const ang = rand(i + 1200) * Math.PI * 2;
	const d = 260 + rand(i + 1210) * 520;
	return {x: 960 + Math.cos(ang) * d * 1.5, y: 600 + Math.sin(ang) * d * 0.75, kind: i % 5 === 0 ? 'squid' : i % 3 === 0 ? 'jelly' : 'fish', s: 0.13 + rand(i + 1220) * 0.1};
});
export const SceneFlee: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const fall = p(t, 0.5, 10, ease.inOutSine);
	const sx = 960;
	const sy = mix(-80, 420, fall);
	const pr = (t - 1) * 160; // фронт звука
	const giantIn = p(t, 7, 9, ease.inOutSine);
	const giantOut = p(t, 11.6, 14.2, ease.inOutSine);
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: 'radial-gradient(ellipse at 50% 50%, #072036 0%, #03111f 55%, #010307 100%)'}}>
			<Snow t={t} o={0.35} seed={1500} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, transform: `scale(${1.03 + 0.05 * p(t, 0, 16)})`}}>
				<SubDefs />
				{/* обитатели: спокойно дрейфуют, пока до них не дойдёт шум, потом уходят прочь и тают */}
				{CRITTERS.map((c, i) => {
					const dist = Math.hypot(c.x - sx, c.y - sy);
					const reach = pr > dist ? (pr - dist) / 160 : 0; // секунд с момента, как услышал
					const go = p(reach, 0.2, 3.6, ease.inCubic);
					const ang = Math.atan2(c.y - sy, c.x - sx);
					const x = c.x + Math.cos(ang) * 520 * go + wave(t, 5 + rand(i) * 3, 12, rand(i + 5));
					const y = c.y + Math.sin(ang) * 520 * go + wave(t, 4 + rand(i + 2) * 3, 8, rand(i + 9));
					const facing = Math.cos(ang) >= 0 ? 1 : -1;
					const o = (0.8 - 0.8 * p(reach, 1, 3.6)) * p(t, 0, 0.8);
					return (
						<g key={i} opacity={o} transform={`translate(${x} ${y}) scale(${c.s * facing * (c.kind === 'fish' ? 1 : -1)} ${c.s})`}>
							{c.kind === 'fish' ? (
								<Fish t={t * (1 + 2 * go)} color="#3f6f8c" />
							) : c.kind === 'squid' ? (
								<g transform="translate(-500 0) scale(0.8)">
									<Squid t={t} color="#b0634f" />
								</g>
							) : (
								<g transform="scale(3)">
									<CardIcon kind="jelly" t={t} />
								</g>
							)}
						</g>
					);
				})}
				{/* фронт шума */}
				{[0, 0.5, 1].map((d) => {
					const r = pr - d * 160;
					return r > 0 && r < 1500 ? <circle key={d} cx={sx} cy={sy} r={r} fill="none" stroke={CORAL} strokeWidth={3} opacity={0.5 * (1 - r / 1500)} /> : null;
				})}
				{/* гигант на краю света: появляется на «гигантов», растворяется во тьме */}
				<g opacity={0.8 * giantIn * (1 - giantOut)} transform={`translate(${mix(560, 260, p(t, 7, 15.5, ease.inOutSine))} ${760 + wave(t, 5, 12)}) scale(0.5)`}>
					<Squid t={t} color="#3d6a86" />
				</g>
				{/* аппарат с прожекторами */}
				<g transform={`translate(${sx} ${sy}) rotate(${wave(t, 5, 9) * p(t, 8, 10)}) scale(0.32)`}>
					<Sub t={t} lights={1} spin={1} bubbles={1} />
				</g>
			</svg>
		</AbsoluteFill>
	);
};
