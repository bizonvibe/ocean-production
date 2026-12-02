import {useCurrentFrame, useVideoConfig} from 'remotion';
import {SvgScene, type ElStyle} from '../../../svg/SvgScene';
import {ease, mix, p, rand, revealX, wave, type TimeMap} from '../../../svg/motion';
import {DIR} from './paths';

/**
 * Глава 10 «Инвертированные острова глубин» («Тайны Тонга») — 7 сцен по ТЗ ocean-animations
 * (projects/tonga-trench/10_invertirovannye-ostrova/README.md). Времена в коде — секунды ТЗ (0–135).
 * Подписи по исправленному тексту диктора:
 * «абиссальные равнины ≈ 50 % поверхности Земли» → «≈ половина дна океана» (по оценкам — 23–30 % поверхности Земли);
 * «желоб — узкая глубокая трещина» → «глубже 6 000 м»; «жизнь, настроенная на ≈ 1 000 атмосфер» → «больше 1 000 атмосфер».
 * Скрыты подписи, дублирующие диктора: «рыбы плавают по ним через весь океан», «узники своей бездны», «эволюция порознь».
 */
type P = {tz: TimeMap};

const useT = (tz: TimeMap) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	return tz(f / fps);
};
const rise = (t: number, t0: number): ElStyle => ({opacity: p(t, t0, t0 + 0.5), transform: `translateY(${mix(12, 0, p(t, t0, t0 + 0.5, ease.outCubic))}px)`});
const pop = (t: number, t0: number, origin: [number, number]): ElStyle => ({
	opacity: p(t, t0, t0 + 0.2),
	transform: `scale(${mix(0.6, 1, p(t, t0, t0 + 0.4, ease.outBack(1.6)))})`,
	origin,
});
const grain = (t: number): ElStyle => ({transform: `translate(${Math.round(wave(t, 0.13, 3))}px, ${Math.round(wave(t, 0.17, 3, 0.3))}px)`});
const HIDE: ElStyle = {opacity: 0};
const snow = (t: number, vy: number): ElStyle => ({transform: `translate(${wave(t, 9, 10)}px, ${(t * vy) % 120}px)`});

// ─── Сцена 01 — Абиссальная равнина — общий дом (0–23) ─────────────
/** Маршрут рыбы (из 40_route.svg): от Калифорнии (справа) к Японии (слева). */
const ROUTE: [number, number][] = [
	[1306.2, 436.1], [1184.5, 487.4], [1044.2, 548.1], [981.3, 544.7], [918.1, 542.0],
	[855.5, 540.0], [794.1, 538.8], [694.7, 483.2], [608.6, 433.5],
];
const SEG = ROUTE.slice(1).map((q, i) => Math.hypot(q[0] - ROUTE[i][0], q[1] - ROUTE[i][1]));
const TOTAL = SEG.reduce((a, b) => a + b, 0);
const along = (pr: number): [number, number] => {
	let d = Math.max(0, Math.min(1, pr)) * TOTAL;
	for (let i = 0; i < SEG.length; i++) {
		if (d <= SEG[i] || i === SEG.length - 1) {
			const k = Math.min(1, d / SEG[i]);
			return [mix(ROUTE[i][0], ROUTE[i + 1][0], k), mix(ROUTE[i][1], ROUTE[i + 1][1], k)];
		}
		d -= SEG[i];
	}
	return ROUTE[ROUTE.length - 1];
};
const FISH0: [number, number] = [957.4, 393.5];

export const Scene01: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const [fx, fy] = along(p(t, 15.2, 22.5, ease.inOutSine));
	return (
		<SvgScene
			dir={`${DIR}/scene-01_abyssal-plain`}
			layers={['00_space', '10_earth', '20_clouds', '30_light', '40_route', '50_fish', '90_labels', '95_grain']}
			camera={(tt) => {
				const z = tz(tt);
				return {scale: mix(1.0, 1.1, ease.inOutSine(p(z, 0, 14))) + 0.08 * ease.inOutSine(p(z, 14, 23)), origin: [960, 500]};
			}}
			cameraExclude={['95_grain']}
			animate={() => ({
				space: {transform: `translate(${wave(t, 40, 12)}px, 0)`},
				// Облака медленно плывут над океаном (двигаем заливку внутри маски диска).
				'#clouds rect': {transform: `translateX(${mix(-30, 30, p(t, 0, 23))}px)`},
				atmosphere: {opacity: 0.85 + 0.15 * Math.sin(t * 0.8)},
				'label-plain': rise(t, 5),
				'#label-plain text': {text: 'абиссальные равнины ≈ половина дна океана'},
				'#label-plain text:nth-of-type(2)': HIDE,
				'fish-route': {draw: p(t, 14.8, 17, ease.inOutSine), opacity: p(t, 14.8, 15)},
				fish: {
					opacity: p(t, 14.8, 15.4),
					transform: `translate(${fx - FISH0[0]}px, ${fy - 28 - FISH0[1]}px) scale(-1, 1) rotate(${wave(t, 1.6, 3)}deg)`,
					origin: FISH0,
				},
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 02 — Узкие трещины (23–37) ──────────────────────────────
export const Scene02: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	return (
		<SvgScene
			dir={`${DIR}/scene-02_narrow-cracks`}
			layers={['00_water', '05_beam', '10_seafloor', '30_crack', '70_snow', '90_labels', '95_grain']}
			camera={(tt) => {
				const z = tz(tt);
				const k = ease.inOutCubic(p(z, 23, 31));
				const sc = 1.1 + 0.22 * ease.inOutSine(p(z, 29, 37));
				// Камера скользит вправо к трещине и наезжает на неё; фокус не выходит за край холста.
				const fx = Math.min(mix(800, 1340, k), 1920 - 960 / sc);
				const fy = Math.min(mix(520, 720, ease.inOutSine(p(z, 28, 37))), 1080 - 540 / sc);
				return {scale: sc, focus: [fx, fy]};
			}}
			cameraExclude={['95_grain']}
			animate={() => ({
				beam: {opacity: 0.8 + 0.2 * Math.sin(t * 1.1), transform: `rotate(${wave(t, 8, 2)}deg)`, origin: [700, 0]},
				'trench-crack': {opacity: p(t, 29.2, 30.4, ease.outCubic), transform: `translateY(${mix(30, 0, p(t, 29.2, 30.6, ease.outCubic))}px)`},
				'marine-snow': snow(t, 10),
				'label-crack': rise(t, 31.5),
				'#label-crack text': {text: 'глубже 6 000 м'},
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 03 — Узники бездны (37–56) ──────────────────────────────
export const Scene03: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	// Слизень пытается подняться и «отскакивает» назад — дважды.
	const tryUp = (t0: number) => {
		const k = p(t, t0, t0 + 2.4);
		return k <= 0 || k >= 1 ? 0 : -60 * Math.sin(Math.PI * Math.min(1, k * 1.6)) * (k < 0.62 ? 1 : Math.exp(-(k - 0.62) * 6));
	};
	const dy = tryUp(48.6) + tryUp(52.4) * 0.7;
	const squeeze = 1 - 0.06 * Math.abs(dy) / 60;
	return (
		<SvgScene
			dir={`${DIR}/scene-03_prisoners`}
			layers={['00_water', '10_walls', '20_fish', '30_pressure-cage', '70_snow', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.02, 1.12, ease.inOutSine(p(tz(tt), 37, 56))), origin: [960, 600]})}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => ({
				'wall-left': {transform: `translateX(${mix(-30, 0, p(t, 37, 44, ease.outCubic))}px)`},
				'wall-right': {transform: `translateX(${mix(30, 0, p(t, 37, 44, ease.outCubic))}px)`},
				snailfish: {transform: `translate(${wave(t, 6, 8)}px, ${wave(t, 4.2, 6) + dy}px) rotate(${wave(t, 5, 1.5)}deg) scale(1, ${squeeze})`, origin: [1030, 600]},
				'pressure-cage': {
					opacity: p(t, 41.6, 42.6) * (0.85 + 0.15 * Math.sin(t * 2)),
					transform: `scale(${mix(1.12, 1, p(t, 41.6, 43.4, ease.outCubic)) + (dy < 0 ? -dy / 900 : 0)})`,
					origin: [960, 600],
				},
				'marine-snow': snow(t, 9),
				'label-prisoner': {opacity: p(t, 42, 42.6)},
				'#label-prisoner text': HIDE,
				'#label-prisoner text:nth-of-type(2)': {...rise(t, 42), text: 'давление больше 1 000 атмосфер'},
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 04 — Мембраны «тают» (56–84) ────────────────────────────
const MELT = Array.from({length: 30}, (_, i) => i + 1);
export const Scene04: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const melt = p(t, 74, 77, ease.inOutSine);
	const jitter: Record<string, ElStyle> = {};
	for (const i of MELT) {
		const a = melt * (14 + 18 * rand(i));
		jitter[`#membrane-shallow > circle:nth-of-type(${i})`] = {
			transform: `translate(${wave(t + i, 2.2 + rand(i * 3), a)}px, ${wave(t + i * 0.7, 2.8 + rand(i * 5), a * 0.8)}px)`,
		};
	}
	return (
		<SvgScene
			dir={`${DIR}/scene-04_membranes-melt`}
			layers={['00_studio', '05_key-light', '20_membrane-ok', '30_membrane-melt', '40_divider', '90_labels', '95_grain']}
			camera={(tt) => {
				const z = tz(tt);
				return {scale: mix(1.0, 1.06, ease.inOutSine(p(z, 56, 84))), origin: [mix(700, 1240, ease.inOutSine(p(z, 70, 78))), 520]};
			}}
			cameraExclude={['95_grain']}
			animate={() => ({
				'key-light': {opacity: 0.85 + 0.15 * Math.sin(t * 0.9)},
				'label-lipids': rise(t, 57),
				divider: {draw: p(t, 57.5, 59, ease.inOutSine)},
				// Мембрана глубины «собирается» слева направо и мягко дышит.
				// (на «застыть» — сразу после начала плана; на «мембраны» — вспыхивает).
				'membrane-deep': {
					clipPath: revealX(p(t, 58.2, 60.4, ease.inOutSine)),
					transform: `translateY(${wave(t, 4, 3)}px) scale(${1 + 0.04 * Math.sin(Math.PI * p(t, 62.8, 64.2))})`,
					origin: [480, 470],
					filter: `brightness(${(1 + 0.35 * Math.sin(Math.PI * p(t, 62.8, 64.2))).toFixed(3)})`,
				},
				'label-deep': rise(t, 63.4),
				// Справа — та же мембрана в тёплой воде: сначала ровная, затем «расплывается».
				'membrane-shallow': {
					opacity: p(t, 66, 67),
					transform: `translateY(${wave(t, 3.2, 4)}px) skewX(${melt * wave(t, 3.6, 4)}deg) scaleY(${1 + melt * 0.06 * Math.sin(t * 1.4)})`,
					origin: [1440, 450],
				},
				...jitter,
				'label-shallow': rise(t, 72),
				'#label-shallow text:nth-of-type(2)': {opacity: p(t, 74.5, 75.2)},
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 05 — Белки теряют форму (84–91) ─────────────────────────
export const Scene05: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const u = p(t, 85, 86.8, ease.inOutSine);
	return (
		<SvgScene
			dir={`${DIR}/scene-05_proteins-unfold`}
			layers={['00_studio', '05_key-light', '20_proteins', '30_arrow', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.0, 1.08, ease.inOutSine(p(tz(tt), 84, 91))), origin: [960, 560]})}
			cameraExclude={['95_grain']}
			animate={() => ({
				'key-light': {opacity: 0.85 + 0.15 * Math.sin(t * 0.9)},
				'protein-folded': {transform: `rotate(${wave(t, 3, 4)}deg) scale(${1 + 0.03 * Math.sin(t * 2)})`, origin: [440, 550]},
				'label-folded': rise(t, 84.2),
				'arrow-unfold': {draw: p(t, 84.9, 85.6, ease.inOutSine)},
				'protein-unfolded': {
					draw: u,
					opacity: p(t, 85, 85.2) * mix(1, 0.45, p(t, 88, 89.5)),
					transform: `translateY(${wave(t, 2.4, 5)}px)`,
					filter: `saturate(${mix(1, 0.3, p(t, 88, 89.5))})`,
				},
				'label-unfolded': rise(t, 88),
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 06 — Инвертированные острова (91–108) ───────────────────
export const Scene06: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const flip = p(t, 94, 95.2, ease.inOutCubic);
	const glow = p(t, 101, 102.5, ease.outCubic) * (0.75 + 0.25 * Math.sin(t * 2.4));
	return (
		<SvgScene
			dir={`${DIR}/scene-06_inverted-islands`}
			layers={['00_bg', '20_trench', '10_island', '30_mirror', '90_labels', '95_grain']}
			camera={(tt) => {
				const z = tz(tt);
				return {scale: mix(1.06, 1.0, ease.inOutSine(p(z, 91, 95))) + 0.08 * ease.inOutSine(p(z, 96, 108)), origin: [1000, mix(520, 760, ease.inOutSine(p(z, 95, 104)))]};
			}}
			cameraExclude={['95_grain']}
			animate={() => ({
				// Остров «переворачивается» под воду и превращается в желоб.
				island: {transform: `scaleY(${mix(1, -1, flip)})`, origin: [960, 540], opacity: 1 - p(t, 94.6, 95.4)},
				trench: {
					opacity: mix(0.25, 1, p(t, 94.4, 95.4)),
					filter: glow > 0 ? `drop-shadow(0 0 ${Math.round(4 + 14 * glow)}px rgba(127,224,255,${(0.9 * glow).toFixed(2)}))` : undefined,
				},
				'mirror-axis': {draw: p(t, 93.4, 94.4, ease.inOutSine), opacity: 0.9},
				'label-island': rise(t, 91.6),
				'label-inverted': rise(t, 95.4),
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 07 — Эволюция порознь (108–135) ─────────────────────────
export const Scene07: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	return (
		<SvgScene
			dir={`${DIR}/scene-07_separate-evolution`}
			layers={['00_water', '05_light-rays', '20_trenches', '30_fish', '90_labels', '95_grain']}
			camera={(tt) => {
				const z = tz(tt);
				return {scale: mix(1.0, 1.04, ease.inOutSine(p(z, 108, 127))) + 0.5 * ease.inOutSine(p(z, 127, 135)), origin: [mix(960, 1440, ease.inOutSine(p(z, 127, 135))), mix(560, 680, ease.inOutSine(p(z, 127, 135)))]};
			}}
			cameraExclude={['95_grain']}
			animate={() => ({
				'light-rays': {opacity: 0.75 + 0.25 * Math.sin(t * 1.1)},
				'label-mariana': {...pop(t, 108.6, [480, 80]), opacity: p(t, 108.6, 108.8) * (1 - p(t, 127, 128.5))},
				'label-tonga': pop(t, 109.6, [1440, 80]),
				wall: {transform: `scaleY(${p(t, 112.6, 114.4, ease.outCubic)})`, origin: [960, 1080], opacity: 0.6 + 0.4 * p(t, 112.6, 113)},
				'snailfish-mariana': {
					transform: `translate(${wave(t, 6, 10)}px, ${wave(t, 4.5, 6)}px)`,
					filter: `hue-rotate(${Math.round(-40 * p(t, 117, 121, ease.inOutSine))}deg) saturate(${mix(1, 1.4, p(t, 117, 121))})`,
				},
				'snailfish-tonga': {
					transform: `translate(${wave(t, 5.2, 10, 0.4)}px, ${wave(t, 4, 6, 0.3)}px)`,
					filter: `hue-rotate(${Math.round(35 * p(t, 117.5, 121.5, ease.inOutSine))}deg) brightness(${mix(1, 1.1, p(t, 117.5, 121.5))})`,
				},
				'label-years': {...pop(t, 117, [960, 495]), opacity: p(t, 117, 117.2) * (1 - p(t, 126.5, 127.5))},
				'#label-years text:nth-of-type(2)': HIDE,
				'film-grain': grain(t),
			})}
		/>
	);
};
