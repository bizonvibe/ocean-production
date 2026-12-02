import {useCurrentFrame, useVideoConfig} from 'remotion';
import {SvgScene, type ElStyle} from '../../../svg/SvgScene';
import {ease, mix, p, wave, type TimeMap} from '../../../svg/motion';
import {DIR} from './paths';

/**
 * Глава 4 «Тектонический безумный Макс» («Тайны Тонга») — 7 сцен по ТЗ ocean-animations
 * (projects/tonga-trench/04_tektonicheskiy-bezumnyy-maks/README.md). Времена в коде — секунды ТЗ (0–135).
 * Подписи приведены к исправленному тексту диктора: Сан-Андреас «3–4 см/год» (полоса — до 4 см),
 * «в 6–8 раз быстрее»; площадь плиты — только «≈ 103 млн км²» (без «40 млн кв. миль»);
 * край у Тонги «уходит в мантию» (вместо «перемалывается»). Подпись «24 см — это немного?» скрыта
 * (дублирует фразу диктора, а сцена 4 начинается позже — со слова «толщиной»).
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
/** «Кипение» мантии: медленный дрейф текстуры и дыхание яркости. */
const mantle = (t: number, glow = 0): ElStyle => ({
	transform: `translate(${wave(t, 9, 14)}px, ${wave(t, 7, 6, 0.25)}px) scale(1.03)`,
	origin: [960, 860],
	filter: `brightness(${(0.92 + 0.06 * Math.sin(t * 0.9) + 0.25 * glow).toFixed(3)})`,
});
/** Угол стрелки спидометра (шкала 0–25, 240°): 0 → −210°, 25 → +30°. */
const needleDeg = (v: number) => -210 + 9.6 * v;

const PLATE_LAYERS = ['00_sky', '05_mantle', '10_water', '20_pacific-plate', '30_tonga-plate'];

// ─── Сцена 01 — Как рождается желоб (0–21) ─────────────────────────
export const Scene01: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const push = p(t, 9, 11.5, ease.inOutCubic);
	const creep = p(t, 11.5, 21);
	return (
		<SvgScene
			dir={`${DIR}/scene-01_subduction`}
			layers={[...PLATE_LAYERS, '60_arrows', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.0, 1.07, ease.inOutSine(p(tz(tt), 0, 21))), origin: [1000, 560]})}
			cameraExclude={['90_labels', '95_grain']}
			layerStyle={(tt) => {
				// «Раскрытие» разреза сверху вниз — opacity + сдвиг (clipPath ломает фильтры рельефа).
				const r = p(tz(tt), 0, 1.2, ease.outCubic);
				return {
					'05_mantle': {opacity: r, transform: `translateY(${mix(60, 0, r)}px)`},
					'20_pacific-plate': {opacity: p(tz(tt), 0.2, 1.2), transform: `translateY(${mix(40, 0, r)}px)`},
					'30_tonga-plate': {opacity: p(tz(tt), 0.3, 1.3), transform: `translateY(${mix(40, 0, r)}px)`},
				};
			}}
			animate={() => ({
				ocean: {transform: `translateX(${wave(t, 6, 8)}px)`},
				mantle: mantle(t, p(t, 15, 16.5) * (0.7 + 0.3 * Math.sin(t * 2))),
				'pacific-plate': {transform: `translate(${mix(-40, 0, push) + 10 * creep}px, ${4 * push + 6 * creep}px)`},
				'tonga-plate': {transform: `translate(${t > 11 && t < 11.6 ? wave(t, 0.08, 2) : 0}px, 0px)`},
				'plate-arrows': {draw: p(t, 9, 10.4, ease.outCubic), opacity: p(t, 9, 9.2) * (0.85 + 0.15 * Math.sin(t * 3))},
				'label-title': rise(t, 0.6),
				'label-pacific': rise(t, 3),
				'label-tonga': rise(t, 4),
				'label-trench': rise(t, 10.5),
				'label-mantle': rise(t, 15),
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 02 — Мариана — неторопливо (21–33) ──────────────────────
export const Scene02: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const k = p(t, 21, 33);
	const needle = p(t, 26, 28, ease.outCubic) * 3.75; // ≈ 4 см/год
	return (
		<SvgScene
			dir={`${DIR}/scene-02_mariana-slow`}
			layers={['00_space', '10_earth', '20_clouds', '30_light', '40_mariana', '50_speedometer', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.0, 1.06, ease.inOutSine(p(tz(tt), 21, 33))), origin: [760, 560]})}
			cameraExclude={['95_grain']}
			layerStyle={(tt) => {
				const x = mix(-700, 0, p(tz(tt), 21, 23, ease.outCubic));
				const s: ElStyle = {transform: `translateX(${x}px)`};
				return {'10_earth': s, '20_clouds': {transform: `translateX(${x + 30 * k}px)`}, '30_light': s, '40_mariana': s};
			}}
			animate={() => ({
				space: {transform: `translateX(${-20 * k}px)`},
				'mariana-trench': {opacity: p(t, 23, 24) * (0.75 + 0.25 * Math.sin(t * 2.4))},
				'speed-mariana': {opacity: p(t, 23.5, 24.3), transform: `scale(${mix(0.85, 1, p(t, 23.5, 24.3, ease.outCubic))})`, origin: [1520, 560]},
				'speed-mariana-needle': {
					opacity: p(t, 23.5, 24.3),
					transform: `rotate(${needleDeg(needle + 0.08 * Math.sin(t * 5)) - -174}deg)`,
					origin: [1520, 560],
				},
				'label-mariana': rise(t, 24),
				'label-speed': rise(t, 27.5),
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 03 — Тонга — 24 см в год (33–49) ────────────────────────
export const Scene03: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const hit = t > 38 && t < 38.6 ? wave(t, 0.06, 4) : 0;
	const v = p(t, 44, 44.8, ease.outBack(1.4)) * 24;
	const creep = p(t, 33, 49);
	return (
		<SvgScene
			dir={`${DIR}/scene-03_tonga-24cm`}
			layers={[...PLATE_LAYERS, '40_friction', '60_speedometer', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.04, 1.1, ease.inOutSine(p(tz(tt), 33, 49))), origin: [1100 + hit, 640]})}
			cameraExclude={['60_speedometer', '90_labels', '95_grain']}
			animate={() => ({
				ocean: {transform: `translateX(${wave(t, 6, 8)}px)`},
				mantle: mantle(t),
				'pacific-plate': {transform: `translate(${-14 + 22 * creep + hit}px, ${hit * 0.5}px)`},
				'tonga-plate': {transform: `translate(${hit * 0.6}px, 0px)`},
				friction: {
					opacity: (t < 38 ? 0.35 * p(t, 33, 34) : Math.min(1, p(t, 38, 38.3) * 1.4)) * (0.8 + 0.2 * Math.sin(t * 7)),
					filter: t > 38 ? `brightness(${(1 + 1.2 * Math.max(0, 1 - (t - 38) / 0.6)).toFixed(3)})` : undefined,
				},
				'speed-tonga': {opacity: p(t, 35, 35.8), transform: `scale(${mix(0.85, 1, p(t, 35, 35.8, ease.outCubic))})`, origin: [380, 250]},
				'speed-tonga-needle': {opacity: p(t, 35, 35.8), transform: `rotate(${needleDeg(v + (t > 45 ? 0.25 * Math.sin(t * 9) : 0)) - 20.4}deg)`, origin: [380, 250]},
				'#speed-tonga text:nth-of-type(7)': {text: String(Math.max(0, Math.round(Math.min(24, v))))},
				'label-pacific': fade(t, 33.5, 34.3),
				'label-tonga': fade(t, 33.8, 34.6),
				'label-24': pop(t, 44.2, [1580, 150]),
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 04 — Камень толщиной в десятки километров (49–66) ───────
export const Scene04: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const bar = p(t, 58, 59.2, ease.outCubic);
	return (
		<SvgScene
			dir={`${DIR}/scene-04_plate-thickness`}
			layers={[...PLATE_LAYERS, '60_scale', '90_labels', '95_grain']}
			camera={(tt) => {
				const tt2 = tz(tt);
				// до «триллионы тонн» — крупно у скобы толщины, затем отъезд на всю плиту
				const s = t < 63 ? mix(1.3, 1.4, p(tt2, 55, 63)) : mix(1.4, 1.0, p(tt2, 63, 65.5, ease.inOutCubic));
				return {scale: s, origin: [220, 470]};
			}}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => ({
				ocean: {transform: `translateX(${wave(t, 6, 8)}px)`},
				mantle: mantle(t),
				'pacific-plate': {transform: `translateX(${8 * p(t, 49, 66)}px)`},
				'thickness-bar': {transform: `scaleY(${bar})`, origin: [120, 520], opacity: p(t, 58, 58.2)},
				'everest-mini': {opacity: p(t, 58.8, 59.4), transform: `translateY(${mix(12, 0, p(t, 58.8, 59.4, ease.outCubic))}px)`},
				'label-thickness': {opacity: p(t, 58.6, 59.1) * (1 - p(t, 62.6, 63)), transform: `translateY(${mix(10, 0, p(t, 58.6, 59.1, ease.outCubic))}px)`},
				'label-24cm': {opacity: 0},
				'label-mass': pop(t, 63, [1550, 165]),
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 05 — Полицейская погоня (66–79) ─────────────────────────
export const Scene05: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const on = p(t, 71.6, 72);
	const phase = Math.floor(t / 0.25) % 2;
	const trail = ((t - 66) / 0.6) % 1;
	return (
		<SvgScene
			dir={`${DIR}/scene-05_police-chase`}
			layers={['00_night', '40_city', '10_road', '20_light-trails', '30_police-lights', '80_vignette', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.0, 1.2, ease.inSine(p(tz(tt), 66, 79))), origin: [950, 600]})}
			cameraExclude={['80_vignette', '90_labels', '95_grain']}
			animate={() => ({
				road: {transform: `translateY(${wave(t, 0.5, 1.2)}px)`},
				'city-glow': {opacity: 0.8 + 0.2 * Math.sin(t * 1.3)},
				// следы фар «вытягиваются» заново каждые 0,6 с после «погони»; до неё — медленно прорисовываются
				'light-trails': {draw: t < 72 ? mix(0.25, 1, p(t, 66, 71.5, ease.outCubic)) : mix(0.35, 1, ease.outCubic(trail)), opacity: 0.9},
				'#police-lights ellipse:nth-of-type(1)': {opacity: 0.25 + on * (phase === 0 ? 0.75 : 0.05)},
				'#police-lights ellipse:nth-of-type(2)': {opacity: 0.25 + on * (phase === 1 ? 0.75 : 0.05)},
				'label-chase': rise(t, 67),
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 06 — Ногти, Сан-Андреас и Тонга (79–105) ────────────────
export const Scene06: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const grow = (t0: number, dur: number, e = ease.outCubic): ElStyle => ({
		opacity: p(t, t0, t0 + 0.15),
		transform: `scaleX(${p(t, t0, t0 + dur, e)})`,
		origin: [140, 500],
	});
	return (
		<SvgScene
			dir={`${DIR}/scene-06_speed-compare`}
			layers={['00_studio', '05_key-light', '20_bars', '30_ruler', '80_vignette', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.0, 1.03, ease.inOutSine(p(tz(tt), 79, 105))), origin: [1890, 560]})}
			cameraExclude={['80_vignette', '95_grain']}
			animate={() => ({
				'key-light': {opacity: 0.85 + 0.15 * Math.sin(t * 0.8)},
				ruler: {opacity: p(t, 79.3, 80.3), transform: `translateY(${mix(20, 0, p(t, 79.3, 80.3, ease.outCubic))}px)`},
				'label-ruler': fade(t, 80, 80.6),
				'bar-nails': grow(83, 1),
				'bar-san-andreas': grow(90, 1),
				// Сан-Андреас: 3–4 см/год (полупрозрачный «запас» полосы до 4 см, а не до 5)
				'#bar-san-andreas rect:nth-of-type(1)': {transform: 'scaleX(0.8)', origin: [140, 495]},
				'#bar-san-andreas rect:nth-of-type(3)': {transform: 'scaleX(0.8)', origin: [140, 495]},
				'#bar-san-andreas text:nth-of-type(2)': {text: '3–4 см/год', transform: 'translateX(-62px)'},
				'bar-tonga': {...grow(100, 0.6, ease.outExpo), filter: t > 100.6 ? `brightness(${(1 + 0.12 * Math.sin(t * 4)).toFixed(3)})` : undefined},
				'label-x5': {...pop(t, 100.7, [1520, 475]), text: 'в 6–8 раз быстрее'},
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 07 — Край плиты уходит в мантию (105–135) ───────────────
export const Scene07: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const k = p(t, 105, 135);
	const edge = p(t, 119, 119.4);
	return (
		<SvgScene
			dir={`${DIR}/scene-07_pacific-plate`}
			layers={['00_space', '10_earth', '20_clouds', '30_light', '40_plate', '90_labels', '95_grain']}
			camera={(tt) => {
				const z = ease.inOutSine(p(tz(tt), 124, 135));
				return {scale: mix(1.0, 1.04, k) * mix(1, 1.75, z), origin: [880, 760]};
			}}
			cameraExclude={['95_grain']}
			animate={() => ({
				space: {transform: `translateX(${-25 * k}px)`},
				clouds: {transform: `translateX(${50 * k}px)`, opacity: 0.9},
				'pacific-outline': {draw: p(t, 108, 110, ease.inOutCubic), opacity: p(t, 107.8, 108.1)},
				'tonga-edge': {
					opacity: edge * (0.7 + 0.3 * Math.abs(Math.sin(t * 3))),
					filter: `brightness(${(1 + 1.5 * Math.max(0, 1 - (t - 119) / 0.5) * edge).toFixed(3)})`,
				},
				'label-plate': rise(t, 109.5),
				'#label-plate text:nth-of-type(2)': {text: '≈ 103 млн км²'},
				'label-edge': rise(t, 119.6),
				'#label-edge text:nth-of-type(2)': {text: 'уходит в мантию'},
				'film-grain': grain(t),
			})}
		/>
	);
};
