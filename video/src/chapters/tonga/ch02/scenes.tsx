import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {ease, mix, p, rand, wave, type TimeMap} from '../../../svg/motion';
import {fonts} from '../../../theme';

/**
 * Глава 2 «Физика сокрушительного давления» («Тайны Тонга»). Раскадровки в ocean-animations пока нет —
 * сцены нарисованы здесь в стиле главы 1 (толща воды синяя → чёрная, золотые числа #ffcf6a, Тонга #ff8a6a).
 * Время — собственная шкала сцены, секунды (растягивается по якорям озвучки в ch02.config.tsx).
 * Числа: на 11 км ≈ 1 100 атм ≈ 1,1 т на 1 см²; стаканчик 13,5 см → 6,5 см на 5 000 м (NOAA Ocean Exploration).
 */
type P = {tz: TimeMap};

const GOLD = '#ffcf6a';
const TONGA = '#ff8a6a';
const INK = '#e6f4fb';
const SOFT = '#9fd3f0';

const useT = (tz: TimeMap) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	return tz(f / fps);
};
const num = (n: number) => Math.round(n).toLocaleString('ru-RU').replace(/ /g, ' ');

const Water: React.FC<{depth?: number; children?: React.ReactNode}> = ({depth = 0.5, children}) => (
	<AbsoluteFill
		style={{
			overflow: 'hidden',
			background: `linear-gradient(180deg, ${depth < 0.3 ? '#1f6f9a' : '#0d3d5e'} 0%, #072238 ${mix(55, 30, depth)}%, #01070e 100%)`,
		}}
	>
		{children}
	</AbsoluteFill>
);

const Snow: React.FC<{t: number; n?: number; o?: number; seed?: number}> = ({t, n = 70, o = 0.4, seed = 300}) => (
	<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
		{Array.from({length: n}, (_, i) => {
			const x = (rand(i + seed) * 1920 + wave(t, 7 + rand(i + seed + 7) * 6, 14, rand(i + seed + 3))) % 1920;
			const y = ((((rand(i + seed + 11) * 1080 - t * (8 + rand(i + seed + 5) * 14)) % 1180) + 1180) % 1180) - 50;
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
	<text
		x={x}
		y={y}
		fontFamily={display ? fonts.display : fonts.body}
		fontSize={size}
		fontWeight={800}
		fill={color}
		textAnchor={anchor}
		opacity={o}
		paintOrder="stroke"
		stroke="#000"
		strokeOpacity={0.4}
		strokeWidth={5}
	>
		{children}
	</text>
);

/** Шкала глубины 0–11 км слева: top..bottom по высоте. */
const DepthRuler: React.FC<{x: number; top: number; bottom: number; o: number; marks?: number[]}> = ({x, top, bottom, o, marks = [0, 2, 4, 6, 8, 10]}) => {
	const y = (km: number) => top + ((bottom - top) * km) / 11;
	return (
		<g opacity={o}>
			<line x1={x} y1={top} x2={x} y2={bottom} stroke={SOFT} strokeWidth={2} opacity={0.6} />
			{marks.map((km) => (
				<g key={km}>
					<line x1={x - 10} y1={y(km)} x2={x + 10} y2={y(km)} stroke={SOFT} strokeWidth={2} opacity={0.7} />
					<Txt x={x - 20} y={y(km) + 9} o={0.8} size={24} color={SOFT} anchor="end">
						{km === 0 ? '0' : `${km} км`}
					</Txt>
				</g>
			))}
		</g>
	);
};

// ─── Сцена A — Больше тысячи атмосфер (0–12) ───────────────────────
// 0 спуск по шкале глубины · 3 счётчик атмосфер · 7 квадрат 1 см² и столб воды над ним.
export const ScenePressure: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const dive = ease.inOutSine(p(t, 0.3, 6));
	const top = 120;
	const bottom = 960;
	const y = top + (bottom - top) * dive;
	const atm = 1 + 1099 * dive;
	const sq = p(t, 7, 7.6, ease.outBack(1.5));
	return (
		<Water depth={dive}>
			<Snow t={t} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
				<DepthRuler x={420} top={top} bottom={bottom} o={p(t, 0, 0.6)} marks={[0, 2, 4, 6, 8, 11]} />
				{/* маркер погружения */}
				<g transform={`translate(420 ${y})`} opacity={p(t, 0.2, 0.6)}>
					<circle r={14} fill={GOLD} />
					<circle r={14 + 10 * ((t * 1.2) % 1)} fill="none" stroke={GOLD} strokeWidth={2} opacity={1 - ((t * 1.2) % 1)} />
				</g>
				<line x1={420} y1={top} x2={420} y2={y} stroke={GOLD} strokeWidth={4} opacity={0.8} />
				{/* табло атмосфер */}
				<g opacity={p(t, 2.6, 3.2)}>
					<rect x={1060} y={210} width={600} height={210} rx={18} fill="#05080d" fillOpacity={0.75} stroke={GOLD} strokeWidth={3} />
					<Txt x={1360} y={340} o={1} size={110} color={GOLD} display>
						{num(atm)}
					</Txt>
					<Txt x={1360} y={395} o={0.9} size={32} color={INK}>
						атм
					</Txt>
				</g>
				{/* квадрат 1 см² и столб воды над ним */}
				<g opacity={sq}>
					<rect x={1300 - 3} y={560} width={6} height={340 * p(t, 7.3, 8.6, ease.outCubic)} fill={SOFT} opacity={0.35} />
					{Array.from({length: 6}, (_, i) => {
						const ay = 600 + i * 50 + ((t * 60) % 50);
						return <path key={i} d={`M1300,${ay} l-14,-18 h28 z`} fill={SOFT} opacity={0.6 * p(t, 7.5, 8.2)} />;
					})}
					<rect x={1240} y={900} width={120} height={120} fill="none" stroke={GOLD} strokeWidth={4} transform={`scale(${sq})`} style={{transformOrigin: '1300px 960px'}} />
					<Txt x={1400} y={975} o={p(t, 7.6, 8)} size={36} color={GOLD} anchor="start">
						1 см²
					</Txt>
				</g>
			</svg>
		</Water>
	);
};

/** Силуэт легкового автомобиля (длина ≈ 600 ед.), начало — левое нижнее колесо по земле. */
const Car: React.FC = () => (
	<g>
		<path d="M0,-40 L40,-95 L150,-110 L230,-175 L420,-175 L500,-110 L590,-95 L600,-40 Z" fill="#3a4a58" stroke="#9fb4c4" strokeWidth={3} />
		<path d="M250,-160 L410,-160 L470,-112 L220,-112 Z" fill="#7fa6bf" opacity={0.5} />
		<circle cx={120} cy={-30} r={42} fill="#11161b" stroke="#9fb4c4" strokeWidth={4} />
		<circle cx={480} cy={-30} r={42} fill="#11161b" stroke="#9fb4c4" strokeWidth={4} />
	</g>
);

// ─── Сцена B — Машина на ногте (0–8) ───────────────────────────────
// 0 палец и ноготь · 1.5 квадрат 1 см² · 3 сверху опускается машина · 5.5 «> 1 т на 1 см²».
export const SceneCar: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const drop = p(t, 3, 4.4, ease.inQuad);
	const squash = t > 4.4 ? 1 - 0.04 * Math.exp(-(t - 4.4) * 6) * Math.cos((t - 4.4) * 30) : 1;
	return (
		<Water depth={0.6}>
			<Snow t={t} n={50} o={0.3} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
				{/* палец (вид сверху, кончик) */}
				<g opacity={p(t, 0, 0.8)} transform={`translate(0 ${12 * (1 - squash) * 20})`}>
					<path d="M760,1100 L760,760 C760,620 1160,620 1160,760 L1160,1100 Z" fill="#c99a84" opacity={0.85} />
					<path d="M800,1100 L800,790 C800,690 1120,690 1120,790 L1120,1100" fill="#e2c1b1" opacity={0.35} />
					{/* ноготь */}
					<path d="M840,960 L840,800 C840,720 1080,720 1080,800 L1080,960 C1000,990 920,990 840,960 Z" fill="#f2ddd2" stroke="#fff" strokeOpacity={0.5} strokeWidth={3} />
					{/* квадрат 1 см² */}
					<rect x={900} y={790} width={120} height={120} fill="none" stroke={GOLD} strokeWidth={4} strokeDasharray="10 8" opacity={p(t, 1.5, 2)} />
					<Txt x={1060} y={870} o={p(t, 1.7, 2.2)} size={34} color={GOLD} anchor="start">
						1 см²
					</Txt>
				</g>
				{/* машина опускается на квадрат */}
				<g transform={`translate(${960 - 300} ${mix(-260, 790, drop)}) scale(1 ${squash})`} opacity={p(t, 3, 3.2)}>
					<Car />
				</g>
				{/* стрелки давления */}
				{t > 4.4 &&
					[-1, 1].map((s) => (
						<path key={s} d={`M${960 + s * 380},${560 + wave(t, 0.8, 6)} l${-s * 60},0`} stroke={GOLD} strokeWidth={5} opacity={p(t, 4.4, 4.8)} markerEnd="" />
					))}
				<g opacity={p(t, 5.5, 6)}>
					<Txt x={960} y={200} o={1} size={84} color={GOLD} display>
						{'> 1 т'}
					</Txt>
					<Txt x={960} y={255} o={0.9} size={34} color={INK}>
						на каждый см²
					</Txt>
				</g>
			</svg>
		</Water>
	);
};

// ─── Сцена C — Подводную лодку сплющило бы задолго до дна (0–9) ────
// Честный масштаб по вертикали: 11 км = 840 px. Лодка опускается и сминается у отметки ≈ 1 км.
export const SceneSub: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const top = 140;
	const bottom = 980;
	const kmY = (km: number) => top + ((bottom - top) * km) / 11;
	const sink = p(t, 0.5, 3.2, ease.inQuad);
	const y = mix(kmY(0) + 30, kmY(0.9), sink);
	const crush = p(t, 3.2, 3.9, ease.outCubic);
	const fall = p(t, 4.2, 9, ease.inQuad);
	return (
		<Water depth={0.5}>
			<Snow t={t} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
				<line x1={0} y1={top} x2={1920} y2={top} stroke="#bfe6ff" strokeWidth={2} opacity={0.5} />
				<DepthRuler x={300} top={top} bottom={bottom} o={p(t, 0, 0.6)} marks={[0, 2, 4, 6, 8, 11]} />
				{/* дно желоба */}
				<path d={`M0,${bottom + 20} L700,${bottom - 10} L960,${bottom} L1300,${bottom - 20} L1920,${bottom + 10} L1920,1080 L0,1080 Z`} fill="#0b1218" />
				<Txt x={1700} y={bottom - 30} o={p(t, 0.5, 1)} size={30} color={TONGA}>
					11 км
				</Txt>
				{/* подводная лодка */}
				<g transform={`translate(960 ${y + fall * (kmY(11) - kmY(0.9) - 40)}) rotate(${mix(0, 12, crush) + 20 * fall})`} opacity={1 - 0.3 * fall}>
					<g transform={`scale(${mix(1, 0.86, crush)} ${mix(1, 0.45, crush)})`}>
						<path
							d={`M-260,0 C-260,-${mix(46, 30, crush)} -200,-52 -120,-52 L170,-52 C${230 - 30 * crush},-52 270,-30 280,0 C270,30 230,52 170,52 L-120,52 C-200,52 -260,46 -260,0 Z`}
							fill="#3e4b57"
							stroke="#9fb4c4"
							strokeWidth={3}
						/>
						<path d="M-40,-52 L-20,-110 L60,-110 L70,-52 Z" fill="#3e4b57" stroke="#9fb4c4" strokeWidth={3} />
						<path d="M-262,0 l-40,-40 l0,80 z" fill="#3e4b57" stroke="#9fb4c4" strokeWidth={3} />
						{crush > 0.2 &&
							[-150, -40, 90].map((dx, i) => (
								<path key={i} d={`M${dx},-50 l20,${30 + 10 * i} l-14,${30 - 5 * i}`} stroke="#0b1218" strokeWidth={4} fill="none" opacity={crush} />
							))}
					</g>
				</g>
				{/* пузыри из корпуса */}
				{crush > 0 &&
					Array.from({length: 18}, (_, i) => {
						const k = (t - 3.2 - rand(i) * 0.8) / 2;
						if (k < 0 || k > 1) return null;
						return <circle key={i} cx={960 + (rand(i + 9) - 0.5) * 300} cy={kmY(0.9) - k * 260} r={4 + rand(i + 3) * 8} fill="none" stroke="#cfefff" strokeWidth={2} opacity={1 - k} />;
					})}
			</svg>
		</Water>
	);
};

/** Пенопластовый стаканчик: высота h px, нижний центр в (0,0). */
const Cup: React.FC<{h: number; crumple?: number; ghost?: boolean}> = ({h, crumple = 0, ghost = false}) => {
	const w = h * 0.72;
	const b = h * 0.48;
	const wob = (i: number) => crumple * 6 * Math.sin(i * 2.3);
	return (
		<g opacity={ghost ? 0.35 : 1}>
			<path
				d={`M${-w / 2},${-h} L${w / 2},${-h} L${b / 2 + wob(1)},0 L${-b / 2 + wob(2)},0 Z`}
				fill={ghost ? 'none' : '#f1f3f2'}
				stroke={ghost ? INK : '#c9cfcf'}
				strokeWidth={ghost ? 3 : 2}
				strokeDasharray={ghost ? '10 8' : undefined}
			/>
			{!ghost && <rect x={-w / 2 - 4} y={-h - 6} width={w + 8} height={12} rx={6} fill="#ffffff" stroke="#c9cfcf" strokeWidth={2} />}
		</g>
	);
};

// ─── Сцена D — Стаканчик сжимается (0–11) ──────────────────────────
// 0 стаканчик 13,5 см с линейкой · 3 «5 000 м» — сжимается до 6,5 см · 7 «11 км» — ещё меньше («?»).
export const SceneCup: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const PX = 38; // px на см
	const h0 = 13.5 * PX;
	const s1 = p(t, 3.4, 5, ease.inOutCubic);
	const s2 = p(t, 7.4, 9, ease.inOutCubic);
	const h = mix(h0, 6.5 * PX, s1) * mix(1, 0.7, s2);
	const base = 860;
	return (
		<Water depth={mix(0.2, 1, p(t, 3, 9))}>
			<Snow t={t} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
				{/* исходный контур для сравнения */}
				<g transform={`translate(1060 ${base})`} opacity={p(t, 3.4, 4)}>
					<Cup h={h0} ghost />
				</g>
				<g transform={`translate(1060 ${base})`}>
					<Cup h={h} crumple={s1 + s2} />
				</g>
				{/* линейка */}
				<g opacity={p(t, 0.5, 1)}>
					<line x1={760} y1={base} x2={760} y2={base - h0} stroke={SOFT} strokeWidth={2} />
					{Array.from({length: 14}, (_, i) => (
						<line key={i} x1={760} y1={base - i * PX} x2={i % 5 === 0 ? 736 : 748} y2={base - i * PX} stroke={SOFT} strokeWidth={2} />
					))}
					<line x1={770} y1={base - h} x2={900} y2={base - h} stroke={GOLD} strokeWidth={3} strokeDasharray="8 6" />
					<Txt x={730} y={base - h + 12} o={1} size={34} color={GOLD} anchor="end">
						{`${(h / PX).toFixed(1).replace('.', ',').replace(',0', '')} см`}
					</Txt>
				</g>
				{/* глубина */}
				<g opacity={p(t, 3, 3.4) * (1 - p(t, 7, 7.3))}>
					<Txt x={1500} y={300} o={1} size={64} color={INK} display>
						5 000 м
					</Txt>
				</g>
				<g opacity={p(t, 7.2, 7.6)}>
					<Txt x={1500} y={300} o={1} size={64} color={TONGA} display>
						11 км
					</Txt>
					<Txt x={1500} y={370} o={p(t, 9, 9.4)} size={60} color={TONGA}>
						?
					</Txt>
				</g>
			</svg>
		</Water>
	);
};

// ─── Сцена E — Дерево тонет (0–8) ──────────────────────────────────
// 0 брусок с порами воздуха плавает · 2 вода заполняет поры · 5 брусок тонет.
export const SceneWood: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const fill = p(t, 2, 5, ease.inOutSine);
	const sink = p(t, 5, 8, ease.inQuad);
	const y = mix(300, 900, sink) + (sink === 0 ? wave(t, 2.5, 6) : 0);
	return (
		<Water depth={mix(0.2, 0.8, sink)}>
			<Snow t={t} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
				<g transform={`translate(960 ${y}) rotate(${mix(-3, 8, sink)})`}>
					<rect x={-380} y={-110} width={760} height={220} rx={10} fill="#b9895a" stroke="#e0b88a" strokeWidth={3} />
					{Array.from({length: 7}, (_, i) => (
						<path key={i} d={`M-370,${-90 + i * 30} C-150,${-100 + i * 30} 150,${-80 + i * 30} 370,${-92 + i * 30}`} stroke="#8c6238" strokeWidth={2} fill="none" opacity={0.6} />
					))}
					{/* поры: воздух (светлые) → вода (синие) */}
					{Array.from({length: 46}, (_, i) => {
						const cx = -350 + rand(i + 40) * 700;
						const cy = -90 + rand(i + 80) * 180;
						const k = Math.min(1, Math.max(0, (fill * 1.4 - rand(i + 120) * 0.4)));
						return <circle key={i} cx={cx} cy={cy} r={5 + rand(i + 160) * 6} fill={k > 0.5 ? '#2f86c4' : '#f4f1e8'} opacity={0.9} />;
					})}
				</g>
				{/* пузырьки вытесненного воздуха */}
				{Array.from({length: 22}, (_, i) => {
					const k = (t - 2 - rand(i + 5) * 3) / 1.6;
					if (k < 0 || k > 1) return null;
					return <circle key={i} cx={960 + (rand(i + 7) - 0.5) * 700} cy={y - 120 - k * 300} r={3 + rand(i + 2) * 6} fill="none" stroke="#e8f6ff" strokeWidth={2} opacity={1 - k} />;
				})}
			</svg>
		</Water>
	);
};

// ─── Сцена F — Человек: вода и полости с воздухом (0–10) ───────────
// 0 силуэт · 1.5 «≈ 60 %» воды заполняет тело · 4.5 подсвечены полости с воздухом · 7 давление сжимает их.
export const SceneBody: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const water = p(t, 1.5, 3.5, ease.inOutSine);
	const cav = p(t, 4.5, 5.2);
	const squeeze = p(t, 7, 9, ease.inOutCubic);
	const cs = mix(1, 0.25, squeeze);
	// Камера: медленный наезд на грудь и голову — к полостям с воздухом (кадр всё время меняется).
	const zoom = mix(1, 1.45, ease.inOutSine(p(t, 3.5, 9.5)));
	return (
		<Water depth={0.7}>
			<Snow t={t} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: '960px 360px'}}>
				<defs>
					<clipPath id="ch02-body">
						<circle cx={960} cy={210} r={78} />
						<rect x={930} y={280} width={60} height={40} />
						<path d="M840,320 C840,300 1080,300 1080,320 L1110,600 L1050,610 L1040,470 L1030,640 L1040,980 L975,980 L960,700 L945,980 L880,980 L890,640 L880,470 L870,610 L810,600 Z" />
					</clipPath>
					<linearGradient id="ch02-water" x1="0" y1="1" x2="0" y2="0">
						<stop offset={0} stopColor="#2f86c4" stopOpacity={0.85} />
						<stop offset={1} stopColor="#7fd0ff" stopOpacity={0.6} />
					</linearGradient>
				</defs>
				<g opacity={p(t, 0, 0.8)}>
					<g clipPath="url(#ch02-body)">
						<rect x={780} y={120} width={360} height={880} fill="#2a3540" />
						<rect x={780} y={mix(1000, 120 + 880 * 0.4, water)} width={360} height={880} fill="url(#ch02-water)" />
					</g>
					<g clipPath="url(#ch02-body)" fill="none" stroke="#bfe6ff" strokeWidth={3} opacity={0.6}>
						<rect x={780} y={120} width={360} height={880} />
					</g>
				</g>
				{/* полости с воздухом: лёгкие, пазухи, среднее ухо */}
				<g opacity={cav}>
					{[
						[915, 420, 48, 90],
						[1005, 420, 48, 90],
					].map(([cx, cy, rx, ry], i) => (
						<ellipse key={i} cx={cx} cy={cy} rx={rx * mix(1, 0.6, squeeze)} ry={ry * cs} fill="#f4f1e8" opacity={0.85} />
					))}
					<ellipse cx={960} cy={190} rx={34 * mix(1, 0.6, squeeze)} ry={14 * cs} fill="#f4f1e8" opacity={0.85} />
					<circle cx={892} cy={215} r={10 * mix(1, 0.4, squeeze)} fill="#f4f1e8" opacity={0.85} />
					<circle cx={1028} cy={215} r={10 * mix(1, 0.4, squeeze)} fill="#f4f1e8" opacity={0.85} />
				</g>
				{/* стрелки давления */}
				{Array.from({length: 8}, (_, i) => {
					const a = (i / 8) * 2 * Math.PI;
					const r = mix(430, 360, (t * 0.8) % 1);
					const x = 960 + Math.cos(a) * r * 0.8;
					const yy = 560 + Math.sin(a) * r;
					return (
						<path
							key={i}
							d={`M${x},${yy} L${x - Math.cos(a) * 50},${yy - Math.sin(a) * 50}`}
							stroke={GOLD}
							strokeWidth={5}
							strokeLinecap="round"
							opacity={p(t, 6.6, 7.2) * 0.9}
						/>
					);
				})}
				<g opacity={p(t, 1.8, 2.4)}>
					<Txt x={1320} y={560} o={1} size={84} color={SOFT} display anchor="start">
						≈ 60 %
					</Txt>
					<Txt x={1320} y={612} o={0.9} size={32} color={INK} anchor="start">
						вода
					</Txt>
				</g>
			</svg>
		</Water>
	);
};
