import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {SvgScene, type ElStyle} from '../../../svg/SvgScene';
import {ease, mix, p, wave, type TimeMap} from '../../../svg/motion';
import {DIR} from './paths';

/**
 * Глава 17 «Геологическая зона войны» («Тайны Тонга») — 8 сцен по ТЗ ocean-animations
 * (projects/tonga-trench/17_geologicheskaya-voyna/README.md). Времена в коде — секунды ТЗ (0–135).
 * Текст диктора исправлен по фактам: Весково увидел на дне Бездны Горизонт ровную песчаную равнину, затем
 * валуны под толстым слоем ила (не «рваные скалы и свежие обвалы»); скорость потока — не «90 км/ч», а
 * Гранд-Бэнкс 1929 (до ≈ 68 км/ч) и Хунга-Тонга 2022 (122 км/ч). Поэтому:
 *  - сцена 01: сначала только левая половина (Марианская), правая (Тонга) раскрывается на «Тонга»;
 *  - сцена 03 (скалы) идёт под «самым жутким и враждебным местом»; подпись «рваные скалы · свежие обвалы» скрыта;
 *  - спидометр сцены 06: стрелка 0 → 68 → 122, число в центре — счётчик (в SVG стояло «90»).
 * Подписи, дублирующие фразы диктора («плоская пустыня из мягкого ила», «зона геологической войны»,
 * «…умерли бы от скуки», «погребло бы заживо», «турбидитный поток», «кабели… как сухие ветки»,
 * «самый опасный разлом на планете»), скрыты. Оставлены «Марианская» / «Тонга» и «z z z».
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
const beam = (t: number, dx = 0): ElStyle => ({opacity: 0.85 + 0.15 * Math.sin(t * 0.9), transform: `translateX(${dx}px) rotate(${wave(t, 11, 1.2)}deg)`, origin: [200, 0], mixBlendMode: 'screen'});
/** Затухающая тряска: старт t0, длительность dur, амплитуда amp (px). */
const shake = (t: number, t0: number, dur: number, amp: number, phase = 0) =>
	t < t0 || t > t0 + dur ? 0 : wave(t, 0.09, amp * (1 - p(t, t0, t0 + dur)), phase);

// ─── Сцена 01 — Два разных мира (0–12) ─────────────────────────────
// Фазы: 0 — левая половина «Марианская» (ил); 5 ⚓ «Тонга» — разделитель вырастает, проявляются скалы справа.
export const Scene01: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const r = p(t, 5, 6.4, ease.outCubic);
	return (
		<SvgScene
			dir={`${DIR}/scene-01_two-worlds`}
			layers={['00_water', '05_beams', '10_silt', '10_rocks', '15_clips', '60_divider', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.03, 1.1, ease.inOutSine(p(tz(tt), 0, 12))), origin: [960, 620]})}
			cameraExclude={['90_labels', '95_grain']}
			layerStyle={() => ({
				'10_rocks': {opacity: r, transform: `translateY(${mix(40, 0, r)}px)`},
				'10_silt': {transform: `translateX(${-14 * p(t, 0, 12)}px)`},
			})}
			animate={() => ({
				beams: {opacity: 0.85 + 0.15 * Math.sin(t * 0.8), transform: `translateX(${wave(t, 10, 12)}px)`, mixBlendMode: 'screen'},
				divider: {transform: `scaleY(${r})`, origin: [960, 540], opacity: r},
				'label-mariana': {opacity: p(t, 0.3, 1.2, ease.outCubic), transform: `translateY(${mix(12, 0, p(t, 0.3, 1.2, ease.outCubic))}px)`},
				'label-tonga': {opacity: r, transform: `translateY(${mix(12, 0, r)}px)`},
				'fresh-debris': {transform: `translateY(${wave(t, 7, 2)}px)`},
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 02 — Пустыня из ила (12–26) ─────────────────────────────
export const Scene02: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const k = ease.inOutSine(p(t, 12, 26));
	return (
		<SvgScene
			dir={`${DIR}/scene-02_silt-desert`}
			layers={['00_water', '05_beam', '10_seafloor', '10_silt', '70_snow', '90_labels', '95_grain']}
			camera={(tt) => {
				const kk = ease.inOutSine(p(tz(tt), 12, 26));
				return {scale: mix(1.12, 1.3, kk), focus: [mix(860, 1060, kk), mix(560, 650, kk)]};
			}}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => ({
				// Луч прожектора широко проходит по равнине слева направо — кадр не застывает.
				beam: {...beam(t, mix(-760, 560, k)), opacity: mix(0.55, 1, Math.sin(Math.PI * p(t, 12, 26)))},
				seafloor: {transform: `translateX(${-100 * k}px)`},
				'silt-plain': {transform: `translateX(${-100 * k}px)`},
				'marine-snow': snow(t, 12, 26, -90),
				'label-desert': hide,
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 03 — Зона войны (26–51) ─────────────────────────────────
// 30 ⚓ лёгкая тряска 3 px; 36 ⚓ луч скользит по скалам слева направо; 44 ⚓ клубится пыль обвала.
export const Scene03: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const slide = ease.inOutSine(p(t, 36, 46));
	const dust = p(t, 44, 48, ease.outCubic);
	return (
		<SvgScene
			dir={`${DIR}/scene-03_war-zone`}
			layers={['00_water', '05_beam', '10_seafloor', '10_rocks', '30_dust', '70_snow', '90_labels', '95_grain']}
			camera={(tt) => {
				const z = tz(tt);
				return {scale: mix(1.12, 1.02, ease.inOutSine(p(z, 26, 51))), focus: [mix(820, 1060, p(z, 26, 51)) + shake(z, 30, 2.5, 3), 600 + shake(z, 30, 2.5, 3, 0.25)]};
			}}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => ({
				beam: beam(t, mix(-420, 420, slide)),
				'rockfall-dust': {opacity: mix(0.35, 1, dust) * (0.9 + 0.1 * Math.sin(t * 1.4)), transform: `scale(${mix(0.85, 1.15, dust) + 0.03 * p(t, 48, 51)}) translateY(${-14 * p(t, 44, 51)}px)`, origin: [1560, 640]},
				'fresh-debris': {transform: `translateY(${t > 44 ? 4 * p(t, 44, 45, ease.outBounce) : 0}px)`},
				'marine-snow': snow(t, 26, 51, -200),
				'label-war': hide,
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 04 — Умерли бы от скуки (51–72) ─────────────────────────
// 57 ⚓ «скафандре» — скафандр опускается на дно; 66 ⚓ «скуки» — медленно «оседает», всплывает «z z z».
export const Scene04: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const land = p(t, 55.4, 57, ease.outCubic);
	const sag = ease.inOutSine(p(t, 66, 71));
	const z = p(t, 66, 67, ease.outCubic);
	return (
		<SvgScene
			dir={`${DIR}/scene-04_bored`}
			layers={['00_water', '05_beam', '10_seafloor', '10_silt', '30_suit', '70_snow', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.0, 1.1, ease.inOutSine(p(tz(tt), 51, 72))), origin: [960, 640]})}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => ({
				beam: beam(t),
				hardsuit: {
					opacity: p(t, 55.2, 55.8),
					transform: `translateY(${mix(-560, 0, land) + wave(t, 5, t < 57 ? 0 : 1.5)}px) rotate(${6 * sag}deg)`,
					origin: [960, 790],
				},
				'silt-plain': {transform: `translateY(${t > 57 ? -3 * Math.exp(-(t - 57) * 2) : 0}px)`},
				'marine-snow': snow(t, 51, 72, -160),
				'label-bored': hide,
				'label-zzz': {opacity: z * (0.75 + 0.25 * Math.sin(t * 2)), transform: `translate(${wave(t, 3, 6)}px, ${mix(20, -30, p(t, 66, 72))}px)`},
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 05 — Погребло бы заживо (72–81) ─────────────────────────
// 75 ⚓ «заживо» — лавина накатывает справа налево (1,2 с), тряска 6 px, кадр темнеет.
export const Scene05: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const av = p(t, 75, 76.2, ease.outCubic);
	return (
		<SvgScene
			dir={`${DIR}/scene-05_buried`}
			layers={['00_water', '05_beam', '10_seafloor', '10_rocks', '30_suit', '40_avalanche', '70_snow', '90_labels', '95_grain']}
			camera={(tt) => {
				const z = tz(tt);
				return {scale: mix(1.02, 1.1, ease.inOutSine(p(z, 72, 81))), focus: [900 + shake(z, 75, 2.2, 6), 600 + shake(z, 75, 2.2, 6, 0.3)]};
			}}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => ({
				beam: beam(t),
				hardsuit: {transform: `translateY(${wave(t, 5, 1.5)}px) rotate(${t > 75.6 ? -4 * p(t, 75.6, 76.6, ease.outCubic) : 0}deg)`, origin: [880, 800]},
				avalanche: {opacity: p(t, 74.6, 75), transform: `translateX(${mix(900, 0, av) - 40 * p(t, 76.2, 81)}px) scale(${1 + 0.06 * p(t, 76.2, 81)})`, origin: [1400, 700]},
				'marine-snow': snow(t, 72, 81, -120),
				'label-buried': hide,
				'film-grain': grain(t),
			})}
		>
			<AbsoluteFill style={{backgroundColor: '#000', opacity: 0.45 * p(t, 75.5, 77.5, ease.outCubic)}} />
		</SvgScene>
	);
};

// ─── Сцена 06 — Турбидитный поток (81–109) ─────────────────────────
// 84 ⚓ «землетрясения» — тряска; 90 ⚓ «турбидитные потоки» — поток срывается и мчится вниз по склону;
// 99–101.5 ⚓ «шестидесяти восьми» — стрелка 0 → 68; 105–106.5 ⚓ «ста двадцати двух» — стрелка 68 → 122.
/** Угол стрелки: шкала 0…150 км/ч от 150° до 390° (по часовой); в SVG стрелка нарисована под −30°. */
const needle = (v: number) => 150 + 1.6 * v - 330;
export const Scene06: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const go = p(t, 89, 97, ease.inOutSine);
	const v = t < 101.6 ? 68 * p(t, 99.2, 101.6, ease.outCubic) : mix(68, 122, p(t, 105, 106.8, ease.outCubic));
	const sp = p(t, 98.4, 99.2, ease.outCubic);
	return (
		<SvgScene
			dir={`${DIR}/scene-06_turbidity-current`}
			layers={['00_water', '05_light-rays', '10_slope', '20_flow', '30_speed', '90_labels', '95_grain']}
			camera={(tt) => {
				const z = tz(tt);
				return {scale: mix(1.08, 1.0, ease.inOutSine(p(z, 81, 109))), focus: [960 + shake(z, 84, 3, 6), 560 + shake(z, 84, 3, 5, 0.3)]};
			}}
			cameraExclude={['30_speed', '90_labels', '95_grain']}
			animate={() => ({
				'light-rays': {opacity: 0.8 + 0.2 * Math.sin(t * 0.8), transform: `translateX(${wave(t, 10, 14)}px)`},
				'turbidity-flow': {
					opacity: mix(0.55, 1, p(t, 88, 91)),
					transform: `translate(${mix(-980, 0, go) + 120 * p(t, 97, 109)}px, ${mix(-490, 0, go) + 60 * p(t, 97, 109) + wave(t, 2.3, 5)}px) scale(${mix(0.55, 1, go) + 0.05 * p(t, 97, 109)})`,
					origin: [1100, 650],
				},
				speed: {opacity: sp, transform: `scale(${mix(0.85, 1, sp)})`, origin: [1660, 300]},
				'speed-needle': {opacity: sp, transform: `rotate(${needle(v) + (v > 1 ? wave(t, 0.4, 0.6) : 0)}deg)`, origin: [1660, 300]},
				'#speed text:nth-of-type(7)': {text: String(Math.round(v))},
				'label-flow': hide,
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 07 — Кабели как сухие ветки (109–120) ───────────────────
// 111 ⚓ «оборвал» — поток накрывает кабель, кабель рвётся, вспышка искр.
const Cable: React.FC<P & {close?: boolean}> = ({tz, close}) => {
	const t = useT(tz);
	const come = p(t, 109, 111, ease.inOutSine);
	const snapped = t >= 111;
	const spark = snapped ? Math.max(close ? 0.25 : 0, 1 - (t - 111) / (close ? 3 : 1.4)) * (0.6 + 0.4 * Math.abs(Math.sin(t * 23))) : 0;
	return (
		<SvgScene
			dir={`${DIR}/scene-07_cable-snap`}
			layers={['00_water', '10_seafloor', '20_cable', '70_snow', '90_labels', '95_grain']}
			camera={(tt) => {
				const z = tz(tt);
				const k = ease.inOutSine(p(z, 109, 120));
				// Второй план («рвут… как сухие ветки») — крупно место обрыва, камера ведёт вправо.
				return close
					? {scale: mix(1.55, 1.7, k), focus: [mix(900, 1010, k) + shake(z, 111, 1.6, 9), 860 + shake(z, 111, 1.6, 6, 0.3)]}
					: {scale: mix(1.0, 1.12, k), focus: [960 + shake(z, 111, 1.6, 7), mix(620, 760, k) + shake(z, 111, 1.6, 5, 0.3)]};
			}}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => ({
				// Крупный план: поток проносится дальше и открывает место обрыва с искрами.
				'turbidity-flow': close
					? {transform: `translate(${mix(-1300, 0, come) + 1500 * p(t, 111, 113.5, ease.inSine)}px, ${wave(t, 2.1, 6)}px)`, opacity: 0.9 * (1 - p(t, 112.5, 113.8))}
					: {transform: `translate(${mix(-1300, 0, come) + 260 * p(t, 111, 120)}px, ${wave(t, 2.1, 6)}px)`, opacity: 0.9},
				'#steel-cable path:nth-of-type(3)': {opacity: spark},
				'#steel-cable path:nth-of-type(4)': {opacity: spark},
				'marine-snow': snow(t, 109, 120, -120),
				'label-cable': hide,
				'film-grain': grain(t),
			})}
		>
			{/* Целый кабель до обрыва: в SVG кабель нарисован уже порванным (разрыв x 900–1020). */}
			<svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0, opacity: snapped ? 0 : 1}}>
				<path d="M890,903 C940,902 980,902 1030,901" stroke="#151515" strokeWidth={18} fill="none" />
				<path d="M890,898 C940,897 980,897 1030,896" stroke="#7a8088" strokeWidth={5} fill="none" />
			</svg>
		</SvgScene>
	);
};
export const Scene07: React.FC<P> = ({tz}) => <Cable tz={tz} />;
export const Scene07Close: React.FC<P> = ({tz}) => <Cable tz={tz} close />;

// ─── Сцена 08 — Одно из самых беспокойных мест (120–135) ───────────
// 122 ⚓ свечение пульсирует; 128–135 план под музыку: медленный наезд в разлом.
export const Scene08: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const k = ease.inOutSine(p(t, 120, 135));
	return (
		<SvgScene
			dir={`${DIR}/scene-08_most-dangerous`}
			layers={['00_water', '10_walls', '20_glow', '70_snow', '80_vignette', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.0, 1.3, ease.inOutSine(p(tz(tt), 120, 135))), origin: [960, 900]})}
			cameraExclude={['80_vignette', '90_labels', '95_grain']}
			animate={() => ({
				'wall-left': {transform: `translateX(${-30 * k}px)`},
				'wall-right': {transform: `translateX(${30 * k}px)`},
				'depth-glow': {opacity: mix(0.5, 1, p(t, 121, 123)) * (0.8 + 0.2 * Math.sin(t * 2.4)), transform: `scale(${1 + 0.08 * Math.sin(t * 1.2)})`, origin: [960, 1000]},
				'marine-snow': snow(t, 120, 135, -180),
				'label-title': hide,
				'film-grain': grain(t),
			})}
		/>
	);
};
