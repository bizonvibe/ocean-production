import {useCurrentFrame, useVideoConfig} from 'remotion';
import {SvgScene, type ElStyle} from '../../../svg/SvgScene';
import {ease, mix, p, wave, type TimeMap} from '../../../svg/motion';
import {DIR} from './paths';

/**
 * Глава 16 «Миссия Виктора Весково — прорыв „Limiting Factor“» («Тайны Тонга») — 7 сцен по ТЗ ocean-animations
 * (projects/tonga-trench/16_limiting-factor/README.md). Времена в коде — секунды ТЗ (0–135).
 * Подписи по исправленному тексту диктора:
 * «цельная титановая сфера на двоих» → «Ø 1,5 м внутри» (сфера из двух полусфер; внутренний диаметр 1,5 м);
 * «16 000 PSI» → «≈ 1 100 атм» + «> 1 т на каждый см²»; «1 900 °C» → «≈ 1 900 °C»;
 * столбик «поверхность Солнца» скрыт (диктор больше не сравнивает с Солнцем).
 * Стенка сферы на разрезе приведена к честной пропорции 90 мм : 1,5 м (внутренний круг чуть меньше).
 * Скрыты подписи, дублирующие диктора: «50 лет молчания закончились», подзаголовок «аппарат нового поколения…»,
 * «здесь нет места ошибке», «за миллисекунды», «инженерия выдержала», «впервые человек видит дно…»;
 * рамка «АРХИВ — Виктор Весково» скрыта (фото экспедиции в стоках нет).
 */
type P = {tz: TimeMap};

const useT = (tz: TimeMap) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	return tz(f / fps);
};
const rise = (t: number, t0: number): ElStyle => ({opacity: p(t, t0, t0 + 0.5), transform: `translateY(${mix(14, 0, p(t, t0, t0 + 0.5, ease.outCubic))}px)`});
const grain = (t: number): ElStyle => ({transform: `translate(${Math.round(wave(t, 0.13, 3))}px, ${Math.round(wave(t, 0.17, 3, 0.3))}px)`});
const HIDE: ElStyle = {opacity: 0};
const snow = (t: number, vy: number): ElStyle => ({transform: `translate(${wave(t, 9, 10)}px, ${(t * vy) % 120}px)`});
/** Прожекторы аппарата (три светящиеся точки в 20_sub.svg): включаются по очереди с миганием. */
const lamp = (t: number, t0: number, k = 1): ElStyle => {
	const on = p(t, t0, t0 + 0.12) * (t > t0 + 0.2 && t < t0 + 0.32 ? 0.25 : 1);
	return {opacity: on * (0.85 + 0.15 * Math.sin(t * 7 + t0)) * k};
};
const LAMPS = ['#submersible circle[cx="382"]', '#submersible circle[cx="402"]', '#submersible circle[cx="202"]'];

// ─── Сцена 01 — 2019: тишина сломана (0–12) ──────────────────────
export const Scene01: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	return (
		<SvgScene
			dir={`${DIR}/scene-01_2019`}
			layers={['00_water', '05_light-rays', '20_sub', '70_snow', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.0, 1.1, ease.inOutSine(p(tz(tt), 0, 12))), origin: [960, 560]})}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => ({
				'light-rays': {opacity: mix(1, 0.55, p(t, 0, 12)) * (0.85 + 0.15 * Math.sin(t * 0.9)), transform: `translateX(${wave(t, 11, 18)}px)`},
				// Аппарат уходит вниз в толщу (translateY −200 → 0) и слегка покачивается.
				submersible: {transform: `translate(${wave(t, 7, 6)}px, ${mix(-200, 0, ease.outCubic(p(t, 0, 12))) + wave(t, 4.4, 5)}px) rotate(${wave(t, 6, 1.2)}deg)`, origin: [960, 560]},
				[LAMPS[0]]: lamp(t, 1.2),
				[LAMPS[1]]: lamp(t, 1.6),
				[LAMPS[2]]: lamp(t, 2.0),
				'marine-snow': snow(t, 14),
				'label-year': rise(t, 0.5),
				'#label-year text:nth-of-type(2)': HIDE,
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 02 — «Limiting Factor» (12–33) ────────────────────────
export const Scene02: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	return (
		<SvgScene
			dir={`${DIR}/scene-02_limiting-factor`}
			layers={['00_water', '05_light-rays', '20_sub', '30_archive', '70_snow', '90_labels', '95_grain']}
			camera={(tt) => {
				const z = tz(tt);
				// Камера держит аппарат в центре и медленно подходит к нему.
				const sc = mix(1.12, 1.32, ease.inOutSine(p(z, 12, 33)));
				const fx = Math.min(mix(1150, 1210, p(z, 12, 33)), 1920 - 960 / sc);
				return {scale: sc, focus: [fx, mix(560, 590, p(z, 12, 33))]};
			}}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => ({
				'light-rays': {opacity: 0.8 + 0.2 * Math.sin(t * 0.7), transform: `translateX(${wave(t, 13, 20)}px)`},
				// На «Limiting Factor» аппарат медленно разворачивается (scaleX 1 → 0.96).
				submersible: {
					transform: `translate(${wave(t, 8, 8)}px, ${wave(t, 5, 7)}px) scaleX(${mix(1, 0.96, ease.inOutSine(p(t, 27, 33)))}) rotate(${wave(t, 7, 1)}deg)`,
					origin: [1200, 600],
				},
				[LAMPS[0]]: lamp(t, 12.3),
				[LAMPS[1]]: lamp(t, 12.5),
				[LAMPS[2]]: lamp(t, 12.7),
				'archive-vescovo': HIDE,
				'marine-snow': snow(t, 11),
				'label-name': rise(t, 27),
				'#label-name text:nth-of-type(2)': HIDE,
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 03 — Титан и стеклянная пена (33–57) ──────────────────
const FOAM: [number, number] = [1478, 540];
export const Scene03: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const cut = p(t, 36, 37.2, ease.outCubic);
	const foam = p(t, 47, 48.2, ease.outBack(1.3));
	return (
		<SvgScene
			dir={`${DIR}/scene-03_titanium-sphere`}
			layers={['00_studio', '05_key-light', '20_sphere', '30_foam', '90_labels', '95_grain']}
			camera={(tt) => {
				const z = tz(tt);
				// Сначала сфера, на «90 мм» — ближе к стенке, на «пене» — весь кадр (подписи не уходят за край).
				const k1 = ease.inOutSine(p(z, 39.5, 42));
				const k2 = ease.inOutSine(p(z, 45.5, 47.5));
				const sc = mix(mix(1.04, 1.1, k1), 1.0, k2) + 0.04 * p(z, 47.5, 57) + 0.02 * p(z, 33, 39.5);
				const fx = mix(mix(780, 900, k1), 980, k2);
				return {scale: sc, focus: [Math.max(960 / sc, Math.min(fx, 1920 - 960 / sc)), 540]};
			}}
			cameraExclude={['95_grain']}
			animate={() => ({
				'key-light': {opacity: 0.85 + 0.15 * Math.sin(t * 0.6)},
				'titanium-sphere': {opacity: cut, transform: `scale(${mix(0.9, 1, cut)}) rotate(${mix(-8, 0, cut)}deg)`, origin: [700, 540]},
				// Честная пропорция: стенка 90 мм при внутреннем диаметре 1,5 м → внутренний круг r ≈ 319 вместо 330.
				'#titanium-sphere circle:nth-of-type(2)': {transform: 'scale(0.967)', origin: [700, 540]},
				'label-sphere': rise(t, 38.6),
				'#label-sphere text': {text: 'Ø 1,5 м внутри'},
				'wall-dim': {opacity: p(t, 41, 41.4), transform: `scaleX(${1.39 * p(t, 41, 41.6, ease.outCubic)})`, origin: [1058, 540]},
				'label-wall': rise(t, 41.2),
				'zoom-line': {draw: p(t, 46.6, 47.4, ease.inOutSine), opacity: p(t, 46.6, 46.8)},
				'syntactic-foam': {
					opacity: p(t, 47, 47.3),
					transform: `scale(${foam * (1 + 0.015 * Math.sin(t * 2.2))}) rotate(${(t - 47) * 1.5}deg)`,
					origin: FOAM,
				},
				'label-foam': rise(t, 48),
				'#label-foam text:nth-of-type(1)': HIDE,
				'#label-foam text:nth-of-type(2)': {text: 'увеличено'},
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 04 — Нет места ошибке (57–64) ─────────────────────────
export const Scene04: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	return (
		<SvgScene
			dir={`${DIR}/scene-04_no-room-for-error`}
			layers={['00_studio', '05_key-light', '20_surface', '30_scan', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.06, 1.16, ease.inOutSine(p(tz(tt), 57, 64))), origin: [900, 540]})}
			cameraExclude={['95_grain']}
			animate={() => ({
				'titanium-closeup': {transform: `translateX(${mix(-40, 40, p(t, 57, 64))}px)`},
				'key-light': {opacity: 0.8 + 0.2 * Math.sin(t * 1.3)},
				// Луч сканера идёт сверху вниз, проверяя металл на трещины.
				'laser-scan': {transform: `translateY(${mix(-500, 500, ease.inOutSine(p(t, 57, 64)))}px)`, opacity: 0.85 + 0.15 * Math.sin(t * 12)},
				'label-error': HIDE,
				'film-grain': grain(t),
			})}
		/>
	);
};

/** Столбик «Солнца» скрыт — два оставшихся столбика сдвинуты к центру кадра. */
const BARS_DX = 260;

// ─── Сцена 05 — Давление и жар мгновенного сжатия (64–104) ────────
export const Scene05: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const shot = p(t, 76, 76.4, ease.outCubic);
	return (
		<SvgScene
			dir={`${DIR}/scene-05_heat-of-compression`}
			layers={['00_studio', '05_key-light', '20_bars', '30_crack', '90_labels', '95_grain']}
			camera={(tt) => {
				const z = tz(tt);
				// На давлении и трещине камера подходит к плашке, на «воздух… раскалился» — отъезд к столбикам.
				const kin = ease.inOutSine(p(z, 66.5, 71.5));
				const kout = ease.inOutSine(p(z, 73.6, 75.4));
				const close = kin * (1 - kout);
				const sc = mix(mix(1.03, 1.1, p(z, 64, 104)), 1.32, close);
				const shake = 6 * Math.exp(-Math.max(0, z - 72) * 3) * (z > 72 ? Math.sin(z * 60) : 0);
				const fx = mix(mix(900, 980, p(z, 64, 104)), 960 / sc + 10, close) + shake;
				const fy = mix(540, 540 / sc + 10, close);
				return {scale: sc, focus: [fx, fy]};
			}}
			cameraExclude={['95_grain']}
			animate={() => ({
				'key-light': {opacity: 0.8 + 0.2 * Math.sin(t * 0.8) + 0.4 * shot * (1 - p(t, 76.4, 78))},
				'label-psi': {...rise(t, 66), transform: `scale(${mix(0.85, 1, p(t, 66, 66.5, ease.outBack(1.5)))})`, origin: [400, 125]},
				'#label-psi text:nth-of-type(1)': {text: '≈ 1 100 атм'},
				'#label-psi text:nth-of-type(2)': {text: '> 1 т на каждый см²'},
				// Трещина рисуется на «микротрещина», на «схлопнулся» — разрастается со вспышкой.
				'micro-crack': {
					draw: p(t, 70, 71.2, ease.outCubic),
					opacity: p(t, 70, 70.1) * (0.75 + 0.25 * Math.sin(t * 9)) * (1 - p(t, 74, 75)),
					transform: `scale(${1 + 1.6 * p(t, 72, 72.8, ease.outCubic)})`,
					origin: [300, 200],
					filter: `drop-shadow(0 0 ${4 + 14 * p(t, 72, 72.4) * (1 - p(t, 72.4, 74))}px #ff5a2a)`,
				},
				studio: {filter: `brightness(${1 + 0.5 * p(t, 72, 72.15) * (1 - p(t, 72.15, 73.2))}) sepia(${0.6 * p(t, 72, 72.15) * (1 - p(t, 72.15, 73.2))})`},
				'label-ms': HIDE,
				'bar-room': {opacity: p(t, 74.5, 75.2), transform: `translate(${BARS_DX}px, ${wave(t, 6, 1)}px)`},
				// На «раскалился» столбик сжатия «выстреливает» вверх (0,4 с).
				'bar-compressed': {opacity: p(t, 75.9, 76), transform: `translateX(${BARS_DX}px)`},
				'#bar-compressed rect:nth-of-type(1)': {transform: `scaleY(${shot})`, origin: [950, 960]},
				'#bar-compressed rect:nth-of-type(2)': {transform: `scaleY(${shot})`, origin: [950, 960]},
				'#bar-compressed text:nth-of-type(1)': {text: '≈ 1 900 °C', opacity: p(t, 76.3, 76.7), filter: `drop-shadow(0 0 ${8 + 6 * Math.sin(t * 5)}px #ff7a2a)`},
				'bar-sun': HIDE,
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 06 — Инженерия выдержала (104–108) ────────────────────
export const Scene06: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const bright = p(t, 105, 106, ease.outCubic);
	return (
		<SvgScene
			dir={`${DIR}/scene-06_engineering-held`}
			layers={['00_water', '05_beam', '10_seafloor', '30_sub', '70_snow', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.04, 1.16, ease.inOutSine(p(tz(tt), 104, 108))), origin: [880, 700]})}
			cameraExclude={['95_grain']}
			animate={() => ({
				beam: {opacity: mix(0.6, 1, bright) * (0.9 + 0.1 * Math.sin(t * 1.4)), transform: `rotate(${wave(t, 9, 1.5)}deg)`, origin: [200, 0]},
				submersible: {transform: `translate(${wave(t, 7, 4)}px, ${wave(t, 4.5, 3)}px)`, origin: [820, 700]},
				[LAMPS[0]]: {opacity: mix(0.6, 1, bright), filter: `brightness(${mix(1, 1.6, bright)})`},
				[LAMPS[1]]: {opacity: mix(0.6, 1, bright), filter: `brightness(${mix(1, 1.6, bright)})`},
				[LAMPS[2]]: {opacity: mix(0.6, 1, bright), filter: `brightness(${mix(1, 1.6, bright)})`},
				seafloor: {transform: `translateX(${mix(10, -10, p(t, 104, 108))}px)`},
				'marine-snow': snow(t, 8),
				'label-held': HIDE,
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 07 — Первый взгляд на дно (108–135) ───────────────────
export const Scene07: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const lit = p(t, 108.6, 111.4, ease.inOutSine);
	return (
		<SvgScene
			dir={`${DIR}/scene-07_first-eyes`}
			layers={['00_interior', '10_porthole', '90_labels', '95_grain']}
			camera={(tt) => {
				const z = tz(tt);
				// Медленный наезд в иллюминатор (1 → 1.4), после слов — проход сквозь стекло под музыку.
				const sc = mix(1.0, 1.4, ease.inOutSine(p(z, 111, 128))) * mix(1, 2.3, ease.inCubic(p(z, 128, 135)));
				return {scale: sc, origin: [960, mix(520, 700, ease.inOutSine(p(z, 126, 133)))], rotate: wave(z, 14, 0.6)};
			}}
			cameraExclude={['95_grain']}
			animate={() => ({
				// Иллюминатор «загорается»: вид дна проявляется из темноты в свете прожекторов.
				'#porthole > g': {filter: `brightness(${mix(0.08, 1.05, lit) + 0.06 * Math.sin(t * 1.7) * lit})`},
				'#porthole > g > path': {transform: `translate(${mix(30, -30, p(t, 108, 135))}px, ${wave(t, 8, 4)}px)`},
				'label-first': HIDE,
				'film-grain': grain(t),
			})}
		/>
	);
};
