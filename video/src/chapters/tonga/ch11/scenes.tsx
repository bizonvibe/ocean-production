import {useCurrentFrame, useVideoConfig} from 'remotion';
import {SvgScene, type ElStyle} from '../../../svg/SvgScene';
import {ease, mix, p, rand, wave, type TimeMap} from '../../../svg/motion';
import {DIR} from './paths';

/**
 * Глава 11 «Ходячее желе — тонганский слизень» («Тайны Тонга») — 7 сцен по ТЗ ocean-animations
 * (projects/tonga-trench/11_tonganskiy-sliznyak/README.md). Времена в коде — секунды ТЗ (0–135).
 * Подписи, дублирующие диктора или противоречащие исправленному тексту, скрыты или заменены:
 * «главный рыбный житель желоба» (на дне Бездны Горизонт рыб нет) → «семейство Liparidae»;
 * «нет чешуи / нет жёстких костей / как кусок филе», «вода почти не сжимается…», «ТМАО — молекулярные леса…»,
 * «эволюционировали порознь» — скрыты (повтор диктора);
 * «на 11 км его бы смяло» скрыто (слизни живут выше, до ≈ 8 км);
 * «скелет из мягкого хряща · тело — гель из воды» скрыто (скелет частично окостеневший, Gerringer et al.);
 * «ТМАО распадается на воздухе» скрыто (запах даёт триметиламин — продукт бактериального распада ТМАО);
 * «слизень района Тонга–Кермадек / своя ветвь эволюции» → «желоб Кермадек / Notoliparis kermadecensis»;
 * «предел рыб ≈ 8 200 м» → «предел рыб ≈ 8,2–8,4 км» (Yancey et al. 2014; Jamieson et al. 2023).
 * `Scene01` с `empty` — тот же луч над дном, но без рыбы: «на самом дне Бездны Горизонт рыб нет».
 */
type P = {tz: TimeMap};

const useT = (tz: TimeMap) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	return tz(f / fps);
};
const HIDE: ElStyle = {opacity: 0};
const rise = (t: number, t0: number): ElStyle => ({opacity: p(t, t0, t0 + 0.5), transform: `translateY(${mix(12, 0, p(t, t0, t0 + 0.5, ease.outCubic))}px)`});
const grain = (t: number): ElStyle => ({transform: `translate(${Math.round(wave(t, 0.13, 3))}px, ${Math.round(wave(t, 0.17, 3, 0.3))}px)`});
const snow = (t: number, vy = 10): ElStyle => ({transform: `translate(${wave(t, 9, 10)}px, ${(t * vy) % 120}px)`});
/** Студенистое тело «колышется»: лёгкий наклон и skewY ±2°, плавное покачивание вверх-вниз. */
const jelly = (t: number, origin: [number, number], dx = 0, dy = 0, k = 1): ElStyle => ({
	transform: `translate(${dx + wave(t, 7, 8 * k)}px, ${dy + wave(t, 5.2, 6 * k, 0.4)}px) rotate(${wave(t, 6.3, 1.2)}deg) skewY(${wave(t, 2.6, 2)}deg)`,
	origin,
});
const beamFlicker = (t: number) => 0.85 + 0.1 * Math.sin(t * 1.7) + 0.05 * Math.sin(t * 5.3);

// ─── Сцена 01 — Главный житель (0–21) ─────────────────────────────
export const Scene01: React.FC<P & {empty?: boolean}> = ({tz, empty}) => {
	const t = useT(tz);
	const enter = ease.outCubic(p(t, 9.6, 13));
	// Без рыбы луч всё время «ищет» по дну.
	const beamRot = empty ? wave(t, 9, 4) - 2 : mix(-5, 0, ease.inOutSine(p(t, 0, 8))) + wave(t, 11, 0.6);
	return (
		<SvgScene
			dir={`${DIR}/scene-01_first-encounter`}
			layers={['00_water', '05_beam', '10_seafloor', '30_fish', '70_snow', '90_labels', '95_grain']}
			camera={(tt) => {
				const z = tz(tt);
				return empty
					? {scale: mix(1.45, 1.3, ease.inOutSine(p(z, 0, 8))), origin: [700, 960], rotate: wave(z, 10, 0.6)}
					: {scale: mix(1.0, 1.1, ease.inOutSine(p(z, 0, 21))), origin: [1100, 640]};
			}}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => ({
				beam: {transform: `rotate(${beamRot}deg)`, origin: [200, -100], opacity: beamFlicker(t)},
				snailfish: empty ? HIDE : {...jelly(t, [1100, 640], mix(300, 0, enter)), opacity: p(t, 9.6, 11)},
				'marine-snow': snow(t),
				'label-name': empty ? HIDE : rise(t, 15),
				'#label-name text:nth-of-type(1)': {text: 'семейство Liparidae'},
				'#label-name text:nth-of-type(2)': HIDE,
				'film-grain': grain(t),
			})}
		/>
	);
};

/** Тот же луч над дном, но без рыбы: «на самом дне Бездны Горизонт рыб нет». */
export const Scene01Empty: React.FC<P> = ({tz}) => <Scene01 tz={tz} empty />;

// ─── Сцена 02 — Плавающее филе (21–41) ────────────────────────────
export const Scene02: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	return (
		<SvgScene
			dir={`${DIR}/scene-02_fillet`}
			layers={['00_water', '05_beam', '10_seafloor', '30_fish', '70_snow', '90_labels', '95_grain']}
			camera={(tt) => {
				const z = tz(tt);
				return {scale: mix(1.0, 1.15, ease.inOutCubic(p(z, 22, 26))) + 0.04 * p(z, 26, 41), origin: [820, 500]};
			}}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => ({
				beam: {opacity: beamFlicker(t)},
				snailfish: jelly(t, [960, 540], mix(40, -30, p(t, 21, 41)), 0, 1.4),
				'marine-snow': snow(t),
				'label-noscales': HIDE,
				'label-nobones': HIDE,
				'label-fillet': HIDE,
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 03 — Нет плавательного пузыря (41–52) ──────────────────
export const Scene03: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const glow = p(t, 42.6, 43.4) * (1 - p(t, 46.8, 47.1));
	const crush = ease.inCubic(p(t, 46.8, 47.15));
	const jolt = t > 47.1 && t < 47.6 ? 6 * (1 - (t - 47.1) / 0.5) * Math.sin((t - 47.1) * 60) : 0;
	return (
		<SvgScene
			dir={`${DIR}/scene-03_no-swim-bladder`}
			layers={['00_studio', '05_key-light', '20_fish', '30_crush', '90_labels', '95_grain']}
			camera={(tt) => {
				const z = tz(tt);
				// Наезд к пузырю перед «сжало», затем отъезд к слизню.
				return {scale: mix(1.0, 1.12, ease.inOutSine(p(z, 41, 46.5))) - 0.08 * ease.inOutSine(p(z, 48, 51.5)), origin: [600, 520]};
			}}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => ({
				'key-light': {opacity: 0.85 + 0.15 * Math.sin(t * 0.9)},
				'fish-normal': {transform: `translate(${jolt}px, ${wave(t, 5, 5)}px)`, origin: [520, 520]},
				'#fish-normal > ellipse': {
					transform: `scale(${mix(1, 0.1, crush)}, ${mix(1, 0.25, crush)})`,
					origin: [490, 512],
					opacity: 1 - 0.7 * p(t, 47.1, 47.6),
					filter: `brightness(${1 + 0.6 * glow}) drop-shadow(0 0 ${14 * glow}px #bfe9ff)`,
				},
				'bladder-crush': {
					opacity: p(t, 46.2, 46.5) * (1 - p(t, 48.5, 49.2)),
					transform: `scaleX(${mix(1.5, 0.75, ease.inCubic(p(t, 46.3, 47.15)))})`,
					origin: [520, 510],
				},
				'snailfish-xray': jelly(t, [1400, 520], 0, 0, 0.8),
				'label-normal': rise(t, 41.6),
				'#label-normal text:nth-of-type(1)': {text: 'обычная рыба'},
				'#label-normal text:nth-of-type(2)': HIDE,
				'label-snail': rise(t, 47.6),
				'#label-snail text:nth-of-type(1)': {text: 'рыба-слизень'},
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 04 — Он сам стал водой (52–82) ─────────────────────────
export const Scene04: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const out: Record<string, ElStyle> = {
		beam: {opacity: beamFlicker(t)},
		snailfish: jelly(t, [960, 520], 0, 0, 0.7),
		cartilage: jelly(t, [960, 520], 0, 0, 0.7),
		'water-drops': jelly(t, [960, 520], 0, 0, 0.7),
		'marine-snow': snow(t),
		'label-cartilage': HIDE,
		'label-water': HIDE,
		'film-grain': grain(t),
	};
	// Позвонки проявляются по одному от головы к хвосту.
	for (let i = 1; i <= 16; i++) {
		const a = 55 + 0.12 * (i - 1);
		out[`#cartilage > rect:nth-of-type(${i})`] = {opacity: p(t, a, a + 0.35), filter: `brightness(${1 + 0.8 * Math.max(0, 1 - Math.abs(t - a - 0.3) / 0.5)})`};
	}
	// Капли воды «наполняют» тело, а на «почти невозможно сжать» дружно сжимаются лишь чуть-чуть.
	const squeeze = 0.06 * Math.max(0, Math.sin(Math.PI * p(t, 65, 66.6)));
	for (let i = 1; i <= 40; i++) {
		const a = 60 + 2.4 * rand(i * 7.1);
		out[`#water-drops > circle:nth-of-type(${i})`] = {
			opacity: p(t, a, a + 0.4),
			transform: `translateY(${wave(t, 3 + 2 * rand(i), 4, rand(i * 3))}px) scale(${mix(0.3, 1, p(t, a, a + 0.5, ease.outBack(1.6))) * (1 - squeeze)})`,
		};
	}
	return (
		<SvgScene
			dir={`${DIR}/scene-04_made-of-water`}
			layers={['00_water', '05_beam', '10_seafloor', '30_fish', '40_inside', '70_snow', '90_labels', '95_grain']}
			camera={(tt) => {
				const z = tz(tt);
				return {scale: mix(1.0, 1.1, ease.inOutSine(p(z, 52, 64))) + 0.05 * ease.inOutSine(p(z, 64, 82)), origin: [800, 520]};
			}}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => out}
		/>
	);
};

// ─── Сцена 05 — ТМАО — молекулярные леса (82–101) ─────────────────
const TMAO_N = 8;
export const Scene05: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	// До ТМАО белок «дрожит» и сминается под давлением; молекулы прилетают — он успокаивается.
	const calm = p(t, 88.4, 94, ease.inOutSine);
	const amp = mix(1, 0.08, calm);
	const out: Record<string, ElStyle> = {
		'key-light': {opacity: 0.85 + 0.15 * Math.sin(t * 0.9)},
		protein: {
			transform: `translate(${amp * 7 * Math.sin(t * 23)}px, ${amp * 6 * Math.sin(t * 19 + 1)}px) scale(${1 - 0.05 * amp * (0.5 + 0.5 * Math.sin(t * 3.1))}) rotate(${wave(t, 8, 2)}deg)`,
			origin: [780, 540],
		},
		'tmao-chart': {opacity: p(t, 95, 95.6), transform: `translateX(${mix(40, 0, p(t, 95, 95.8, ease.outCubic))}px)`},
		'#tmao-chart > path:nth-of-type(2)': {draw: p(t, 95.4, 99, ease.inOutSine), opacity: p(t, 95.4, 95.5)},
		'#tmao-chart > path:nth-of-type(3)': {
			opacity: p(t, 99.6, 100) * (0.75 + 0.25 * Math.sin(t * 4)),
			filter: `drop-shadow(0 0 ${8 * p(t, 99.6, 100.2)}px #ff8a6a)`,
		},
		'#tmao-chart > text:nth-of-type(1)': {text: 'предел рыб ≈ 8,2–8,4 км', opacity: p(t, 99.8, 100.3)},
		'label-tmao': rise(t, 88.6),
		'#label-tmao text:nth-of-type(1)': {text: 'ТМАО'},
		'#label-tmao text:nth-of-type(2)': HIDE,
		'film-grain': grain(t),
	};
	for (let i = 1; i <= TMAO_N; i++) {
		const a = 88 + 0.1 * (i - 1);
		const k = ease.outBack(1.3)(p(t, a, a + 0.9));
		const ang = rand(i * 5.3) * Math.PI * 2;
		const dx = Math.cos(ang) * 380 * (1 - k) + wave(t, 2 + rand(i), mix(10, 2, calm), rand(i * 2));
		const dy = Math.sin(ang) * 300 * (1 - k) + wave(t, 2.4 + rand(i * 9), mix(10, 2, calm), rand(i * 4));
		// Стиль применяется к одному элементу на селектор — каждый атом молекулы отдельно.
		for (let j = 1; j <= 4; j++) out[`#tmao > g:nth-of-type(${i}) > circle:nth-of-type(${j})`] = {transform: `translate(${dx}px, ${dy}px)`, opacity: p(t, a, a + 0.3)};
	}
	return (
		<SvgScene
			dir={`${DIR}/scene-05_tmao`}
			layers={['00_studio', '05_key-light', '20_protein', '30_chart', '90_labels', '95_grain']}
			camera={(tt) => {
				const z = tz(tt);
				// Сначала крупно белок, к графику — отъезд на весь кадр.
				// Крупно дрожащий белок → отъезд, когда слетаются ТМАО → медленный наезд → к графику весь кадр.
				const s1 = mix(1.45, 1.12, ease.inOutCubic(p(z, 87.6, 89.4))) + 0.12 * ease.inOutSine(p(z, 89.4, 94));
				return {scale: mix(s1, 1.0, ease.inOutCubic(p(z, 94.6, 96))), origin: [780, 540], rotate: mix(-2, 2, p(z, 83, 94)) * (1 - p(z, 94.6, 96))};
			}}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => out}
		/>
	);
};

// ─── Сцена 06 — «Рыбный» запах (101–117) ──────────────────────────
export const Scene06: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const out: Record<string, ElStyle> = {
		'key-light': {opacity: 0.85 + 0.15 * Math.sin(t * 0.9)},
		fish: {transform: `translateY(${wave(t, 9, 2)}px)`, origin: [960, 690]},
		'label-smell': HIDE,
		'film-grain': grain(t),
	};
	// Три струйки запаха поднимаются волнами (цикл ≈ 2,4 с), начиная со слова «запах».
	for (let i = 1; i <= 3; i++) {
		const c = Math.max(0, t - 106.4 - 0.5 * (i - 1)) / 2.4;
		const ph = c % 1;
		const on = t > 106.4 + 0.5 * (i - 1) ? 1 : 0;
		out[`#smell > path:nth-of-type(${i})`] = {
			opacity: on * Math.sin(Math.PI * ph) * (0.33 + 0.22 * p(t, 106.4, 110) + 0.35 * p(t, 111.6, 113)),
			filter: `saturate(${1 + p(t, 111.6, 113)})`,
			transform: `translate(${wave(t, 1.9, 10, i)}px, ${mix(0, -80, ph)}px)`,
		};
	}
	return (
		<SvgScene
			dir={`${DIR}/scene-06_fishy-smell`}
			layers={['00_studio', '05_key-light', '20_ice', '30_fish', '40_smell', '90_labels', '95_grain']}
			camera={(tt) => {
				const z = tz(tt);
				// «…бактерии превращают ТМАО…»: наезд к рыбе, запах густеет.
				return {scale: mix(1.12, 1.0, ease.inOutSine(p(z, 101, 106.5))) + 0.38 * ease.inOutCubic(p(z, 111.6, 113.4)), origin: [880, 600]};
			}}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => out}
		/>
	);
};

// ─── Сцена 07 — Отдельные родственники (117–135) ──────────────────
export const Scene07: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const apart = 60 * ease.inOutCubic(p(t, 119.8, 121.5));
	const away = ease.inCubic(p(t, 128.5, 134));
	return (
		<SvgScene
			dir={`${DIR}/scene-07_separate-cousins`}
			layers={['00_water', '20_fishes', '30_divider', '70_snow', '90_labels', '95_grain']}
			camera={(tt) => {
				const z = tz(tt);
				return {scale: mix(1.08, 1.0, ease.inOutSine(p(z, 117, 122))) - 0.04 * ease.inOutSine(p(z, 128, 135)) + 0.04, origin: [960, 600]};
			}}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => ({
				'snailfish-mariana': {...jelly(t, [560, 560], -apart - 260 * away, 0), opacity: 1 - 0.85 * away},
				'snailfish-tonga': {...jelly(t + 2, [1360, 560], apart + 260 * away, 0), opacity: 1 - 0.85 * away},
				divider: {transform: `scaleY(${ease.outCubic(p(t, 119.8, 121.2))})`, origin: [960, 540], opacity: 1 - 0.6 * away},
				'marine-snow': snow(t),
				'label-mariana': {...rise(t, 119), opacity: p(t, 119, 119.5) * (1 - away)},
				'#label-mariana text:nth-of-type(1)': {text: 'Марианский желоб'},
				'label-tonga': {...rise(t, 117.2), opacity: p(t, 117.2, 117.7) * (1 - away)},
				'#label-tonga text:nth-of-type(1)': {text: 'желоб Кермадек'},
				'#label-tonga text:nth-of-type(2)': {text: 'Notoliparis kermadecensis'},
				'label-separate': HIDE,
				'film-grain': grain(t),
			})}
		/>
	);
};
