import {useCurrentFrame, useVideoConfig} from 'remotion';
import {SvgScene, type ElStyle} from '../../../svg/SvgScene';
import {ease, mix, p, wave, type TimeMap} from '../../../svg/motion';
import {DIR} from './paths';

/**
 * Глава 12 «Гиганты из мрака — амфиподы-броненосцы» («Тайны Тонга») — 7 сцен по ТЗ ocean-animations
 * (projects/tonga-trench/12_amfipody-bronenostsy/README.md). Времена в коде — секунды ТЗ (0–135).
 * Подписи, дублирующие диктора или противоречащие исправленному тексту, скрыты или заменены:
 * «гигантские амфиподы / соседи слизня» → «Amphipoda» (повтор диктора);
 * «на пляже — размером с рисинку» скрыто (повтор), «≈ 1–2 см» оставлено;
 * «гигант глубин до ≈ 28–34 см / хадальный гигантизм» → «Alicella ≈ 28 см» (нарисован ровно 28 см:
 * 18,67 длины рачка 1,5 см; в тексте — 28 см, крупнейшая из пойманных в Кермадеке, Jamieson et al. 2013);
 * «ледяная вода / медленный обмен веществ», «много кислорода / можно вырасти большим» — скрыты (повтор
 * диктора; причина — гипотеза), у кислорода оставлено «O₂», у термометра — «≈ 1–2 °C»;
 * «глаза почти не нужны / в вечной тьме», «работа — утилизировать всё…» — скрыты (повтор, глаза у них есть);
 * «прочная броня» → «хитин»; «дно Тонга — 10,8 км: ни света, ни растений» → «дно Тонги ≈ 10,8 км»;
 * «хлопья отмершего планктона» скрыто; «падает неделями» → «недели и месяцы».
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
const beamFlicker = (t: number) => 0.85 + 0.1 * Math.sin(t * 1.7) + 0.05 * Math.sin(t * 5.3);

/**
 * Ножки рачка перебирают: первые 9 path в рисунке — ходильные ножки; сдвиг в локальных координатах рисунка,
 * соседние ножки в противофазе (цикл ≈ 0,4 с, как в ТЗ).
 */
const legs = (id: string, t: number, k = 1, seed = 0): Record<string, ElStyle> => {
	const out: Record<string, ElStyle> = {};
	for (let i = 1; i <= 9; i++) {
		const ph = (i % 2) * Math.PI + seed;
		out[`#${id} > g > g > path:nth-of-type(${i})`] = {transform: `translate(${k * 9 * Math.sin(t * 15.7 + ph + i * 0.4)}px, ${k * 3 * Math.cos(t * 15.7 + ph)}px)`};
	}
	return out;
};

// ─── Сцена 01 — Соседи-кошмары (0–18) ─────────────────────────────
const SWARM: {x: number; y: number; from: number}[] = [
	{x: 760, y: 820, from: -1},
	{x: 1180, y: 840, from: 1},
	{x: 980, y: 760, from: -1},
	{x: 560, y: 860, from: -1},
	{x: 1420, y: 790, from: 1},
	{x: 1300, y: 880, from: 1},
];
export const Scene01: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const out: Record<string, ElStyle> = {
		beam: {transform: `rotate(${mix(-4, 1, ease.inOutSine(p(t, 0, 12))) + wave(t, 11, 0.6)}deg)`, origin: [200, -100], opacity: beamFlicker(t)},
		'marine-snow': snow(t),
		'label-meet': rise(t, 12),
		'#label-meet text:nth-of-type(1)': {text: 'Amphipoda'},
		'#label-meet text:nth-of-type(2)': HIDE,
		'film-grain': grain(t),
	};
	// «…ночной кошмар»: рачки по одному (stagger 0,3 с) выползают из темноты в пятно света, потом копошатся.
	SWARM.forEach((a, i) => {
		const id = `amphipod-${i}`;
		const t0 = 1.2 + 0.7 * i;
		const enter = ease.outCubic(p(t, t0, t0 + 2.4));
		const crawl = a.from * -1 * 14 * (t - t0 - 2.4 > 0 ? t - t0 - 2.4 : 0);
		const dx = a.from * mix(420, 0, enter) + crawl;
		out[id] = {
			transform: `translate(${dx}px, ${wave(t, 0.8 + 0.1 * i, 3, i)}px) rotate(${wave(t, 2.4 + 0.3 * i, 1.5, i)}deg)`,
			origin: [a.x, a.y],
			opacity: p(t, t0, t0 + 1.2),
			filter: `brightness(${mix(0.35, 1, enter)})`,
		};
		Object.assign(out, legs(id, t, 1, i));
	});
	return (
		<SvgScene
			dir={`${DIR}/scene-01_meet-amphipods`}
			layers={['00_water', '05_beam', '10_seafloor', '30_swarm', '70_snow', '90_labels', '95_grain']}
			camera={(tt) => {
				const z = tz(tt);
				return {scale: mix(1.0, 1.12, ease.inOutSine(p(z, 0, 18))), origin: [980, 820]};
			}}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => out}
		/>
	);
};

// ─── Сцена 02 — На пляже — с рисинку (18–30) ──────────────────────
export const Scene02: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	// Бокоплав подпрыгивает раз в ≈ 2,2 с (как пляжные «морские блохи»), между прыжками — подрагивает.
	const ph = ((t - 18) % 2.2) / 2.2;
	const hop = ph < 0.25 ? Math.sin((ph / 0.25) * Math.PI) : 0;
	const nHop = Math.floor((t - 18) / 2.2);
	const hx = wave(nHop + 0.5, 3, 30);
	// «…зёрнышко риса»: рисинка падает рядом и подпрыгивает.
	const fall = p(t, 24, 24.6, ease.inCubic);
	const bounce = t > 24.6 ? 18 * Math.abs(Math.sin((t - 24.6) * 7)) * Math.exp(-(t - 24.6) * 4) : 0;
	return (
		<SvgScene
			dir={`${DIR}/scene-02_beach-cousin`}
			layers={['00_studio', '05_key-light', '10_sand', '20_objects', '90_labels', '95_grain']}
			camera={(tt) => {
				const z = tz(tt);
				return {scale: mix(1.45, 1.75, ease.inOutSine(p(z, 18, 30))), origin: [930, 790]};
			}}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => ({
				'key-light': {opacity: 0.85 + 0.15 * Math.sin(t * 0.9)},
				'beach-amphipod': {
					transform: `translate(${hx}px, ${-90 * hop + wave(t, 0.3, 1)}px) rotate(${-14 * hop}deg)`,
					origin: [860, 800],
				},
				...legs('beach-amphipod', t, 1.2),
				'rice-grain': {opacity: p(t, 23.9, 24.1), transform: `translateY(${mix(-520, 0, fall) - bounce}px) rotate(${mix(-40, 0, fall)}deg)`, origin: [1006, 805]},
				'label-beach': rise(t, 24.4),
				'#label-beach text:nth-of-type(1)': HIDE,
				'label-zoom': HIDE, // «увеличено ×3» — камера увеличивает сильнее
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 03 — Хадальный гигантизм (30–48) ───────────────────────
export const Scene03: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	// Честный масштаб: 1 см = 36 px; рачок 1,5 см → Alicella 28 см (в 18,67 раза длиннее).
	const grow = p(t, 36, 37.5, ease.outBack(1.4));
	const palm = p(t, 41, 42.2, ease.outCubic);
	return (
		<SvgScene
			dir={`${DIR}/scene-03_hadal-gigantism`}
			layers={['00_studio', '05_key-light', '20_lineup', '30_palm', '40_ruler', '90_labels', '95_grain']}
			camera={(tt) => {
				const z = tz(tt);
				return {scale: mix(1.12, 1.0, ease.inOutSine(p(z, 30, 37))) + 0.04 * ease.inOutSine(p(z, 38, 48)), origin: [900, 760]};
			}}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => ({
				'key-light': {opacity: 0.85 + 0.15 * Math.sin(t * 0.9)},
				small: {transform: `translateY(${wave(t, 0.9, 1.5)}px)`},
				...legs('small', t, 2),
				giant: {
					transform: `scale(${mix(1 / 18.67, 1, grow)}) translateX(${wave(t, 4, 4)}px)`,
					origin: [1400, 900],
					opacity: p(t, 35.8, 36.1),
				},
				...legs('giant', t, 0.6, 1),
				palm: {transform: `translateY(${mix(520, 0, palm) + wave(t, 5, 3)}px)`, opacity: p(t, 41, 41.4)},
				ruler: {opacity: p(t, 30.2, 31)},
				'label-small': rise(t, 31),
				'label-giant': rise(t, 37.4),
				'#label-giant text:nth-of-type(1)': {text: 'Alicella ≈ 28 см'},
				'#label-giant text:nth-of-type(2)': HIDE,
				'label-palm': rise(t, 41.6),
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 04 — Холод и кислород (48–67) ──────────────────────────
export const Scene04: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	// Столбик термометра опускается до ≈ 1–2 °C на «ледяная вода».
	const cool = p(t, 50, 52, ease.inOutCubic);
	const out: Record<string, ElStyle> = {
		beam: {opacity: beamFlicker(t)},
		// Медленный ход по дну: «ледяная вода замедляет обмен веществ».
		amphipod: {transform: `translate(${mix(120, -120, p(t, 48, 67))}px, ${wave(t, 3, 2)}px)`, origin: [900, 760]},
		...legs('amphipod', t * 0.45, 1),
		thermometer: {opacity: p(t, 49.6, 50.2), transform: `translateY(${mix(30, 0, p(t, 49.6, 50.4, ease.outCubic))}px)`},
		'#thermometer > rect:nth-of-type(2)': {transform: `scaleY(${mix(3.6, 1, cool)})`, origin: [1590, 700]},
		'#thermometer > circle': {filter: `brightness(${1 + 0.3 * Math.sin(t * 2)})`},
		oxygen: {opacity: p(t, 56.6, 57.4), transform: `translateY(${-40 * p(t, 57, 67, ease.outSine)}px)`},
		'label-cold': HIDE,
		'label-o2': rise(t, 57.3),
		'#label-o2 text:nth-of-type(1)': {text: 'O₂'},
		'#label-o2 text:nth-of-type(2)': HIDE,
		'marine-snow': snow(t),
		'film-grain': grain(t),
	};
	for (let i = 1; i <= 5; i++) {
		out[`#oxygen > g:nth-of-type(${i}) > circle`] = {transform: `translate(${wave(t, 3 + i * 0.4, 8, i)}px, ${-25 * p(t, 57 + 0.2 * i, 67) + wave(t, 2.6 + i * 0.3, 6, i * 2)}px)`};
	}
	return (
		<SvgScene
			dir={`${DIR}/scene-04_cold-and-oxygen`}
			layers={['00_water', '05_beam', '10_seafloor', '30_amphipod', '40_info', '70_snow', '90_labels', '95_grain']}
			camera={(tt) => {
				const z = tz(tt);
				return {scale: mix(1.0, 1.1, ease.inOutSine(p(z, 48, 67))), origin: [960, 640]};
			}}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => out}
		/>
	);
};

// ─── Сцена 05 — Броня и падальщики (67–95) ────────────────────────
export const Scene05: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const out: Record<string, ElStyle> = {
		beam: {opacity: beamFlicker(t)},
		amphipod: {transform: `translate(${wave(t, 6, 10)}px, ${wave(t, 4.2, 4, 0.3)}px) rotate(${wave(t, 7, 0.8)}deg)`, origin: [1000, 640]},
		...legs('amphipod', t * 0.6, 0.7),
		// Глаз: тусклый, едва мерцает — «глаза есть, но слабые».
		'#amphipod > g > g > ellipse:nth-of-type(9)': {opacity: 0.45 + 0.2 * p(t, 69, 70) * (0.5 + 0.5 * Math.sin(t * 2.2))},
		'label-eyes': HIDE,
		'label-armor': rise(t, 77.4),
		'#label-armor text:nth-of-type(1)': {text: 'хитин'},
		'label-job': HIDE,
		'marine-snow': snow(t),
		'film-grain': grain(t),
	};
	// «…хитиновый панцирь»: блик пробегает по сегментам (от головы к хвосту, 1 с), затем ещё раз.
	for (let k = 10; k <= 26; k++) {
		const a = 77 + (k - 10) * 0.06;
		const g = Math.max(0, 1 - Math.abs(t - a - 0.2) / 0.35) + Math.max(0, 1 - Math.abs(t - a - 3.2) / 0.35) * 0.7;
		out[`#amphipod > g > g > path:nth-of-type(${k})`] = {filter: `brightness(${1 + 0.7 * g})`};
	}
	return (
		<SvgScene
			dir={`${DIR}/scene-05_armored-scavenger`}
			layers={['00_water', '05_beam', '10_seafloor', '30_amphipod', '70_snow', '90_labels', '95_grain']}
			camera={(tt) => {
				const z = tz(tt);
				// Наезд на голову на «глаза», отъезд к броне, медленный дрейф к концу.
				const head = ease.inOutCubic(p(z, 67, 70.5)) * (1 - ease.inOutCubic(p(z, 75.5, 78)));
				// Пока камера у головы — медленно скользит от глаза к усикам; после — наезд вдоль панциря к хвосту.
				const hold = ease.inOutSine(p(z, 70, 76));
				const body = ease.inOutSine(p(z, 78, 88));
				return {
					scale: 1.02 + head * (0.3 + 0.12 * hold) + 0.2 * body,
					origin: [mix(mix(1000, 1320, body), mix(600, 440, hold), head), mix(mix(620, 560, body), mix(720, 800, hold), head)],
				};
			}}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => out}
		/>
	);
};

// ─── Сцена 06 — Ни света, ни растений (95–105) ────────────────────
export const Scene06: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const dark = p(t, 96.6, 99, ease.inOutCubic);
	return (
		<SvgScene
			dir={`${DIR}/scene-06_no-sunlight`}
			layers={['00_water', '05_light-rays', '10_kelp', '20_darkness', '90_labels', '95_grain']}
			camera={(tt) => {
				const z = tz(tt);
				return {scale: mix(1.0, 1.06, ease.inOutSine(p(z, 95, 105))), origin: [960, 200]};
			}}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => ({
				'light-rays': {opacity: mix(1, 0.55, dark) * (0.85 + 0.15 * Math.sin(t * 1.3)), transform: `translateX(${wave(t, 8, 12)}px)`},
				kelp: {opacity: mix(1, 0.3, p(t, 99, 101)), transform: `skewX(${wave(t, 3.5, 3)}deg)`, origin: [960, 300]},
				darkness: {transform: `translateY(${mix(-700, 0, dark)}px)`, opacity: mix(0.5, 1, dark)},
				lines: {opacity: p(t, 97.4, 98)},
				'#lines > line': {draw: p(t, 97.4, 98.6, ease.inOutSine)},
				'label-bottom': rise(t, 99.3),
				'#label-bottom text:nth-of-type(1)': {text: 'дно Тонги ≈ 10,8 км'},
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 07 — Морской снег (105–135) ────────────────────────────
export const Scene07: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	// План под музыку (128–135): на дно опускается огромная тень → глава 13 (падение кита).
	const shade = ease.inOutSine(p(t, 128.5, 135));
	const out: Record<string, ElStyle> = {
		'light-rays': {opacity: 0.8 + 0.2 * Math.sin(t * 0.8) - 0.5 * shade},
		'snow-flakes': {transform: `translate(${wave(t, 7, 14)}px, ${mix(-120, 200, p(t, 105, 125)) + 10 * Math.max(0, t - 125)}px)`},
		'marine-snow': snow(t, 14),
		'label-snow': rise(t, 109),
		'#label-snow text:nth-of-type(2)': HIDE,
		'label-weeks': rise(t, 123),
		'#label-weeks text:nth-of-type(1)': {text: 'недели и месяцы'},
		'film-grain': grain(t),
	};
	// Бокоплавы на дне ждут «снег» и тянутся к нему.
	(['amphipod-1', 'amphipod-2'] as const).forEach((id, i) => {
		out[id] = {transform: `translate(${(i ? -1 : 1) * 30 * p(t, 105, 128, ease.inOutSine) + wave(t, 1.3 + i * 0.4, 3, i)}px, ${wave(t, 0.9, 2, i)}px)`, origin: [i ? 1250 : 700, 900]};
		Object.assign(out, legs(id, t * 0.7, 1, i));
	});
	return (
		<SvgScene
			dir={`${DIR}/scene-07_marine-snow`}
			layers={['00_water', '05_light-rays', '10_seafloor', '30_flakes', '40_amphipods', '70_snow', '90_labels', '95_grain']}
			camera={(tt) => {
				const z = tz(tt);
				return {scale: mix(1.0, 1.1, ease.inOutSine(p(z, 105, 135))), origin: [960, 860]};
			}}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => out}
		>
			{/* Огромная тень сверху (силуэт падающего кита — анонс главы 13). */}
			<svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
				<ellipse cx={960} cy={mix(-500, 260, shade)} rx={1300} ry={420} fill="#000" opacity={0.7 * shade} style={{filter: 'blur(60px)'}} />
			</svg>
		</SvgScene>
	);
};

