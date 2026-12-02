import {useCurrentFrame, useVideoConfig} from 'remotion';
import {SvgScene, type ElStyle} from '../../../svg/SvgScene';
import {ease, mix, p, wave, type TimeMap} from '../../../svg/motion';
import {DIR} from './paths';

/**
 * Глава 1 «Великое заблуждение бездны» («Тайны Тонга») — 10 сцен по ТЗ ocean-animations
 * (projects/tonga-trench/01_velikoe-zabluzhdenie-bezdny/README.md). Времена в коде — секунды ТЗ (0–120).
 * Цифры на картинках — правильные (≈ 2,1 / 2,0 км воды над Эверестом), текст диктора исправлен так же.
 */
type P = {tz: TimeMap};

const useT = (tz: TimeMap) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	return tz(f / fps);
};
const fade = (t: number, t0: number, t1: number): ElStyle => ({opacity: p(t, t0, t1, ease.outCubic)});
const pop = (t: number, t0: number, origin: [number, number], d = 0.35): ElStyle => ({
	opacity: p(t, t0, t0 + 0.2),
	transform: `scale(${mix(0.6, 1, p(t, t0, t0 + d, ease.outBack(1.6)))})`,
	origin,
});
const num = (n: number) => Math.round(n).toLocaleString('ru-RU').replace(/ /g, ' ');
const count = (t: number, t0: number, dur: number, to: number) => num(to * p(t, t0, t0 + dur, ease.outCubic));
const grain = (t: number): ElStyle => ({transform: `translate(${Math.round(wave(t, 0.13, 3))}px, ${Math.round(wave(t, 0.17, 3, 0.3))}px)`});

// ─── Сцена 01 — Марианская впадина на карте мира (0–8) ─────────────
export const Scene01: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const spin = `rotate(${mix(0, 3, t / 8)}deg)`;
	return (
		<SvgScene
			dir={`${DIR}/scene-01_marianas-on-earth`}
			layers={['00_space', '10_earth', '20_clouds', '30_light', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1, 1.15, ease.inOutSine(Math.min(1, tz(tt) / 8))), origin: [885, 565]})}
			cameraExclude={['95_grain']}
			animate={() => ({
				space: fade(t, 0, 1.5),
				ocean: {transform: spin, origin: [960, 560]},
				land: {transform: spin, origin: [960, 560]},
				clouds: {transform: `rotate(${mix(0, 5, t / 8)}deg)`, origin: [960, 560]},
				atmosphere: {opacity: 0.92 + 0.08 * Math.sin((t * Math.PI) / 2)},
				'pin-mariana': {...pop(t, 5.6, [885, 565], 0.4), draw: p(t, 5.6, 6.2)},
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 02 — Самое глубокое место (8–21) ────────────────────────
export const Scene02: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const beams = t < 9 ? 0 : t < 9.3 ? 0.35 : t < 9.6 ? 0.7 : 1;
	const flicker = t > 9 && t < 9.7 && Math.floor(t * 30) % 4 === 0 ? 0.5 : 1;
	const flash = Math.max(0, 1 - Math.abs(t - 15.1) / 0.15);
	return (
		<SvgScene
			dir={`${DIR}/scene-02_absolute-bottom`}
			layers={['00_abyss', '10_seafloor', '20_beams', '25_shadow', '30_submersible', '40_snow', '80_vignette', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1, 1.08, ease.inOutSine(p(tz(tt), 8, 21))), origin: [1200, 640]})}
			cameraExclude={['80_vignette', '90_labels', '95_grain']}
			animate={() => ({
				abyss: fade(t, 8, 9),
				seafloor: {opacity: t < 9 ? mix(0, 0.35, p(t, 8, 9.5)) : mix(0.35, 1, p(t, 9, 10))},
				beams: {opacity: beams * flicker * (1 - p(t, 20.5, 21))},
				submersible: {transform: `translateY(${-2 + wave(t, 3, 2)}px) rotate(${wave(t, 3, 0.4, 0.25)}deg)`, origin: [860, 640], filter: flash > 0 ? `brightness(${1 + flash})` : undefined},
				'sub-shadow': {transform: `scaleX(${0.99 + 0.01 * Math.sin((t / 3) * 2 * Math.PI)})`, origin: [860, 720]},
				'marine-snow': {transform: `translate(${mix(0, -60, p(t, 8, 21))}px, ${mix(0, -120, p(t, 8, 21))}px)`},
				'label-depth': {opacity: p(t, 10.5, 10.9), text: `${count(t, 10.5, 1.2, 10920)} м`},
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 03 — Место, о котором не знают (21–32) ──────────────────
export const Scene03: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const down = ease.inOutSine(p(t, 21, 32));
	return (
		<SvgScene
			dir={`${DIR}/scene-03_unknown-abyss`}
			layers={['00_water', '10_light-from-above', '20_walls', '30_fog', '40_snow', '90_labels', '95_grain']}
			animate={() => ({
				water: fade(t, 21, 22.5),
				'trench-walls': {transform: `translateY(${-120 * down}px) scale(${1 + 0.1 * down})`, origin: [960, 700]},
				'light-from-above': {transform: `translateY(${-160 * down}px)`, opacity: mix(1, 0.5, down)},
				'depth-fog': {transform: `translateX(${wave(t, 6, 40)}px)`},
				'marine-snow': {transform: `translateY(${-200 * p(t, 21, 32)}px)`},
				'label-question': {opacity: p(t, 28.8, 29.3), transform: `scale(${mix(0.9, 1, p(t, 28.8, 29.3, ease.outCubic))})`, origin: [960, 800]},
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 04 — Бездна Горизонт, желоб Тонга (32–38) ───────────────
export const Scene04: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const turn = ease.inOutCubic(p(t, 32, 34));
	const rot = `rotate(${mix(-8, 0, turn)}deg)`;
	return (
		<SvgScene
			dir={`${DIR}/scene-04_horizon-deep`}
			layers={['00_space', '10_earth', '20_clouds', '30_light', '40_trench-glow', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1, 1.25, ease.inOutSine(p(tz(tt), 34.5, 38))), origin: [989, 631]})}
			cameraExclude={['95_grain']}
			animate={() => ({
				space: {opacity: 1},
				ocean: {transform: rot, origin: [960, 560], opacity: p(t, 32, 32.6)},
				land: {transform: rot, origin: [960, 560], opacity: p(t, 32, 32.6)},
				clouds: {transform: `rotate(${mix(-10, 0, turn) + 0.4 * (t - 34)}deg)`, origin: [960, 560], opacity: p(t, 32, 32.6)},
				atmosphere: {opacity: p(t, 32, 32.6)},
				'tonga-trench': {draw: p(t, 33.6, 34.4, ease.outCubic), opacity: p(t, 33.6, 33.8)},
				'mariana-trench': {opacity: mix(0.8, 1, Math.max(0, 1 - Math.abs(t - 34) / 0.4)) * p(t, 32.3, 32.8)},
				'pin-mariana': {opacity: 0.85 * p(t, 32.3, 32.8)},
				'pin-horizon': {...pop(t, 34.2, [989, 631], 0.4), draw: p(t, 34.2, 34.7)},
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 05 — 10 820 против 10 920: «Сто метров!» (38–51) ─────────
export const Scene05: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	return (
		<SvgScene
			dir={`${DIR}/scene-05_hundred-meters`}
			layers={['00_water', '10_light-rays', '20_trenches', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1, 1.05, ease.inOutSine(p(tz(tt), 38, 51))), origin: [960, 560]})}
			cameraExclude={['95_grain']}
			animate={() => ({
				'water-column': fade(t, 38, 38.6),
				divider: {transform: `scaleY(${p(t, 38, 38.6, ease.outCubic)})`, origin: [960, 0]},
				'title-mariana': {opacity: p(t, 38.3, 38.8), transform: `translateY(${mix(-10, 0, p(t, 38.3, 38.8))}px)`},
				'title-tonga': {opacity: p(t, 38.3, 38.8), transform: `translateY(${mix(-10, 0, p(t, 38.3, 38.8))}px)`},
				'trench-tonga': {opacity: p(t, 40.5, 41.3, ease.outCubic), transform: `translateY(${mix(60, 0, p(t, 40.5, 41.5, ease.outCubic))}px)`},
				'depth-tonga': {opacity: p(t, 41.3, 41.5), text: `${count(t, 41.3, 0.8, 10820)} м`},
				'line-tonga': {draw: p(t, 41.3, 41.9)},
				'trench-mariana': {opacity: p(t, 43.5, 44.3, ease.outCubic), transform: `translateY(${mix(60, 0, p(t, 43.5, 44.5, ease.outCubic))}px)`},
				'depth-mariana': {opacity: p(t, 44.3, 44.5), text: `${count(t, 44.3, 0.8, 10920)} м`},
				'line-mariana': {draw: p(t, 44.3, 44.9)},
				'zoom-100m': {
					opacity: p(t, 48.6, 48.8),
					transform: `translateY(${mix(440, 0, p(t, 48.6, 49.1, ease.outCubic))}px) scale(${p(t, 48.6, 49.1, ease.outBack(1.4))})`,
					origin: [960, 560],
				},
				'zoom-link': {draw: p(t, 48.6, 49), opacity: p(t, 48.6, 48.7)},
				'light-rays': {opacity: 0.85 + 0.15 * Math.sin((t * 2 * Math.PI) / 3)},
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 06 — Сто метров на стадионе (51–61) ─────────────────────
export const Scene06: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const run = p(t, 51.5, 58.5);
	const after = p(t, 58.5, 61, ease.outCubic);
	const pan = `translateX(${-200 * run}px)`;
	const secs = 9.58 * p(t, 56, 58.5);
	return (
		<SvgScene
			dir={`${DIR}/scene-06_sprinter`}
			layers={['00_night', '10_stands', '20_floodlights', '30_track', '40_sprinter', '80_vignette', '90_labels', '95_grain']}
			animate={() => ({
				'night-sky': {transform: pan},
				stands: {transform: pan, opacity: 0.92 + 0.08 * Math.sin(t * Math.PI)},
				floodlights: {transform: pan, opacity: 0.95 + 0.05 * Math.sin(t * 4 * Math.PI)},
				track: {transform: `${pan} scale(${mix(1.25, 1, p(t, 51, 51.6, ease.outCubic))})`, origin: [960, 560]},
				sprinter: {transform: `translate(${mix(-1500, 0, run) + 120 * after - 200 * run}px, ${run > 0 && run < 1 ? 6 * Math.sin(t * 2 * Math.PI * 2.3) : 0}px)`},
				'sprinter-trail': {transform: `translateX(${mix(-1500, 0, run) - 200 * run}px)`, opacity: p(t, 51.8, 52.2) * (1 - after)},
				'bracket-100m': {draw: p(t, 51.3, 52.3), opacity: p(t, 51.3, 51.4)},
				timer: {opacity: p(t, 56, 56.3), text: t < 58.5 ? `${secs.toFixed(2).replace('.', ',')} с` : '< 10 с'},
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 07 — «Почти погрешность измерения» (61–71) ──────────────
export const Scene07: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const back = ease.inOutCubic(p(t, 61, 64));
	return (
		<SvgScene
			dir={`${DIR}/scene-07_rounding-error`}
			layers={['00_water', '10_light-rays', '20_trench', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(3, 1, ease.inOutCubic(p(tz(tt), 61, 64))) * mix(1, 1.04, p(tz(tt), 64, 71)), origin: [960, 1004]})}
			cameraExclude={['95_grain']}
			animate={() => ({
				'water-column': {opacity: 1},
				'depth-ruler': {draw: p(t, 64.5, 65.7), opacity: p(t, 64.5, 64.7)},
				'label-percent': {...pop(t, 68, [560, 400], 0.4), opacity: p(t, 68, 68.3) * (back > 0.99 ? 1 : 1)},
				'light-rays': {opacity: 0.85 + 0.15 * Math.sin((t * 2 * Math.PI) / 3)},
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 08 — Эверест в Марианской впадине (71–86) ───────────────
export const Scene08: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const sink = mix(-860, 0, p(t, 75, 79, ease.inQuad));
	const shake = t > 79 && t < 79.3 ? wave(t, 0.06, 2) : 0;
	return (
		<SvgScene
			dir={`${DIR}/scene-08_everest-mariana`}
			layers={['00_water', '10_light-rays', '20_trench-mariana', '30_everest', '40_snow', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1, 1.04, p(tz(tt), 71, 86)), focus: [960 + shake, 540]})}
			cameraExclude={['95_grain']}
			animate={() => ({
				'trench-mariana': fade(t, 71, 71.6),
				'label-depth': fade(t, 72, 72.5),
				everest: {transform: `translateY(${sink}px)`, opacity: p(t, 74.5, 74.9)},
				'label-everest': {transform: `translateY(${sink}px)`, opacity: p(t, 75, 75.4)},
				'bracket-water': {transform: `scaleY(${p(t, 82.5, 83.3, ease.outCubic)})`, origin: [1340, 312], opacity: p(t, 82.5, 82.7)},
				'marine-snow': {transform: `translateY(${-120 * p(t, 71, 86)}px)`},
				'light-rays': {opacity: 0.85 + 0.15 * Math.sin((t * 2 * Math.PI) / 3)},
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 09 — Эверест в желобе Тонга (86–97) ─────────────────────
export const Scene09: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const slide = ease.inOutCubic(p(t, 86, 87));
	return (
		<SvgScene
			dir={`${DIR}/scene-09_everest-tonga`}
			layers={['00_water', '20_trenches', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1, 1.03, p(tz(tt), 87, 97)), origin: [960, 560]})}
			cameraExclude={['95_grain']}
			animate={() => ({
				'trench-mariana': {transform: `translateX(${mix(480, 0, slide)}px)`},
				'everest-mariana': {transform: `translateX(${mix(480, 0, slide)}px)`},
				'bracket-mariana': {transform: `translateX(${mix(480, 0, slide)}px)`, opacity: t < 91.5 ? 0.6 : mix(1, 0.85, p(t, 91.7, 92.4))},
				'trench-tonga': {transform: `translateX(${mix(960, 0, slide)}px)`},
				'everest-tonga': {transform: `translate(${mix(960, 0, slide)}px, ${mix(-700, 0, p(t, 86.8, 89.8, ease.inQuad))}px)`},
				divider: {transform: `scaleY(${p(t, 86.5, 87, ease.outCubic)})`, origin: [960, 0]},
				'title-mariana': fade(t, 87, 87.5),
				'title-tonga': fade(t, 87, 87.5),
				'bracket-tonga': {transform: `scaleY(${p(t, 91.5, 92.1, ease.outCubic)})`, origin: [1080, 150], opacity: p(t, 91.5, 91.6)},
				'label-same': {opacity: p(t, 92.5, 93), transform: `translateY(${mix(10, 0, p(t, 92.5, 93))}px)`},
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 10 — Культ и забвение (97–120) ──────────────────────────
export const Scene10: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const strobe = [101, 101.4, 101.9].some((s) => t >= s && t < s + 0.1) ? 1.6 : 1;
	const leftOut = 1 - p(t, 110, 113);
	return (
		<SvgScene
			dir={`${DIR}/scene-10_fame-and-oblivion`}
			layers={['00_water', '10_fame', '20_floors', '30_submersibles', '35_tonga-walls', '40_tonga-glow', '50_snow', '60_divider', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1, 1.6, ease.inOutSine(p(tz(tt), 110, 120))), origin: [1440, 1000]})}
			cameraExclude={['95_grain']}
			animate={() => ({
				divider: {transform: `scaleY(${p(t, 97, 97.8, ease.outCubic)})`, origin: [960, 0], opacity: leftOut},
				'title-left': {opacity: p(t, 97.5, 98) * leftOut},
				'title-right': {opacity: 0.85 * p(t, 97.5, 98)},
				'fame-lights': {opacity: p(t, 101, 101.2) * leftOut, filter: `brightness(${strobe})`},
				'sub-1': {transform: `translateX(${80 * ease.inOutSine(p(t, 97, 110))}px)`, opacity: leftOut},
				'sub-2': {transform: `translate(${60 * ease.inOutSine(p(t, 97, 110))}px, ${-20 * ease.inOutSine(p(t, 97, 110))}px)`, opacity: leftOut},
				'floor-mariana': {opacity: mix(0.4, 1, leftOut)},
				'tonga-walls': {opacity: mix(1, 0.7, p(t, 106, 107))},
				'tonga-glow': {opacity: p(t, 107, 110, ease.inSine) * (t > 110 ? 0.9 + 0.1 * Math.sin(t * 2) : 1)},
				'marine-snow': {transform: `translateY(${-150 * p(t, 97, 120)}px)`},
				'film-grain': grain(t),
			})}
		/>
	);
};
