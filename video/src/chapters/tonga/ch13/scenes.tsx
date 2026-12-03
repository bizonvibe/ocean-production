import {useCurrentFrame, useVideoConfig} from 'remotion';
import {SvgScene, type ElStyle} from '../../../svg/SvgScene';
import {ease, mix, p, wave, type TimeMap} from '../../../svg/motion';
import {DIR} from './paths';

/**
 * Глава 13 «Пир на дне Ада — падение кита» («Тайны Тонга») — 7 сцен по ТЗ ocean-animations
 * (projects/tonga-trench/13_padenie-kita/README.md). Времена в коде — секунды ТЗ (0–135).
 * Подписи, дублирующие фразы диктора («на дно падает титан», «Whale Fall», «выигрыш миллиарда», «тысячи амфипод…
 * за километры», «тонны мяса — до белых костей», «десятилетия жизни»), скрыты. В сцене 02 оставлено число:
 * «≈ 40 тонн — кашалот», затем «до 150 тонн — синий кит» (текст диктора исправлен).
 */
type P = {tz: TimeMap};

const useT = (tz: TimeMap) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	return tz(f / fps);
};
const hide: ElStyle = {opacity: 0};
const grain = (t: number): ElStyle => ({transform: `translate(${Math.round(wave(t, 0.13, 3))}px, ${Math.round(wave(t, 0.17, 3, 0.3))}px)`});
const snow = (t: number, t0: number, t1: number, dy = -140): ElStyle => ({transform: `translate(${wave(t, 9, 14)}px, ${dy * p(t, t0, t1)}px)`});
const beam = (t: number): ElStyle => ({opacity: 0.85 + 0.15 * Math.sin(t * 0.9), transform: `rotate(${wave(t, 11, 1.2)}deg)`, origin: [960, 0]});

// ─── Сцена 01 — Падает титан (0–15) ────────────────────────────────
export const Scene01: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const k = ease.inOutSine(p(t, 0, 15));
	return (
		<SvgScene
			dir={`${DIR}/scene-01_titan-falls`}
			layers={['00_water', '05_light-rays', '20_whale', '30_backlight', '70_snow', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.02, 1.1, ease.inOutSine(p(tz(tt), 0, 15))), origin: [1000, 520]})}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => ({
				'light-rays': {opacity: 0.8 + 0.2 * Math.sin(t * 0.8), transform: `translateX(${wave(t, 10, 18)}px)`},
				'surface-glow': {opacity: mix(1, 0.6, k)},
				whale: {transform: `translateY(${200 * k}px) rotate(${mix(0, 6, k)}deg)`, origin: [1000, 400]},
				'marine-snow': snow(t, 0, 15, -220),
				'label-feast': hide,
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 02 — Сквозь все слои (15–44) ────────────────────────────
const WHALE_OP = [0.25, 0.4, 0.55, 0.7, 0.85];
export const Scene02: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const hit = t > 37 && t < 37.6 ? wave(t, 0.06, 3) : 0;
	const blue = t >= 22;
	const lab = p(t, 18, 18.5, ease.outCubic);
	const swap = blue ? p(t, 22, 22.4) : 1;
	const whales: Record<string, ElStyle> = {};
	WHALE_OP.forEach((op, i) => {
		const t0 = i === 0 ? 15.2 : 27 + 1.5 * (i - 1);
		whales[`whale-${i}`] = {opacity: op * p(t, t0, t0 + 0.6), transform: `translateY(${mix(-30, 0, p(t, t0, t0 + 1.2, ease.outCubic))}px)`};
	});
	return (
		<SvgScene
			dir={`${DIR}/scene-02_through-the-layers`}
			layers={['00_water', '05_light-rays', '10_zones', '20_whale-path', '90_labels', '95_grain']}
			camera={(tt) => {
				const k = ease.inOutSine(p(tz(tt), 15, 44));
				return {scale: mix(1.04, 1.0, k), focus: [960 + hit, mix(520, 540, k)]};
			}}
			cameraExclude={['10_zones', '90_labels', '95_grain']}
			animate={() => ({
				'light-rays': {opacity: 0.8 + 0.2 * Math.sin(t * 0.7), transform: `translateX(${wave(t, 12, 14)}px)`},
				...whales,
				// Названия слоёв: правый край подписей уходил за кадр (LivingCamera) — сдвиг внутрь.
				...Object.fromEntries([1, 2, 3, 4, 5].map((i) => [`#ocean-zones text:nth-of-type(${i})`, {transform: 'translateX(-70px)'}])),
				'descent-line': {draw: p(t, 27, 34.5), opacity: p(t, 27, 27.3)},
				'label-40t': {opacity: lab * swap, transform: `translateY(${mix(14, 0, lab)}px) translateX(${hit}px)`},
				'#label-40t text:nth-of-type(1)': {text: blue ? 'до 150 тонн' : '≈ 40 тонн'},
				'#label-40t text:nth-of-type(2)': {text: blue ? 'синий кит' : 'кашалот'},
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 03 — Падение кита (44–58) ───────────────────────────────
export const Scene03: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const c = p(t, 44, 47, ease.outCubic);
	const settle = t < 44.6 ? mix(-26, 0, p(t, 44, 44.6, ease.outBack(1.3))) : 0;
	return (
		<SvgScene
			dir={`${DIR}/scene-03_whale-fall`}
			layers={['00_water', '05_beam', '10_seafloor', '30_whale', '70_snow', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.0, 1.1, ease.inOutSine(p(tz(tt), 44, 58))), origin: [1100, 760]})}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => ({
				beam: beam(t),
				whale: {transform: `translateY(${settle}px)`},
				'impact-cloud': {opacity: mix(1, 0.7, c) * mix(1, 0.75, p(t, 47, 58)), transform: `scaleX(${mix(0.5, 1.2, c) + 0.06 * p(t, 47, 58)}) translateY(${-8 * p(t, 47, 58)}px)`, origin: [1100, 900]},
				'marine-snow': snow(t, 44, 58),
				'label-term': hide,
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 04 — Джекпот (58–75) ────────────────────────────────────
export const Scene04: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const fly = p(t, 66, 67.1, ease.outBack(1.4));
	const glow = p(t, 66, 66.6, ease.outCubic);
	return (
		<SvgScene
			dir={`${DIR}/scene-04_jackpot`}
			layers={['00_water', '05_beam', '10_seafloor', '30_whale', '40_gold', '50_ticket', '70_snow', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.06, 1.0, ease.inOutSine(p(tz(tt), 58, 75))), origin: [960, 700]})}
			cameraExclude={['50_ticket', '90_labels', '95_grain']}
			animate={() => ({
				beam: beam(t),
				'gold-glow': {opacity: mix(0.15, 1, glow) * (0.85 + 0.15 * Math.sin(t * 2.2))},
				sparkles: {opacity: glow * (0.5 + 0.5 * Math.abs(Math.sin(t * 3.1))), transform: `translateY(${-10 * p(t, 66, 75)}px)`},
				'lottery-ticket': {opacity: p(t, 66, 66.2), transform: `translate(${mix(500, 0, fly)}px, ${mix(-420, 0, fly) + wave(t, 3, 6)}px) rotate(${mix(-140, 0, fly) + wave(t, 4, 1.5)}deg)`, origin: [1500, 310]},
				'marine-snow': snow(t, 58, 75),
				'label-jackpot': hide,
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 05 — Слетаются на запах (75–90) ─────────────────────────
export const Scene05: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const plume = p(t, 76, 81, ease.outCubic);
	const come = p(t, 79, 84, ease.outSine);
	return (
		<SvgScene
			dir={`${DIR}/scene-05_scent-trail`}
			layers={['00_water', '05_beam', '10_seafloor', '30_whale', '35_scent', '40_amphipods', '70_snow', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.0, 1.08, ease.inOutSine(p(tz(tt), 75, 90))), origin: [900, 820]})}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => ({
				beam: beam(t),
				'scent-plume': {opacity: plume * (0.8 + 0.2 * Math.sin(t * 1.3)), transform: `scaleX(${plume}) translateY(${wave(t, 6, 6)}px)`, origin: [760, 830]},
				'incoming-amphipods': {opacity: p(t, 79, 80.5), transform: `translate(${mix(650, 0, come)}px, ${wave(t, 0.5, 2)}px)`},
				'marine-snow': snow(t, 75, 90),
				'label-thousands': hide,
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 06 — Объедают до костей (90–113) ────────────────────────
export const Scene06: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const strip = p(t, 102, 112, ease.inOutSine);
	const boil = t > 90.5 ? 1 : 0;
	return (
		<SvgScene
			dir={`${DIR}/scene-06_stripped`}
			layers={['00_water', '05_beam', '10_seafloor', '30_skeleton', '35_remains', '40_carpet', '70_snow', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.04, 1.14, ease.inOutSine(p(tz(tt), 90, 113))), origin: [1500, 780]})}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => ({
				beam: beam(t),
				skeleton: {filter: `brightness(${mix(0.8, 1.15, strip)})`},
				'flesh-remains': {opacity: mix(0.8, 0, strip)},
				'amphipod-carpet': {opacity: mix(1, 0.55, p(t, 108, 113)), transform: `translate(${boil * Math.round(wave(t, 0.11, 2))}px, ${boil * Math.round(wave(t, 0.09, 2, 0.4))}px)`},
				'marine-snow': snow(t, 90, 113),
				'label-days': hide,
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 07 — Десятилетия жизни (113–135) ────────────────────────
export const Scene07: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const grow = p(t, 113, 127, ease.outSine);
	return (
		<SvgScene
			dir={`${DIR}/scene-07_decades-of-life`}
			layers={['00_water', '05_beam', '10_seafloor', '30_skeleton', '40_mats', '70_snow', '90_labels', '95_grain']}
			camera={(tt) => {
				const x = tz(tt);
				const up = ease.inOutSine(p(x, 128, 135));
				return {scale: mix(1.0, 1.08, ease.inOutSine(p(x, 113, 128))) + 0.1 * up, focus: [930, mix(600, 260, up)]};
			}}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => ({
				beam: beam(t),
				'bacterial-mats': {opacity: mix(0.3, 1, grow), transform: `scale(${mix(0.6, 1, grow)})`, origin: [930, 960]},
				'small-life': {opacity: p(t, 116, 119), transform: `translateX(${wave(t, 7, 8)}px)`},
				'marine-snow': snow(t, 113, 135),
				'label-decades': hide,
				'film-grain': grain(t),
			})}
		/>
	);
};
