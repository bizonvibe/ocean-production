import {useCurrentFrame, useVideoConfig} from 'remotion';
import {SvgScene, type ElStyle} from '../../../svg/SvgScene';
import {ease, mix, p, rand, revealX, wave, type TimeMap} from '../../../svg/motion';
import {DIR} from './paths';

/**
 * Глава 6 «Мозг суперхищника: паралимбическая доля и психоз Тиликума» (сценарий «Загадка косаток») — 5 сцен по ТЗ
 * ocean-animations (projects/orcas/06_mozg-superkhishchnika/README.md). Времена в коде — секунды ТЗ.
 * Подписи, повторяющие диктора, скрыты: «эмоции + социальная память + сопереживание…», заголовок «А как же трагедии
 * в океанариумах?», «сонар бьётся о стены», «нападения в неволе — не охота…», «в природе есть семья, культура и свобода…».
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

// ─── Сцена 01 — Мозг весом с шар для боулинга (0–35) ──────────────
export const Scene01: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const orca = p(t, 4, 5.4, ease.spring(10, 1.6));
	const human = p(t, 7, 8, ease.outBack(1.4));
	const ball = p(t, 5.4, 6.4, ease.outBounce);
	const bottle = p(t, 8, 9, ease.outBounce);
	return (
		<SvgScene
			dir={`${DIR}/scene-01_brain-weight`}
			layers={['00_background', '10_brain-orca', '20_brain-human', '30_bowling', '40_bottle', '90_labels']}
			camera={(tt) => ({scale: 1.02 + 0.05 * p(tz(tt), 0, 16)})}
			animate={() => ({
				bg: fade(t, 0, 1),
				title: fade(t, 0.2, 1),
				'brain-orca': {
					opacity: p(t, 4, 4.3),
					transform: `translateY(${t > 5.4 ? wave(t, 3.2, 5) : 0}px) scale(${orca * (1 + 0.012 * Math.sin(t * 1.7))})`,
					origin: [560, 470],
				},
				// борозды прорисовываются на «складчатости»
				'#brain-orca path:nth-of-type(2)': {draw: p(t, 9, 11, ease.inOutCubic)},
				'label-orca': fade(t, 4.6, 5.4),
				'bowling-ball': {opacity: p(t, 5.4, 5.5), transform: `translateY(${-400 * (1 - ball)}px)`},
				'label-bowling': fade(t, 6.0, 6.6),
				'brain-human': {
					opacity: p(t, 7, 7.3),
					transform: `translateY(${t > 8 ? wave(t, 3.6, 4, 1) : 0}px) scale(${human})`,
					origin: [1360, 520],
				},
				'label-human': fade(t, 7.4, 8.2),
				'water-bottle': {opacity: p(t, 8, 8.1), transform: `translateY(${-400 * (1 - bottle)}px)`},
				'label-bottle': fade(t, 8.6, 9.2),
			})}
		/>
	);
};

// ─── Сцена 02 — Паралимбическая доля (35–70) ──────────────────────
export const Scene02: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const lit = p(t, 37, 38.4, ease.outCubic);
	const pulse = t > 49 ? 0.5 + 0.5 * Math.sin(((t - 49) / 1.5) * 2 * Math.PI) : 0;
	const folds = p(t, 47, 49, ease.outCubic);
	const styles: Record<string, ElStyle> = {
		bg: fade(t, 35, 35.6),
		title: fade(t, 35.2, 36),
		brain: {opacity: p(t, 35, 35.8), transform: `translateY(${wave(t, 4, 6)}px) scale(${1 + 0.01 * Math.sin(t * 1.3)})`, origin: [760, 520]},
		paralimbic: {
			opacity: 0.85 * lit * (1 - 0.25 * pulse),
			transform: `translateY(${wave(t, 4, 6)}px) scale(${mix(0.9, 1, lit)})`,
			origin: [760, 580],
			filter: glow(lit * (0.6 + 0.6 * pulse), '#ffb547'),
		},
		'spindle-neurons': {transform: `translateY(${wave(t, 4, 6)}px)`, filter: glow(pulse * 0.5, '#ffffff')},
		'label-paralimbic': HIDE,
		'label-spindle': fade(t, 47.2, 48),
		'folds-compare': {opacity: p(t, 47, 47.6), transform: `scale(${mix(0.8, 1, folds)})`, origin: [1540, 530], draw: p(t, 47.2, 49.4)},
	};
	for (let i = 1; i <= 24; i++) {
		const t0 = 43 + 1.6 * rand(i * 7.3);
		const tw = t > 45 ? 0.75 + 0.25 * Math.sin(t * 3 + i) : 1;
		styles[`#spindle-neurons > g:nth-of-type(${i})`] = {opacity: p(t, t0, t0 + 0.3) * tw};
	}
	return (
		<SvgScene
			dir={`${DIR}/scene-02_paralimbic`}
			layers={['00_background', '10_brain', '20_paralimbic', '30_spindle-neurons', '40_folds', '90_labels']}
			camera={(tt) => {
				// смена крупности: на «Она объединяет…» — крупно паралимбическая доля, на «центр» — снова общий план
				const T = tz(tt);
				const close = T >= 42.4 && T < 47;
				return close
					? {scale: 1.45 + 0.05 * p(T, 42.4, 47), focus: [770, 570]}
					: {scale: 1.02 + 0.05 * p(T, 35, 55)};
			}}
			animate={() => styles}
		/>
	);
};

// ─── Сцена 03 — 4 и 0 (70–90) ─────────────────────────────────────
export const Scene03: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const a = p(t, 74, 75.4, ease.outCubic);
	const b = p(t, 77, 78.4, ease.outCubic);
	const count = Math.min(4, Math.floor(p(t, 74.2, 75.6) * 4 + 0.0001));
	const zeroGlow = p(t, 78, 79) * (0.7 + 0.3 * Math.sin(t * 2.2));
	return (
		<SvgScene
			dir={`${DIR}/scene-03_captivity-stats`}
			layers={['00_background', '10_card-captivity', '20_card-wild', '90_labels']}
			camera={(tt) => ({scale: 1.02 + 0.05 * p(tz(tt), 70, 86)})}
			animate={() => ({
				bg: fade(t, 70, 70.6),
				title: HIDE,
				'card-captivity': {opacity: a, transform: `translateY(${60 * (1 - a) + (t > 75.4 ? wave(t, 5, 3) : 0)}px)`},
				'#card-captivity text:nth-of-type(2)': {text: String(count)},
				'card-wild': {opacity: b, transform: `translateY(${60 * (1 - b) + (t > 78.4 ? wave(t, 5, 3, 2) : 0)}px)`},
				'#card-wild text:nth-of-type(2)': {filter: glow(zeroGlow, '#7fe38a')},
			})}
		/>
	);
};

// ─── Сцена 04 — Тиликум: океан и бассейн (90–125) ─────────────────
export const Scene04: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const pool = p(t, 95, 96.6, ease.outBack(1.6));
	const styles: Record<string, ElStyle> = {
		bg: fade(t, 90, 90.6),
		title: fade(t, 90.2, 91),
		'ocean-range': {opacity: p(t, 90, 90.8) * mix(1, 0.3, p(t, 104, 108, ease.inOutSine))},
		'#ocean-range path': {clipPath: revealX(p(t, 90.4, 93.4, ease.inOutSine))},
		timeline: fade(t, 92, 92.5),
		'#timeline rect': {clipPath: revealX(p(t, 92.2, 93.6, ease.inOutCubic))},
		pool: {opacity: p(t, 95, 95.2), transform: `scale(${pool})`, origin: [1380, 425]},
		'laps-note': {opacity: t >= 108 ? 0 : p(t, 97, 98)},
		'label-echo': HIDE,
	};
	// эхо мечется между стенками: дуги вспыхивают попеременно (по 0.15 с)
	for (let i = 1; i <= 4; i++) {
		const on = ((t >= 100 && t < 106) || t >= 108) && Math.floor((t - 100) / 0.15) % 4 === i - 1;
		styles[`#wall-echo path:nth-of-type(${i})`] = {opacity: t < 100 ? 0 : on ? 1 : 0.15};
	}
	// на «нападения… психоза» (108+) эхо снова мечется в крупном плане бассейна
	styles['wall-echo'] = {opacity: t >= 108 ? 0.85 : p(t, 100, 100.2) * mix(1, 0.4, p(t, 106, 107))};
	return (
		<SvgScene
			dir={`${DIR}/scene-04_tilikum-pool`}
			layers={['00_background', '10_ocean-range', '20_pool', '30_wall-echo', '40_laps', '50_timeline', '90_labels']}
			camera={(tt) => {
				// смена крупности: бассейн и эхо — крупно; на «социальные связи разрушены» — снова общий план (океан тускнеет)
				const T = tz(tt);
				if (T >= 108) return {scale: 3.0 + 0.4 * p(T, 108, 118), focus: [1390, 425]};
				return T >= 94.6 && T < 104
					? {scale: 2.0 + 0.06 * p(T, 94.6, 104), focus: [1400, 470]}
					: {scale: 1.02 + 0.05 * p(T, 90, 112)};
			}}
			animate={() => styles}
		/>
	);
};

// ─── Сцена 05 — На свободе — без агрессии (125–150) ───────────────
export const Scene05: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const swim = (i: number) => {
		const t0 = 126 + 0.3 * i;
		return -800 * (1 - p(t, t0, t0 + 3, ease.outCubic));
	};
	return (
		<SvgScene
			dir={`${DIR}/scene-05_wild-family`}
			layers={['00_background', '10_light-rays', '20_family', '90_labels']}
			camera={(tt) => ({scale: 1.02 + 0.05 * p(tz(tt), 125, 145)})}
			animate={() => ({
				bg: fade(t, 125, 126),
				'light-rays': {opacity: 0.22 * p(t, 125, 127) * (0.8 + 0.2 * Math.sin(t * 0.9)), transform: `skewX(${wave(t, 7, 2)}deg)`, origin: [960, 0]},
				family: {transform: `translateX(${120 * p(t, 129, 150)}px)`},
				'wild-1': {transform: `translate(${swim(0)}px, ${wave(t, 3.4, 8)}px)`},
				'wild-2': {transform: `translate(${swim(1)}px, ${wave(t, 3.1, 7, 1.2)}px)`},
				'wild-3': {transform: `translate(${swim(2)}px, ${wave(t, 3.7, 7, 2.1)}px)`},
				'wild-calf': {transform: `translate(${swim(3)}px, ${wave(t, 2.6, 6, 0.6)}px)`},
				'label-psychosis': HIDE,
				'label-wild': HIDE,
			})}
		/>
	);
};

/** Звуковые акценты ТЗ (время ТЗ). Без дыхания и гула в начале — только музыка. */
export const SCENE_SFX: {tz: number; src: string; volume: number}[] = [
	{tz: 6.0, src: 'sfx/thud.wav', volume: 0.3},
	{tz: 8.6, src: 'sfx/thud.wav', volume: 0.2},
	{tz: 37.2, src: 'sfx/ding.wav', volume: 0.2},
	{tz: 43.2, src: 'sfx/tick.wav', volume: 0.2},
	{tz: 47.2, src: 'sfx/swish.wav', volume: 0.2},
	{tz: 95.2, src: 'sfx/thud.wav', volume: 0.25},
	{tz: 100.0, src: 'sfx/clicks.wav', volume: 0.3},
	{tz: 126.5, src: 'sfx/orca-calls-a.wav', volume: 0.25},
];
