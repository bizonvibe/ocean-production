import {useCurrentFrame, useVideoConfig} from 'remotion';
import {SvgScene, type ElStyle} from '../../../svg/SvgScene';
import {ease, mix, p, wave, type TimeMap} from '../../../svg/motion';
import {DIR} from './paths';

/**
 * Глава 3 «Анатомия и калорийный расчёт» (сценарий «Загадка косаток») — 7 сцен по ТЗ ocean-animations
 * (projects/orcas/03_kaloriynyy-raschet/README.md). Времена в коде — секунды ТЗ.
 * Подписи, повторяющие диктора, скрыты: «биомусор и фастфуд…», «значит, дело не только в калориях», «кости и резина…».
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

// ─── Сцена 01 — Сколько нужно косатке (0–35) ──────────────────────
export const Scene01: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const styles: Record<string, ElStyle> = {
		bg: fade(t, 0, 1),
		ice: {opacity: p(t, 0, 1), transform: `translateX(${wave(t, 6, 10)}px)`},
		orca: {opacity: p(t, 0, 1), transform: `translate(${60 * p(t, 0, 35)}px, ${wave(t, 2.6, 6)}px)`},
		title: fade(t, 0.2, 1),
		thermometer: fade(t, 4.6, 5.4),
		// уровень столбика падает: срезаем сверху (bbox прямоугольника столбика)
		'#thermometer rect:nth-of-type(2)': {clipPath: `inset(${70 * p(t, 6, 7, ease.inOutCubic)}% 0 0 0)`},
		'label-need': fade(t, 11, 11.8),
		'label-food': fade(t, 11.4, 12.2),
		'label-burgers': fade(t, 15, 15.6),
	};
	for (let i = 1; i <= 40; i++) {
		const t0 = 12 + (i - 1) * 0.07;
		const off = 15.6 + (40 - i) * 0.5; // гаснут по одному с конца — энергия «сгорает»
		styles[`#burgers > g:nth-of-type(${i})`] = {opacity: p(t, t0, t0 + 0.15) * mix(1, 0.25, p(t, off, off + 0.4))};
	}
	return (
		<SvgScene
			dir={`${DIR}/scene-01_calorie-need`}
			layers={['00_background', '10_ice', '20_orca', '30_thermo', '40_burgers', '90_labels']}
			camera={(tt) => ({scale: 1.02 + 0.04 * p(tz(tt), 0, 20)})}
			animate={() => styles}
		/>
	);
};

// ─── Сцена 02 — Тюлень: шуба из жира (35–55) ──────────────────────
export const Scene02: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const out = p(t, 37.2, 38.6, ease.outCubic);
	const pulse = Math.sin(Math.PI * p(t, 39.6, 40.6));
	return (
		<SvgScene
			dir={`${DIR}/scene-02_seal-blubber`}
			layers={['00_background', '10_seal', '20_cut-line', '30_section', '90_labels']}
			camera={(tt) => ({scale: 1.02 + 0.04 * p(tz(tt), 35, 50)})}
			animate={() => ({
				bg: fade(t, 35, 35.6),
				seal: {opacity: p(t, 35, 35.6), transform: `translateY(${wave(t, 3, 5)}px)`},
				title: fade(t, 35, 35.6),
				'cut-line': {clipPath: `inset(0 0 ${(1 - p(t, 36.4, 37.2)) * 100}% 0)`},
				'seal-section': {
					opacity: p(t, 37.2, 37.5),
					transform: `translateX(${-740 * (1 - out)}px) scale(${mix(0.2, 1, out) * (1 + 0.03 * pulse)})`,
					origin: [1300, 560],
					filter: glow(pulse, '#f3d36b'),
				},
				'label-callouts': fade(t, 39.6, 40.4),
				'label-blubber': fade(t, 40.6, 41.2),
				'label-energy': fade(t, 42, 42.6),
			})}
		/>
	);
};

// ─── Сцена 03 — Человек: вода и кости (55–80) ─────────────────────
export const Scene03: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const k = p(t, 55, 56, ease.outCubic);
	const styles: Record<string, ElStyle> = {
		bg: fade(t, 55, 55.6),
		title: fade(t, 55, 55.8),
		'human-section': {opacity: k, transform: `scale(${mix(0.8, 1, k) * (1 + 0.01 * Math.sin(t * 1.6))})`, origin: [520, 560]},
		'label-bar': fade(t, 56.6, 57.2),
		'label-thin': fade(t, 59, 59.6),
		'wetsuit-ring': {opacity: p(t, 62, 62.4), transform: `rotate(${mix(-90, 0, p(t, 62, 63.6, ease.outCubic))}deg)`, origin: [520, 560]},
		'#wetsuit-ring circle': {clipPath: `inset(0 ${(1 - p(t, 62, 63.6)) * 100}% 0 0)`},
	};
	for (let i = 1; i <= 4; i++) {
		const t0 = 57 + (i - 1) * 0.75;
		styles[`#composition rect:nth-of-type(${i})`] = {clipPath: `inset(0 ${(1 - p(t, t0, t0 + 0.7, ease.outCubic)) * 100}% 0 0)`};
		styles[`#composition text:nth-of-type(${i})`] = fade(t, t0 + 0.4, t0 + 0.9);
	}
	return (
		<SvgScene
			dir={`${DIR}/scene-03_human-section`}
			layers={['00_background', '10_section', '20_wetsuit-label', '30_composition', '90_labels']}
			camera={(tt) => ({scale: 1.02 + 0.04 * p(tz(tt), 55, 70)})}
			animate={() => styles}
		/>
	);
};

// ─── Сцена 04 — Невыгодный обмен (80–92) ──────────────────────────
export const Scene04: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const tilt = p(t, 85.6, 87, ease.outBack(1.8));
	const styles: Record<string, ElStyle> = {
		bg: fade(t, 80, 80.6),
		fulcrum: fade(t, 80, 80.6),
		title: fade(t, 80, 80.6),
		'balance-beam': {opacity: p(t, 80, 80.6), transform: `rotate(${mix(-6, 0, tilt)}deg)`, origin: [960, 642]},
		'pan-gain': {transform: `scale(${p(t, 84, 84.6, ease.outBack(1.6))})`, origin: [590, 600]},
		'label-gain': fade(t, 84.4, 85),
		'label-cost': HIDE,
	};
	for (let i = 1; i <= 10; i++) {
		const t0 = 81 + (i - 1) * 0.15;
		styles[`#pan-cost rect:nth-of-type(${i})`] = {opacity: p(t, t0, t0 + 0.1), transform: `translateY(${-400 * (1 - p(t, t0, t0 + 0.4, ease.inQuad))}px)`};
	}
	return (
		<SvgScene
			dir={`${DIR}/scene-04_energy-balance`}
			layers={['00_background', '10_fulcrum', '20_balance-beam', '90_labels']}
			camera={(tt) => ({scale: 1.02 + 0.04 * p(tz(tt), 80, 92)})}
			animate={() => styles}
		/>
	);
};

// ─── Сцена 05 — Медленные и шумные (92–108) ───────────────────────
export const Scene05: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const bar = (t0: number, t1: number, oy: number, e = ease.outCubic): ElStyle => ({transform: `scaleX(${p(t, t0, t1, e)})`, origin: [420, oy]});
	const ring = t >= 100 ? (t - 100) % 1 : -1;
	return (
		<SvgScene
			dir={`${DIR}/scene-05_speed-noise`}
			layers={['00_background', '10_speed-bars', '20_icons', '30_noise', '90_labels']}
			camera={(tt) => ({scale: 1.02 + 0.03 * p(tz(tt), 92, 108)})}
			animate={() => ({
				bg: fade(t, 92, 92.6),
				title: fade(t, 92, 92.6),
				'bar-phelps': bar(93, 94, 300),
				'bar-bike': bar(94.4, 95.4, 460),
				'bar-orca': bar(96, 97.6, 620, ease.outExpo),
				'icon-car': {opacity: p(t, 97.2, 97.6), transform: `translateX(${-300 * (1 - p(t, 97.2, 98, ease.outCubic))}px)`},
				'label-ratio': fade(t, 97.8, 98.4),
				'noise-rings': ring < 0 ? HIDE : {opacity: 1 - ring, transform: `scale(${mix(0.3, 1.4, ring)})`, origin: [1580, 900]},
				'noisy-swimmer': {opacity: p(t, 99.4, 100), transform: `translateY(${t > 100 ? wave(t, 0.5, 6) : 0}px)`},
				'label-noise': fade(t, 100.4, 101),
			})}
		/>
	);
};

// ─── Сцена 06 — «Костлявый наггетс в шине» (108–122) ──────────────
export const Scene06: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const roll = p(t, 108.4, 109.4, ease.outCubic);
	const bone = p(t, 110, 111, ease.outBack(1.6));
	return (
		<SvgScene
			dir={`${DIR}/scene-06_nugget-tire`}
			layers={['00_background', '10_tire', '20_nugget', '30_bones', '90_labels']}
			camera={(tt) => ({scale: 1.02 + 0.04 * p(tz(tt), 108, 122)})}
			animate={() => ({
				title: fade(t, 108, 108.8),
				tire: {
					opacity: p(t, 108.4, 108.6),
					transform: `translateX(${-1200 * (1 - roll)}px) rotate(${-360 * (1 - roll) + 20 * p(t, 112.4, 122)}deg)`,
					origin: [960, 560],
				},
				nugget: {opacity: p(t, 109.4, 109.5), transform: `translateY(${-500 * (1 - p(t, 109.4, 110.2, ease.outBounce))}px)`},
				bones: {opacity: bone > 0 ? 1 : 0, transform: `scale(${bone}) rotate(${wave(t, 3, 4)}deg)`, origin: [960, 560]},
				'label-junk': HIDE,
			})}
		/>
	);
};

// ─── Сцена 07 — Не только калории (122–150) ───────────────────────
export const Scene07: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const spit = p(t, 131, 132.4, ease.outCubic);
	const q = p(t, 134, 134.8, ease.outBack(2));
	return (
		<SvgScene
			dir={`${DIR}/scene-07_not-only-calories`}
			layers={['00_background', '10_liver-callback', '20_orca', '30_neoprene', '40_question', '90_labels']}
			camera={(tt) => ({scale: 1.02 + 0.04 * p(tz(tt), 122, 145)})}
			animate={() => ({
				bg: fade(t, 122, 122.6),
				orca: {opacity: p(t, 122, 122.8), transform: `translate(${wave(t, 4, 12)}px, ${wave(t, 2.6, 6)}px)`},
				'liver-callback': {opacity: p(t, 127, 128), transform: `scale(${mix(0.8, 1, p(t, 127, 128, ease.outBack(1.3)))})`, origin: [460, 410]},
				'neoprene-spit': {
					opacity: p(t, 131, 131.3),
					transform: `translate(${-120 * (1 - spit)}px, ${-20 * (1 - spit)}px) rotate(${40 * spit}deg)`,
					origin: [1520, 680],
				},
				'question-mark': {opacity: q > 0 ? 1 : 0, transform: `scale(${q}) rotate(${t > 134.8 ? wave(t, 2, 4) : 0}deg)`, origin: [1500, 320]},
				'label-conclusion': HIDE,
			})}
		/>
	);
};

/** Звуковые акценты ТЗ (время ТЗ). */
export const SCENE_SFX: {tz: number; src: string; volume: number}[] = [
	{tz: 6.0, src: 'sfx/hiss.wav', volume: 0.2},
	{tz: 37.2, src: 'sfx/swish.wav', volume: 0.25},
	{tz: 62.0, src: 'sfx/swish.wav', volume: 0.2},
	{tz: 81.2, src: 'sfx/thud.wav', volume: 0.3},
	{tz: 82.0, src: 'sfx/thud.wav', volume: 0.3},
	{tz: 85.8, src: 'sfx/creak.wav', volume: 0.35},
	{tz: 96.0, src: 'sfx/whoosh.wav', volume: 0.3},
	{tz: 108.4, src: 'sfx/whoosh.wav', volume: 0.25},
	{tz: 109.8, src: 'sfx/clack.wav', volume: 0.4},
	{tz: 131.0, src: 'sfx/swish.wav', volume: 0.25},
	{tz: 134.0, src: 'sfx/ding.wav', volume: 0.25},
];
