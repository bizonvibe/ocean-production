import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {ease, mix, p, rand, wave, type TimeMap} from '../../../svg/motion';
import {fonts} from '../../../theme';
import {SpermWhale} from '../ch02/scenes';

/**
 * Глава 11 «Бесшумное оружие — анатомия глубоководной угрозы» (сценарий «Тайны глубоководных гигантов»).
 * Раскадровки в ocean-animations нет — сцены нарисованы здесь в стиле глав 1–8
 * (глубокий синий, бирюзовые линии, коралловые акценты, «морской снег»).
 * Время — собственная шкала сцены в секундах (растягивается по якорям озвучки).
 * Текст в кадре — только цифры и единицы.
 */
type P = {tz: TimeMap};

const TURQ = '#46e0d4';
const CORAL = '#ff7a5c';
const GLASS = '#bfefff';
const HORN = '#5a3a2a';
const FLESH = '#c96a58';
const YELLOW = '#f2b632';
const BG = 'radial-gradient(ellipse at 50% 40%, #0a2a47 0%, #04162a 55%, #010409 95%)';

const useT = (tz: TimeMap) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	return tz(f / fps);
};

const Snow: React.FC<{t: number; n?: number; o?: number; seed?: number}> = ({t, n = 90, o = 0.45, seed = 1100}) => (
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

// ─── Общие объекты ───────────────────────────────────────────────

/** Присоска гигантского кальмара: кольцо с зубцами, вид сверху; r — радиус. */
const Sucker: React.FC<{r: number; draw?: number; teeth?: number}> = ({r, draw = 1, teeth = 1}) => (
	<g>
		<circle r={r * 1.18} fill="#e9c9b4" opacity={0.9 * draw} />
		<circle r={r} fill="none" stroke={HORN} strokeWidth={r * 0.16} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
		{Array.from({length: 18}, (_, i) => {
			const a = (i / 18) * Math.PI * 2;
			const k = p(teeth, i / 22, i / 22 + 0.2);
			return (
				<path
					key={i}
					d={`M${Math.cos(a - 0.12) * r},${Math.sin(a - 0.12) * r} L${Math.cos(a) * r * (1 - 0.32 * k)},${Math.sin(a) * r * (1 - 0.32 * k)} L${Math.cos(a + 0.12) * r},${Math.sin(a + 0.12) * r} Z`}
					fill={HORN}
				/>
			);
		})}
		<circle r={r * 0.55} fill="#3a1f18" opacity={0.85 * draw} />
	</g>
);

/** Роговой крюк-коготь, основание в (0,0), острие вверх-вправо; s — высота в px. */
const Hook: React.FC<{s: number; grow?: number}> = ({s, grow = 1}) => (
	<g transform={`scale(${s / 100})`}>
		<ellipse cx={0} cy={4} rx={34} ry={12} fill="#e9c9b4" opacity={grow} />
		<g transform={`scale(${0.2 + 0.8 * grow})`} opacity={p(grow, 0, 0.3)}>
			<path d="M-22,0 C-26,-50 -10,-92 30,-104 C60,-112 78,-98 84,-82 C64,-92 40,-84 26,-64 C14,-44 14,-20 18,0 Z" fill={HORN} stroke="#2a160e" strokeWidth={3} />
			<path d="M-8,-10 C-10,-48 4,-80 34,-92" stroke="#c99a7a" strokeWidth={4} fill="none" opacity={0.6} />
		</g>
	</g>
);

/** Школьный автобус 12 м; w — длина в px, стоит на y=0. */
const Bus: React.FC<{w: number; t: number}> = ({w, t}) => {
	const h = w * (3.2 / 12);
	const r = w * 0.045;
	return (
		<g>
			<rect x={0} y={-h} width={w} height={h - r} rx={6} fill={YELLOW} />
			{Array.from({length: 8}, (_, i) => (
				<rect key={i} x={w * 0.08 + i * w * 0.105} y={-h * 0.85} width={w * 0.08} height={h * 0.3} rx={2} fill="#2b3e50" />
			))}
			{[0.18, 0.8].map((x) => (
				<g key={x} transform={`translate(${w * x} ${-r}) rotate(${t * 60})`}>
					<circle r={r} fill="#1c2a36" />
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

/** Рыбка, нос вправо, длина ≈ 160 px; stiff 0…1 — паралич (хвост замирает, цвет тускнеет). */
const Fish: React.FC<{t: number; stiff?: number; color?: string}> = ({t, stiff = 0, color = '#9fd0e8'}) => {
	const tail = wave(t, 0.5, 14) * (1 - stiff);
	return (
		<g opacity={1 - 0.35 * stiff}>
			<path d={`M-80,0 L-120,${-30 + tail} L-112,0 L-120,${30 + tail} Z`} fill={color} />
			<path d="M-90,0 C-60,-38 20,-44 70,-16 C84,-8 84,8 70,16 C20,44 -60,38 -90,0 Z" fill={color} />
			<path d="M-20,-34 C0,-56 20,-50 30,-34 Z" fill={color} opacity={0.8} />
			<circle cx={50} cy={-6} r={7} fill="#0d1a24" />
			<circle cx={52} cy={-8} r={2.4} fill="#ffffff" opacity={1 - stiff} />
		</g>
	);
};

/**
 * Сифонофора вдоль горизонтали: стебель с плавательными колоколами и завесой щупалец.
 * x0..x1 — стебель на высоте y; tent — длина щупалец (px); lit 0…1 — «батареи» стрекательных клеток
 * загораются волной слева направо; o — общая видимость.
 */
const SiphCurtain: React.FC<{t: number; x0: number; x1: number; y: number; tent: number; lit?: number; o?: number; n?: number; seed?: number}> = ({
	t,
	x0,
	x1,
	y,
	tent,
	lit = 0,
	o = 1,
	n = 34,
	seed = 0,
}) => (
	<g opacity={o}>
		<path d={`M${x0},${y} ${Array.from({length: 30}, (_, i) => `L${mix(x0, x1, i / 29)},${y + wave(t + i * 0.2, 6, 6)}`).join(' ')}`} stroke={GLASS} strokeWidth={3} fill="none" opacity={0.8} />
		{/* плавательные колокола в начале колонии */}
		{Array.from({length: 4}, (_, i) => (
			<ellipse key={i} cx={x0 - 20 - i * 34} cy={y + wave(t, 2, 3, i * 0.2)} rx={22} ry={16} fill={GLASS} fillOpacity={0.12} stroke={GLASS} strokeWidth={2} opacity={0.7} />
		))}
		{Array.from({length: n}, (_, i) => {
			const x = mix(x0, x1, (i + 0.5) / n);
			const yy = y + wave(t + i * 0.2 * (30 / n), 6, 6);
			const len = tent * (0.65 + 0.5 * rand(i + seed));
			const sway = wave(t, 3 + rand(i + seed + 3) * 2, 18, rand(i + seed + 5));
			const pts: Pt[] = Array.from({length: 9}, (_, k) => {
				const s = k / 8;
				return [x + sway * s * s + 6 * Math.sin(t * 1.2 + s * 4 + i), yy + len * s];
			});
			const on = p(lit, (i / n) * 0.8, (i / n) * 0.8 + 0.2);
			return (
				<g key={i}>
					<path d={pathOf(pts)} stroke={GLASS} strokeWidth={1.4} fill="none" opacity={0.45} />
					{pts.slice(2).map(([px, py], k) =>
						k % 2 === 0 ? <circle key={k} cx={px} cy={py} r={2.6 + 1.6 * on} fill={on > 0.1 ? CORAL : GLASS} opacity={0.35 + 0.6 * on * (0.75 + 0.25 * Math.sin(t * 5 + i + k))} /> : null,
					)}
					{/* желудочный полип у стебля */}
					{i % 4 === 1 ? <path d={`M${x - 9},${yy + 4} C${x - 12},${yy + 30} ${x + 12},${yy + 30} ${x + 9},${yy + 4} Z`} fill={CORAL} opacity={0.55} /> : null}
				</g>
			);
		})}
	</g>
);

// ─── Сцена 1 — присоска с зубцами против когтя, булава с поворотными крючьями (0–22) ───
export const SceneHooks: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	// фаза A: сравнение (0–7)
	const suck = p(t, 0.2, 2.4, ease.outCubic);
	const claw = p(t, 3.2, 5.2, ease.outBack(1.2));
	const outA = p(t, 6.4, 7.4, ease.inOutCubic);
	// фаза B: булава щупальца, два ряда крючьев (7–11)
	const club = p(t, 6.8, 8.4, ease.outCubic);
	const zoomIn = p(t, 10.4, 12, ease.inOutCubic);
	// фаза C: один крючок проворачивается на полный оборот (11–16)
	const spin = p(t, 12.2, 15.2, ease.inOutSine);
	const arc = p(t, 12.2, 15.2, ease.inOutSine);
	// фаза D: добыча бьётся, крючок следует за ней (16–22)
	const prey = p(t, 15.6, 16.8, ease.outCubic);
	const tug = t > 16.8 ? Math.sin((t - 16.8) * 2.4) * Math.min(1, (t - 16.8) / 0.8) : 0;
	const camZ = mix(1, 2.6, zoomIn);
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: BG}}>
			<Snow t={t} n={80} o={0.35} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
				{/* Фаза A: слева присоска гигантского кальмара, справа рука колоссального с крючьями */}
				<g opacity={1 - outA} transform={`translate(0 ${wave(t, 6, 6)}) scale(${1 + 0.03 * p(t, 0, 7)})`} style={{transformOrigin: '960px 540px'}}>
					<g transform={`translate(560 540) rotate(${t * 4})`} opacity={suck}>
						<Sucker r={170} draw={suck} teeth={p(t, 1, 3)} />
					</g>
					<line x1={960} y1={260} x2={960} y2={820} stroke="#3b6a86" strokeWidth={2} strokeDasharray="10 12" opacity={p(t, 2.6, 3.2)} />
					<g opacity={p(t, 3, 3.6)}>
						{/* рука колоссального: мясистая полоса с двумя рядами крючьев */}
						<path d={`M1140,${760 + wave(t, 4, 6)} C1300,${700 + wave(t, 4, 8, 0.2)} 1520,${640} 1800,${560 + wave(t, 4, 10, 0.4)} L1820,${640 + wave(t, 4, 10, 0.4)} C1540,${740} 1320,${800} 1150,${850 + wave(t, 4, 6)} Z`} fill={FLESH} opacity={0.9} />
						{Array.from({length: 6}, (_, i) => {
							const u = (i + 0.5) / 6;
							const x = mix(1180, 1760, u);
							const y = mix(770, 580, u) + wave(t, 4, 7, 0.1 + u * 0.3);
							return (
								<g key={i} transform={`translate(${x} ${y}) rotate(${-14 + wave(t, 3, 4, i * 0.2)})`}>
									<Hook s={mix(170, 115, u)} grow={p(claw, i * 0.1, i * 0.1 + 0.5)} />
								</g>
							);
						})}
					</g>
				</g>

				{/* Фазы B–D: булава ловчего щупальца */}
				<g opacity={club} style={{transformOrigin: '1060px 560px', transform: `scale(${camZ * mix(0.92, 1, club)}) translate(${mix(0, -40, zoomIn)}px, ${mix(0, 40, zoomIn)}px)`}}>
					{/* тело булавы */}
					<path
						d={`M120,${600 + wave(t, 5, 10)} C400,${520 + wave(t, 5, 8, 0.2)} 900,${490} 1300,${500 + wave(t, 5, 6, 0.3)} C1560,${506} 1760,${540} 1860,${580} C1760,${640} 1560,${680} 1300,${690} C900,${700} 400,${700} 120,${720 + wave(t, 5, 10)} Z`}
						fill={FLESH}
					/>
					{/* мелкие присоски по краям */}
					{Array.from({length: 18}, (_, i) => {
						const x = mix(180, 1780, i / 17);
						return (
							<g key={i}>
								<circle cx={x} cy={mix(590, 560, i / 17) + 100 * (1 - Math.abs(i / 17 - 0.5)) * 0} r={9} fill="#e9c9b4" stroke={HORN} strokeWidth={2} opacity={0.8} />
								<circle cx={x + 20} cy={mix(690, 640, i / 17)} r={8} fill="#e9c9b4" stroke={HORN} strokeWidth={2} opacity={0.8} />
							</g>
						);
					})}
					{/* два ряда поворотных крючьев посередине булавы */}
					{Array.from({length: 22}, (_, i) => {
						const row = i % 2;
						const k = Math.floor(i / 2);
						const x = 560 + k * 64 + row * 32;
						const y = 600 + (row ? 40 : -10);
						const isHero = i === 11;
						const g = p(t, 7.6 + k * 0.18, 8.4 + k * 0.18, ease.outBack(1.4));
						const rot = isHero ? spin * 360 + tug * 28 * prey : wave(t, 3.5, 6, k * 0.13);
						const dim = isHero ? 1 : 1 - 0.55 * zoomIn;
						return (
							<g key={i} transform={`translate(${x} ${y}) rotate(${rot})`} opacity={dim}>
								<Hook s={44} grow={g} />
							</g>
						);
					})}
					{/* круговая стрелка полного оборота вокруг выбранного крючка */}
					<g transform={`translate(${560 + 5 * 64 + 32} 640)`} opacity={p(t, 12, 12.5) * (1 - p(t, 15.6, 16.2))}>
						<circle r={34} fill="none" stroke={TURQ} strokeWidth={3} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - arc} />
						<g transform={`rotate(${arc * 360 - 90}) translate(34 0)`}>
							<path d="M-6,-6 L0,4 L6,-6" fill="none" stroke={TURQ} strokeWidth={3} strokeLinejoin="round" />
						</g>
						<Txt x={46} y={8} o={p(t, 14.6, 15.2)} size={20} color={TURQ} anchor="start">
							360°
						</Txt>
					</g>
					{/* добыча: кусок рыбьего тела, зацепленный крючком, дёргается */}
					<g opacity={prey} transform={`translate(${560 + 5 * 64 + 32 + 60 + tug * 30} ${640 - 50 + mix(-60, 0, prey) + tug * 8}) rotate(${tug * 14})`}>
						<g transform="scale(0.55) rotate(-20)">
							<Fish t={t * 2} color="#a9c6d6" />
						</g>
					</g>
				</g>
			</svg>
		</AbsoluteFill>
	);
};

// ─── Сцена 2 — следы крючьев на коже кашалота (0–7) ───
export const SceneScars: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const whale = p(t, 0, 1.4, ease.outCubic);
	const zoom = p(t, 0, 7, ease.inOutSine);
	const marks: {x: number; y: number; a: number; s: number}[] = Array.from({length: 11}, (_, i) => ({
		x: 90 + rand(i + 501) * 300,
		y: -90 + rand(i + 502) * 170,
		a: (rand(i + 503) - 0.5) * 120,
		s: 0.6 + rand(i + 504) * 0.7,
	}));
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: BG}}>
			<Snow t={t} n={70} o={0.3} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
				<g transform={`translate(${mix(420, 200, zoom) + mix(-200, 0, whale)} ${560 + wave(t, 6, 10)}) scale(${mix(1.5, 2.1, zoom)})`} opacity={whale}>
					<SpermWhale t={t} color="#5d6f7d" />
					{marks.map((m, i) => {
						const d = p(t, 1.6 + i * 0.3, 2.3 + i * 0.3, ease.outCubic);
						return (
							<g key={i} transform={`translate(${m.x} ${m.y}) rotate(${m.a}) scale(${m.s})`}>
								{/* царапина от крючка: дуга + разрыв */}
								<path d="M-26,8 C-10,-14 14,-16 30,-2" stroke="#e8d2c6" strokeWidth={4} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - d} />
								<path d="M-20,14 C-6,-4 12,-6 24,4" stroke={CORAL} strokeWidth={2} fill="none" opacity={0.6 * d} />
							</g>
						);
					})}
					{/* круглые следы присосок */}
					{Array.from({length: 6}, (_, i) => (
						<circle key={i} cx={130 + i * 46} cy={60 + wave(i, 4, 12)} r={12} fill="none" stroke="#e8d2c6" strokeWidth={2.5} opacity={0.7 * p(t, 4.6 + i * 0.15, 5.2 + i * 0.15)} />
					))}
				</g>
			</svg>
		</AbsoluteFill>
	);
};

// ─── Сцена 3 — невидимая сеть: не километр, а десятки метров (0–16) ───
const PX = 34; // px на метр в сравнении
export const SceneNet: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const appear = p(t, 0, 1.6, ease.outCubic);
	const lit = p(t, 1.4, 4.4, ease.inOutSine);
	const toScale = p(t, 4.6, 6.4, ease.inOutCubic); // переход к схеме масштаба
	const km = p(t, 6.2, 8.2, ease.inOutCubic); // линия «1000 м» уходит за кадр
	const cross = p(t, 8.6, 9.4, ease.outCubic);
	const kmOut = p(t, 9.8, 10.6);
	const real = p(t, 10.2, 11.6, ease.outCubic);
	const bus = p(t, 12, 13.2, ease.outCubic);
	const man = p(t, 13.6, 14.4, ease.outCubic);
	const L = 40 * PX; // ≈40 м — длина крупнейших сифонофор (Praya dubia, 40–50 м)
	const X0 = 260;
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: BG}}>
			<Snow t={t} n={80} o={0.35} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
				{/* крупный план: завеса щупалец с «батареями» стрекательных клеток */}
				<g opacity={appear * (1 - toScale)} style={{transformOrigin: '960px 300px', transform: `scale(${mix(1.05, 0.8, toScale) + 0.03 * p(t, 0, 5)})`}}>
					<SiphCurtain t={t} x0={220} x1={1800} y={200} tent={680} lit={lit} n={30} />
				</g>
				{/* схема масштаба: та же колония издалека */}
				<g opacity={toScale}>
					<SiphCurtain t={t} x0={X0} x1={X0 + L * mix(0.4, 1, real)} y={420} tent={70} lit={0.6} n={44} seed={40} o={mix(0.6, 1, real)} />
					{/* «километр» — уходит далеко за правый край кадра */}
					<g opacity={1 - kmOut}>
						<path d={`M${X0},340 H${X0 + mix(0, 1000 * PX, km)}`} stroke="#9fb8c8" strokeWidth={4} strokeDasharray="18 12" />
						<path d={`M${X0},322 v36`} stroke="#9fb8c8" strokeWidth={4} />
						<Txt x={1500} y={312} o={p(t, 7.2, 7.8)} size={60} color="#9fb8c8">
							1000 м
						</Txt>
						<g opacity={cross} transform="translate(1500 290)">
							<path d={`M-170,${-50} L${-170 + 340 * cross},${-50 + 90 * cross}`} stroke={CORAL} strokeWidth={9} strokeLinecap="round" />
							<path d={`M170,${-50} L${170 - 340 * cross},${-50 + 90 * cross}`} stroke={CORAL} strokeWidth={9} strokeLinecap="round" />
						</g>
					</g>
					{/* реальная длина ≈40 м */}
					<g opacity={real}>
						<path d={`M${X0},330 v-18 H${X0 + L} v18`} fill="none" stroke={TURQ} strokeWidth={4} />
						<Txt x={X0 + L / 2} y={292} o={1} size={64} color={TURQ}>
							≈40 м
						</Txt>
					</g>
					{/* дно сравнения */}
					<line x1={120} x2={1800} y1={820} y2={820} stroke="#2a5674" strokeWidth={2} opacity={bus} />
					{/* школьный автобус 12 м — в честном масштабе */}
					<g opacity={bus} transform={`translate(${X0 + mix(-120, 0, bus)} 820)`}>
						<Bus w={12 * PX} t={t} />
					</g>
					<g opacity={p(t, 12.8, 13.4)}>
						<path d={`M${X0},850 v14 H${X0 + 12 * PX} v-14`} fill="none" stroke={YELLOW} strokeWidth={3} />
						<Txt x={X0 + 6 * PX} y={910} o={1} size={44} color={YELLOW}>
							12 м
						</Txt>
					</g>
					{/* ещё два автобуса пунктиром: колония длиннее трёх автобусов */}
					{[1, 2].map((k) => (
						<rect key={k} x={X0 + k * 12 * PX} y={820 - 12 * PX * (3.2 / 12)} width={12 * PX} height={12 * PX * (3.2 / 12)} rx={6} fill="none" stroke={YELLOW} strokeWidth={3} strokeDasharray="12 10" opacity={0.7 * p(t, 13.2 + k * 0.4, 13.8 + k * 0.4)} />
					))}
					{/* человек 1,8 м */}
					<g opacity={man} transform={`translate(${X0 + 36 * PX + 60} 820)`}>
						<Human h={1.8 * PX} />
					</g>
				</g>
			</svg>
		</AbsoluteFill>
	);
};

// ─── Сцена 4 — выстрел стрекательной клетки (0–15) ───
export const SceneShot: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const cap = p(t, 0, 1.6, ease.outCubic);
	const press = p(t, 1.4, 4.2, ease.inOutCubic); // давление растёт
	const touch = p(t, 4.2, 5, ease.inOutSine); // частица касается волоска
	const fire = p(t, 5.2, 5.6, ease.outExpo); // выстрел
	const flash = p(t, 5.2, 5.3) * (1 - p(t, 5.3, 6.2));
	const gOut = p(t, 9.6, 10.4);
	const venom = p(t, 10.6, 14);
	const cam = p(t, 9.4, 11.2, ease.inOutCubic); // наезд на место прокола
	// нить: от крышечки вправо, длина до 1250 px; спираль внутри капсулы исчезает по мере выворачивания
	const thread: Pt[] = Array.from({length: 60}, (_, i) => {
		const s = i / 59;
		return [700 + s * 1250 * fire, 540 + Math.sin(s * 22 + t * 2) * 6 * (1 - s)];
	});
	const shake = flash * 6 * Math.sin(t * 90);
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: BG}}>
			<Snow t={t} n={70} o={0.3} />
			<AbsoluteFill style={{background: `rgba(255,240,220,${0.35 * flash})`}} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, transformOrigin: '1500px 540px', transform: `scale(${mix(1, 1.9, cam)}) translate(${shake}px, 0)`}}>
				{/* ткань щупальца */}
				<rect x={0} y={760} width={1920} height={400} fill="#0e3550" opacity={0.6 * cap} />
				{/* капсула */}
				<g opacity={cap} transform={`translate(0 ${wave(t, 5, 4)})`}>
					<path d="M260,540 C260,400 420,360 560,380 C660,396 700,470 700,540 C700,610 660,684 560,700 C420,720 260,680 260,540 Z" fill={GLASS} fillOpacity={0.1 + 0.12 * press} stroke={GLASS} strokeWidth={4} />
					{/* свёрнутая нить внутри */}
					<g opacity={1 - fire}>
						{Array.from({length: 9}, (_, i) => (
							<ellipse key={i} cx={360 + i * 30} cy={540} rx={14} ry={mix(70, 60, press) - Math.abs(i - 4) * 6} fill="none" stroke={TURQ} strokeWidth={3} opacity={0.8} />
						))}
					</g>
					{/* яд внутри капсулы */}
					<ellipse cx={460} cy={540} rx={mix(150, 170, press)} ry={mix(110, 125, press)} fill={CORAL} opacity={0.14 * (1 - fire * 0.7)} />
					{/* крышечка: откидывается при выстреле */}
					<g transform={`translate(700 500) rotate(${-110 * fire})`}>
						<path d="M0,0 C18,10 18,70 0,80" stroke={GLASS} strokeWidth={6} fill="none" />
					</g>
					{/* волосок-спусковой крючок */}
					<path d={`M640,400 q${20 + 10 * touch},-40 ${30 + 20 * touch},-80`} stroke="#d8f6ff" strokeWidth={4} fill="none" />
				</g>
				{/* частица-добыча касается волоска */}
				<g opacity={cap * (1 - p(t, 6, 6.6))} transform={`translate(${mix(900, 690, touch)} ${mix(200, 315, touch)})`}>
					<circle r={16} fill="#9fd0e8" />
				</g>
				{/* манометр давления */}
				<g opacity={press * (1 - gOut)} transform="translate(420 220)">
					<circle r={78} fill="#031424" stroke="#9fd8e6" strokeWidth={4} />
					{Array.from({length: 9}, (_, i) => {
						const a = ((-220 + i * 32.5) * Math.PI) / 180;
						return <line key={i} x1={Math.cos(a) * 60} y1={Math.sin(a) * 60} x2={Math.cos(a) * 70} y2={Math.sin(a) * 70} stroke="#9fd8e6" strokeWidth={3} />;
					})}
					<g transform={`rotate(${-220 + 260 * press + wave(t, 0.4, 2) * press})`}>
						<line x1={0} y1={0} x2={58} y2={0} stroke={CORAL} strokeWidth={5} strokeLinecap="round" />
					</g>
					<circle r={8} fill={CORAL} />
					<Txt x={110} y={18} o={p(t, 3.2, 3.8)} size={58} color={CORAL} anchor="start">
						150 атм
					</Txt>
				</g>
				{/* нить-гарпун */}
				<path d={pathOf(thread)} stroke={TURQ} strokeWidth={5} fill="none" strokeLinecap="round" opacity={fire > 0.001 ? 1 : 0} style={{filter: 'drop-shadow(0 0 8px rgba(70,224,212,0.8))'}} />
				{/* шипы у основания нити */}
				{fire > 0.3
					? Array.from({length: 6}, (_, i) => (
							<path key={i} d={`M${760 + i * 22},540 l-14,${i % 2 ? 12 : -12}`} stroke={TURQ} strokeWidth={3} opacity={p(fire, 0.3, 1)} />
						))
					: null}
				{/* время выстрела и ускорение */}
				<g opacity={p(t, 6, 6.6) * (1 - gOut)}>
					<Txt x={1300} y={380} o={1} size={70} color="#e6f7ff">
						&lt; 1 мкс
					</Txt>
				</g>
				<g opacity={p(t, 7.6, 8.3) * (1 - gOut)}>
					<Txt x={1300} y={720} o={1} size={76} color={CORAL}>
						× 5 000 000
					</Txt>
					{/* стрелка ускорения */}
					<path d={`M1060,630 H${mix(1060, 1560, p(t, 7.6, 8.6, ease.outExpo))}`} stroke={CORAL} strokeWidth={6} strokeLinecap="round" />
					<path d={`M${mix(1060, 1560, p(t, 7.6, 8.6, ease.outExpo)) - 20},612 l20,18 l-20,18`} stroke={CORAL} strokeWidth={6} fill="none" strokeLinejoin="round" />
				</g>
				{/* покров добычи, прокол и яд, стекающий по нити */}
				<g opacity={p(t, 9.4, 10.2)}>
					<path d={`M1580,200 C1600,400 1560,700 1600,900 L1920,900 L1920,200 Z`} fill="#6c8ea4" opacity={0.6} />
					<circle cx={1594} cy={540} r={mix(4, 16, venom)} fill={CORAL} opacity={0.5 * venom} />
					{Array.from({length: 7}, (_, i) => {
						const u = ((t * 0.35 + i / 7) % 1);
						return <circle key={i} cx={mix(820, 1700, u)} cy={540 + Math.sin(u * 22) * 3} r={7} fill={CORAL} opacity={venom * (1 - Math.abs(u - 0.5) * 1.4)} />;
					})}
					{/* облачко яда в теле добычи */}
					<circle cx={1700} cy={540} r={mix(0, 110, venom)} fill={CORAL} opacity={0.18 * venom} />
				</g>
			</svg>
		</AbsoluteFill>
	);
};

// ─── Сцена 5 — рыба задевает щупальце, паралич, желудочный полип, маскировка (0–15) ───
export const SceneFish: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const swim = p(t, 0, 3.2, ease.inOutSine);
	const hit = p(t, 3.2, 3.5);
	const sparks = p(t, 3.2, 3.4) * (1 - p(t, 3.6, 4.6));
	const stiff = p(t, 3.6, 5.6, ease.outCubic);
	const pull = p(t, 5.8, 9.2, ease.inOutCubic); // щупальце сокращается и подтягивает рыбу
	const gulp = p(t, 9.2, 11, ease.inOutCubic); // полип раскрывается и обволакивает
	const fade = p(t, 11.4, 14.4, ease.inOutSine); // колония растворяется в темноте
	const cam = p(t, 0, 15, ease.inOutSine);
	const STEM_Y = 240;
	const TX = 1140; // щупальце, которого коснулась рыба
	const tentLen = mix(560, 160, pull);
	const caught = swim >= 1;
	const fishX = caught ? TX - 10 + mix(0, 30, gulp) : mix(-200, TX - 10, swim);
	const fishY = caught ? mix(700, STEM_Y + 70, pull) + mix(0, -10, gulp) : 700 + wave(t, 3, 20) * (1 - swim);
	const tipX = caught ? fishX : TX + wave(t, 4, 14);
	const tipY = caught ? fishY - 20 : STEM_Y + tentLen;
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: BG}}>
			<Snow t={t} n={90} o={0.35} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, transformOrigin: '1140px 500px', transform: `scale(${mix(1.08, 0.92, cam)})`}}>
				<g opacity={1 - 0.82 * fade}>
					{/* колония: стебель и щупальца */}
					<SiphCurtain t={t} x0={300} x1={1820} y={STEM_Y} tent={520} lit={0.15 + 0.6 * sparks} n={22} seed={70} />
					{/* щупальце, которое ловит рыбу */}
					<path d={`M${TX},${STEM_Y} C${TX + 20},${STEM_Y + tentLen * 0.4} ${TX - 20},${STEM_Y + tentLen * 0.7} ${tipX},${tipY}`} stroke={GLASS} strokeWidth={2.4} fill="none" opacity={0.8} />
					{/* желудочный полип, раскрывается и обволакивает добычу */}
					<path
						d={`M${TX - 24},${STEM_Y + 6} C${TX - 40 - 50 * gulp},${STEM_Y + 60 + 30 * gulp} ${TX + 40 + 80 * gulp},${STEM_Y + 70 + 40 * gulp} ${TX + 24},${STEM_Y + 6} Z`}
						fill={CORAL}
						opacity={0.55 + 0.25 * gulp}
					/>
				</g>
				{/* рыба */}
				<g transform={`translate(${fishX} ${fishY}) rotate(${mix(0, -70, pull)}) scale(${mix(1, 0.6, gulp)})`} opacity={(1 - p(t, 10.2, 11.2)) * (1 - 0.8 * fade)}>
					<Fish t={t} stiff={stiff} />
				</g>
				{/* искры выстрелов в месте касания */}
				<g opacity={sparks}>
					{Array.from({length: 14}, (_, i) => {
						const a = rand(i + 900) * Math.PI * 2;
						const r = 30 + 70 * p(t, 3.2, 3.8) * rand(i + 901);
						return <line key={i} x1={TX - 10} y1={700} x2={TX - 10 + Math.cos(a) * r} y2={700 + Math.sin(a) * r} stroke={TURQ} strokeWidth={3} strokeLinecap="round" />;
					})}
				</g>
				{/* после растворения в темноте — лишь редкие отблески */}
				<g opacity={fade}>
					{Array.from({length: 18}, (_, i) => (
						<circle key={i} cx={300 + rand(i + 950) * 1500} cy={STEM_Y + rand(i + 951) * 520} r={2.5} fill={GLASS} opacity={0.4 + 0.4 * Math.sin(t * 3 + i)} />
					))}
				</g>
			</svg>
		</AbsoluteFill>
	);
};
