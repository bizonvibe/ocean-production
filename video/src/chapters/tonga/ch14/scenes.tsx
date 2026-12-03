import {useCurrentFrame, useVideoConfig} from 'remotion';
import {SvgScene, type ElStyle} from '../../../svg/SvgScene';
import {ease, mix, p, rand, wave, type TimeMap} from '../../../svg/motion';
import {DIR} from './paths';

/**
 * Глава 14 «Проклятие пластикового пакета» («Тайны Тонга») — 6 сцен по ТЗ ocean-animations
 * (projects/tonga-trench/14_proklyatie-paketa/README.md). Времена в коде — секунды ТЗ (0–135).
 * Скрыты подписи, которые противоречат исправленному тексту диктора: «50 лет без людей» (в Бездну Горизонт человек
 * впервые спустился в 2019), «пакет раньше человека» (люди были на дне Марианской впадины в 1960),
 * «течения — как воронка» (воронки — сами желоба). Скрыты подписи, дублирующие диктора: «наш след — уже здесь»,
 * «ловушка учёных…», «микроскоп», «плавает / обрастает… / тяжелеет и тонет», «биофоулинг», «существа, которые…».
 * Подпись волокон заменена счётчиком доли рачков с пластиком: 72 % (все шесть желобов) → 100 % (Марианская впадина).
 */
type P = {tz: TimeMap};

const useT = (tz: TimeMap) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	return tz(f / fps);
};
const rise = (t: number, t0: number): ElStyle => ({opacity: p(t, t0, t0 + 0.5), transform: `translateY(${mix(12, 0, p(t, t0, t0 + 0.5, ease.outCubic))}px)`});
const grain = (t: number): ElStyle => ({transform: `translate(${Math.round(wave(t, 0.13, 3))}px, ${Math.round(wave(t, 0.17, 3, 0.3))}px)`});
const HIDE: ElStyle = {opacity: 0};
const snow = (t: number, vy: number): ElStyle => ({transform: `translate(${wave(t, 9, 10)}px, ${(t * vy) % 120}px)`});
const rays = (t: number): ElStyle => ({opacity: 0.75 + 0.25 * Math.sin(t * 0.9), transform: `translateX(${wave(t, 11, 18)}px)`});

// ─── Сцена 01 — След быстрее учёных (0–23) ──────────────────────────
export const Scene01: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	// Пакет вплывает в луч сверху на «след» (≈12 с) и медленно колышется, края «дышат».
	const inK = p(t, 10.6, 14.5, ease.outCubic);
	return (
		<SvgScene
			dir={`${DIR}/scene-01_trace-arrived-first`}
			layers={['00_water', '05_beam', '10_seafloor', '30_bag', '70_snow', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.0, 1.12, ease.inOutSine(p(tz(tt), 0, 23))), origin: [1000, 560]})}
			cameraExclude={['95_grain']}
			animate={() => ({
				beam: {opacity: 0.8 + 0.2 * Math.sin(t * 1.1), transform: `rotate(${wave(t, 9, 2.5)}deg)`, origin: [200, 0]},
				seafloor: {transform: `translateX(${wave(t, 30, 8)}px)`},
				'plastic-bag': {
					opacity: 0.35 + 0.65 * p(t, 10.6, 12.4),
					transform: `translate(${wave(t, 7, 14)}px, ${mix(-200, 0, inK) + wave(t, 5.2, 10)}px) rotate(${wave(t, 6, 4)}deg) scale(${1 + 0.03 * Math.sin(t * 1.3)}, ${1 - 0.03 * Math.sin(t * 1.3)})`,
					origin: [1000, 520],
				},
				'marine-snow': snow(t, 8),
				'label-50': HIDE,
				'label-trace': HIDE,
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 02 — Ловушка учёных (23–39) ──────────────────────────────
export const Scene02: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	// Сначала ловушка опускается к дну (23–27), стоит у дна с приманкой, на «подняли» (30) уходит вверх.
	const down = p(t, 23, 27, ease.outCubic);
	const up = p(t, 30, 33.5, ease.inOutCubic);
	const dy = mix(-60, 150, down) - 330 * up + wave(t, 3.4, 5);
	const sway = wave(t, 4.6, 1.2);
	const lander: ElStyle = {transform: `translateY(${dy}px) rotate(${sway}deg)`, origin: [960, 302]};
	return (
		<SvgScene
			dir={`${DIR}/scene-02_newcastle-trap`}
			layers={['00_water', '05_light-rays', '40_rope', '20_lander', '30_catch', '70_snow', '90_labels', '95_grain']}
			camera={(tt) => {
				const z = tz(tt);
				return {scale: mix(1.04, 1.14, ease.inOutSine(p(z, 23, 39))), focus: [960, mix(600, 520, ease.inOutSine(p(z, 23, 39)))]};
			}}
			cameraExclude={['95_grain']}
			animate={() => ({
				'light-rays': rays(t),
				// Трос тянется от верхнего края до ловушки: меняем длину вместе с её положением.
				rope: {transform: `scaleY(${(322 + dy) / 322})`, origin: [960, -20]},
				lander,
				'caught-amphipods': {...lander, opacity: 0.4 + 0.6 * p(t, 27.5, 29.5)},
				'marine-snow': snow(t, 10 + 30 * up),
				'label-team': HIDE,
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 03 — Микропластик внутри (39–53) ─────────────────────────
const FIBER = (i: number) => `#gut-view > path:nth-of-type(${i + 2})`;
export const Scene03: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const blur = mix(12, 0, p(t, 42, 42.8, ease.outCubic));
	const fibers: Record<string, ElStyle> = {};
	for (let i = 1; i <= 4; i++) {
		const t0 = 46 + (i - 1) * 0.6;
		const glow = p(t, t0, t0 + 0.5) * (0.75 + 0.25 * Math.sin(t * 3 + i));
		fibers[FIBER(i)] = {
			strokeWidth: 4 + 3 * glow,
			filter: `drop-shadow(0 0 ${(10 * glow).toFixed(1)}px rgba(255,255,255,0.9)) brightness(${(1 + 0.4 * glow).toFixed(3)})`,
			transform: `translate(${wave(t + i, 3 + i * 0.4, 3)}px, ${wave(t + i * 2, 3.6, 2)}px)`,
		};
	}
	// Счётчик доли рачков с пластиком: 0 → 72 % (все желоба), затем 100 % (Марианская впадина).
	const k72 = p(t, 49, 50.4, ease.outCubic);
	const share = t < 51.4 ? Math.round(72 * k72) : 100;
	return (
		<SvgScene
			dir={`${DIR}/scene-03_microplastic-gut`}
			layers={['00_dark', '10_gut', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.0, 1.08, ease.inOutSine(p(tz(tt), 39, 53))), origin: [960, 560]})}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => ({
				// Препарат медленно плывёт под объективом, наводка на резкость на «кишечнике».
				'gut-view': {filter: `blur(${blur.toFixed(2)}px)`, transform: `translate(${wave(t, 8, 10)}px, ${wave(t, 10, 6, 0.4)}px)`},
				...fibers,
				'lens-ring': {opacity: 1},
				'label-zoom': HIDE,
				'label-fibers': {opacity: p(t, 49, 49.4), transform: `translateY(-70px) scale(${2.2 * (1 + 0.08 * Math.sin(Math.PI * p(t, 51.4, 52)))})`, origin: [960, 1040]},
				'#label-fibers text': {text: `${share} %`, fill: t < 51.4 ? '#ffffff' : '#ff8a6a'},
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 04 — Пакет на дне Марианской впадины (53–75) ─────────────
export const Scene04: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const fall = p(t, 56, 60, ease.inOutSine);
	const swayAmp = 40 * (1 - fall);
	return (
		<SvgScene
			dir={`${DIR}/scene-04_bag-before-eye`}
			layers={['00_water', '05_light-rays', '10_trench', '20_bag', '90_labels', '95_grain']}
			camera={(tt) => {
				const z = tz(tt);
				const k = ease.inOutSine(p(z, 60, 66));
				return {scale: mix(1.0, 1.5, k) + 0.03 * p(z, 53, 75), focus: [mix(960, 1180, k), mix(540, 820, k)]};
			}}
			cameraExclude={['95_grain']}
			animate={() => ({
				'light-rays': rays(t),
				trench: {transform: `translateX(${wave(t, 24, 4)}px)`},
				'plastic-bag': {
					// Пакет с начала плана качается у поверхности, на «снял» (56) падает на дно.
					opacity: p(t, 53, 53.6),
					transform: `translate(${wave(t, 2.4, swayAmp)}px, ${mix(-800, 0, fall)}px) rotate(${wave(t, 2.4, 12 * (1 - fall) + 2, 0.25)}deg) scale(${mix(1.8, 1, fall)})`,
					origin: [960, 965],
				},
				'depth-line': {draw: p(t, 63, 64.4, ease.inOutSine), opacity: p(t, 63, 63.2)},
				'label-depth': rise(t, 63.6),
				'#label-depth text:nth-of-type(2)': HIDE,
				'label-first': HIDE,
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 05 — Биообрастание (75–99) ───────────────────────────────
const COLONY = Array.from({length: 30}, (_, i) => i + 1);
export const Scene05: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const colonies: Record<string, ElStyle> = {};
	for (const i of COLONY) {
		const t0 = 84 + rand(i * 7) * 3;
		colonies[`#bag-1 circle:nth-of-type(${i})`] = {opacity: p(t, t0, t0 + 0.6)};
	}
	const sink = p(t, 92, 98, ease.inQuad);
	return (
		<SvgScene
			dir={`${DIR}/scene-05_biofouling`}
			layers={['00_water', '05_light-rays', '20_stages', '90_labels', '95_grain']}
			camera={(tt) => {
				const z = tz(tt);
				// Камера идёт за пакетом по диагонали: поверхность → обрастание → погружение.
				const a = ease.inOutSine(p(z, 76, 84));
				const b = ease.inOutSine(p(z, 90, 96));
				return {scale: 1.25, focus: [mix(mix(560, 960, a), 1340, b), mix(mix(360, 540, a), 720, b)]};
			}}
			cameraExclude={['95_grain']}
			animate={() => ({
				'light-rays': rays(t),
				'bag-0': {transform: `translate(${wave(t, 4, 10)}px, ${wave(t, 2.6, 6)}px) rotate(${wave(t, 3.2, 4)}deg)`, origin: [330, 230]},
				'sink-path': {draw: Math.max(0.5 * p(t, 78, 82, ease.inOutSine), p(t, 90, 94, ease.inOutSine)), opacity: 0.8},
				'bag-1': {
					opacity: p(t, 80, 81.5),
					transform: `translate(${wave(t, 4.4, 8)}px, ${wave(t, 3, 6)}px) rotate(${wave(t, 3.6, 3)}deg) scale(${1 + 0.12 * p(t, 84, 88, ease.outCubic)})`,
					origin: [960, 520],
				},
				...colonies,
				'bag-2': {
					opacity: p(t, 90.5, 91.5),
					transform: `translate(${mix(0, 140, sink)}px, ${mix(-60, 120, sink)}px) rotate(${wave(t, 2.8, 5)}deg)`,
					origin: [1590, 880],
				},
				'label-1': HIDE,
				'label-2': HIDE,
				'label-3': HIDE,
				'label-term': HIDE,
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 06 — Желоб-воронка (99–135) ──────────────────────────────
/** Пути воронки из 20_currents.svg (кубические Безье). */
const PATHS: [number, number][][] = [
	[[200, 150], [200, 400], [732, 600], [960, 940]],
	[[520, 150], [520, 400], [828, 600], [960, 940]],
	[[1400, 150], [1400, 400], [1092, 600], [960, 940]],
	[[1720, 150], [1720, 400], [1188, 600], [960, 940]],
];
const bez = (q: [number, number][], u: number): [number, number] => {
	const v = 1 - u;
	const a = v * v * v, b = 3 * v * v * u, c = 3 * v * u * u, d = u * u * u;
	return [a * q[0][0] + b * q[1][0] + c * q[2][0] + d * q[3][0], a * q[0][1] + b * q[1][1] + c * q[2][1] + d * q[3][1]];
};
const COLORS = ['#2acf8a', '#2a6aff', '#ffffff', '#ff3a5a', '#ffd23a', '#c9d6de'];
const BITS = Array.from({length: 28}, (_, i) => ({path: i % 4, phase: rand(i * 13), speed: 0.07 + 0.04 * rand(i * 5), color: COLORS[i % COLORS.length], w: 10 + 10 * rand(i * 3)}));

export const Scene06: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const flow = p(t, 109, 111);
	return (
		<SvgScene
			dir={`${DIR}/scene-06_funnel`}
			layers={['00_water', '05_light-rays', '10_trench', '20_currents', '30_amphipods', '90_labels', '95_grain']}
			camera={(tt) => {
				const z = tz(tt);
				// Медленный наезд; на «пасти» камера опускается к амфиподам, в плане под музыку (127–135) ныряет в желоб.
				const near = ease.inOutSine(p(z, 116, 124));
				const dive = ease.inOutCubic(p(z, 127, 135));
				const sc = 1 + 0.08 * ease.inOutSine(p(z, 99, 115)) + 0.5 * near + 1.1 * dive;
				return {scale: sc, focus: [960, Math.min(mix(540, 820, near) + 80 * dive, 1080 - 540 / sc)]};
			}}
			cameraExclude={['95_grain']}
			animate={() => ({
				'light-rays': rays(t),
				'surface-trash': {transform: `translateX(${wave(t, 10, 14)}px)`},
				// Стрелки воронки проявляются на «воронки» и бегут вниз (бегущий пунктир).
				'current-funnel': {opacity: p(t, 103, 104.5, ease.inOutSine)},
				...Object.fromEntries([1, 2, 3, 4].map((i) => [`#current-funnel path:nth-of-type(${i})`, {dash: {array: '16 10', offset: -t * 40}}])),
				'amphipod-1': {transform: `translate(${wave(t, 3, 10)}px, ${wave(t, 1.1, 2)}px)`, origin: [900, 990]},
				'amphipod-2': {transform: `translate(${wave(t, 3.6, 10, 0.5)}px, ${wave(t, 1.3, 2)}px) scale(-1, 1)`, origin: [1020, 990]},
				'label-funnel': HIDE,
				'label-nosun': HIDE,
				'film-grain': grain(t),
			})}
		>
			{/* Частицы мусора и ила стекают по воронке на дно (с «синтетические отходы»). */}
			<svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: flow}}>
				{BITS.map((b, i) => {
					const u = (b.phase + (t - 109) * b.speed) % 1;
					const uu = u < 0 ? u + 1 : u;
					const [x, y] = bez(PATHS[b.path], uu);
					const o = Math.min(1, uu * 8) * Math.min(1, (1 - uu) * 6);
					return <rect key={i} x={x - b.w / 2} y={y - 4} width={b.w * (1 - 0.5 * uu)} height={8 * (1 - 0.5 * uu)} fill={b.color} opacity={0.85 * o} transform={`rotate(${(t * 40 + i * 37) % 360} ${x} ${y})`} />;
				})}
			</svg>
		</SvgScene>
	);
};
