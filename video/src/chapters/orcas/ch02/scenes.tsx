import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {SvgScene, type ElStyle} from '../../../svg/SvgScene';
import {ease, mix, p, wave, type TimeMap} from '../../../svg/motion';
import {DIR} from './paths';

/**
 * Глава 2 «Механика идеального убийцы» (сценарий «Загадка косаток») — 8 сцен по ТЗ ocean-animations
 * (projects/orcas/02_mekhanika-ubiytsy/README.md). Времена в коде — секунды ТЗ.
 * Подписи, повторяющие слова диктора, скрыты (субтитров нет): заголовки шагов остаются только цифрой,
 * «жестокие охотники», «тоническая иммобилизация», «туша выброшена», «акулы уплывают», вопрос в конце.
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
/** Номер шага остаётся, текст заголовка (повтор диктора) скрыт. */
const stepNumber = (t: number, t0: number): Record<string, ElStyle> => ({
	'step-label': {opacity: p(t, t0, t0 + 0.6), transform: `scale(${mix(0.6, 1, p(t, t0, t0 + 0.6, ease.outBack(1.6)))})`, origin: [140, 100]},
	'#step-label text:nth-of-type(2)': HIDE,
});
const Flash: React.FC<{opacity: number; color?: string}> = ({opacity, color = '#ffffff'}) =>
	opacity > 0.001 ? <AbsoluteFill style={{backgroundColor: color, opacity, pointerEvents: 'none'}} /> : null;

// ─── Сцена 01 — Миф «морская панда» (0–30) ────────────────────────
export const Scene01: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const strike = (t0: number) => Math.max(0, 1 - Math.abs(t - t0) / 0.12);
	const bolt = Math.max(strike(9), strike(15), strike(23));
	const tear = p(t, 8.4, 9.6, ease.inCubic);
	const leave = p(t, 26, 30, ease.inCubic);
	return (
		<AbsoluteFill>
			<SvgScene
				dir={`${DIR}/scene-01_panda-myth`}
				layers={['00_storm', '10_cute-left', '15_cute-right', '20_tear-edge', '90_labels']}
				camera={(tt) => ({scale: 1.02 + 0.04 * p(tz(tt), 0, 30)})}
				animate={() => ({
					'#storm > path:nth-of-type(1)': {transform: `translateX(${wave(t, 3.2, 40)}px)`},
					'#storm > path:nth-of-type(2)': {transform: `translateX(${wave(t, 2.6, 40, 0.3)}px)`},
					'#storm > path:nth-of-type(3)': {transform: `translateX(${wave(t, 2.1, 40, 0.6)}px)`},
					lightning: {opacity: bolt},
					'cute-left': {
						opacity: p(t, 0, 1),
						transform: `translate(${-900 * leave}px, ${t < 8.4 ? wave(t, 1.4, 10) : 0}px) rotate(${-15 * leave}deg)`,
						origin: [480, 540],
					},
					'cute-right': {opacity: p(t, 0, 1), transform: `translateX(${700 * tear}px) rotate(${25 * tear}deg)`, origin: [960, 540]},
					'tear-edge': {draw: p(t, 7.6, 8.4), opacity: 1 - leave},
					'label-panda': {opacity: p(t, 3.6, 4.4) * (1 - leave), transform: `scale(${mix(0.8, 1, p(t, 3.6, 4.4, ease.outBack(1.4)))})`, origin: [560, 180]},
					'label-truth': HIDE,
				})}
			/>
			<Flash opacity={bolt * 0.35} />
		</AbsoluteFill>
	);
};

// ─── Сцена 02 — Шаг 1: удар хвостом снизу (30–42) ─────────────────
export const Scene02: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const rise = p(t, 31, 34, ease.outCubic);
	const swing = t >= 35 && t < 35.4 ? -25 * Math.sin((Math.PI * (t - 35)) / 0.4) : 0;
	const burst = p(t, 35.2, 35.6);
	const knock = p(t, 35.6, 36.2, ease.outCubic);
	return (
		<SvgScene
			dir={`${DIR}/scene-02_tail-strike`}
			layers={['00_background', '10_shark', '20_orca', '30_vortex', '40_strike', '90_labels']}
			camera={(tt) => ({scale: 1.02 + 0.05 * p(tz(tt), 30, 42)})}
			animate={() => ({
				bg: fade(t, 30, 30.6),
				shark: {
					opacity: p(t, 30, 30.6),
					transform: `translate(${60 * p(t, 30, 42)}px, ${-40 * knock + wave(t, 2.4, 4)}px) rotate(${-12 * knock}deg)`,
					origin: [1060, 400],
				},
				orca: {
					opacity: p(t, 30.6, 31.4),
					transform: `translate(${-300 * (1 - rise)}px, ${300 * (1 - rise)}px) rotate(${swing}deg)`,
					origin: [680, 620],
				},
				'strike-burst': {opacity: t < 35.2 ? 0 : 1 - burst, transform: `scale(${mix(0.3, 1.2, burst)})`, origin: [1060, 470]},
				vortex: {
					opacity: p(t, 35.4, 36),
					transform: `rotate(${540 * p(t, 35.4, 38, ease.outCubic) + 40 * Math.max(0, t - 38)}deg) scale(${mix(0.5, 1, p(t, 35.4, 36.4))})`,
					origin: [1060, 440],
				},
				'label-vortex': fade(t, 36, 36.6),
				...stepNumber(t, 30.4),
			})}
		/>
	);
};

// ─── Сцена 03 — Шаг 2: акула замирает (42–55) ─────────────────────
export const Scene03: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const flip = p(t, 43.4, 45.4, ease.inOutCubic);
	const z = t > 47.4 ? ((t - 47.4) % 1.8) / 1.8 : -1;
	return (
		<SvgScene
			dir={`${DIR}/scene-03_tonic-immobility`}
			layers={['00_background', '10_shark-flipped', '20_vortex', '30_freeze', '40_inset', '90_labels']}
			camera={(tt) => ({scale: 1.02 + 0.04 * p(tz(tt), 42, 55)})}
			animate={() => ({
				shark: {transform: `rotate(${-180 * (1 - flip)}deg) translateY(${t < 45.4 ? wave(t, 1.1, 6) : 0}px)`, origin: [1030, 470]},
				vortex: {
					opacity: t < 45.4 ? p(t, 42.4, 43.2) : mix(1, 0.3, p(t, 45.4, 46)),
					transform: `rotate(${720 * p(t, 43.4, 45.4, ease.inOutCubic) + 30 * Math.max(0, t - 45.4)}deg)`,
					origin: [1040, 470],
				},
				'freeze-ring': {opacity: p(t, 47, 47.6), transform: `scale(${mix(1.15, 1, p(t, 47, 48, ease.outCubic))})`, origin: [1030, 470]},
				zzz: z < 0 ? HIDE : {opacity: Math.sin(Math.PI * z), transform: `translateY(${-40 * z}px)`},
				'label-paralysis': HIDE,
				'inset-scientists': {opacity: p(t, 49, 50), transform: `scale(${mix(0.8, 1, p(t, 49, 50, ease.outBack(1.3)))})`, origin: [360, 830]},
				...stepNumber(t, 42),
			})}
		/>
	);
};

// ─── Сцена 04 — Шаг 3: держит под водой (55–63) ───────────────────
export const Scene04: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const push = `translateX(${80 * p(t, 56, 63, ease.inOutSine)}px)`;
	const blink = t > 58.8 ? 0.55 + 0.45 * Math.cos((t - 58.8) * 7) : 1;
	return (
		<AbsoluteFill>
			<SvgScene
				dir={`${DIR}/scene-04_hold-underwater`}
				layers={['00_background', '10_shark', '20_orca', '30_gills', '90_labels']}
				camera={(tt) => ({scale: 1.03 + 0.04 * p(tz(tt), 55, 63)})}
				animate={() => ({
					bg: fade(t, 55, 55.6),
					shark: {opacity: p(t, 55, 55.6), transform: push},
					orca: {opacity: p(t, 55, 55.6), transform: `${push} translateY(${wave(t, 2.2, 5)}px)`},
					'no-water-flow': {transform: `scale(${p(t, 58, 58.8, ease.outBack(1.8))})`, origin: [1180, 360], opacity: blink},
					'label-gills': fade(t, 58.8, 59.4),
					...stepNumber(t, 55.2),
				})}
			/>
			<Flash opacity={Math.max(0, 1 - Math.abs(t - 62.95) / 0.08)} />
		</AbsoluteFill>
	);
};

// ─── Сцена 05 — Шаг 4: печень как паста из тюбика (63–82) ─────────
export const Scene05: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const squeeze = p(t, 67.4, 68.4, ease.inOutCubic);
	const out = p(t, 67.6, 69.6, ease.inCubic);
	const sink = p(t, 70.4, 72.5, ease.inCubic);
	const scan = p(t, 63, 64.2);
	return (
		<SvgScene
			dir={`${DIR}/scene-05_liver-xray`}
			layers={['00_background', '10_shark-xray', '20_liver', '30_cut', '40_tube', '90_labels']}
			camera={(tt) => ({scale: 1.02 + 0.04 * p(tz(tt), 63, 82)})}
			animate={() => ({
				'shark-xray': {
					clipPath: `inset(0 0 ${(1 - scan) * 100}% 0)`,
					opacity: mix(1, 0.3, sink) * (0.92 + 0.08 * Math.sin(t * 9)),
					transform: `translateY(${400 * sink}px) rotate(${10 * sink}deg)`,
					origin: [900, 560],
				},
				liver: {
					opacity: p(t, 64.4, 64.8) * (1 - out),
					transform: `translate(${40 * out}px, ${260 * out}px) scale(${mix(1, 0.7, out) * (1 + 0.05 * Math.sin(Math.PI * p(t, 64.4, 65.4)))})`,
					origin: [1280, 560],
					filter: glow(p(t, 64.4, 65.4) * (1 - out), '#ffb547'),
				},
				'cut-line': {draw: p(t, 66, 66.4), opacity: 1 - sink},
				tube: {opacity: p(t, 66.8, 67.4), transform: `scaleX(${mix(1, 0.8, squeeze)})`, origin: [1340, 230]},
				'#tube path:last-of-type': {transform: `translateX(${40 * squeeze}px)`},
				'label-liver': fade(t, 69, 69.6),
				'label-discard': HIDE,
				...stepNumber(t, 63.2),
			})}
		/>
	);
};

// ─── Сцена 06 — Насколько велика печень (82–100) ──────────────────
export const Scene06: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const styles: Record<string, ElStyle> = {
		bg: fade(t, 82, 82.4),
		title: fade(t, 82, 82.6),
		pie: {opacity: p(t, 82, 82.6), transform: `scale(${mix(0.85, 1, p(t, 82, 82.8, ease.outCubic))})`, origin: [520, 560]},
		'pie-liver': {transform: `scale(${p(t, 83, 84.6, ease.outBack(1.2))})`, origin: [520, 560], filter: glow(Math.sin(Math.PI * p(t, 84.4, 86)), '#ffb547')},
		'label-pie': fade(t, 84.6, 85.2),
		'label-people': fade(t, 87.6, 88.2),
	};
	for (let i = 1; i <= 3; i++) {
		const t0 = 86 + (i - 1) * 0.4;
		const k = p(t, t0, t0 + 0.5, ease.outCubic);
		styles[`person-${i}`] = {opacity: k, transform: `translateY(${60 * (1 - k)}px)`};
	}
	return (
		<SvgScene
			dir={`${DIR}/scene-06_liver-compare`}
			layers={['00_background', '10_pie', '20_people', '90_labels']}
			camera={(tt) => ({scale: 1 + 0.04 * p(tz(tt), 82, 92)})}
			animate={() => styles}
		/>
	);
};

// ─── Сцена 07 — Стая топит синего кита (100–130) ──────────────────
const ORCAS: [string, number, number][] = [
	['orca-head-1', 600, -200],
	['orca-head-2', 700, 200],
	['orca-flank-1', 0, -500],
	['orca-flank-2', 0, 500],
	['orca-fin-1', -600, -300],
	['orca-tail-1', -800, 0],
	['orca-tail-2', -700, 300],
];
export const Scene07: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const drown = p(t, 110, 113.5, ease.inOutSine);
	const styles: Record<string, ElStyle> = {
		bg: fade(t, 100, 100.6),
		wake: {opacity: p(t, 100, 101), transform: `translateX(${wave(t, 1.6, 12)}px)`},
		'blue-whale': {
			opacity: p(t, 100, 100.8),
			transform: `translateX(${60 * p(t, 100, 130)}px) scale(${mix(1, 0.85, drown)})`,
			origin: [915, 560],
			filter: `brightness(${mix(1, 0.5, drown)})`,
		},
		title: fade(t, 101, 102),
		'role-fins': {draw: p(t, 106.4, 107.2), opacity: p(t, 106.4, 106.6)},
		'label-fins': fade(t, 106.8, 107.4),
		'role-flank': {draw: p(t, 107.6, 108.4), opacity: p(t, 107.6, 107.8)},
		'label-flank': fade(t, 108, 108.6),
		'role-head': {draw: p(t, 108.8, 109.6), opacity: p(t, 108.8, 109)},
		'label-head': fade(t, 109.2, 109.8),
		'label-size': fade(t, 113.6, 114.2),
	};
	ORCAS.forEach(([id, dx, dy], i) => {
		const t0 = 103 + i * 0.3;
		const k = p(t, t0, t0 + 1.6, ease.outCubic);
		styles[id] = {
			opacity: p(t, t0, t0 + 0.3),
			transform: `translate(${dx * (1 - k) + 60 * p(t, 100, 130) + wave(t, 2 + i * 0.3, 15, i * 0.17)}px, ${dy * (1 - k) + wave(t, 1.7 + i * 0.2, 10, i * 0.29)}px)`,
		};
	});
	return (
		<SvgScene
			dir={`${DIR}/scene-07_blue-whale-hunt`}
			layers={['00_background', '10_wake', '20_blue-whale', '30_orcas', '40_roles', '90_labels']}
			camera={(tt) => ({scale: 1.02 + 0.05 * p(tz(tt), 100, 120)})}
			animate={() => styles}
		/>
	);
};

// ─── Сцена 08 — Акулы бегут (130–150) ─────────────────────────────
export const Scene08: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const enter = p(t, 131.6, 132.6, ease.outCubic);
	const styles: Record<string, ElStyle> = {
		bg: fade(t, 130, 130.6),
		'hunting-zone': {opacity: p(t, 130, 130.8) * (0.8 + 0.2 * Math.sin(t * 1.5))},
		orca: {opacity: p(t, 131.6, 132), transform: `translateX(${-600 * (1 - enter)}px) translateY(${wave(t, 2.4, 6)}px)`},
		'flee-arrows': {draw: p(t, 133.4, 135)},
		calendar: {transform: `scale(${p(t, 136, 136.6, ease.outBack(1.5))})`, origin: [1740, 795]},
		'label-fear': HIDE,
		question: HIDE,
	};
	// Акулы: сначала в зоне (−400), на «панический страх» — к своим позициям и дальше по стрелкам.
	[
		[1, -0.3],
		[2, 0],
		[3, 0.25],
	].forEach(([i, slope]) => {
		const back = p(t, 133, 134.2, ease.outCubic);
		const flee = p(t, 134.2, 140, ease.inCubic);
		styles[`shark-${i}`] = {
			opacity: p(t, 130, 130.8) * (1 - p(t, 139, 140.5)),
			transform: `translate(${-400 * (1 - back) + 520 * flee}px, ${520 * flee * slope + wave(t, 1.3, 4, i * 0.3)}px)`,
		};
	});
	// Клетки календаря гаснут по очереди: месяцы без акул.
	for (let c = 1; c <= 12; c++) {
		styles[`#calendar rect:nth-of-type(${c + 2})`] = {opacity: 1 - 0.75 * p(t, 136.6 + c * 0.25, 136.9 + c * 0.25)};
	}
	return (
		<SvgScene
			dir={`${DIR}/scene-08_sharks-flee`}
			layers={['00_background', '10_zone', '20_orca', '30_sharks', '40_flee-arrows', '50_calendar', '90_labels']}
			camera={(tt) => ({scale: 1.02 + 0.04 * p(tz(tt), 130, 150)})}
			animate={() => styles}
		/>
	);
};

/** Звуковые акценты ТЗ (время ТЗ). */
export const SCENE_SFX: {tz: number; src: string; volume: number}[] = [
	{tz: 8.4, src: 'sfx/swish.wav', volume: 0.35},
	{tz: 9.0, src: 'sfx/thud.wav', volume: 0.35},
	{tz: 35.2, src: 'sfx/hit.wav', volume: 0.5},
	{tz: 35.4, src: 'sfx/whoosh.wav', volume: 0.25},
	{tz: 43.4, src: 'sfx/whoosh.wav', volume: 0.25},
	{tz: 58.0, src: 'sfx/beep.wav', volume: 0.2},
	{tz: 66.0, src: 'sfx/swish.wav', volume: 0.25},
	{tz: 67.6, src: 'sfx/gulp.wav', volume: 0.3},
	{tz: 70.6, src: 'sfx/thud.wav', volume: 0.3},
	{tz: 103.0, src: 'sfx/whoosh.wav', volume: 0.25},
	{tz: 110.0, src: 'sfx/drone.wav', volume: 0.3},
	{tz: 133.0, src: 'sfx/whoosh.wav', volume: 0.25},
	{tz: 142.0, src: 'sfx/click.wav', volume: 0.4},
];
