import {useCurrentFrame, useVideoConfig} from 'remotion';
import {SvgScene, type ElStyle} from '../../../svg/SvgScene';
import {ease, mix, p, revealX, wave, type TimeMap} from '../../../svg/motion';
import {DIR} from './paths';

/**
 * Глава 3 «Океанический K2 — синдром второго пика» («Тайны Тонга») — 8 сцен по ТЗ ocean-animations
 * (projects/tonga-trench/03_okeanicheskiy-k2/README.md). Времена в коде — секунды ТЗ (0–135).
 * Подпись «разрывает сама себя каждый день» скрыта: текст диктора исправлен («земля вздрагивает почти каждый день»).
 */
type P = {tz: TimeMap};

const useT = (tz: TimeMap) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	return tz(f / fps);
};
const fade = (t: number, t0: number, t1: number): ElStyle => ({opacity: p(t, t0, t1, ease.outCubic)});
const rise = (t: number, t0: number): ElStyle => ({opacity: p(t, t0, t0 + 0.5), transform: `translateY(${mix(10, 0, p(t, t0, t0 + 0.5, ease.outCubic))}px)`});
const pop = (t: number, t0: number, origin: [number, number]): ElStyle => ({
	opacity: p(t, t0, t0 + 0.2),
	transform: `scale(${mix(0.6, 1, p(t, t0, t0 + 0.4, ease.outBack(1.6)))})`,
	origin,
});
const grain = (t: number): ElStyle => ({transform: `translate(${Math.round(wave(t, 0.13, 3))}px, ${Math.round(wave(t, 0.17, 3, 0.3))}px)`});

// ─── Сцена 01 — Эверест (0–13) ─────────────────────────────────────
export const Scene01: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const k = p(t, 0, 13);
	return (
		<SvgScene
			dir={`${DIR}/scene-01_everest`}
			layers={['00_sky', '05_sun', '10_far-range', '20_everest', '30_clouds', '80_vignette', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1, 1.06, ease.inOutSine(p(tz(tt), 0, 13))), origin: [960, 300]})}
			cameraExclude={['80_vignette', '90_labels', '95_grain']}
			animate={() => ({
				'sun-glow': {opacity: 0.85 + 0.15 * Math.sin(t / 2)},
				'far-range': {transform: `translateX(${-15 * k}px)`},
				everest: {transform: `translateX(${-40 * k}px) scale(${mix(1, 1.08, k)})`, origin: [960, 700]},
				'summit-cloud': {transform: `translateX(${60 * k}px)`},
				'cloud-sea': {transform: `translateX(${-30 * k}px)`},
				'label-everest': rise(t, 6),
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 02 — Очередь на вершину (13–33) ─────────────────────────
export const Scene02: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const flash = Math.max(0, 1 - Math.abs(t - 30.1) / 0.12);
	return (
		<SvgScene
			dir={`${DIR}/scene-02_summit-queue`}
			layers={['00_sky', '20_ridge', '30_rope', '40_climbers', '50_litter', '90_labels', '95_grain']}
			camera={(tt) => {
				const k = ease.inOutSine(p(tz(tt), 13, 33));
				return {scale: 1.12, focus: [960 + 120 * k - 60, 540 - 80 * k + 40]};
			}}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => ({
				'fixed-rope': {draw: p(t, 13, 15.5)},
				climbers: {clipPath: `inset(${(1 - p(t, 15, 18, ease.outCubic)) * 100}% 0 0 0)`, transform: `translateY(${t > 25 ? wave(t, 0.9, 1) : 0}px)`, filter: flash > 0 ? `brightness(${1 + 2 * flash})` : undefined},
				'label-price': pop(t, 19, [1390, 470]),
				'label-queue': rise(t, 25),
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 03 — К2 (33–47) ─────────────────────────────────────────
export const Scene03: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const k = p(t, 33, 47);
	return (
		<SvgScene
			dir={`${DIR}/scene-03_k2`}
			layers={['00_sky', '05_storm', '20_k2', '30_clouds', '40_spindrift', '80_vignette', '90_labels', '95_grain']}
			camera={(tt) => ({scale: 1.04, focus: [960, 540 + 40 * (1 - ease.inOutSine(p(tz(tt), 33, 47)))]})}
			cameraExclude={['80_vignette', '90_labels', '95_grain']}
			animate={() => ({
				'storm-clouds': {transform: `translateX(${-80 * k}px)`},
				'k2-cloud': {transform: `translateX(${-40 * k}px)`},
				spindrift: {opacity: 0.55 + 0.15 * Math.sin(t * 2), transform: `translateX(${wave(t, 3, 12)}px)`},
				'label-k2': {opacity: p(t, 45, 45.4), transform: `scale(${mix(1.1, 1, p(t, 45, 45.5, ease.outCubic))})`, origin: [1110, 140]},
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 04 — Ниже на 238 м, но круче (47–62) ────────────────────
export const Scene04: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const up = mix(300, 0, p(t, 47, 48.5, ease.outCubic));
	return (
		<SvgScene
			dir={`${DIR}/scene-04_everest-vs-k2`}
			layers={['00_sky', '20_mountains', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1, 1.04, p(tz(tt), 47, 62)), origin: [960, 540]})}
			cameraExclude={['95_grain']}
			animate={() => ({
				everest: {transform: `translateY(${up}px)`},
				k2: {transform: `translateY(${up}px)`},
				'label-everest': fade(t, 48.5, 49),
				'label-k2': fade(t, 48.5, 49),
				'height-lines': {draw: p(t, 50, 51), opacity: p(t, 50, 50.2)},
				'label-diff': pop(t, 50.6, [1720, 420]),
				'slope-k2': {draw: p(t, 55, 56.2), opacity: p(t, 55, 55.2)},
				'label-steep': rise(t, 55.6),
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 05 — Цена восхождения (62–75) ───────────────────────────
export const Scene05: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	return (
		<SvgScene
			dir={`${DIR}/scene-05_bottleneck`}
			layers={['00_sky', '20_face', '30_serac', '40_climbers', '50_spindrift', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.0, 1.08, ease.inOutSine(p(tz(tt), 62, 75))), origin: [560, 400]})}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => ({
				serac: {transform: `translate(${wave(t, 0.4, 1)}px, ${wave(t, 0.5, 1, 0.3)}px)`},
				spindrift: {opacity: 0.5 + 0.2 * Math.sin(t * 2.2), transform: `translateX(${wave(t, 3, 14)}px)`},
				'label-bottleneck': fade(t, 62, 62.8),
				'stat-figures': {clipPath: revealX(p(t, 65, 66.2)), opacity: 1},
				'label-stat': pop(t, 71, [1380, 400]),
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 06 — Эверест = Мариана, К2 = Тонга (75–91) ──────────────
export const Scene06: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const flipL = p(t, 77, 78.6, ease.inOutCubic);
	const flipR = p(t, 83, 84.6, ease.inOutCubic);
	return (
		<SvgScene
			dir={`${DIR}/scene-06_mountains-and-trenches`}
			layers={['00_sky', '20_mountains', '30_trenches', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1, 1.04, p(tz(tt), 75, 91)), origin: [960, 540]})}
			cameraExclude={['95_grain']}
			animate={() => ({
				everest: {opacity: mix(1, 0.35, flipL), transform: `translateY(${-20 * flipL}px)`},
				k2: {opacity: mix(1, 0.35, flipR), transform: `translateY(${-20 * flipR}px)`},
				'trench-mariana': {opacity: flipL, transform: `scaleY(${mix(0.2, 1, flipL)})`, origin: [480, 560]},
				'trench-tonga': {opacity: flipR, transform: `scaleY(${mix(0.2, 1, flipR)})`, origin: [1440, 560]},
				'label-left': rise(t, 77.6),
				'label-right': rise(t, 83.6),
				'label-ocean-k2': pop(t, 87, [1440, 1000]),
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 07 — Две золотые медали (91–106) ────────────────────────
export const Scene07: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const drop = (t0: number) => mix(-500, 0, p(t, t0, t0 + 0.9, ease.outBack(1.2)));
	const swing = (t0: number) => (t > t0 ? 4 * Math.sin((t - t0) * 2.2) * Math.exp(-(t - t0) / 3) : 0);
	return (
		<SvgScene
			dir={`${DIR}/scene-07_two-golds`}
			layers={['00_studio', '05_key-light', '20_medals', '30_sparkle', '80_vignette', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1, 1.05, p(tz(tt), 91, 106)), origin: [960, 520]})}
			cameraExclude={['80_vignette', '95_grain']}
			animate={() => ({
				'key-light': {opacity: 0.85 + 0.15 * Math.sin(t)},
				'label-title': fade(t, 91.3, 92),
				'medal-depth': {transform: `translateY(${drop(94)}px) rotate(${swing(94.9)}deg)`, origin: [600, 330], opacity: p(t, 94, 94.2)},
				'medal-depth-label': fade(t, 95, 95.5),
				'medal-violence': {transform: `translateY(${drop(100)}px) rotate(${swing(100.9)}deg)`, origin: [1320, 330], opacity: p(t, 100, 100.2)},
				'medal-violence-label': fade(t, 101, 101.5),
				sparkle: {opacity: t > 100.5 ? 0.5 + 0.5 * Math.abs(Math.sin(t * 3)) : 0},
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 08 — Тихая яма и геологический монстр (106–135) ─────────
export const Scene08: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const hit = t > 116 && t < 116.5 ? wave(t, 0.05, 4) : 0;
	const leftOut = 1 - p(t, 127, 129);
	return (
		<SvgScene
			dir={`${DIR}/scene-08_quiet-vs-monster`}
			layers={['00_water', '10_calm', '20_monster', '70_snow', '75_divider', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1, 1.5, ease.inOutSine(p(tz(tt), 127, 135))), origin: [1440 + hit, 900]})}
			cameraExclude={['95_grain']}
			animate={() => ({
				water: {opacity: 1},
				'calm-floor': {opacity: p(t, 106.5, 109.5) * leftOut},
				'tonga-walls': {opacity: p(t, 106, 107), transform: `translate(${hit}px, ${hit * 0.5}px)`},
				'falling-rocks': {opacity: p(t, 116, 116.3), transform: `translateY(${300 * p(t, 116, 121, ease.inQuad)}px)`},
				dust: {opacity: p(t, 116.3, 118) * (0.7 + 0.3 * Math.sin(t * 1.5)), transform: `translateX(${wave(t, 5, 20)}px)`},
				'marine-snow': {transform: `translateY(${-120 * p(t, 106, 135)}px)`},
				divider: {transform: `scaleY(${p(t, 106, 106.8, ease.outCubic)})`, origin: [960, 0], opacity: leftOut},
				// Подписи скрыты: «разрывает сама себя каждый день» не совпадает с исправленным текстом диктора.
				'label-calm': {opacity: 0},
				'label-monster': {opacity: 0},
				'film-grain': grain(t),
			})}
		/>
	);
};
