import {useCurrentFrame, useVideoConfig} from 'remotion';
import {SvgScene, type ElStyle} from '../../../svg/SvgScene';
import {ease, mix, p, wave, type TimeMap} from '../../../svg/motion';
import {DIR} from './paths';

/**
 * Глава 1 «Крючок и парадокс цифры ноль» (сценарий «Загадка косаток») — 8 сцен по ТЗ ocean-animations
 * (projects/orcas/01_kryuchok-paradoks-nol/README.md). Времена в коде — секунды ТЗ.
 * Подписи, повторяющие слова диктора («самая лёгкая добыча», «описывает круг…», вопрос в конце), скрыты:
 * субтитров в роликах нет. Подписи сравнений и цифр остаются.
 */
type P = {tz: TimeMap};

const useT = (tz: TimeMap) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	return tz(f / fps);
};
const fade = (t: number, t0: number, t1: number): ElStyle => ({opacity: p(t, t0, t1)});
const HIDE: ElStyle = {opacity: 0};
const glow = (k: number, color: string) => (k > 0.01 ? `drop-shadow(0 0 ${18 * k}px ${color})` : undefined);

// ─── Сцена 01 — Погружение во тьму (0–25) ─────────────────────────
export const Scene01: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const cycle = (t % 4) / 4; // дыхание раз в 4 с
	const breath = Math.max(0, 1 - cycle * 3);
	return (
		<SvgScene
			dir={`${DIR}/scene-01_descent`}
			layers={['00_background', '10_light-rays', '20_marine-snow', '30_scuba-bubbles', '40_vignette']}
			camera={(tt) => ({focus: [960, 540 + 240 * ease.inOutSine(Math.min(1, tz(tt) / 25))], scale: 1.06})}
			cameraExclude={['40_vignette']}
			animate={() => ({
				bg: fade(t, 0, 2),
				'light-rays': {opacity: mix(0.9, 0.2, p(t, 3, 24))},
				'light-rays-1': {opacity: 0.7 + 0.3 * Math.sin(t * 0.9)},
				'light-rays-3': {opacity: 0.7 + 0.3 * Math.sin(t * 1.3 + 1)},
				'marine-snow': {transform: `translateY(${-160 * (t / 25) - 40 * Math.sin(t / 5)}px)`},
				'scuba-bubbles': {
					transform: `translateY(${-300 * ((t % 3) / 3)}px) translateX(${wave(t, 1.7, 8)}px)`,
					opacity: 0.55 + 0.45 * breath,
				},
				vignette: {opacity: mix(0.6, 1, p(t, 6, 25))},
			})}
		/>
	);
};

// ─── Сцена 02 — Одинокий пловец (25–45) ───────────────────────────
export const Scene02: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const pop = (t0: number) => p(t, t0, t0 + 0.4, ease.outBack(1.6));
	const styles: Record<string, ElStyle> = {
		bg: fade(t, 25, 26),
		waves: {opacity: p(t, 25, 26), transform: `translate(${wave(t, 3, 30)}px, ${wave(t, 3, 4, 0.25)}px)`},
		swimmer: {
			opacity: p(t, 25, 26),
			transform: `translateY(${wave(t, 1.6, 6)}px) rotate(${wave(t, 1.6, 2, 0.3)}deg)`,
			origin: [1010, 388],
		},
		'speed-card': {opacity: p(t, 26.4, 27.2), transform: `scale(${mix(0.8, 1, p(t, 26.4, 27.4, ease.outBack(1.3)))})`, origin: [1510, 675]},
		pedestrian: {transform: `translateX(${t > 27.4 ? wave(t, 0.8, 4) : 0}px)`},
		'label-icons': HIDE,
		'label-prey': HIDE,
	};
	[
		['icon-wetsuit', 29.6, [230, 800]],
		['icon-weapon', 30.6, [520, 800]],
		['icon-chance', 31.8, [810, 800]],
	].forEach(([id, t0, o]) => {
		const k = pop(t0 as number);
		styles[id as string] = {transform: `scale(${k})`, origin: o as [number, number], opacity: Math.min(1, k * 2)};
		styles[`#${id} > line:nth-last-of-type(-n+2)`] = {draw: p(t, (t0 as number) + 0.35, (t0 as number) + 0.6)};
	});
	return (
		<SvgScene
			dir={`${DIR}/scene-02_lone-swimmer`}
			layers={['00_background', '10_waves', '20_swimmer', '30_speed-card', '40_no-icons', '90_labels']}
			camera={(tt) => {
				const x = tz(tt);
				return {scale: 1.03 + 0.03 * p(x, 25, 39), focus: [960, 540 + 120 * p(x, 39, 45, ease.inOutSine)]};
			}}
			animate={() => styles}
		/>
	);
};

// ─── Сцена 03 — Из бездны поднимается силуэт (45–56) ──────────────
export const Scene03: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const rise = p(t, 48.4, 53, ease.inQuad);
	const flash = Math.sin(Math.PI * p(t, 51, 53));
	return (
		<SvgScene
			dir={`${DIR}/scene-03_rising`}
			layers={['00_background', '10_light-rays', '20_swimmer-silhouette', '30_orca', '40_marine-snow', '50_vignette']}
			camera={(tt) => ({scale: 1.02 + 0.05 * p(tz(tt), 45, 56)})}
			cameraExclude={['50_vignette']}
			animate={() => ({
				bg: fade(t, 45, 46),
				'light-rays': {opacity: p(t, 45, 46) * (0.8 + 0.2 * Math.sin(t * 1.1))},
				swimmer: {opacity: p(t, 45, 46), transform: `rotate(${wave(t, 1.2, 3)}deg)`, origin: [1040, 110]},
				orca: {
					transform: `translateY(${mix(260, 0, rise)}px) scale(${mix(0.35, 1, rise)})`,
					origin: [950, 640],
					opacity: mix(0.3, 1, rise),
					filter: `brightness(${mix(0.3, 1, rise) * (1 + 0.25 * flash)})`,
				},
				'marine-snow': {transform: `translateY(${200 * p(t, 45, 56)}px)`},
				vignette: {opacity: mix(0.9, 0.5, p(t, 53, 56))},
			})}
		/>
	);
};

// ─── Сцена 04 — Кого побеждает косатка (56–66) ────────────────────
export const Scene04: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const dim = mix(1, 0.6, p(t, 63, 63.6));
	const pulse = 1 + 0.05 * Math.sin(Math.PI * p(t, 63, 64.5)) + (t > 64.5 ? 0.015 * Math.sin((t - 64.5) * 4) : 0);
	return (
		<SvgScene
			dir={`${DIR}/scene-04_prey-scale`}
			layers={['00_background', '10_ruler', '20_blue-whale', '30_orca', '40_white-shark', '50_dolphin', '60_human', '90_labels']}
			camera={(tt) => ({scale: 1 + 0.03 * p(tz(tt), 56, 66)})}
			animate={() => ({
				bg: fade(t, 56, 56.4),
				title: fade(t, 56, 56.6),
				ruler: {transform: `scaleX(${p(t, 56, 56.8, ease.outCubic)})`, origin: [200, 1000]},
				orca: {opacity: p(t, 56.4, 56.9), transform: `translateX(${-700 * (1 - p(t, 56.4, 57.2, ease.outCubic))}px) scale(${pulse})`, origin: [440, 620]},
				'label-orca': fade(t, 56.8, 57.3),
				'blue-whale': {opacity: p(t, 57.6, 58.2) * dim, transform: `translateY(${-500 * (1 - p(t, 57.6, 58.8, ease.outCubic)) + wave(t, 4, 6)}px)`},
				'label-blue-whale': {opacity: p(t, 58.4, 58.9) * dim},
				'white-shark': {opacity: p(t, 59.4, 59.8) * dim, transform: `translateX(${500 * (1 - p(t, 59.4, 60.2, ease.outCubic)) + wave(t, 2.5, 5)}px)`},
				'label-white-shark': {opacity: p(t, 59.9, 60.3) * dim},
				dolphin: {opacity: p(t, 61.4, 61.7) * dim, transform: `translateX(${400 * (1 - p(t, 61.4, 62, ease.outCubic))}px) translateY(${wave(t, 1.4, 6)}px)`},
				'label-dolphin': {opacity: p(t, 61.7, 62.1) * dim},
				human: {transform: `scale(${p(t, 62.4, 63, ease.outBack(1.4))})`, origin: [1750, 720], opacity: dim},
				'label-human': {opacity: p(t, 62.8, 63.2) * dim},
			})}
		/>
	);
};

// ─── Сцена 05 — Размеры суперхищника (66–75) ──────────────────────
export const Scene05: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const card = (i: number): ElStyle => {
		const k = p(t, 66 + i * 0.15, 66.6 + i * 0.15, ease.outCubic);
		return {opacity: k, transform: `translateY(${60 * (1 - k)}px)`};
	};
	const scale = p(t, 66.8, 68.4, ease.outBounce);
	const shine = p(t, 73, 74.6);
	return (
		<SvgScene
			dir={`${DIR}/scene-05_size-facts`}
			layers={['00_background', '10_cards', '20_card-weight', '30_card-fin', '40_card-tooth', '90_labels']}
			camera={(tt) => ({scale: 1 + 0.025 * p(tz(tt), 66, 75)})}
			animate={() => ({
				bg: fade(t, 66, 66.3),
				title: fade(t, 66, 66.6),
				cards: card(0),
				'card-weight': card(0),
				'w-orca': {transform: `translateY(${-200 * (1 - scale)}px)`},
				'w-elephant': {transform: `translateY(${200 * (1 - scale)}px)`},
				'card-fin': card(1),
				'#card-fin > g:first-child > path': {clipPath: `inset(${(1 - p(t, 68.8, 70.2, ease.outCubic)) * 100}% 0 0 0)`},
				'fin-human': {transform: `scale(${p(t, 69.6, 70.6, ease.outBack(1.3))})`, origin: [1130, 880]},
				'card-tooth': card(2),
				tooth: {transform: `scaleY(${p(t, 71, 72.4, ease.outCubic)})`, origin: [1500, 860], filter: glow(Math.sin(Math.PI * shine), '#fff6dc')},
				'tooth-ruler': {clipPath: `inset(${(1 - p(t, 71, 72.2)) * 100}% 0 0 0)`},
			})}
		/>
	);
};

// ─── Сцена 06 — Проплыла мимо (75–105) ────────────────────────────
const CX = 900;
const CY = 420;
const RX = 620;
const RY = 300;
const REST: [number, number] = [CX, CY + RY]; // косатка в слое стоит внизу эллипса
export const Scene06: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const approach = p(t, 75, 78, ease.outCubic);
	const orbit = p(t, 81, 90, ease.inOutSine);
	const th = Math.PI / 2 - orbit * 2 * Math.PI; // против часовой с точки снизу
	const ox = CX + RX * Math.cos(th) - REST[0];
	const oy = CY + RY * Math.sin(th) - REST[1];
	const ang = orbit > 0 && orbit < 1 ? (Math.atan2(-RY * Math.cos(th), RX * Math.sin(th)) * 180) / Math.PI : 0;
	const depth = 1 - 0.35 * (1 - (Math.sin(th) + 1) / 2) * Math.sin(Math.PI * orbit); // сверху — дальше
	const leave = p(t, 90, 100, ease.inCubic);
	const kick = 1 - p(t, 76, 80);
	const click = t >= 79 && t < 81 ? ((t - 79) % (2 / 6)) / (2 / 6) : -1;
	return (
		<SvgScene
			dir={`${DIR}/scene-06_close-pass`}
			layers={['00_background', '10_light-rays', '20_swimmer-silhouette', '30_orbit', '40_orca', '50_sonar', '90_labels']}
			camera={(tt) => ({scale: 1.02 + 0.04 * p(tz(tt), 75, 105)})}
			animate={() => ({
				'light-rays': {opacity: 0.75 + 0.25 * Math.sin(t * 0.8) * (t > 100 ? 1.5 : 1)},
				swimmer: {transform: `rotate(${wave(t, 1.2, 3 * kick + (t > 100 ? 1 : 0))}deg) translateX(${t > 100 ? 20 * p(t, 100, 105) : 0}px)`, origin: [1040, 110]},
				orbit: {draw: p(t, 81, 89), opacity: 0.6 * (1 - p(t, 89, 92))},
				orca: {
					transform: `translate(${ox}px, ${oy + 300 * (1 - approach) + 500 * leave}px) rotate(${ang}deg) scale(${mix(0.6, 1, approach) * depth * mix(1, 0.3, leave)})`,
					origin: REST,
					opacity: Math.min(1, approach * 2) * (1 - leave),
				},
				'sonar-clicks': click < 0 ? HIDE : {opacity: 1 - click, transform: `scale(${mix(0.5, 1.2, click)})`, origin: [1260, 700]},
				'label-click': HIDE,
				'label-leave': HIDE,
			})}
		/>
	);
};

// ─── Сцена 07 — Огненный «0» (105–125) ────────────────────────────
export const Scene07: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const on = p(t, 105, 105.3, ease.outCubic);
	return (
		<SvgScene
			dir={`${DIR}/scene-07_zero`}
			layers={['00_background', '10_embers', '20_glow', '30_zero', '90_labels']}
			animate={() => ({
				zero: {opacity: on, transform: `scale(${mix(1.3, 1, on) * mix(1, 1.08, p(t, 115, 125, ease.inOutSine))})`, origin: [960, 520]},
				'zero-glow': {opacity: on * (0.85 + 0.15 * Math.sin(t * 4.2)), transform: `scale(${1 + 0.03 + 0.03 * Math.sin((t * 2 * Math.PI) / 1.5)})`, origin: [960, 520]},
				embers: {transform: `translateY(${-200 * p(t, 105, 125)}px)`, opacity: on * (0.7 + 0.3 * Math.sin(t * 7))},
				'label-zero-1': {opacity: p(t, 112, 112.8), transform: `translateY(${20 * (1 - p(t, 112, 112.8, ease.outCubic))}px)`},
				'label-zero-2': fade(t, 113.6, 114.4),
			})}
		/>
	);
};

// ─── Сцена 08 — Почему? (125–150) ─────────────────────────────────
export const Scene08: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const zoomIn = (t0: number) => mix(3.4, 1, p(t, t0, t0 + 3, ease.inOutCubic));
	const away = mix(1, 0.25, p(t, 137, 138));
	const chip = (t0: number): ElStyle => {
		const k = p(t, t0, t0 + 0.6, ease.outCubic);
		return {opacity: k * away, transform: `translateY(${40 * (1 - k)}px)`};
	};
	return (
		<SvgScene
			dir={`${DIR}/scene-08_why`}
			layers={['00_background', '10_archive-cards', '20_swimmer', '30_chips', '90_labels']}
			camera={(tt) => ({scale: 1 + 0.03 * p(tz(tt), 125, 150)})}
			animate={() => ({
				'archive-whale': {transform: `scale(${zoomIn(125)})`, origin: [400, 280], opacity: away},
				'aw-whale': {transform: `translateX(${wave(t, 5, 10)}px)`},
				'aw-o0': {transform: `translate(${wave(t, 2.2, 14)}px, ${wave(t, 1.6, 6)}px)`},
				'aw-o1': {transform: `translate(${wave(t, 2.6, 12, 0.3)}px, ${wave(t, 1.9, 5)}px)`},
				'aw-o2': {transform: `translate(${wave(t, 2.0, 10, 0.6)}px, ${wave(t, 1.4, 6)}px)`},
				'archive-shark': {transform: `scale(${zoomIn(128)})`, origin: [1520, 280], opacity: p(t, 128, 128.3) * away},
				'as-shark': {transform: `rotate(${mix(0, 180, p(t, 129, 131, ease.inOutCubic))}deg)`, origin: [1580, 330]},
				'as-orca': {transform: `translateX(${wave(t, 2, 18)}px)`},
				swimmer: {transform: `translateX(${60 * p(t, 125, 150)}px) rotate(${wave(t, 2.4, 2)}deg)`, origin: [1000, 110]},
				'chip-slow': chip(131),
				'chip-noisy': chip(132),
				'#chip-noisy path': {opacity: t > 132 ? 0.6 + 0.4 * Math.sin(t * 8) : 1},
				'chip-size': chip(133),
				question: HIDE,
			})}
		/>
	);
};

/** Звуковые акценты ТЗ (время ТЗ). */
export const SCENE_SFX: {tz: number; src: string; volume: number}[] = [
	{tz: 0.2, src: 'sfx/scuba-breath.wav', volume: 0.5},
	{tz: 4.2, src: 'sfx/scuba-breath.wav', volume: 0.45},
	{tz: 8.2, src: 'sfx/scuba-breath.wav', volume: 0.4},
	{tz: 2.0, src: 'sfx/drone.wav', volume: 0.3},
	{tz: 48.4, src: 'sfx/whoosh.wav', volume: 0.3},
	{tz: 50.0, src: 'sfx/drone.wav', volume: 0.35},
	{tz: 57.6, src: 'sfx/thud.wav', volume: 0.4},
	{tz: 59.4, src: 'sfx/thud.wav', volume: 0.4},
	{tz: 61.4, src: 'sfx/thud.wav', volume: 0.4},
	{tz: 66.9, src: 'sfx/tick.wav', volume: 0.25},
	{tz: 68.9, src: 'sfx/tick.wav', volume: 0.25},
	{tz: 71.1, src: 'sfx/tick.wav', volume: 0.25},
	{tz: 79.0, src: 'sfx/clicks.wav', volume: 0.35},
	{tz: 79.6, src: 'sfx/orca-squeak.wav', volume: 0.5},
	{tz: 82.0, src: 'sfx/swish.wav', volume: 0.25},
	{tz: 105.0, src: 'sfx/hit.wav', volume: 0.55},
	{tz: 125.0, src: 'sfx/whoosh.wav', volume: 0.3},
	{tz: 128.0, src: 'sfx/whoosh.wav', volume: 0.3},
	{tz: 149.4, src: 'sfx/click.wav', volume: 0.4},
];
