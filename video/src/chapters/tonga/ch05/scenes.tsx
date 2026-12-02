import {useCurrentFrame, useVideoConfig} from 'remotion';
import {SvgScene, type ElStyle} from '../../../svg/SvgScene';
import {ease, mix, p, wave, type TimeMap} from '../../../svg/motion';
import {DIR} from './paths';

/**
 * Глава 5 «Фабрика мегаземлетрясений и магматических адов» («Тайны Тонга») — 7 сцен по ТЗ ocean-animations
 * (projects/tonga-trench/05_fabrika-zemletryaseniy/README.md). Времена в коде — секунды ТЗ (0–135);
 * сцена 3 дополнена фазой 52–64 (очаг уходит вглубь плиты — глубокофокусные землетрясения, Фиджи 2018).
 * Подписи, дублирующие диктора или противоречащие исправленному тексту, скрыты или заменены:
 * «месяцы и годы» → «десятилетия и века», «КРАК!», «магматические камеры / запредельное давление»,
 * «огненная гряда» → «дуга Тонга — Кермадек».
 */
type P = {tz: TimeMap};

const useT = (tz: TimeMap) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	return tz(f / fps);
};
const fade = (t: number, t0: number, t1: number): ElStyle => ({opacity: p(t, t0, t1, ease.outCubic)});
const pop = (t: number, t0: number, origin: [number, number]): ElStyle => ({
	opacity: p(t, t0, t0 + 0.2),
	transform: `scale(${mix(0.6, 1, p(t, t0, t0 + 0.4, ease.outBack(1.6)))})`,
	origin,
});
const grain = (t: number): ElStyle => ({transform: `translate(${Math.round(wave(t, 0.13, 3))}px, ${Math.round(wave(t, 0.17, 3, 0.3))}px)`});
const HIDE: ElStyle = {opacity: 0};
/** Тряска кадра: затухающее дрожание после удара t0. */
const shake = (t: number, t0: number, amp: number, dur: number) =>
	t > t0 && t < t0 + dur ? amp * (1 - (t - t0) / dur) * Math.sin((t - t0) * 70) : 0;

// ─── Сцена 01 — Трение триллионов тонн (0–22) ──────────────────────
export const Scene01: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const k = ease.inOutSine(p(t, 0, 22));
	const spark = (t * 0.6) % 1;
	return (
		<SvgScene
			dir={`${DIR}/scene-01_friction`}
			layers={['00_dark', '10_upper-rock', '20_lower-rock', '30_seam', '80_vignette', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.02, 1.12, ease.inOutSine(p(tz(tt), 0, 22))), origin: [960, 560]})}
			cameraExclude={['80_vignette', '90_labels', '95_grain']}
			animate={() => ({
				'upper-rock': {transform: `translate(${60 * k}px, ${-16 * k}px)`},
				'lower-rock': {transform: `translate(${-40 * k}px, ${11 * k}px)`},
				seam: {opacity: mix(0.5, 1, p(t, 4.6, 5.4, ease.outCubic)) * (t > 5 ? 0.88 + 0.12 * Math.sin(t * 5) : 1)},
				'stress-cracks': HIDE,
				sparks: {opacity: p(t, 5, 5.5) * (0.6 + 0.4 * Math.sin(t * 9)), transform: `translate(${mix(-60, 120, spark)}px, ${mix(16, -32, spark)}px)`},
				// Подписи дублируют диктора — скрыты.
				'label-trillions': HIDE,
				'label-energy': HIDE,
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 02 — Напряжение копится, порода лопается (22–38) ────────
export const Scene02: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const fill = p(t, 22.5, 33.6, ease.inQuad) * (1 - p(t, 34.6, 36, ease.outCubic));
	const flash = Math.max(0, 1 - Math.abs(t - 34.05) / 0.08);
	const sh = shake(t, 34, 8, 0.6);
	return (
		<SvgScene
			dir={`${DIR}/scene-02_stress-builds`}
			layers={['00_dark', '10_upper-rock', '20_lower-rock', '30_seam', '60_meter', '80_vignette', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.0, 1.05, ease.inOutSine(p(tz(tt), 22, 38))), focus: [1000 + sh, 540 + sh * 0.6]})}
			cameraExclude={['80_vignette', '90_labels', '95_grain']}
			animate={() => ({
				'upper-rock': {transform: `translate(${t < 34 ? 6 * p(t, 22, 34) : 6 + 24 * p(t, 34, 34.4, ease.outCubic)}px, ${t < 34 ? 0 : -7 * p(t, 34, 34.4)}px)`},
				'lower-rock': {transform: `translate(${t < 34 ? -4 * p(t, 22, 34) : -4 - 18 * p(t, 34, 34.4, ease.outCubic)}px, ${t < 34 ? 0 : 5 * p(t, 34, 34.4)}px)`},
				seam: {opacity: mix(0.6, 1, p(t, 22, 34)) * (1 + flash), filter: flash > 0 ? `brightness(${1 + 3 * flash})` : undefined},
				'stress-cracks': {draw: p(t, 34, 34.3), opacity: p(t, 34, 34.05) * (1 - 0.4 * p(t, 36, 38))},
				sparks: {opacity: p(t, 34, 34.2) * (1 - p(t, 34.4, 36)), transform: `translate(${80 * p(t, 34, 36)}px, ${-40 * p(t, 34, 36, ease.outCubic)}px) scale(${mix(1, 1.3, p(t, 34, 36))})`, origin: [960, 540]},
				'stress-meter': {opacity: p(t, 22.2, 22.8), filter: fill > 0.85 ? `brightness(${1 + 0.5 * Math.abs(Math.sin(t * 8))})` : undefined},
				'label-time': fade(t, 23, 24),
				'#label-time text': {text: 'десятилетия и века'},
				'label-crack': HIDE,
				'film-grain': grain(t),
			})}
		>
			{/* Шкала напряжения заполняется снизу: тёмная шторка поверх пустой части (сбрасывается после «треска»). */}
			<svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
				<rect x={1708} y={470} width={54} height={462 * (1 - fill)} rx={8} fill="#0a0c10" />
			</svg>
		</SvgScene>
	);
};

// ─── Сцена 03 — Фабрика землетрясений (38–52) + глубокие толчки (52–64) ─
export const Scene03: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const deep = ease.inOutCubic(p(t, 53, 56));
	const ring = (i: number, t0: number) => {
		const ph = ((t - t0 - i * 0.4) % 1.6) / 1.6;
		return t < t0 + i * 0.4 ? 0 : ph;
	};
	const waves = (t0: number) => ({
		opacity: t < t0 ? 0 : (1 - ring(0, t0)) * 0.9,
		transform: `translate(${280 * deep}px, ${380 * deep}px) scale(${mix(0.15, 1, ring(0, t0))})`,
		origin: [1220, 570] as [number, number],
	});
	const sh = shake(t, 42, 6, 1.2) + shake(t, 56, 5, 1.2);
	const t0 = deep > 0 ? 56 : 42;
	return (
		<SvgScene
			dir={`${DIR}/scene-03_megaquake`}
			layers={['00_sky', '05_mantle', '10_water', '20_pacific-plate', '30_tonga-plate', '40_friction', '50_quake', '60_seismogram', '90_labels', '95_grain']}
			camera={(tt) => {
				const z = tz(tt);
				const d = ease.inOutCubic(p(z, 53, 57));
				return {scale: mix(1.02, 1.08, p(z, 38, 52)) + 0.12 * d, focus: [960 + 220 * d + sh, 540 + 200 * d]};
			}}
			cameraExclude={['60_seismogram', '90_labels', '95_grain']}
			animate={() => ({
				'pacific-plate': {transform: `translate(${10 * p(t, 38, 64)}px, ${12 * p(t, 38, 64)}px)`},
				friction: {opacity: 0.7 + 0.3 * Math.sin(t * 3)},
				hypocenter: {
					opacity: p(t, 41.6, 42),
					transform: `translate(${280 * deep}px, ${380 * deep}px) scale(${1 + 0.6 * Math.max(0, 1 - Math.abs(t - t0) / 0.4) + 0.15 * Math.sin(t * 6)})`,
					origin: [1220, 570],
				},
				'quake-waves': waves(t0),
				seismogram: {opacity: p(t, 41, 41.6) * (1 - p(t, 52.5, 53.2)) + p(t, 56, 56.6)},
				'#seismogram path': {draw: deep > 0 ? p(t, 56, 61) : p(t, 41.6, 47.5)},
				'label-mag': {...pop(t, t > 58 ? 60 : 47, [400, 140]), opacity: t > 58 ? p(t, 60, 60.3) : p(t, 47, 47.2) * (1 - p(t, 52.5, 53))},
				'#label-mag text:nth-of-type(1)': {text: t > 58 ? 'M 8,2' : 'магнитуда 8+'},
				'#label-mag text:nth-of-type(2)': {text: t > 58 ? 'глубина > 550 км' : 'Тонга — Кермадек'},
				'label-pacific': fade(t, 39, 40),
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 04 — Вода в минералах плиты (52–78) ─────────────────────
export const Scene04: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const heat = p(t, 62.5, 66, ease.inOutSine);
	const swell = p(t, 66.6, 68.2, ease.outCubic);
	const rise = p(t, 67.5, 78, ease.inQuad);
	const jit = t > 70 ? wave(t, 0.09, 2) : 0;
	return (
		<SvgScene
			dir={`${DIR}/scene-04_water-in-rock`}
			layers={['00_rock', '10_crystals', '20_water', '80_vignette', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.0, 1.1, ease.inOutSine(p(tz(tt), 62, 78))), origin: [960, 520]})}
			cameraExclude={['80_vignette', '90_labels', '95_grain']}
			animate={() => ({
				crystals: {transform: `translate(${wave(t, 7, 6)}px, ${-8 * p(t, 62, 78)}px)`, filter: `brightness(${mix(1, 1.25, heat)})`},
				'water-bubbles': {
					opacity: mix(0.35, 1, swell),
					transform: `translate(${jit}px, ${mix(0, -80, rise) + jit * 0.7}px) scale(${mix(0.5, 1, swell)})`,
					origin: [960, 560],
				},
				// Подпись дублирует диктора — скрыта; «увеличено ×100» оставлена.
				'label-water': HIDE,
				'label-zoom': fade(t, 62.5, 63.3),
				'film-grain': grain(t),
			})}
		>
			{/* Нагрев: фон краснеет. */}
			<div style={{position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 70%, #ff4a1a, #6a0e00)', mixBlendMode: 'overlay', opacity: 0.15 + 0.5 * heat + (t > 70 ? 0.05 * Math.sin(t * 4) : 0)}} />
		</SvgScene>
	);
};

// ─── Сцена 05 — Плита уходит в мантию (74–78), мантия плавится (78–86) ────────────────────────────
const DROPS: [number, number][] = [[1380, 760], [1460, 620], [1520, 470]];
export const Scene05: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const drop = (i: number): ElStyle => {
		const g = p(t, 82 + i * 0.4, 83 + i * 0.4, ease.outBack(1.4));
		const pulse = 1 + 0.06 * Math.sin(t * 3 + i);
		const up = -40 * p(t, 82, 88) * (i === 2 ? 2 : 1);
		return {transform: `translate(${up * 0.2}px, ${up}px) scale(${g * pulse})`, origin: DROPS[i], opacity: g};
	};
	return (
		<SvgScene
			dir={`${DIR}/scene-05_magma-chambers`}
			layers={['00_sky', '05_mantle', '10_water', '20_pacific-plate', '30_tonga-plate', '40_friction', '45_magma', '60_chart', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.0, 1.14, ease.inOutSine(p(tz(tt), 74, 86))), origin: [1420, 560]})}
			cameraExclude={['60_chart', '90_labels', '95_grain']}
			animate={() => ({
				'pacific-plate': {transform: `translate(${14 * p(t, 74, 86)}px, ${18 * p(t, 74, 86)}px)`},
				friction: {opacity: 0.7 + 0.3 * Math.sin(t * 2.5)},
				'#magma-rise ellipse:nth-of-type(1)': drop(0),
				'#magma-rise ellipse:nth-of-type(2)': drop(1),
				'#magma-rise ellipse:nth-of-type(3)': drop(2),
				'#magma-rise path': {draw: p(t, 82.5, 85, ease.inOutSine), opacity: p(t, 82.5, 82.8)},
				volcano: {filter: `brightness(${1 + 0.4 * p(t, 84, 86) * (0.8 + 0.2 * Math.sin(t * 5))})`},
				'melting-chart': {opacity: p(t, 79.6, 80.2), transform: `translateY(${mix(-20, 0, p(t, 79.6, 80.3, ease.outCubic))}px)`},
				'#melting-chart rect:nth-of-type(3)': {transform: `scaleX(${mix(1.37, 1, p(t, 80.4, 81.6, ease.inOutCubic))})`, origin: [110, 0]},
				// «Магматические камеры / запредельное давление» не совпадает с исправленным текстом — скрыта.
				'label-chamber': HIDE,
				'label-pacific': fade(t, 74.3, 75),
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 06 — Цепь вулканов (96–112) ─────────────────────────────
const VENTS: [number, number][] = [[250, 700], [700, 555], [1180, 620], [1620, 480]];
export const Scene06: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const on = (i: number) => p(t, 98 + i * 0.3, 98.6 + i * 0.3, ease.outCubic);
	const v = (i: number): ElStyle => ({filter: `brightness(${mix(0.45, 1, on(i)) * (1 + 0.15 * on(i) * Math.sin(t * 4 + i))})`});
	const pl = (i: number): ElStyle => ({
		opacity: on(i),
		transform: `scaleY(${mix(0, 1, p(t, 98 + i * 0.3, 101 + i * 0.3, ease.outCubic))}) translateX(${wave(t, 6 + i, 8)}px)`,
		origin: VENTS[i],
	});
	return (
		<SvgScene
			dir={`${DIR}/scene-06_fire-ridge`}
			layers={['00_water', '20_volcanoes', '30_plumes', '40_glow', '70_snow', '80_vignette', '90_labels', '95_grain']}
			camera={(tt) => ({scale: 1.14, focus: [960 - mix(120, -120, ease.inOutSine(p(tz(tt), 96, 112))), 560]})}
			cameraExclude={['80_vignette', '90_labels', '95_grain']}
			animate={() => ({
				'volcano-0': v(0),
				'volcano-1': v(1),
				'volcano-2': v(2),
				'volcano-3': v(3),
				'plume-0': pl(0),
				'plume-1': pl(1),
				'plume-2': pl(2),
				'plume-3': pl(3),
				'lava-glow': {opacity: p(t, 98, 99.5) * (t > 105 ? 0.75 + 0.25 * Math.sin((t - 105) * 3) : 0.75)},
				'marine-snow': {transform: `translateY(${60 * p(t, 96, 112)}px)`},
				'label-ridge': fade(t, 105, 105.8),
				'#label-ridge text': {text: 'дуга Тонга — Кермадек'},
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 07 — 2022 (112–135) ─────────────────────────────────────
export const Scene07: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const rumble = t > 127 ? wave(t, 0.07, 3 * p(t, 127, 134)) : 0;
	const white = p(t, 134.2, 135);
	return (
		<SvgScene
			dir={`${DIR}/scene-07_2022-teaser`}
			layers={['00_sky', '10_sea', '20_island', '30_ash', '80_vignette', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.0, 1.18, ease.inOutSine(p(tz(tt), 112, 135))), origin: [1245, 735]})}
			cameraExclude={['80_vignette', '90_labels', '95_grain']}
			animate={() => ({
				'dawn-sky': {opacity: 0.85 + 0.15 * p(t, 112, 135)},
				sea: {transform: `translateY(${wave(t, 5, 3)}px)`},
				island: {transform: `translate(${rumble}px, ${rumble * 0.5}px)`},
				'ash-start': {transform: `translate(${rumble}px, 0) scaleY(${mix(0.3, 1, p(t, 123, 126, ease.inOutSine)) + 0.15 * p(t, 127, 135)})`, origin: [1245, 735], opacity: 0.8 + 0.2 * p(t, 123, 125)},
				'label-date': fade(t, 114, 115),
				'#label-date text:nth-of-type(2)': HIDE,
				'film-grain': grain(t),
			})}
		>
			<div style={{position: 'absolute', inset: 0, background: '#fff', opacity: white}} />
		</SvgScene>
	);
};
