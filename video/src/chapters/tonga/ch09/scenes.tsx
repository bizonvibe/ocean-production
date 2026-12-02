import {AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {SvgScene, type ElStyle} from '../../../svg/SvgScene';
import {CreditTag} from '../../../templates/Footage';
import {ease, mix, p, wave, type TimeMap} from '../../../svg/motion';
import {BASE, DIR} from './paths';

/**
 * Глава 9 «Великая пауза — 50 лет во тьме» («Тайны Тонга») — 7 сцен по ТЗ ocean-animations
 * (projects/tonga-trench/09_velikaya-pauza/README.md). Времена в коде — секунды ТЗ (0–135).
 * Скрыты подписи, которые дословно повторяют диктора («одна из главных ошибок океанологии», «гонка окончена /
 * интерес пропал», «космос — отличная картинка», «ил на дне — нет рейтингов», «желоба — изолированные колодцы…»),
 * и преувеличенная после проверки фактов «все деньги — в NASA» (в тексте — «главные деньги и внимание»).
 * У «50 лет» скрыта вторая строка («в ангаре после одного полёта» — повтор диктора); счётчик 0→52 года через `text`
 * (по исправленному тексту: люди не опускались в Бездну Челленджера 52 года, 1960–2012).
 * Подпись «абиссальная равнина — общий «дом»» укорочена до «абиссальная равнина».
 * Рамка «Архив. Дж. Кеннеди, 1962» заполнена настоящей хроникой речи в Университете Райса (NASA / JFK Library).
 */
type P = {tz: TimeMap};

const useT = (tz: TimeMap) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	return tz(f / fps);
};
const fade = (t: number, t0: number, t1: number): ElStyle => ({opacity: p(t, t0, t1, ease.outCubic)});
const rise = (t: number, t0: number): ElStyle => ({opacity: p(t, t0, t0 + 0.5), transform: `translateY(${mix(10, 0, p(t, t0, t0 + 0.5, ease.outCubic))}px)`});
const grain = (t: number): ElStyle => ({transform: `translate(${Math.round(wave(t, 0.13, 3))}px, ${Math.round(wave(t, 0.17, 3, 0.3))}px)`});
const HIDE: ElStyle = {opacity: 0};

/** Подпись источника внутри анимации: с запасом от края, чтобы «живая камера» не вытолкнула её из кадра. */
const InsetCredit: React.FC<{text: string}> = ({text}) => (
	<div style={{position: 'absolute', inset: '0 70px 70px 0'}}>
		<CreditTag text={text} />
	</div>
);

// ─── Сцена 01 — Главная ошибка (0–17) ──────────────────────────────
const TONGA1: [number, number] = [1095, 781];
export const Scene01: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const circ = p(t, 8, 8.8, ease.inOutCubic);
	return (
		<SvgScene
			dir={`${DIR}/scene-01_the-mistake`}
			layers={['00_desk', '10_map', '20_ink', '80_vignette', '90_labels', '95_grain']}
			camera={(tt) => {
				const s = tz(tt);
				// Сначала общий план карты, после «ошибки» — медленный наезд на едва заметную точку Тонги.
				return {scale: mix(1.0, 1.06, ease.inOutSine(p(s, 0, 9))) * mix(1, 1.25, ease.inOutSine(p(s, 9, 17))), origin: [mix(820, TONGA1[0], p(s, 6, 17)), mix(560, TONGA1[1], p(s, 6, 17))], rotate: wave(s, 0.09, 0.05)};
			}}
			cameraExclude={['80_vignette', '90_labels', '95_grain']}
			animate={() => ({
				'old-map': {transform: `rotate(${mix(-1.2, 0, p(t, 0, 17, ease.outCubic))}deg)`, origin: [960, 540]},
				'circle-mariana': {draw: circ, opacity: p(t, 7.9, 8.1)},
				'circle-mariana text': {opacity: p(t, 8.7, 9.1), transform: `scale(${mix(1.4, 1, p(t, 8.7, 9.1, ease.outBack(1.6)))})`, origin: [704, 370]},
				'tonga-dot': {opacity: t < 12 ? 0.55 : 0.55 + 0.45 * Math.abs(Math.sin((t - 12) * 1.8)), transform: `scale(${t < 12 ? 1 : 1 + 0.4 * Math.abs(Math.sin((t - 12) * 1.8))})`, origin: TONGA1},
				'label-mistake': HIDE,
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 02 — Гонка окончена (17–31) ─────────────────────────────
export const Scene02: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const up = p(t, 17, 19.2, ease.outCubic);
	const dusk = p(t, 24, 31, ease.inOutSine);
	return (
		<SvgScene
			dir={`${DIR}/scene-02_race-over`}
			layers={['00_sky', '10_ship', '20_trieste', '30_waves', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.12, 1.0, ease.inOutSine(p(tz(tt), 17, 31))), origin: [900, 600]})}
			cameraExclude={['90_labels', '95_grain']}
			layerStyle={() => ({
				'00_sky': {filter: `brightness(${1 - 0.45 * dusk}) saturate(${1 + 0.3 * dusk})`},
				'10_ship': {filter: `brightness(${1 - 0.4 * dusk})`},
				'20_trieste': {filter: `brightness(${1 - 0.35 * dusk})`},
				'30_waves': {filter: `brightness(${1 - 0.4 * dusk})`},
			})}
			animate={() => ({
				'trieste-surfaced': {transform: `translateY(${mix(80, 0, up) + wave(t, 4.2, 5)}px) rotate(${wave(t, 5.3, 1.2)}deg)`, origin: [890, 620]},
				'ship-leaving': {transform: `translate(${mix(0, 300, p(t, 22, 31, ease.inOutSine))}px, ${wave(t, 3.7, 2)}px) scale(${mix(1, 0.8, p(t, 22, 31))})`, origin: [1660, 640]},
				waves: {transform: `translateX(${wave(t, 6, 18)}px) translateY(${wave(t, 3.1, 3)}px)`},
				'label-over': HIDE,
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 03 — Самолёт в ангаре на 50 лет (31–52) ─────────────────
export const Scene03: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const years = p(t, 32.5, 34, ease.outCubic);
	const n = Math.round(52 * years);
	const unit = n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? 'года' : n % 10 === 1 && n % 100 !== 11 ? 'год' : 'лет';
	const close = p(t, 41, 43, ease.inOutCubic);
	return (
		<SvgScene
			dir={`${DIR}/scene-03_plane-in-hangar`}
			layers={['00_hangar', '10_beam', '20_plane', '30_cobweb', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.0, 1.1, ease.inOutSine(p(tz(tt), 31, 52))), origin: [960, 640]})}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => ({
				'light-beam': {opacity: (0.55 + 0.45 * p(t, 31, 33.5)) * (0.92 + 0.08 * Math.sin(t * 2.3))},
				dust: {opacity: mix(0.6, 1, p(t, 44, 46.5)), transform: `translate(${wave(t, 9, 25)}px, ${-40 * p(t, 31, 52)}px)`},
				plane: {opacity: p(t, 34.6, 36, ease.outCubic), filter: `brightness(${mix(0.4, 1, p(t, 34.6, 36))})`},
				'dust-sheet': {opacity: p(t, 44.5, 46.5, ease.inOutSine), transform: `translateY(${mix(-25, 0, p(t, 44.5, 46.5, ease.outCubic))}px)`},
				'label-years': {...fade(t, 32.5, 32.8), text: `${n} ${unit}`},
				'#label-years text:nth-of-type(2)': HIDE,
				'film-grain': grain(t),
			})}
		>
			{/* «В ангар» — ворота закрываются: края кадра темнеют. */}
			<AbsoluteFill style={{background: `radial-gradient(ellipse ${mix(140, 70, close)}% ${mix(140, 80, close)}% at 50% 55%, transparent 55%, rgba(0,0,0,${0.85 * close}) 100%)`}} />
		</SvgScene>
	);
};

// ─── Сцена 04 — Луна (52–68) ───────────────────────────────────────
const KENNEDY = 'кеннеди-речь-в-университете-райса.mp4';
export const Scene04: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const moonIn = p(t, 56.5, 58.5, ease.outCubic);
	const inA = p(t, 53.5, 54.3, ease.outCubic);
	return (
		<AbsoluteFill>
		<SvgScene
			dir={`${DIR}/scene-04_moon-program`}
			layers={['00_space', '10_moon', '20_archive', '30_money', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.0, 1.06, ease.inOutSine(p(tz(tt), 52, 68))), origin: [800, 540]})}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => ({
				space: {transform: `translateX(${-20 * p(t, 52, 68)}px)`},
				moon: {opacity: moonIn, transform: `translateX(${mix(300, 0, moonIn)}px) rotate(${2 * p(t, 52, 68)}deg)`, origin: [1320, 520]},
				'archive-kennedy': {opacity: inA, transform: `translateY(${mix(30, 0, inA)}px)`},
				// Пачки денег скрыты: «все чеки ушли в NASA» — преувеличение, в тексте «главные деньги и внимание» (следующий план).
				'money-nasa': HIDE,
				'label-nasa': HIDE,
				'film-grain': grain(t),
			})}
		>
			{/* Настоящая хроника речи Кеннеди в Университете Райса (12.09.1962) внутри архивной рамки. */}
			<div style={{position: 'absolute', left: 124, top: 264, width: 632, height: 392, overflow: 'hidden', opacity: inA, transform: `translateY(${mix(30, 0, inA)}px)`}}>
				<OffthreadVideo src={staticFile(`${BASE}/stock/${KENNEDY}`)} startFrom={70 * 30} muted style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'sepia(0.25) contrast(1.05)'}} />
			</div>
		</SvgScene>
		<InsetCredit text="Archive: NASA / JFK Presidential Library (Rice University, 1962)" />
		</AbsoluteFill>
	);
};

// ─── Сцена 05 — Картинка против ила (68–84) ────────────────────────
export const Scene05: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const tvOn = (t0: number): ElStyle => {
		// Выключенный телевизор — тёмный; включение — вспышка экрана и выход на обычную яркость.
		const flash = Math.max(0, 1 - Math.abs(t - t0 - 0.15) / 0.35);
		return {filter: `brightness(${t < t0 ? 0.3 : mix(0.3, 1, p(t, t0, t0 + 0.5, ease.outCubic)) + 1.5 * flash})`};
	};
	const bars = p(t, 79.5, 81.5, ease.outCubic);
	return (
		<SvgScene
			dir={`${DIR}/scene-05_tv-ratings`}
			layers={['00_studio', '05_key-light', '20_tvs', '30_rating', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.0, 1.07, ease.inOutSine(p(tz(tt), 68, 84))), origin: [960, 560]})}
			cameraExclude={['95_grain']}
			animate={() => ({
				'key-light': {opacity: 0.85 + 0.15 * Math.sin(t * 1.7)},
				'tv-space': {...tvOn(70.5), origin: [480, 510]},
				'tv-rocket': {opacity: p(t, 70.6, 70.9), transform: `translateY(${-220 * p(t, 74.3, 79.5, ease.inCubic)}px)`, origin: [480, 400]},
				'tv-exhaust': {opacity: p(t, 70.8, 71.5), transform: `scale(${1 + 0.15 * p(t, 74.3, 79.5)}) translateY(${-30 * p(t, 74.3, 79.5)}px)`, origin: [520, 660]},
				'tv-silt': {...tvOn(75.5), origin: [1440, 510]},
				'#tv-silt #tv-silt': {opacity: p(t, 75.6, 76.2), transform: `translate(${wave(t, 7, 18)}px, ${wave(t, 5, 8)}px) scale(${1 + 0.05 * Math.sin(t / 1.6)})`, origin: [1440, 640]},
				'#rating-bars > rect:nth-of-type(1)': {transform: `scaleX(${mix(0.02, 1, bars)})`, origin: [380, 820]},
				'#rating-bars > rect:nth-of-type(2)': {transform: `scaleX(${mix(0.05, 1, p(t, 80.4, 81.6, ease.outCubic))})`, origin: [1340, 820]},
				'rating-bars': {opacity: p(t, 79.3, 79.6)},
				'label-space': HIDE,
				'label-silt': HIDE,
				'label-rating': rise(t, 79.6),
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 06 — «Все желоба одинаковы» (84–111) ────────────────────
export const Scene06: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const copy = (t0: number, dx: number): ElStyle => {
		const k = p(t, t0, t0 + 1.2, ease.outCubic);
		return {opacity: p(t, t0, t0 + 0.3) * (0.7 + 0.3 * k), transform: `translateX(${mix(-dx, 0, k)}px)`};
	};
	// Штампы «как Марианская» бьют на «все остальные» и гаснут на «не единая ванна» — ошибку опровергают.
	const stamp = (t0: number): ElStyle => ({
		opacity: p(t, t0, t0 + 0.08) * (1 - p(t, 106, 107.2)),
		transform: `scale(${mix(1.5, 1, p(t, t0, t0 + 0.35, ease.outBack(2)))})`,
		origin: [960, 560],
	});
	return (
		<SvgScene
			dir={`${DIR}/scene-06_all-the-same`}
			layers={['00_water', '05_light-rays', '20_copies', '30_stamps', '90_labels', '95_grain']}
			camera={(tt) => {
				const s = tz(tt);
				// Пока виден один желоб — камера держит его крупно, на «все остальные» отъезжает на три копии.
				const wide = p(s, 100.3, 101.8, ease.inOutCubic);
				return {scale: mix(1.4, 1.0, wide) * (1 + 0.03 * p(s, 88, 100)) * (1 + 0.04 * p(s, 102, 108)), focus: [mix(700, 960, wide), mix(600, 540, wide)]};
			}}
			cameraExclude={['95_grain']}
			animate={() => ({
				'light-rays': {mixBlendMode: 'screen', opacity: 0.7 + 0.3 * Math.sin(t / 1.3), transform: `translateX(${wave(t, 8, 20)}px)`},
				'trench-0': {opacity: 1},
				'trench-1': copy(101.6, 630),
				'trench-2': copy(102.2, 1260),
				dividers: {opacity: p(t, 102.4, 103.2)},
				'stamp-1': stamp(103.2),
				'stamp-2': stamp(103.8),
				'label-0': rise(t, 93.5),
				'label-1': rise(t, 102.1),
				'label-2': rise(t, 102.7),
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 07 — Изолированные колодцы (111–135) ────────────────────
export const Scene07: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const well = (t0: number): ElStyle => ({opacity: p(t, t0, t0 + 0.8, ease.outCubic) * (0.85 + 0.15 * Math.sin((t - t0) * 2))});
	return (
		<SvgScene
			dir={`${DIR}/scene-07_isolated-wells`}
			layers={['00_water', '05_light-rays', '20_floor', '30_plain-glow', '90_labels', '95_grain']}
			camera={(tt) => {
				const s = tz(tt);
				return {scale: mix(1.0, 1.05, ease.inOutSine(p(s, 111, 127))) * mix(1, 1.7, ease.inOutSine(p(s, 127, 135))), origin: [960, mix(700, 900, p(s, 127, 135))]};
			}}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => ({
				'light-rays': {mixBlendMode: 'screen', opacity: 0.7 + 0.3 * Math.sin(t / 1.3), transform: `translateX(${wave(t, 8, 20)}px)`},
				'abyssal-plain': {opacity: p(t, 113.5, 115, ease.outCubic) * (1 - 0.5 * p(t, 119, 121))},
				'well-0': well(119),
				'well-1': well(120.2),
				'well-2': well(121.4),
				'label-plain': {...rise(t, 114.2), opacity: p(t, 114.2, 114.7) * (1 - p(t, 126, 127)), text: 'абиссальная равнина'},
				'label-wells': HIDE,
				'film-grain': grain(t),
			})}
		/>
	);
};
