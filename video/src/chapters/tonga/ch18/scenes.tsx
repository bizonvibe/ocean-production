import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {SvgScene, type ElStyle} from '../../../svg/SvgScene';
import {ease, mix, p, wave, type TimeMap} from '../../../svg/motion';
import {DIR} from './paths';

/**
 * Глава 18 «Эра ответов и финал» («Тайны Тонга») — 8 сцен по ТЗ ocean-animations
 * (projects/tonga-trench/18_era-otvetov/README.md). Времена в коде — секунды ТЗ (0–120).
 * Подписи, дублирующие фразы диктора, скрыты: «эпоха погони за рекордами окончена», «мы учимся слушать океан»,
 * «eDNA — ДНК из воды / по следам кожи и слизи» (текст диктора исправлен: ДНК из клеток, слизи, выделений),
 * «как много мы теряем…», «в природе не вручают золотых медалей», «всё это забрал себе желоб Тонга»,
 * «второе место океана — самое грандиозное и опасное место на Земле» (текст смягчён). «1 литр» скрыт (в тексте —
 * «воду или ил»). Плашка Марианской впадины: «≈ 10 924 м / самая глубокая» (как в главах 01 и 15).
 * Оставлены короткие подписи: список жильцов с «…и кто-то ещё?», «Марианская / Тонга» на пьедестале,
 * «сила / динамика / жизнь» в триптихе, название фильма «Тайны Тонга» в финале.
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
const rays = (t: number): ElStyle => ({opacity: 0.8 + 0.2 * Math.sin(t * 0.8), transform: `translateX(${wave(t, 10, 18)}px)`});

// ─── Сцена 01 — Флаг больше не цель (0–16) ─────────────────────────
export const Scene01: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const off = p(t, 10, 14, ease.inOutSine);
	return (
		<SvgScene
			dir={`${DIR}/scene-01_no-more-flags`}
			layers={['00_water', '05_beam', '10_seafloor', '30_flag', '70_snow', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.0, 1.12, ease.inOutSine(p(tz(tt), 0, 16))), origin: [1060, 700]})}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => ({
				beam: {opacity: mix(0.85 + 0.15 * Math.sin(t * 0.9), 0.35, off), transform: `translateX(${300 * off + wave(t, 11, 10)}px)`},
				'record-flag': {filter: `brightness(${mix(1, 0.3, off)})`},
				'#record-flag path:nth-of-type(2)': {transform: `skewY(${wave(t, 2.4, 3)}deg) scaleX(${1 + wave(t, 1.9, 0.03)})`, origin: [964, 620]},
				'#record-flag path:nth-of-type(3)': {transform: `skewY(${wave(t, 2.4, 3)}deg) scaleX(${1 + wave(t, 1.9, 0.03)})`, origin: [964, 620]},
				'marine-snow': snow(t, 0, 16),
				'label-era': hide,
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 02 — Слушать океан (16–20) ──────────────────────────────
export const Scene02: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const arcs: Record<string, ElStyle> = {};
	for (let i = 1; i <= 5; i++) {
		const ph = (((t - 16) * 0.7 + i * 0.2) % 1 + 1) % 1;
		arcs[`#listening-waves path:nth-of-type(${i})`] = {opacity: (1 - ph) * p(t, 16.2, 16.8), transform: `scale(${mix(0.5, 1.1, ph)})`, origin: [960, 420]};
	}
	return (
		<SvgScene
			dir={`${DIR}/scene-02_listen`}
			layers={['00_water', '05_beam', '10_seafloor', '30_lander', '40_sound', '70_snow', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.12, 1.0, ease.inOutSine(p(tz(tt), 16, 20))), origin: [960, 560]})}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => ({
				beam: {opacity: 0.85 + 0.15 * Math.sin(t * 0.9), transform: `rotate(${wave(t, 11, 1.2)}deg)`, origin: [960, 0]},
				station: {filter: `brightness(${1 + 0.25 * Math.max(0, Math.sin(t * 5))})`},
				...arcs,
				'marine-snow': snow(t, 16, 20, -60),
				'label-listen': hide,
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 03 — eDNA (20–49) ───────────────────────────────────────
export const Scene03: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const fill = p(t, 27, 31, ease.inOutSine);
	const dna = p(t, 33, 37, ease.outCubic);
	const row = (t0: number): ElStyle => ({opacity: p(t, t0, t0 + 0.5), transform: `translateX(${mix(30, 0, p(t, t0, t0 + 0.6, ease.outCubic))}px)`});
	const more = p(t, 45, 45.5);
	return (
		<SvgScene
			dir={`${DIR}/scene-03_edna`}
			layers={['00_studio', '05_key-light', '20_objects', '90_labels', '95_grain']}
			camera={(tt) => {
				const x = tz(tt);
				return {scale: mix(1.06, 1.0, ease.inOutSine(p(x, 20, 49))), focus: [mix(820, 1100, ease.inOutSine(p(x, 34, 42))), 540]};
			}}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => ({
				'key-light': {opacity: 0.85 + 0.15 * Math.sin(t * 0.7)},
				'water-sample': {transform: `translateY(${wave(t, 5, 4)}px)`},
				'#water-sample > rect:nth-of-type(2)': {transform: `scaleY(${mix(0.04, 1, fill)})`, origin: [400, 770]},
				'#water-sample > g': {opacity: fill, transform: `translateY(${-30 * p(t, 27, 49)}px)`},
				'#water-sample > text': hide,
				'dna-helix': {
					opacity: dna,
					transform: `translateY(${mix(120, 0, dna)}px) scale(${mix(0.4, 1, dna)}) scaleX(${0.85 + 0.15 * Math.cos(t * 1.6)})`,
					origin: [960, 540],
					filter: `hue-rotate(${wave(t, 6, 20)}deg)`,
				},
				'species-list': {opacity: p(t, 40.5, 41.2), transform: `translateY(${wave(t, 6, 3)}px)`},
				'#species-list > text:nth-of-type(1)': row(41),
				'#species-list > g:nth-of-type(1)': row(41.8),
				'#species-list > text:nth-of-type(2)': row(41.8),
				'#species-list > g:nth-of-type(2)': row(42.6),
				'#species-list > text:nth-of-type(3)': row(42.6),
				'#species-list > text:nth-of-type(4)': row(43.4),
				'#species-list > text:nth-of-type(5)': {
					opacity: more * (0.75 + 0.25 * Math.sin(t * 3)),
					transform: `scale(${mix(0.85, 1, p(t, 45, 45.6, ease.outBack(1.6)))})`,
					origin: [1600, 740],
				},
				'label-edna': hide,
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 04 — Второе место (49–66) ───────────────────────────────
export const Scene04: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const rise = p(t, 49.2, 51.5, ease.outCubic);
	const glow = p(t, 55, 58, ease.inOutSine);
	return (
		<SvgScene
			dir={`${DIR}/scene-04_second-place`}
			layers={['00_studio', '05_key-light', '20_podium', '30_treasures', '90_labels', '95_grain']}
			camera={(tt) => {
				const x = tz(tt);
				return {scale: mix(1.0, 1.28, ease.inOutSine(p(x, 55, 66))), origin: [420, 560]};
			}}
			cameraExclude={['95_grain']}
			animate={() => ({
				'key-light': {opacity: 0.85 + 0.15 * Math.sin(t * 0.7)},
				podium: {transform: `translateY(${mix(160, 0, rise)}px)`, opacity: mix(0.3, 1, rise)},
				'second-place-glow': {opacity: mix(0.1, 1, glow) * (0.85 + 0.15 * Math.sin(t * 2.1)), transform: `translateY(${mix(160, 0, rise)}px)`},
				treasures: {opacity: mix(0.4, 1, glow), transform: `translateY(${mix(160, 0, rise) + wave(t, 3, 4)}px)`, filter: `brightness(${1 + 0.3 * glow * Math.abs(Math.sin(t * 2.4))})`},
				'mini-volcano': {opacity: rise, transform: `translateY(${mix(160, 0, rise)}px)`, filter: `brightness(${1 + 0.4 * glow * Math.abs(Math.sin(t * 1.7))})`},
				'label-1': {opacity: p(t, 50.5, 51.2), transform: `translateY(${mix(20, 0, p(t, 50.5, 51.3, ease.outCubic))}px)`},
				'label-2': {opacity: p(t, 51, 51.7), transform: `translateY(${mix(20, 0, p(t, 51, 51.8, ease.outCubic))}px)`},
				'label-lesson': hide,
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 05 — Медалей не вручают (66–73) ─────────────────────────
export const Scene05: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const sink = p(t, 67.6, 73, ease.inSine);
	const medal: ElStyle = {transform: `translate(${wave(t, 3, 10)}px, ${300 * sink}px) rotate(${25 * sink + wave(t, 2.5, 3)}deg)`, origin: [960, 540], opacity: mix(1, 0.6, p(t, 71, 73))};
	return (
		<SvgScene
			dir={`${DIR}/scene-05_no-medals`}
			layers={['00_water', '05_light-rays', '20_medal', '30_bubbles', '70_snow', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.04, 1.12, ease.inOutSine(p(tz(tt), 66, 73))), focus: [960, mix(520, 600, ease.inOutSine(p(tz(tt), 66, 73)))]})}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => ({
				'light-rays': rays(t),
				'sinking-medal': medal,
				'sinking-medal-label': medal,
				bubbles: {transform: `translate(${wave(t, 2, 6)}px, ${-160 * p(t, 66, 73) + 300 * sink}px)`, opacity: 0.9},
				'marine-snow': snow(t, 66, 73, -80),
				'label-nature': hide,
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 06 — Титул по глубине (73–82) ───────────────────────────
export const Scene06: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const pop = p(t, 78, 78.6, ease.outBack(1.6));
	const glow = p(t, 78, 79.5, ease.outCubic);
	return (
		<SvgScene
			dir={`${DIR}/scene-06_deepest-title`}
			layers={['00_water', '05_light-rays', '10_trench', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.0, 1.1, ease.inOutSine(p(tz(tt), 73, 82))), origin: [1150, 900]})}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => ({
				'light-rays': rays(t),
				'trench-mariana': {filter: `drop-shadow(0 0 ${Math.round(14 * glow)}px rgba(255,210,122,${(0.8 * glow).toFixed(2)})) brightness(${1 + 0.12 * glow})`},
				'label-title': {opacity: p(t, 73.2, 74)},
				'label-depth': {opacity: p(t, 78, 78.3), transform: `scale(${mix(0.6, 1, pop)})`, origin: [960, 375]},
				'#label-depth text:nth-of-type(1)': {text: '≈ 10 924 м'},
				'#label-depth text:nth-of-type(2)': {text: 'самая глубокая'},
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 07 — Сила, динамика, жизнь (82–99) ──────────────────────
export const Scene07: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const panel = (t0: number): ElStyle => ({opacity: p(t, t0, t0 + 0.5), transform: `translateY(${mix(120, 0, p(t, t0, t0 + 0.8, ease.outCubic))}px)`});
	const lab = (t0: number): ElStyle => ({opacity: p(t, t0 + 0.3, t0 + 0.8)});
	const rings: Record<string, ElStyle> = {};
	for (let i = 1; i <= 6; i++) {
		const ph = (((t - 89) * 0.5 + i / 6) % 1 + 1) % 1;
		rings[`#panel-quake circle:nth-of-type(${i})`] = {transform: `scale(${mix(0.85, 1.15, ph)})`, origin: [960, 560]};
	}
	return (
		<SvgScene
			dir={`${DIR}/scene-07_living-planet`}
			layers={['00_bg', '20_triptych', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.0, 1.06, ease.inOutSine(p(tz(tt), 86, 99))), origin: [960, 540]})}
			cameraExclude={['95_grain']}
			animate={() => ({
				'panel-volcano': panel(87),
				'eruption-col': {transform: `scaleY(${mix(0.7, 1.08, p(t, 87, 99, ease.outSine))}) translateX(${wave(t, 4, 6)}px)`, origin: [300, 1000]},
				'panel-quake': {...panel(89), filter: t > 89 && t < 89.6 ? `brightness(1.5)` : undefined},
				...rings,
				'panel-life': panel(94),
				sf: {transform: `translate(${mix(-40, 30, p(t, 94, 99))}px, ${wave(t, 3.2, 10)}px) rotate(${wave(t, 3.2, 2)}deg)`, origin: [1600, 560]},
				'label-power': lab(87),
				'label-dynamics': lab(89),
				'label-life': lab(94),
				'label-tonga': hide,
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 08 — Финал (99–120) ─────────────────────────────────────
// Подъём из глубины: синяя толща светлеет и «прорывается» к поверхности, ночной океан, звёзды;
// под музыку камера поднимается к Млечному Пути, название фильма, затемнение в чёрное.
export const Scene08: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const water = 1 - p(t, 99.4, 102.2, ease.inOutSine);
	const black = p(t, 116.6, 120, ease.inOutSine);
	return (
		<AbsoluteFill>
			<SvgScene
				dir={`${DIR}/scene-08_finale`}
				layers={['00_night', '05_milkyway', '10_sea', '20_moonpath', '90_labels', '95_grain']}
				camera={(tt) => {
					const x = tz(tt);
					const surf = ease.inOutSine(p(x, 99, 104));
					const up = ease.inOutSine(p(x, 104, 120));
					return {scale: mix(1.35, 1.04, surf) + 0.12 * up, focus: [960, mix(880, 560, surf) - 200 * up]};
				}}
				cameraExclude={['90_labels', '95_grain']}
				animate={() => ({
					'milky-way': {opacity: 0.85 + 0.15 * Math.sin(t * 0.5), transform: `translateX(${-30 * p(t, 99, 120)}px)`},
					moon: {filter: `brightness(${1 + 0.08 * Math.sin(t * 1.3)})`},
					ocean: {transform: `translateY(${wave(t, 5, 3)}px)`},
					'moon-glint': {opacity: 0.75 + 0.25 * Math.sin(t * 2.6), transform: `scaleX(${1 + wave(t, 1.7, 0.08)})`, origin: [1100, 960]},
					'label-final': hide,
					'label-end': {opacity: p(t, 113, 114.6, ease.inOutSine), transform: `translateY(${mix(10, 0, p(t, 113, 114.6, ease.outCubic))}px)`},
					'film-grain': grain(t),
				})}
			/>
			<AbsoluteFill
				style={{
					opacity: water,
					background: `radial-gradient(ellipse at 50% ${mix(10, -30, 1 - water)}%, rgba(120,190,230,0.9) 0%, rgba(20,70,110,0.95) 45%, #020c18 100%)`,
				}}
			/>
			<AbsoluteFill style={{backgroundColor: '#000', opacity: black}} />
		</AbsoluteFill>
	);
};
