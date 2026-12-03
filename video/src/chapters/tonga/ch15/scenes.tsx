import {useCurrentFrame, useVideoConfig} from 'remotion';
import {SvgScene, type ElStyle} from '../../../svg/SvgScene';
import {ease, mix, p, rand, revealX, wave, type TimeMap} from '../../../svg/motion';
import {DIR} from './paths';

/**
 * Глава 15 «Великая эхолотная паника» («Тайны Тонга») — 8 сцен по ТЗ ocean-animations
 * (projects/tonga-trench/15_ekholotnaya-panika/README.md). Времена в коде — секунды ТЗ (0–135).
 * Текст диктора исправлен по фактам (не «паника», а многолетние расхождения замеров; трос — «долго и неточно»;
 * преломление и поправка на профиль скорости звука вместо «канала SOFAR»; «Горизонт» 1952, «Витязь» 1957;
 * сдвиг дна при землетрясении Тохоку 2011 вместо «десятков метров за ночь»), поэтому:
 * скрыты «паника в научном мире», «измерения могут быть ошибочны», «канал SOFAR ≈ 1 км / звук изгибается»,
 * «как в линзе», «многолучевой эхолот», «неужели мы полвека молились не той бездне?» (дублируют диктора или
 * противоречат исправленному тексту); заменены: подпись троса → «„Челленджер“, 1875: ≈ 8 200 м», эпоха на экране
 * эхолота → «1952 · желоб Тонга» / «1957 · Марианская впадина», показание экрана → счётчик ≈ 10 800 м / 11 034 м,
 * диапазон скорости звука → ≈ 1 480–1 650 м/с, итог многолучевой съёмки → «≈ 10 924 м», «≈ 10 816 м», «глубже ≈ на 100 м»,
 * «десятки метров за одну ночь» → «Тохоку, 2011: ≈ 50 м вбок, ≈ 10 м вверх».
 */
type P = {tz: TimeMap};

const useT = (tz: TimeMap) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	return tz(f / fps);
};
const rise = (t: number, t0: number, t1 = Infinity): ElStyle => ({
	opacity: p(t, t0, t0 + 0.5) * (1 - p(t, t1, t1 + 0.5)),
	transform: `translateY(${mix(14, 0, p(t, t0, t0 + 0.5, ease.outCubic))}px)`,
});
const grain = (t: number): ElStyle => ({transform: `translate(${Math.round(wave(t, 0.13, 3))}px, ${Math.round(wave(t, 0.17, 3, 0.3))}px)`});
const HIDE: ElStyle = {opacity: 0};
const rays = (t: number): ElStyle => ({opacity: 0.75 + 0.25 * Math.sin(t * 0.9), transform: `translateX(${wave(t, 11, 18)}px)`});
const ship = (t: number): ElStyle => ({transform: `translateY(${wave(t, 3.2, 4)}px) rotate(${wave(t, 4.1, 0.8)}deg)`, origin: [1100, 300]});
const lamp = (t: number): ElStyle => ({opacity: 0.85 + 0.1 * Math.sin(t * 0.7) + 0.05 * Math.sin(t * 3.1)});
/** Число с пробелом-разделителем тысяч: 10800 → «10 800». */
const fmt = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

// ─── Сцена 01 — Спор о глубинах (0–12) ──────────────────────────────
export const Scene01: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	// Газеты влетают одна за другой с вращением: первая — на «спорили», вторая — на «глубже?».
	const k1 = p(t, 1.6, 2.6, ease.outBack(1.4));
	const k2 = p(t, 6.4, 7.4, ease.outBack(1.4));
	return (
		<SvgScene
			dir={`${DIR}/scene-01_panic`}
			layers={['00_studio', '05_key-light', '20_papers', '80_vignette', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.0, 1.1, ease.inOutSine(p(tz(tt), 0, 12))), origin: [900, 520]})}
			cameraExclude={['80_vignette', '95_grain']}
			animate={() => ({
				'key-light': lamp(t),
				'paper-1': {
					opacity: p(t, 1.6, 1.9),
					transform: `translate(${mix(-700, 0, k1) + wave(t, 9, 4)}px, ${mix(-120, 0, k1)}px) rotate(${mix(-28, 0, k1) + wave(t, 11, 0.6)}deg)`,
					origin: [520, 420],
				},
				'paper-2': {
					opacity: p(t, 6.4, 6.7),
					transform: `translate(${mix(800, 0, k2) + wave(t, 10, 4, 0.3)}px, ${mix(160, 0, k2)}px) rotate(${mix(32, 0, k2) + wave(t, 12, 0.6, 0.5)}deg)`,
					origin: [1250, 450],
				},
				'label-panic': HIDE,
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 02 — Трос с грузом (12–30) ───────────────────────────────
export const Scene02: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	// Трос с грузом уходит вниз (12.5–16), на «сносят» (25) течение уводит его в ещё более длинную дугу.
	const drift = p(t, 25, 27, ease.inOutSine);
	return (
		<SvgScene
			dir={`${DIR}/scene-02_rope-impossible`}
			layers={['00_water', '05_light-rays', '10_trench', '20_ship', '30_rope', '90_labels', '95_grain']}
			camera={(tt) => {
				// Общий план → на «нащупал дно» камера опускается вдоль троса к грузу у дна → на «Но тросом…» отъезжает.
				const z = tz(tt);
				const down = ease.inOutSine(p(z, 20.2, 22.4)) * (1 - ease.inOutSine(p(z, 23.4, 25)));
				const base = 1.02 + 0.08 * ease.inOutSine(p(z, 12, 30));
				return {scale: mix(base, 1.6, down), focus: [mix(1000, 1420, down), mix(540, 800, down)]};
			}}
			cameraExclude={['95_grain']}
			animate={() => ({
				'light-rays': rays(t),
				trench: {transform: `translateX(${wave(t, 24, 4)}px)`},
				ship: ship(t),
				'sounding-line': {
					draw: p(t, 12.5, 16, ease.inOutSine),
					transform: `skewX(${mix(0, -9, drift) + wave(t, 5, 0.8)}deg) scaleX(${mix(1, 1.08, drift)})`,
					origin: [760, 262],
				},
				'label-rope': {...rise(t, 19), transform: `translate(-250px, ${mix(14, 0, p(t, 19, 19.5, ease.outCubic)) - 230}px)`},
				'#label-rope text': {text: '«Челленджер», 1875: ≈ 8 200 м'},
				'#label-rope text:nth-of-type(2)': HIDE,
				'label-error': HIDE,
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 03 — Эхолот (30–40) ──────────────────────────────────────
const PINGS = [1, 2, 3, 4, 5, 6, 7, 8];
export const Scene03: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	// Импульс уходит вниз дугами (по 0,15 с), у дна отражается и эхо бежит вверх; цикл повторяется каждые 2,4 с.
	const cyc = t >= 30.6 ? (t - 30.6) % 2.4 : -1;
	const pings: Record<string, ElStyle> = {};
	for (const i of PINGS) {
		const t0 = (i - 1) * 0.15;
		const a = cyc < 0 ? 0 : p(cyc, t0, t0 + 0.12) * (1 - p(cyc, t0 + 0.5, t0 + 0.9));
		pings[`#sonar-ping path:nth-of-type(${i})`] = {opacity: a, transform: `scaleX(${1 + 0.15 * p(cyc, t0, t0 + 0.9)})`, origin: [1100, 320 + (i - 1) * 90]};
	}
	const up = cyc < 0 ? 0 : p(cyc, 1.25, 2.0, ease.outCubic);
	return (
		<SvgScene
			dir={`${DIR}/scene-03_echo-sounder`}
			layers={['00_water', '05_light-rays', '10_trench', '20_ship', '30_ping', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.0, 1.1, ease.inOutSine(p(tz(tt), 30, 40))), origin: [1100, 600]})}
			cameraExclude={['95_grain']}
			animate={() => ({
				'light-rays': rays(t),
				trench: {transform: `translateX(${wave(t, 24, 4)}px)`},
				ship: ship(t),
				...pings,
				echo: {opacity: cyc < 0 ? 0 : p(cyc, 1.2, 1.3) * (1 - p(cyc, 2.1, 2.35)), clipPath: `inset(${(1 - up) * 100}% 0 0 0)`, dash: {array: '10 8', offset: t * 60}},
				'label-formula': rise(t, 32.4, 36.2),
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 04 — Скорость звука меняется (33–47) ─────────────────────
const lit = (t: number, t0: number): ElStyle => {
	const k = p(t, t0, t0 + 0.5);
	return {opacity: 0.35 + 0.65 * k, filter: `drop-shadow(0 0 ${(14 * k * (0.7 + 0.3 * Math.sin(t * 3))).toFixed(1)}px rgba(255,210,122,0.8))`, transform: `scale(${1 + 0.08 * Math.sin(Math.PI * p(t, t0, t0 + 0.6))})`};
};
export const Scene04: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	return (
		<SvgScene
			dir={`${DIR}/scene-04_sound-speed`}
			layers={['00_studio', '05_key-light', '20_chart', '30_factors', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.0, 1.08, ease.inOutSine(p(tz(tt), 33, 47))), origin: [1100, 540]})}
			cameraExclude={['95_grain']}
			animate={() => ({
				'key-light': lamp(t),
				// Кривая скорости звука рисуется сверху вниз (2 с).
				'sound-profile': {draw: p(t, 33.4, 35.4, ease.inOutSine)},
				'factor-temp': {...lit(t, 38), origin: [1518, 420]},
				'factor-pressure': {...lit(t, 40), origin: [1518, 680]},
				'gauge-mini-needle': {transform: `rotate(${mix(-60, 50, p(t, 40, 41.5, ease.outBack(1.6))) + wave(t, 0.9, 2)}deg)`, origin: [1518, 680]},
				'factor-salt': {...lit(t, 42), origin: [1530, 880]},
				'label-speed': {...rise(t, 35.6), transform: `translateY(${mix(14, 0, p(t, 35.6, 36.1, ease.outCubic)) - 34}px)`},
				'#label-speed text': {text: '≈ 1 480–1 650 м/с — скорость меняется с глубиной'},
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 05 — Преломление звука (47–62) ───────────────────────────
export const Scene05: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const run = p(t, 49, 51.5, ease.inOutSine);
	return (
		<SvgScene
			dir={`${DIR}/scene-05_sofar`}
			layers={['00_water', '05_light-rays', '20_sofar', '30_lens', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.04, 1.14, ease.inOutSine(p(tz(tt), 47, 62))), origin: [900, 420]})}
			cameraExclude={['95_grain']}
			animate={() => ({
				'light-rays': rays(t),
				// Слой наименьшей скорости звука подсвечивается, лучи искривляются в нём и бегут слева направо.
				'sofar-axis': {opacity: 0.4 + 0.6 * p(t, 49, 50) * (0.75 + 0.25 * Math.sin(t * 1.6))},
				'sound-rays': {clipPath: revealX(run), opacity: 0.9},
				...Object.fromEntries([1, 2, 3].map((i) => [`#sound-rays path:nth-of-type(${i})`, {dash: {array: '40 14', offset: -t * 120 - i * 17}}])),
				'lens-analogy': {opacity: p(t, 55.5, 56.5), transform: `translateY(${wave(t, 5, 6)}px) scale(${mix(0.9, 1, p(t, 55.5, 56.5, ease.outCubic))})`, origin: [1600, 760]},
				'label-sofar': HIDE,
				'label-lens': HIDE,
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 06 — Спорные замеры (62–90) ──────────────────────────────
export const Scene06: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	// «Горизонт», 1952: цифры бегут и останавливаются на ≈ 10 800 м; «Витязь», 1957: 10 800 → 11 034 м.
	const k1 = p(t, 66, 69, ease.outCubic);
	const k2 = p(t, 78, 80.5, ease.outCubic);
	const second = t >= 76;
	const depth = second ? mix(10800, 11034, k2) : mix(9000, 10800, k1);
	const jitter = (second ? k2 < 1 : k1 < 1) ? Math.round(rand(Math.floor(t * 15)) * 9) : 0;
	const shown = second ? fmt(depth + (k2 < 1 ? jitter : 0)) : `≈ ${fmt(Math.round((depth + jitter) / 10) * 10)}`;
	const blink = (second ? p(t, 80.5, 81) : p(t, 69, 69.5)) * (Math.sin(t * 9) > -0.2 ? 1 : 0.35);
	return (
		<SvgScene
			dir={`${DIR}/scene-06_shocking-reading`}
			layers={['00_studio', '05_key-light', '20_screen', '90_labels', '95_grain']}
			camera={(tt) => {
				const z = tz(tt);
				return {scale: mix(1.0, 1.1, ease.inOutSine(p(z, 62, 90))), origin: [960, 420]};
			}}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => ({
				'key-light': lamp(t),
				'sonar-screen': {filter: `brightness(${(0.92 + 0.08 * Math.sin(t * 13) + 0.15 * blink).toFixed(3)})`},
				'#sonar-screen text': {text: `ГЛУБИНА: ${shown} м`, opacity: (t < 65.6 ? 0.5 : 1) * (k1 >= 1 && !second ? 0.75 + 0.25 * blink : 1)},
				'#sonar-screen > path:last-of-type': {strokeWidth: 4 + 2 * Math.abs(Math.sin(t * 1.4)), transform: `translateY(${second ? mix(0, 18, k2) : mix(-30, 0, k1)}px)`, origin: [960, 640]},
				'label-era': {...rise(t, 64.5), opacity: p(t, 64.5, 65) * (1 - 0.6 * p(t, 75.6, 76) + 0.6 * p(t, 76, 76.4))},
				'#label-era text': {text: second ? '1957 · Марианская впадина' : '1952 · желоб Тонга'},
				'label-question': HIDE,
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 07 — Многолучевой эхолот (90–105) ────────────────────────
export const Scene07: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const fan = p(t, 90.3, 91.8, ease.outCubic);
	// Подпись: «≈ 10 924 м» на «Челленджера», «≈ 10 816 м» на «Горизонт», итог «Марианская глубже ≈ на 100 м» на «глубже».
	const stage = t < 96.5 ? 0 : t < 99 ? 1 : 2;
	const main = ['≈ 10 924 м', '≈ 10 816 м', 'глубже ≈ на 100 м'][stage];
	const sub = ['Бездна Челленджера', 'Бездна Горизонт', 'Марианская 10 924 м · Тонга 10 816 м'][stage];
	const pop = Math.sin(Math.PI * p(t, 96.5, 96.9)) + Math.sin(Math.PI * p(t, 99, 99.4));
	return (
		<SvgScene
			dir={`${DIR}/scene-07_multibeam`}
			layers={['00_water', '05_light-rays', '10_trench', '30_fan', '40_bathymetry', '20_ship', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.0, 1.1, ease.inOutSine(p(tz(tt), 90, 105))), origin: [1100, 700]})}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => ({
				'light-rays': rays(t),
				trench: {transform: `translateX(${wave(t, 24, 4)}px)`},
				ship: ship(t),
				'multibeam-fan': {transform: `scaleX(${fan * (1 + 0.02 * Math.sin(t * 2.2))})`, origin: [1100, 300], opacity: 0.7 + 0.3 * Math.sin(t * 2.2) ** 2, mixBlendMode: 'screen'},
				// Полоса карты глубин прокрашивается слева направо вслед за веером.
				'bathymetry-strip': {clipPath: revealX(p(t, 91.2, 93.4, ease.inOutSine)), filter: `brightness(${(1 + 0.15 * Math.sin(t * 1.5)).toFixed(3)})`},
				'label-result': {...rise(t, 94), transform: `scale(${1 + 0.04 * pop})`, origin: [440, 470]},
				'#label-result text': {text: main},
				'#label-result text:nth-of-type(2)': {text: sub, opacity: 0.9},
				'label-multi': HIDE,
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 08 — Дно движется (105–135) ──────────────────────────────
export const Scene08: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	// Тряска на «землетрясение» (112–114), дно опускается к новому профилю; оползень — 124+ (на «оползни»).
	const quake = p(t, 112, 112.3) * (1 - p(t, 113.6, 114.4));
	const sx = quake * 5 * Math.sin(t * 61);
	const sy = quake * 5 * Math.sin(t * 47 + 1);
	const drop = p(t, 112.4, 114.4, ease.outCubic);
	const slide = p(t, 124, 130, ease.inOutSine);
	return (
		<SvgScene
			dir={`${DIR}/scene-08_moving-floor`}
			layers={['00_water', '20_floor', '30_slide', '70_snow', '90_labels', '95_grain']}
			camera={(tt) => {
				const z = tz(tt);
				return {scale: mix(1.02, 1.14, ease.inOutSine(p(z, 105, 135))), focus: [mix(900, 1100, ease.inOutSine(p(z, 105, 135))), mix(560, 640, ease.inOutSine(p(z, 118, 135)))]};
			}}
			cameraExclude={['90_labels', '95_grain']}
			layerStyle={() => ({'20_floor': {transform: `translate(${sx}px, ${sy}px)`}, '30_slide': {transform: `translate(${sx}px, ${sy}px)`}})}
			animate={() => ({
				seafloor: {transform: `translate(${mix(0, 26, drop)}px, ${mix(-18, 22, drop)}px)`},
				'before-line': {opacity: 0.4 + 0.6 * p(t, 106, 107), dash: {array: '14 10', offset: -t * 8}},
				landslide: {
					opacity: mix(0.25, 0.75, p(t, 113, 114)) * (1 - 0.4 * p(t, 130, 134)),
					transform: `translate(${mix(-60, 200, slide) + wave(t, 6, 8)}px, ${mix(-30, 120, slide)}px) scale(${mix(0.9, 1.15, slide)})`,
					origin: [1000, 780],
				},
				'marine-snow': {transform: `translate(${wave(t, 9, 10)}px, ${(t * (10 + 30 * quake)) % 120}px)`},
				'label-before': rise(t, 107),
				'label-after': rise(t, 115),
				'label-night': {...rise(t, 117.5), origin: [1540, 200]},
				'#label-night text': {text: '≈ 50 м вбок'},
				'#label-night text:nth-of-type(2)': {text: 'и ≈ 10 м вверх · Тохоку, 2011'},
				'film-grain': grain(t),
			})}
		/>
	);
};
