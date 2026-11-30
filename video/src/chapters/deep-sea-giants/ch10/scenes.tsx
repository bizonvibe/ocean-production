import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {ease, mix, p, rand, wave, type TimeMap} from '../../../svg/motion';
import {fonts} from '../../../theme';
import {Squid} from '../ch01/scenes';
import {SpermWhale} from '../ch02/scenes';

/**
 * Глава 10 «Крушение мифа о мегалодоне — энергетический расчёт» (сценарий «Тайны глубоководных гигантов»).
 * Раскадровки в ocean-animations нет — сцены нарисованы здесь в стиле проекта
 * (глубокий синий, бирюзовые линии, коралловые акценты, морской снег).
 * Время — собственная шкала сцены, секунды (растягивается по якорям озвучки в ch10.config.tsx).
 * Масштаб честный: 1 м = 85 px — мегалодон 16 м (Cooper et al. 2022), верхняя оценка 20 м, автобус 12 м,
 * человек 1,8 м, большая белая акула 5 м. Текст в кадре — только числа и короткие подписи сравнений.
 */
type P = {tz: TimeMap};

const TURQ = '#46e0d4';
const CORAL = '#ff7a5c';
const INK = '#e6f7ff';
const SHARK = '#4f6273';
const M = 85; // px на метр

const useT = (tz: TimeMap) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	return tz(f / fps);
};

const Snow: React.FC<{t: number; n?: number; o?: number; speed?: number; seed?: number}> = ({t, n = 80, o = 0.45, speed = 1, seed = 1000}) => (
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

/**
 * Крупная акула (мегалодон / большая белая), вид сбоку, голова слева.
 * Длина 1000 ед. от кончика рыла до конца хвоста; начало координат — кончик рыла.
 * heat 0…1 — «тепловизор»: тёплое ядро тела.
 */
export const Shark: React.FC<{t: number; color?: string; heat?: number; beat?: number; id?: string}> = ({t, color = SHARK, heat = 0, beat = 1, id = 'sh'}) => {
	const tail = 10 * Math.sin(t * 3.2 * beat);
	return (
		<g>
			<defs>
				<radialGradient id={`${id}-heat`} cx="0.42" cy="0.5" r="0.55">
					<stop offset="0" stopColor="#ffd36b" />
					<stop offset="0.35" stopColor={CORAL} />
					<stop offset="0.75" stopColor="#b0324a" />
					<stop offset="1" stopColor="#3a2a6a" />
				</radialGradient>
			</defs>
			{/* хвостовой плавник */}
			<g transform={`translate(880 0) rotate(${tail})`}>
				<path d="M-10,-12 L120,-210 C100,-130 70,-50 45,0 C70,40 95,95 110,160 L-10,12 Z" fill={color} />
				<path d="M-10,-12 L120,-210 C100,-130 70,-50 45,0 C70,40 95,95 110,160 L-10,12 Z" fill={`url(#${id}-heat)`} opacity={heat * 0.5} />
			</g>
			{/* спинной, грудной, брюшной и анальный плавники */}
			<path d="M330,-106 L420,-255 C440,-200 470,-140 530,-100 Z" fill={color} />
			<path d={`M250,78 C300,150 340,${215 + wave(t, 2.4, 6)} 410,235 C395,170 365,120 335,88 Z`} fill={color} />
			<path d="M640,70 L690,130 L720,58 Z" fill={color} />
			<path d="M740,-62 L770,-110 L790,-52 Z" fill={color} />
			{/* тело */}
			<path
				d="M0,10 C10,-40 110,-100 300,-110 C450,-118 620,-90 760,-45 C820,-28 860,-18 880,-12 L880,12 C860,18 820,30 760,40 C600,85 440,110 300,105 C160,98 60,70 0,10 Z"
				fill={color}
			/>
			{/* светлое брюхо */}
			<path d="M20,30 C80,72 170,98 300,103 C440,108 600,84 760,40 C600,70 440,86 300,82 C170,78 80,60 20,30 Z" fill="#c9d6df" opacity={0.55 * (1 - heat)} />
			{/* тепловое ядро */}
			<path
				d="M0,10 C10,-40 110,-100 300,-110 C450,-118 620,-90 760,-45 C820,-28 860,-18 880,-12 L880,12 C860,18 820,30 760,40 C600,85 440,110 300,105 C160,98 60,70 0,10 Z"
				fill={`url(#${id}-heat)`}
				opacity={heat}
			/>
			{/* жаберные щели, глаз, пасть */}
			{[0, 1, 2, 3, 4].map((k) => (
				<path key={k} d={`M${190 + k * 18},-30 q8,35 0,72`} fill="none" stroke="#2a3744" strokeWidth={4} opacity={0.7 * (1 - heat * 0.6)} />
			))}
			<circle cx={92} cy={-22} r={8} fill="#0b1117" />
			<path d="M28,40 C80,62 140,60 185,46" fill="none" stroke="#1d2731" strokeWidth={5} strokeLinecap="round" />
		</g>
	);
};

/** Школьный автобус, вид сбоку; длина 1000 ед. = 12 м. */
const Bus: React.FC = () => (
	<g>
		<rect x={0} y={-260} width={1000} height={230} rx={30} fill="#f2b632" />
		<rect x={0} y={-120} width={1000} height={18} fill="#1d1d1d" opacity={0.7} />
		{Array.from({length: 9}, (_, i) => (
			<rect key={i} x={130 + i * 95} y={-230} width={70} height={80} rx={8} fill="#cfe7f5" opacity={0.85} />
		))}
		<rect x={20} y={-230} width={80} height={150} rx={8} fill="#cfe7f5" opacity={0.85} />
		{[180, 820].map((x) => (
			<g key={x}>
				<circle cx={x} cy={-20} r={62} fill="#1a1a1a" />
				<circle cx={x} cy={-20} r={26} fill="#8a8a8a" />
			</g>
		))}
	</g>
);

/** Человек 1,8 м; высота 1000 ед., ноги в (0,0). */
const Human: React.FC = () => (
	<g fill="#d9e6ee">
		<circle cx={0} cy={-880} r={110} />
		<path d="M-150,-740 L150,-740 L170,-380 L90,-380 L80,0 L10,0 L0,-360 L-10,0 L-80,0 L-90,-380 L-170,-380 Z" />
	</g>
);

// ─── Сцена 1 — миф: размер мегалодона, желоб, «нет» (0–14) ─────────
export const SceneMyth: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const enter = p(t, 0, 2.6, ease.outCubic);
	const size16 = p(t, 3.6, 4.6, ease.inOutCubic);
	const bus = p(t, 3.9, 5, ease.outBack(1.2));
	const size20 = p(t, 5.3, 6.4, ease.inOutCubic);
	const hideCmp = p(t, 7.2, 8, ease.inOutCubic);
	const sink = p(t, 7.4, 11.2, ease.inOutSine);
	const cross1 = p(t, 11.8, 12.3, ease.outCubic);
	const cross2 = p(t, 12.2, 12.7, ease.outCubic);
	const sc16 = (16 * M) / 1000;
	const x0 = 250;
	const y0 = 440;
	const sx = mix(x0 + 900, x0, enter) + wave(t, 6, 10);
	const sy = mix(y0, 560, sink) + wave(t, 4.2, 8);
	const depth = Math.round(11000 * sink);
	const dark = sink;
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: `linear-gradient(180deg, ${'#0f4f78'} 0%, #072a45 45%, #021022 100%)`}}>
			<AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 60%, #04121f 0%, #010307 85%)', opacity: dark}} />
			<Snow t={t} o={0.3 + 0.25 * dark} speed={1 + 3 * p(t, 7.4, 9.5) * (1 - p(t, 10.5, 11.5))} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
				{/* лучи света сверху гаснут при погружении */}
				<g opacity={0.6 * (1 - dark)}>
					{Array.from({length: 6}, (_, i) => (
						<path key={i} d={`M${220 + i * 280},0 L${140 + i * 300},760 L${210 + i * 300},760 Z`} fill="#bff3ff" opacity={0.06 + 0.03 * Math.sin(t + i)} />
					))}
				</g>
				{/* мегалодон: 16 м */}
				<g transform={`translate(${sx} ${sy}) rotate(${mix(0, 14, sink)}) scale(${sc16 * mix(1, 0.72, sink)})`}>
					<Shark t={t} id="myth" />
				</g>
				{/* контур верхней оценки 20 м */}
				<g opacity={size20 * (1 - hideCmp) * 0.8} transform={`translate(${x0} ${y0}) scale(${(20 * M) / 1000})`}>
					<path
						d="M0,10 C10,-40 110,-100 300,-110 C450,-118 620,-90 760,-45 C820,-28 860,-18 880,-12 L1000,-210 C980,-130 950,-50 925,0 C950,40 975,95 990,160 L880,12 C860,18 820,30 760,40 C600,85 440,110 300,105 C160,98 60,70 0,10 Z"
						fill="none"
						stroke={CORAL}
						strokeWidth={4}
						strokeDasharray="14 12"
					/>
				</g>
				{/* размерные линии */}
				<g opacity={1 - hideCmp}>
					<g opacity={size16}>
						<line x1={x0} x2={x0 + 16 * M * size16} y1={y0 - 300} y2={y0 - 300} stroke={TURQ} strokeWidth={4} />
						<line x1={x0} x2={x0} y1={y0 - 320} y2={y0 - 280} stroke={TURQ} strokeWidth={4} />
						<line x1={x0 + 16 * M * size16} x2={x0 + 16 * M * size16} y1={y0 - 320} y2={y0 - 280} stroke={TURQ} strokeWidth={4} />
						<Txt x={x0 + 8 * M} y={y0 - 320} o={p(t, 4.3, 4.8)} size={48} display color={TURQ}>
							16 м
						</Txt>
					</g>
					<g opacity={size20}>
						<line x1={x0 + 16 * M} x2={x0 + 16 * M + 4 * M * size20} y1={y0 - 300} y2={y0 - 300} stroke={CORAL} strokeWidth={4} strokeDasharray="10 8" />
						<Txt x={x0 + 18.2 * M} y={y0 - 330} o={p(t, 5.9, 6.4)} size={40} display color={CORAL}>
							20 м
						</Txt>
					</g>
					{/* автобус 12 м и человек 1,8 м */}
					<g opacity={bus} transform={`translate(${x0 + 60 * (1 - bus)} 1020)`}>
						<g transform={`scale(${(12 * M) / 1000})`}>
							<Bus />
						</g>
						<Txt x={6 * M} y={-285} o={1} size={30} color="#f2d68a">
							автобус 12 м
						</Txt>
						<g transform={`translate(${13.4 * M} 0) scale(${(1.8 * M) / 1000})`}>
							<Human />
						</g>
					</g>
				</g>
				{/* шкала глубины при погружении */}
				<g opacity={p(t, 7.6, 8.4) * (1 - 0.6 * p(t, 12, 13))}>
					<text x={1740} y={190} fontFamily={fonts.display} fontSize={72} fontWeight={700} fill={INK} textAnchor="end">
						{depth.toLocaleString('ru-RU')} м
					</text>
					<line x1={1780} x2={1780} y1={230} y2={960} stroke={TURQ} strokeWidth={2} opacity={0.6} />
					<circle cx={1780} cy={mix(230, 960, sink)} r={10} fill={TURQ} />
				</g>
				{/* красный крест */}
				<g transform={`translate(${x0 + 560} ${600}) scale(${1 + 0.03 * Math.sin(t * 3) * cross2})`}>
					<line x1={-420} y1={-300} x2={mix(-420, 420, cross1)} y2={mix(-300, 300, cross1)} stroke="#ff3b3b" strokeWidth={34} strokeLinecap="round" opacity={cross1 > 0 ? 0.92 : 0} />
					<line x1={420} y1={-300} x2={mix(420, -420, cross2)} y2={mix(-300, 300, cross2)} stroke="#ff3b3b" strokeWidth={34} strokeLinecap="round" opacity={cross2 > 0 ? 0.92 : 0} />
				</g>
			</svg>
		</AbsoluteFill>
	);
};

// ─── Сцена 2 — нет солнца, нет растений, только морской снег (0–10) ───
const PLANKTON = Array.from({length: 70}, (_, i) => ({x: rand(i + 40) * 1920, y: 40 + rand(i + 90) * 400, r: 4 + rand(i + 140) * 6}));
export const SceneSunless: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const sunOff = p(t, 2.4, 3.6, ease.inOutCubic);
	const plantOff = p(t, 4.4, 5.6, ease.inOutCubic);
	const cam = mix(0, 60, p(t, 0, 5, ease.inOutSine)) + mix(0, 1560, p(t, 5.6, 8.6, ease.inOutSine)); // камера опускается ко дну
	const flakes = p(t, 5, 6.5);
	return (
		<AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#010409'}}>
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
				<defs>
					<linearGradient id="sun-g" x1="0" y1="0" x2="0" y2="1">
						<stop offset="0" stopColor="#1f86b8" />
						<stop offset="0.15" stopColor="#0d4c73" />
						<stop offset="0.35" stopColor="#06243d" />
						<stop offset="0.6" stopColor="#020c18" />
						<stop offset="1" stopColor="#000" />
					</linearGradient>
				</defs>
				<g transform={`translate(0 ${-cam})`}>
					<rect x={0} y={0} width={1920} height={2700} fill="url(#sun-g)" />
					{/* солнце над поверхностью */}
					<g opacity={1 - sunOff}>
						<circle cx={1500} cy={-30 + cam * 0} r={160} fill="#ffe7a0" opacity={0.25} />
						{Array.from({length: 7}, (_, i) => (
							<path key={i} d={`M${300 + i * 240},0 L${180 + i * 270},900 L${250 + i * 270},900 Z`} fill="#fff2c4" opacity={0.08 + 0.04 * Math.sin(t * 1.3 + i)} />
						))}
					</g>
					<path d={Array.from({length: 49}, (_, k) => `${k ? 'L' : 'M'}${k * 40},${6 * Math.sin(k * 0.7 + t * 2)}`).join(' ')} fill="none" stroke="#9fe8ff" strokeWidth={3} opacity={0.8} />
					{/* фитопланктон у поверхности: гаснет и превращается в падающие хлопья */}
					{PLANKTON.map((q, i) => {
						const fall = flakes * (t - 5) * (12 + rand(i + 200) * 30);
						return (
							<circle
								key={i}
								cx={q.x + wave(t, 6 + rand(i) * 4, 10, rand(i + 3))}
								cy={q.y + Math.max(0, fall)}
								r={q.r * mix(1, 0.55, plantOff)}
								fill={plantOff < 0.5 ? '#7fe08a' : '#d8eef5'}
								opacity={mix(0.85, 0.7, plantOff)}
							/>
						);
					})}
					{/* дно абиссали */}
					<path d="M0,2500 C300,2470 600,2520 960,2490 C1300,2460 1600,2510 1920,2480 L1920,2700 L0,2700 Z" fill="#0b1824" />
					{/* редкие голодные обитатели дна ждут хлопья */}
					{[400, 1000, 1500].map((x, i) => (
						<g key={x} transform={`translate(${x} ${2470 + i * 6})`} opacity={p(t, 6, 8)}>
							<ellipse cx={0} cy={0} rx={46} ry={14} fill="#33495a" />
							<path d={`M-40,-4 q-20,${-20 + wave(t, 2, 6, i * 0.3)} -40,-30`} stroke="#33495a" strokeWidth={4} fill="none" />
						</g>
					))}
				</g>
			</svg>
			<AbsoluteFill style={{opacity: 0.3 + 0.7 * p(t, 5, 8)}}>
				<Snow t={t} n={50} o={0.55} speed={0.8} />
			</AbsoluteFill>
			{/* крупные хлопья органики медленно опускаются мимо камеры */}
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: p(t, 5, 6.5)}}>
				{Array.from({length: 34}, (_, i) => {
					const x = rand(i + 2200) * 1920 + wave(t, 5 + rand(i) * 4, 22, rand(i + 9));
					const y = ((rand(i + 2300) * 1180 + (t - 5) * (40 + rand(i + 2400) * 50)) % 1180) - 50;
					const r = 5 + rand(i + 2500) * 7;
					return (
						<g key={i} transform={`translate(${x} ${y}) rotate(${t * 20 + i * 40})`} opacity={0.65 + 0.35 * rand(i + 2600)}>
							<path d={`M${-r},0 L0,${-r * 0.7} L${r * 1.2},${-r * 0.2} L${r * 0.4},${r * 0.8} Z`} fill="#eaf6fb" />
						</g>
					);
				})}
			</svg>
		</AbsoluteFill>
	);
};

// ─── Сцена 3 — тёплая акула и её «счёт за энергию» (0–22) ─────────
export const SceneHeat: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const swim = t; // активная акула пересекает кадр
	const heat = p(t, 4.6, 6.2, ease.inOutCubic);
	const plus7 = p(t, 7.4, 8.2, ease.outBack(1.3));
	const shrink = p(t, 11.5, 13, ease.inOutCubic);
	const kcal = p(t, 13.6, 15.6, ease.outCubic);
	const blocks = p(t, 16.5, 19.5);
	const white = p(t, 16, 17, ease.outBack(1.2));
	const sc = mix(1.15, 0.62, shrink);
	const sx = mix(mix(1500, 360, p(t, 0, 4.8, ease.outCubic)), 120, shrink) + wave(t, 5, 12);
	const sy = mix(560, 480, shrink) + wave(t, 3.6, 10);
	const val = Math.round((98000 * kcal) / 1000) * 1000;
	return (
		<Deep glow="45% 50%">
			<Snow t={t} o={0.35} />
			{/* «тепловизор»: вода темнеет и синеет */}
			<AbsoluteFill style={{background: '#0a0f3a', opacity: 0.55 * heat * (1 - 0.6 * shrink)}} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
				<g transform={`translate(${sx} ${sy}) scale(${sc})`}>
					<Shark t={swim} heat={heat} beat={1.4} id="heat" />
				</g>
				{/* температура тела относительно воды */}
				<g opacity={plus7 * (1 - shrink)}>
					<g transform={`translate(1750 ${700})`}>
						<rect x={-26} y={-260} width={52} height={330} rx={26} fill="none" stroke={INK} strokeWidth={4} />
						<rect x={-14} y={mix(60, -190, plus7)} width={28} height={mix(0, 250, plus7)} rx={14} fill={CORAL} />
						<circle cx={0} cy={90} r={44} fill={CORAL} />
						<line x1={-60} x2={60} y1={-60} y2={-60} stroke="#6fb8ff" strokeWidth={4} strokeDasharray="8 6" />
					</g>
					<Txt x={1750} y={340} o={plus7} size={84} display color={CORAL}>
						+7 °C
					</Txt>
				</g>
				{/* счётчик калорий */}
				<g opacity={p(t, 13.4, 14)}>
					<text x={1800} y={200} fontFamily={fonts.display} fontSize={110} fontWeight={700} fill={INK} textAnchor="end">
						≈{val.toLocaleString('ru-RU')}
					</text>
					<Txt x={1800} y={258} o={1} size={38} anchor="end" color={TURQ}>
						ккал в сутки
					</Txt>
				</g>
				{/* сравнение: большая белая акула 5 м в том же масштабе, что и мегалодон 16 м; 1 доля против 20 */}
				<g opacity={white}>
					<g transform={`translate(${120 + wave(t, 5, 8)} 850) scale(${(0.62 * 5) / 16})`}>
						<Shark t={t * 1.2} color="#7d8f9e" id="white" />
					</g>
					{/* одна «порция» белой акулы */}
					<rect x={800} y={822} width={56} height={56} rx={8} fill="#9fb2c0" />
					{/* двадцать «порций» мегалодона */}
					{Array.from({length: 20}, (_, i) => {
						const show = p(blocks, i / 20, (i + 1) / 20);
						return (
							<rect
								key={i}
								x={800 + (i % 10) * 72}
								y={420 + Math.floor(i / 10) * 72 + 20 * (1 - show)}
								width={56}
								height={56}
								rx={8}
								fill={CORAL}
								opacity={show}
							/>
						);
					})}
					<Txt x={1560} y={520} o={p(t, 19.4, 20)} size={90} display color={CORAL} anchor="start">
						×20
					</Txt>
				</g>
			</svg>
		</Deep>
	);
};

// ─── Сцена 4 — кит как «бак топлива» и голод в абиссали (0–10) ─────
export const SceneFuel: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const eat = p(t, 0.6, 2.2, ease.inOutCubic);
	const fill = p(t, 1.2, 2.6, ease.outCubic);
	const days = p(t, 2.8, 5, ease.inOutSine);
	const abyss = p(t, 5.2, 6.4, ease.inOutCubic);
	const drift = p(t, 6, 10, ease.inOutSine);
	const level = Math.max(0, fill - days * 0.82 - drift * 0.18);
	const empty = level < 0.12;
	const flash = empty ? 0.5 + 0.5 * Math.sin(t * 9) : 1;
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: 'radial-gradient(ellipse at 45% 45%, #0b2f4f 0%, #04162a 55%, #010409 92%)'}}>
			<AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 80%, #06101a 0%, #000 85%)', opacity: abyss}} />
			<Snow t={t} o={0.35} n={mix(80, 25, abyss)} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
				{/* кит исчезает в пасти: кит уплывает в акулу и тает */}
				<g opacity={1 - eat} transform={`translate(${mix(980, 560, eat)} ${560 + wave(t, 4, 8)}) scale(${mix(0.62, 0.2, eat)})`}>
					<SpermWhale t={t} />
				</g>
				{/* акула: в абиссали медленно опускается и бледнеет */}
				<g
					opacity={1 - 0.75 * p(t, 8, 10)}
					transform={`translate(${mix(200, 360, eat) + wave(t, 6, 10)} ${mix(560, 700, drift) + wave(t, 4.4, 6)}) rotate(${mix(0, 12, drift)}) scale(0.62)`}
				>
					<Shark t={t} beat={mix(1, 0.35, drift)} id="fuel" />
				</g>
				{/* туша кита далеко внизу — редкая удача */}
				<g opacity={abyss * (1 - p(t, 8.5, 9.5))} transform={`translate(1350 ${mix(200, 980, p(t, 5.6, 10))}) rotate(160) scale(0.14)`}>
					<SpermWhale t={0} color="#6c7a86" fluke={0} />
				</g>
				{/* дно */}
				<path d="M0,1000 C400,980 900,1010 1300,990 C1600,975 1800,995 1920,985 L1920,1080 L0,1080 Z" fill="#0b1824" opacity={abyss} />
				{/* «бак»: запас энергии */}
				<g transform="translate(1660 300)">
					<rect x={0} y={0} width={110} height={460} rx={22} fill="none" stroke={INK} strokeWidth={4} opacity={0.8} />
					<rect x={10} y={10 + 440 * (1 - level)} width={90} height={440 * level} rx={14} fill={empty ? '#ff3b3b' : TURQ} opacity={flash} />
				</g>
				{/* шкала дней: 2 месяца */}
				<g opacity={p(t, 2.6, 3.2) * (1 - 0.7 * abyss)}>
					{Array.from({length: 61}, (_, i) => (
						<line key={i} x1={300 + i * 20} x2={300 + i * 20} y1={190} y2={i % 30 === 0 ? 150 : 172} stroke={i / 60 <= days ? TURQ : '#33506a'} strokeWidth={i % 30 === 0 ? 4 : 2} />
					))}
					<Txt x={300 + 60 * 20 * days} y={130} o={p(t, 3, 3.6)} size={50} display color={TURQ}>
						≈ 2 мес.
					</Txt>
				</g>
			</svg>
		</AbsoluteFill>
	);
};

// ─── Сцена 5 — тёплый против холодного; изопод без еды 5 лет (0–9) ──
/** Гигантская глубоководная мокрица (Bathynomus), вид сверху; длина ≈ 600 ед., центр в (0,0). */
const Isopod: React.FC<{t: number}> = ({t}) => (
	<g>
		{/* ножки */}
		{Array.from({length: 7}, (_, i) =>
			[-1, 1].map((s) => (
				<path key={`${i}${s}`} d={`M${-150 + i * 50},${s * 110} l${-10 + 14 * Math.sin(t * 2 + i)},${s * 60}`} stroke="#b9a58e" strokeWidth={10} strokeLinecap="round" />
			)),
		)}
		<ellipse cx={0} cy={0} rx={300} ry={140} fill="#cbb79e" />
		{Array.from({length: 8}, (_, i) => (
			<path key={i} d={`M${-190 + i * 52},-132 q-14,132 0,264`} fill="none" stroke="#8c7a64" strokeWidth={6} />
		))}
		{/* хвостовой щит и голова */}
		<path d="M260,-100 C340,-80 360,80 260,100 Z" fill="#b9a58e" />
		<ellipse cx={-300} cy={0} rx={70} ry={100} fill="#bca88f" />
		<ellipse cx={-320} cy={-60} rx={22} ry={30} fill="#1b1b1b" />
		<ellipse cx={-320} cy={60} rx={22} ry={30} fill="#1b1b1b" />
		<path d={`M-360,-30 q-90,${-40 + wave(t, 3, 8)} -160,-20`} stroke="#b9a58e" strokeWidth={8} fill="none" />
		<path d={`M-360,30 q-90,${40 - wave(t, 3, 8)} -160,20`} stroke="#b9a58e" strokeWidth={8} fill="none" />
	</g>
);

const pulse = (t: number, period: number, x0: number, w: number, y: number, amp: number) => {
	const pts: string[] = [];
	for (let x = 0; x <= w; x += 6) {
		const tt = t - (w - x) / 220;
		const ph = ((tt % period) + period) % period;
		const spike = ph < 0.25 ? Math.sin((ph / 0.25) * Math.PI) * (ph < 0.12 ? -1 : 0.4) : 0;
		pts.push(`${x ? 'L' : 'M'}${x0 + x},${(y + spike * amp).toFixed(1)}`);
	}
	return pts.join(' ');
};

export const SceneSlow: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const split = p(t, 0, 1, ease.outCubic);
	const drainHot = p(t, 0.5, 3.2);
	const toIso = p(t, 3, 4, ease.inOutCubic);
	const years = p(t, 4.6, 7.4, ease.inOutSine);
	const yr = Math.min(5, Math.floor(years * 5 + 0.5));
	return (
		<Deep glow="50% 50%">
			<Snow t={t} o={0.3} speed={0.5} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
				{/* фаза 1: тёплый хищник против холодного кальмара */}
				<g opacity={1 - toIso}>
					<line x1={960} x2={960} y1={120} y2={960} stroke="#2a4a64" strokeWidth={3} opacity={split} />
					<g transform={`translate(${mix(-200, 110, split)} 380) scale(0.68)`}>
						<Shark t={t} heat={0.85} beat={1.6} id="slow" />
					</g>
					<g transform={`translate(${mix(2100, 1200, split)} ${380 + wave(t, 6, 10)}) scale(0.5)`}>
						<Squid t={t * 0.35} color="#7fb4d6" />
					</g>
					{/* «пульс» обмена веществ: частый и редкий */}
					<path d={pulse(t, 0.55, 120, 720, 700, 90)} fill="none" stroke={CORAL} strokeWidth={5} opacity={split} />
					<path d={pulse(t, 4, 1080, 720, 700, 90)} fill="none" stroke={TURQ} strokeWidth={5} opacity={split} />
					{/* запас энергии тает у тёплого и почти не тратится у холодного */}
					<rect x={120} y={840} width={720} height={34} rx={17} fill="none" stroke={INK} strokeWidth={3} opacity={0.7} />
					<rect x={126} y={846} width={708 * (1 - 0.85 * drainHot)} height={22} rx={11} fill={CORAL} />
					<rect x={1080} y={840} width={720} height={34} rx={17} fill="none" stroke={INK} strokeWidth={3} opacity={0.7} />
					<rect x={1086} y={846} width={708 * (1 - 0.06 * drainHot)} height={22} rx={11} fill={TURQ} />
				</g>
				{/* фаза 2: мокрица рядом с нетронутой рыбой, годы идут */}
				<g opacity={toIso}>
					<path d="M0,820 C400,800 900,830 1300,810 C1600,795 1800,815 1920,805 L1920,1080 L0,1080 Z" fill="#0b1824" />
					<g transform={`translate(${mix(1300, 1180, toIso) + wave(t, 8, 14)} 640) scale(${0.95 + 0.04 * p(t, 3, 9)})`}>
						<Isopod t={t * 0.5} />
					</g>
					{/* нетронутая рыба */}
					<g transform={`translate(380 ${700 + wave(t, 5, 4)})`}>
						<path d="M-110,0 C-60,-40 60,-46 110,0 C60,46 -60,40 -110,0 Z M110,0 L170,-40 L170,40 Z" fill="#9fb4c2" />
						<circle cx={-70} cy={-8} r={7} fill="#111" />
					</g>
					{/* годы без еды */}
					{Array.from({length: 5}, (_, i) => (
						<g key={i} opacity={i < yr ? 1 : 0.25} transform={`translate(${620 + i * 150} 220) scale(${i < yr ? 1 : 0.9})`}>
							<rect x={-55} y={-55} width={110} height={110} rx={14} fill={i < yr ? '#1d3b55' : 'none'} stroke={TURQ} strokeWidth={4} />
							<Txt x={0} y={16} o={1} size={44} display color={i < yr ? TURQ : '#3d6a86'}>
								{String(i + 1)}
							</Txt>
						</g>
					))}
					<Txt x={1460} y={236} o={p(t, 7, 7.6)} size={60} display color={TURQ} anchor="start">
						5+ лет
					</Txt>
				</g>
			</svg>
		</Deep>
	);
};
