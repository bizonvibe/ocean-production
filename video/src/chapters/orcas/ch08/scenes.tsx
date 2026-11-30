import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {SvgScene, type ElStyle} from '../../../svg/SvgScene';
import {ease, mix, p, rand, wave, type TimeMap} from '../../../svg/motion';
import {DIR} from './paths';

/**
 * Глава 8 «Историческая память, 75 сирот и финал» (сценарий «Загадка косаток») — 6 сцен по ТЗ ocean-animations
 * (projects/orcas/08_istoricheskaya-pamyat/README.md). Времена в коде — секунды ТЗ.
 * Подписи, дословно повторяющие диктора, скрыты (субтитров нет): правило матриарха в «облачке» (вместо него —
 * звуковые волны от матриарха к семье), «мало лосося · шум кораблей», «отбирали детей · вылавливали их рыбу»,
 * финальные строки. «КИТЫ-УБИЙЦЫ» и «благородство» оставлены как акцентные слова главы (2).
 */
type P = {tz: TimeMap};

const useT = (tz: TimeMap) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	return tz(f / fps);
};
const fade = (t: number, t0: number, t1: number): ElStyle => ({opacity: p(t, t0, t1)});
const HIDE: ElStyle = {opacity: 0};
const glow = (k: number, color: string) => (k > 0.01 ? `drop-shadow(0 0 ${22 * k}px ${color})` : undefined);
const Veil: React.FC<{opacity: number; color?: string}> = ({opacity, color = '#000'}) =>
	opacity > 0.001 ? <AbsoluteFill style={{backgroundColor: color, opacity, pointerEvents: 'none'}} /> : null;

// ─── Сцена 01 — Эпоха отловов, «сепия» (0–35) ─────────────────────
const ORCA_C: [number, number][] = [
	[735, 630],
	[1095, 650],
	[1300, 635],
];
export const Scene01: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const f = useCurrentFrame();
	const tighten = p(t, 7, 11, ease.inOutCubic);
	const sx = mix(1.1, 0.9, tighten);
	const thrash = p(t, 9, 9.6) * (1 - 0.6 * p(t, 13, 15));
	const close = 80 * tighten;
	const k2 = Math.floor(f / 2);
	const styles: Record<string, ElStyle> = {
		bg: fade(t, 0, 1),
		sea: {opacity: p(t, 0, 1), transform: `translateX(${wave(t, 4, 18)}px)`},
		net: {opacity: p(t, 0, 1), transform: `scaleX(${sx}) translateY(${wave(t, 3, 4)}px)`, origin: [930, 600]},
		boats: {opacity: p(t, 0, 1), transform: `translateY(${wave(t, 2.6, 5)}px) rotate(${wave(t, 3.1, 0.8)}deg)`, origin: [960, 540]},
		'#boats > g:nth-of-type(1) > path': {transform: `translateX(${close}px)`},
		'#boats > g:nth-of-type(1) > rect': {transform: `translateX(${close}px)`},
		'#boats > g:nth-of-type(2) > path': {transform: `translateX(${-close}px)`},
		'#boats > g:nth-of-type(2) > rect': {transform: `translateX(${-close}px)`},
		helicopter: {opacity: p(t, 0, 1), transform: `translate(${-500 * p(t, 0, 35, ease.inOutSine)}px, ${wave(t, 2.2, 8)}px)`},
		// Зерно плёнки «бежит»: новый случайный сдвиг каждые 2 кадра (атрибут opacity группы не трогаем).
		'film-grain': {transform: `translate(${(rand(k2) - 0.5) * 120}px, ${(rand(k2 + 999) - 0.5) * 80}px)`},
		title: {opacity: p(t, 3, 4), transform: `translateY(${mix(14, 0, p(t, 3, 4, ease.outCubic))}px)`},
		'label-method': {opacity: p(t, 12, 13), transform: `translateY(${mix(12, 0, p(t, 12, 13, ease.outCubic))}px)`},
	};
	ORCA_C.forEach(([cx, cy], i) => {
		const dx = (cx - 930) * (sx - 1) + thrash * wave(t, 0.7 + 0.15 * i, 30, i * 0.3);
		const dy = wave(t, 2.4 + 0.3 * i, 6, i * 0.2) + thrash * wave(t, 0.55 + 0.1 * i, 18, i * 0.5);
		styles[`orca-${i + 1}`] = {
			opacity: p(t, 0, 1),
			transform: `translate(${dx}px, ${dy}px) rotate(${thrash * wave(t, 0.6 + 0.12 * i, 6, i * 0.4)}deg)`,
			origin: [cx, cy],
		};
	});
	// Мерцание яркости старой плёнки ±5 %.
	const flicker = 0.05 + 0.05 * (rand(k2 + 31) - 0.5) * 2;
	return (
		<AbsoluteFill>
			<SvgScene
				dir={`${DIR}/scene-01_capture-era`}
				layers={['00_background', '10_sea', '20_net', '30_orcas', '40_boats', '50_helicopter', '60_grain', '90_labels']}
				camera={(tt) => ({scale: 1.02 + 0.05 * p(tz(tt), 0, 16)})}
				animate={() => styles}
			/>
			<Veil opacity={flicker} color="#1a1008" />
		</AbsoluteFill>
	);
};

// ─── Сцена 02 — Старые матриархи помнят (35–60) ───────────────────
const BARS: [string, number, number][] = [
	['bar-female', 36, 360],
	['bar-human', 38, 520],
	['bar-male', 38.4, 680],
];
export const Scene02: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const styles: Record<string, ElStyle> = {
		bg: fade(t, 35, 35.6),
		title: {opacity: p(t, 35, 35.6), transform: `translateY(${mix(14, 0, p(t, 35, 35.8, ease.outCubic))}px)`},
		'year-axis': {draw: p(t, 35, 36.2, ease.outCubic), opacity: p(t, 35, 35.4)},
		'memory-marker': {
			opacity: p(t, 39.6, 40.6) * (0.75 + 0.25 * Math.sin((t - 39.6) * 3)),
			transform: `scaleY(${mix(0.6, 1, p(t, 39.6, 40.6, ease.outBack(1.4)))})`,
			origin: [943, 360],
		},
		'label-memory': {opacity: p(t, 41, 42), transform: `translateY(${mix(12, 0, p(t, 41, 42, ease.outCubic))}px)`},
	};
	BARS.forEach(([id, t0, cy], i) => {
		const dur = i === 0 ? 2 : 1;
		const k = p(t, t0, t0 + dur, ease.inOutCubic);
		styles[id] = {opacity: p(t, t0 - 0.3, t0), transform: `translateY(${wave(t, 3.5, 2, i * 0.3)}px)`};
		styles[`#${id} rect`] = {transform: `scaleX(${k})`, origin: [560, cy]};
		styles[`#${id} text:nth-of-type(2)`] = {opacity: p(t, t0 + dur - 0.2, t0 + dur + 0.3)};
	});
	return (
		<SvgScene
			dir={`${DIR}/scene-02_matriarch-lifespan`}
			layers={['00_background', '10_lifespan-bars', '20_memory-marker', '30_axis', '90_labels']}
			camera={(tt) => ({scale: 1 + 0.02 * p(tz(tt), 35, 46, ease.inOutSine), focus: [mix(960, 990, p(tz(tt), 35, 46)), 540 + 20 * p(tz(tt), 35, 46)]})}
			animate={() => styles}
		/>
	);
};

// ─── Сцена 03 — Правило матриарха (60–80) ─────────────────────────
/** Звуковые волны от головы матриарха к семье — вместо «облачка» с текстом диктора. */
const Calls: React.FC<{t: number}> = ({t}) => {
	if (t < 63) return null;
	const [cx, cy] = [800, 600];
	const arcs = [0, 1, 2, 3].map((i) => {
		const ph = ((t - 63) / 1.4 + i / 4) % 1;
		const r = 40 + 520 * ph;
		const a = (40 * Math.PI) / 180;
		const d = `M${cx + r * Math.cos(-a)},${cy + r * Math.sin(-a)} A${r},${r} 0 0 1 ${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`;
		const o = Math.sin(Math.PI * ph) * p(t, 63, 63.8) * (1 - p(t, 69, 71));
		return <path key={i} d={d} fill="none" stroke="#bfe6ff" strokeWidth={6 * (1 - 0.5 * ph)} strokeLinecap="round" opacity={0.6 * o} />;
	});
	return (
		<svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
			{arcs}
		</svg>
	);
};
const FAM: [string, number][] = [
	['fam-1', 0],
	['fam-2', 0.25],
	['fam-calf', 0.5],
];
export const Scene03: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const styles: Record<string, ElStyle> = {
		bg: fade(t, 60, 60.6),
		matriarch: {
			opacity: p(t, 60, 60.8),
			transform: `translate(${30 * p(t, 60, 80)}px, ${wave(t, 3.2, 8)}px) rotate(${wave(t, 3.2, 1, 0.25)}deg)`,
			origin: [500, 600],
		},
		'speech-bubble': HIDE,
		'label-hypothesis': {opacity: p(t, 69, 70), transform: `translateY(${mix(12, 0, p(t, 69, 70, ease.outCubic))}px)`},
	};
	FAM.forEach(([id, d], i) => {
		const k = p(t, 60 + d, 62 + d, ease.outCubic);
		// На «главное правило» семья чуть подаётся к матриарху.
		const lean = -40 * p(t, 64 + d, 66.5 + d, ease.inOutSine);
		styles[id] = {
			opacity: p(t, 60 + d, 60.8 + d),
			transform: `translate(${300 * (1 - k) + lean + wave(t, 2.6 + 0.3 * i, 10, i * 0.2)}px, ${wave(t, 2.1 + 0.2 * i, 7, i * 0.35)}px)`,
		};
	});
	return (
		<SvgScene
			dir={`${DIR}/scene-03_matriarch-rule`}
			layers={['00_background', '10_matriarch', '20_family', '30_bubble', '90_labels']}
			camera={(tt) => ({scale: 1.02 + 0.05 * p(tz(tt), 60, 72), focus: [960 - 40 * p(tz(tt), 60, 72), 560]})}
			animate={() => styles}
		>
			<Calls t={t} />
		</SvgScene>
	);
};

// ─── Сцена 04 — Осталось менее 75 (80–110) ────────────────────────
/** Южные резиденты по переписям Center for Whale Research: пик 98 (1995) → 76 (1 июля 2026). */
const PEAK = 98;
const NOW = 76;
const COLS = 14;
// Какие значки «гаснут» (22 из 98): равномерно по сетке, детерминированно.
const LOST = new Set(Array.from({length: PEAK - NOW}, (_, k) => Math.round(((k + 0.5) * PEAK) / (PEAK - NOW)) % PEAK));
const ORCA_D =
	'M1000,10 C995,-20 960,-50 900,-70 C800,-98 680,-108 570,-106 C548,-170 528,-250 505,-290 C494,-230 478,-160 455,-102 C340,-80 220,-48 112,-14 C84,-12 62,-32 34,-72 C24,-86 8,-90 0,-86 C18,-50 38,-22 56,0 C38,22 18,50 0,86 C8,90 24,86 34,72 C62,32 84,12 112,14 C220,44 360,82 520,90 C700,96 860,80 950,50 C985,38 1000,25 1000,10 Z';
const BELLY_D = 'M990,30 C940,60 840,80 700,84 C600,86 520,78 470,70 C560,96 720,100 860,82 C930,72 975,52 990,30 Z';

export const Scene04: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const appear = p(t, 80.8, 82.8);
	const fall = p(t, 83.2, 85, ease.inOutCubic);
	const shown = Math.floor(appear * PEAK + 0.0001);
	const count = t < 83.2 ? shown : Math.round(mix(PEAK, NOW, fall));
	const styles: Record<string, ElStyle> = {
		bg: fade(t, 80, 80.6),
		population: HIDE,
		bus: HIDE,
		title: HIDE,
		'label-bus': HIDE,
		'label-causes': HIDE,
		'cause-salmon': {transform: `scale(${p(t, 87.4, 88.0, ease.outBack(1.6))})`, origin: [1480, 820]},
		'cause-noise': {transform: `scale(${p(t, 88.4, 89.0, ease.outBack(1.6))})`, origin: [1700, 820]},
	};
	for (let k = 1; k <= 3; k++) {
		styles[`#cause-noise path:nth-of-type(${k})`] = {opacity: 0.45 + 0.55 * Math.max(0, Math.sin(2 * Math.PI * ((t - 89) / 1.2 - k * 0.18)))};
	}
	const icons = [];
	for (let i = 0; i < PEAK; i++) {
		const col = i % COLS;
		const row = Math.floor(i / COLS);
		const x = 205 + col * 112;
		const y = 300 + row * 64;
		const on = p(t, 80.8 + i * 0.02, 81.05 + i * 0.02);
		const lost = LOST.has(i) ? fall : 0;
		icons.push(
			<g key={i} transform={`translate(${x},${y + wave(t, 3 + (i % 5) * 0.3, 3, i * 0.07)}) scale(0.075)`} opacity={on * mix(1, 0.18, lost)}>
				<path d={ORCA_D} fill={lost > 0.5 ? '#3d4a55' : '#101215'} />
				<path d={BELLY_D} fill="#f2f4f5" opacity={1 - lost} />
			</g>,
		);
	}
	const year = t < 83.6 ? '1995' : '2026';
	return (
		<SvgScene
			dir={`${DIR}/scene-04_last-75`}
			layers={['00_background', '10_population', '20_bus', '30_causes', '90_labels']}
			camera={(tt) => ({scale: 1.01 + 0.03 * p(tz(tt), 80, 100), focus: [960, 560]})}
			animate={() => styles}
		>
			<svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
				<rect x={150} y={250} width={1620} height={500} rx={24} fill="#3a8fbf" opacity={0.45 * p(t, 80.4, 81)} />
				{icons}
				<g opacity={p(t, 80.8, 81.2)} fontFamily="Manrope, sans-serif" textAnchor="middle">
					<text x={960} y={140} fontSize={44} fontWeight={800} fill="#cfe3f1">Южные резиденты</text>
					<text x={960} y={222} fontSize={76} fontWeight={900} fill={t < 83.2 ? '#ffffff' : '#ffb547'}>{`${year}: ${count}`}</text>
				</g>
				<text x={960} y={810} fontFamily="Manrope, sans-serif" fontSize={26} fontWeight={700} fill="#9fc3dc" textAnchor="middle" opacity={p(t, 85, 85.8)}>
					пик — 98 косаток (1995) · перепись 1 июля 2026 — 76
				</text>
			</svg>
		</SvgScene>
	);
};

// ─── Сцена 05 — Ирония названия (110–125) ─────────────────────────
export const Scene05: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const nw = p(t, 117.6, 119, ease.outCubic);
	return (
		<SvgScene
			dir={`${DIR}/scene-05_irony`}
			layers={['00_background', '10_old-name', '20_list', '30_new-word']}
			camera={(tt) => ({scale: 1.02 + 0.05 * p(tz(tt), 110, 125)})}
			animate={() => ({
				'old-name': {
					opacity: p(t, 111, 112) * mix(1, 0.45, p(t, 117.2, 118)),
					transform: `scale(${mix(1.1, 1, p(t, 111, 112, ease.outCubic))}) translateY(${-6 * p(t, 111, 125)}px)`,
					origin: [960, 380],
				},
				strike: {opacity: p(t, 116.6, 116.7), transform: `scaleX(${p(t, 116.6, 117.2, ease.inOutCubic)})`, origin: [380, 390]},
				'human-deeds': HIDE,
				'new-word': {
					opacity: nw,
					letterSpacing: mix(20, 0, nw),
					transform: `translateY(${mix(16, 0, nw)}px)`,
					filter: glow(nw * (0.7 + 0.3 * Math.sin((t - 117.6) * 2.2)), '#ffb547'),
				},
			})}
		/>
	);
};

// ─── Сцена 06 — Финал на закате (125–150) ─────────────────────────
const FINS: [string, number, number][] = [
	['fin-1', 131, 150],
	['fin-2', 131.8, 110],
	['fin-3', 132.6, 160],
	['fin-4', 133.4, 90],
];
type Phase = 'a' | 'b' | 'c';
/** Камера трёх фаз финала (разные крупности, чтобы фазы не повторяли друг друга). */
const finaleCamera = (phase: Phase, tzt: number): {scale: number; focus: [number, number]} => {
	if (phase === 'b') {
		// Крупно: плавники на горизонте, лёгкая панорама вправо.
		const k = p(tzt, 135, 145, ease.inOutSine);
		return {scale: mix(1.75, 1.6, k), focus: [mix(1000, 1120, k), 590]};
	}
	if (phase === 'c') {
		// Ниже горизонта: солнечная дорожка и садящееся солнце.
		const k = p(tzt, 143.5, 150, ease.inOutSine);
		return {scale: mix(1.7, 1.55, k), focus: [mix(920, 960, k), mix(760, 730, k)]};
	}
	const k = p(tzt, 125, 131, ease.inOutSine);
	return {scale: mix(1.45, 1.03, k) + 0.02 * p(tzt, 131, 150), focus: [960, mix(540 / 1.45, 540, k)]};
};
const Finale: React.FC<P & {phase: Phase}> = ({tz, phase}) => {
	const t = useT(tz);
	const sunD = 90 * p(t, 140, 148, ease.inOutSine);
	const styles: Record<string, ElStyle> = {
		stars: {opacity: 0.6 + 0.3 * Math.sin(t * 1.3)},
		// Солнце садится за горизонт y = 620: нижняя часть ниже горизонта обрезана (bbox 490…730).
		sun: {transform: `translateY(${sunD}px)`, clipPath: `inset(0 0 ${Math.min(100, ((110 + sunD) / 240) * 100)}% 0)`, filter: glow(0.8, '#ffb547')},
		'line-1': HIDE,
		'line-2': HIDE,
	};
	for (let i = 1; i <= 24; i += 3) {
		styles[`#stars circle:nth-of-type(${i})`] = {opacity: 0.25 + 0.75 * Math.max(0, Math.sin(t * (1.6 + i * 0.07) + i))};
	}
	for (let i = 1; i <= 10; i++) {
		const base = 0.8 - 0.07 * (i - 1);
		styles[`#sea-glint rect:nth-of-type(${i})`] = {
			opacity: (base + 0.2 * Math.sin(t * 2.3 + i * 0.9)) * mix(1, 0.6, p(t, 140, 148)),
			transform: `translateX(${wave(t, 3 + i * 0.2, 8, i * 0.13)}px)`,
		};
	}
	FINS.forEach(([id, t0, h], i) => {
		const k = p(t, t0, t0 + 2.2, ease.outCubic);
		const sink = 80 * (1 - k);
		styles[id] = {
			opacity: p(t, t0, t0 + 0.4),
			transform: `translate(${160 * p(t, 131, 150, ease.inOutSine) + wave(t, 3 + i * 0.4, 6, i * 0.2)}px, ${sink + wave(t, 2.4 + i * 0.3, 3, i * 0.3)}px)`,
			clipPath: `inset(0 0 ${Math.min(100, (sink / h) * 100)}% 0)`,
		};
	});
	return (
		<AbsoluteFill>
			<SvgScene
				dir={`${DIR}/scene-06_finale`}
				layers={['00_background', '10_stars', '20_sun', '30_fins', '40_sea-glint', '90_labels']}
				camera={(tt) => finaleCamera(phase, tz(tt))}
				animate={() => styles}
			/>
			<Veil opacity={phase === 'c' ? Math.max(0.3 * p(t, 144, 148), p(t, 148, 150, ease.inOutSine)) : 0} />
		</AbsoluteFill>
	);
};
export const Scene06: React.FC<P> = ({tz}) => <Finale tz={tz} phase="a" />;
export const Scene06b: React.FC<P> = ({tz}) => <Finale tz={tz} phase="b" />;
export const Scene06c: React.FC<P> = ({tz}) => <Finale tz={tz} phase="c" />;

/** Звуковые акценты ТЗ (время ТЗ). В начале главы — только музыка. */
export const SCENE_SFX: {tz: number; src: string; volume: number}[] = [
	{tz: 7.0, src: 'sfx/creak.wav', volume: 0.25},
	{tz: 63.0, src: 'sfx/clicks.wav', volume: 0.3},
	{tz: 81.0, src: 'sfx/tick.wav', volume: 0.2},
	{tz: 86.0, src: 'sfx/whoosh.wav', volume: 0.25},
	{tz: 88.4, src: 'sfx/drone.wav', volume: 0.25},
	{tz: 116.6, src: 'sfx/swish.wav', volume: 0.3},
	{tz: 131.0, src: 'sfx/orca-calls-a.wav', volume: 0.25},
	{tz: 147.0, src: 'sfx/blow.wav', volume: 0.35},
];
