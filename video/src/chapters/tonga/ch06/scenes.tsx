import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {SvgScene, type ElStyle} from '../../../svg/SvgScene';
import {ease, mix, p, rand, revealX, wave, type TimeMap} from '../../../svg/motion';
import {DIR} from './paths';

/**
 * Глава 6 «Апокалипсис Хунга-Тонга» («Тайны Тонга») — 10 сцен по ТЗ ocean-animations
 * (projects/tonga-trench/06_apokalipsis-hunga-tonga/README.md). Времена в коде — секунды ТЗ (0–135).
 * Скрыты подписи, которые дословно повторяют диктора («один из мощнейших взрывов…», «волна обошла Землю
 * несколько раз», «Почему этот ад…», «фреатомагматический взрыв…», «цунами», вторые строки-пояснения),
 * и неверные после проверки фактов: «на краю желоба Тонга» (вулкан — в островной дуге, не на краю желоба),
 * «климат планеты временно изменился» (влияние на климат небольшое и ещё изучается).
 */
type P = {tz: TimeMap};

const useT = (tz: TimeMap) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	return tz(f / fps);
};
const fade = (t: number, t0: number, t1: number): ElStyle => ({opacity: p(t, t0, t1, ease.outCubic)});
const rise = (t: number, t0: number): ElStyle => ({opacity: p(t, t0, t0 + 0.5), transform: `translateY(${mix(10, 0, p(t, t0, t0 + 0.5, ease.outCubic))}px)`});
const pop = (t: number, t0: number, origin: [number, number]): ElStyle => ({
	opacity: p(t, t0, t0 + 0.2),
	transform: `scale(${mix(0.6, 1, p(t, t0, t0 + 0.4, ease.outBack(1.6)))})`,
	origin,
});
/** Только первая строка двухстрочной подписи: нижняя доля рамки группы срезана. */
const firstLine = (s: ElStyle, cut: number): ElStyle => ({...s, clipPath: `inset(0 0 ${cut}% 0)`});
const pulse = (t: number, t0: number, origin: [number, number]): ElStyle => ({
	opacity: p(t, t0, t0 + 0.3),
	transform: `scale(${t > t0 ? 1 + 0.25 * Math.abs(Math.sin((t - t0) * 2.4)) : 1})`,
	origin,
});
const grain = (t: number): ElStyle => ({transform: `translate(${Math.round(wave(t, 0.13, 3))}px, ${Math.round(wave(t, 0.17, 3, 0.3))}px)`});
const HIDE: ElStyle = {opacity: 0};
const fmt = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

// ─── Сцена 01 — 15 января 2022 (0–12) ──────────────────────────────
const VOLCANO: [number, number] = [935, 725];
export const Scene01: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const k = p(t, 0, 12);
	const boom = p(t, 9, 11, ease.outExpo);
	const shake = t > 9 && t < 11.5 ? wave(t, 0.07, 2 * (1 - p(t, 9, 11.5))) : 0;
	return (
		<SvgScene
			dir={`${DIR}/scene-01_satellite-view`}
			layers={['00_space', '10_earth', '20_clouds', '30_light', '40_ash', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.0, 1.1, ease.inOutSine(p(tz(tt), 0, 12))), origin: VOLCANO})}
			cameraExclude={['90_labels', '95_grain']}
			layerStyle={() => ({'40_ash': {transform: `translate(${shake}px, ${shake * 0.6}px)`}})}
			animate={() => ({
				clouds: {transform: `translateX(${-30 * k}px)`},
				sunlight: {opacity: 0.85 + 0.15 * Math.sin(t / 2)},
				'ash-umbrella': {opacity: p(t, 9, 9.15), transform: `scale(${mix(0.02, 1, boom) * (1 + 0.04 * p(t, 11, 12))})`, origin: VOLCANO},
				'shock-ring': {opacity: t < 9 ? 0 : 1 - p(t, 9.3, 11.8), transform: `scale(${mix(0.6, 1.6, p(t, 9, 11.8, ease.outCubic))})`, origin: VOLCANO},
				'label-date': rise(t, 0.1),
				'label-volcano': firstLine(rise(t, 10), 32),
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 02 — Магма встретила воду (12–28) ───────────────────────
export const Scene02: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const up = p(t, 12, 17, ease.inOutCubic);
	const burst = p(t, 23.5, 24.1, ease.outExpo);
	const flash = Math.max(0, 1 - Math.abs(t - 23.6) / 0.35);
	return (
		<SvgScene
			dir={`${DIR}/scene-02_phreatomagmatic`}
			layers={['00_sky', '10_cone', '20_magma', '30_water-in', '40_steam', '90_labels', '95_grain']}
			camera={(tt) => {
				const s = tz(tt);
				const hit = s > 23.5 && s < 25 ? wave(s, 0.06, 3 * (1 - p(s, 23.5, 25))) : 0;
				return {scale: mix(1.0, 1.08, ease.inOutSine(p(s, 12, 28))), focus: [960 + hit, 560 - 40 * p(s, 12, 28)]};
			}}
			cameraExclude={['90_labels', '95_grain']}
			layerStyle={() => ({'40_steam': {filter: flash > 0 ? `brightness(${1 + 1.5 * flash})` : undefined}})}
			animate={() => ({
				'magma-conduit': {clipPath: `inset(${(1 - up) * 100}% 0 0 0)`, mixBlendMode: 'screen', opacity: 0.9 + 0.1 * Math.sin(t * 3)},
				'water-inflow': {draw: p(t, 22, 23.4, ease.inOutCubic), opacity: p(t, 22, 22.2)},
				'steam-burst': {opacity: p(t, 23.5, 23.6), transform: `scale(${mix(0.2, 1, burst) * (1 + 0.06 * p(t, 24, 28))}) translateY(${-20 * p(t, 24, 28)}px)`, origin: [960, 440]},
				'label-magma': rise(t, 13.5),
				'label-water': rise(t, 22.4),
				'label-type': HIDE,
				'film-grain': grain(t),
			})}
		>
			<AbsoluteFill style={{backgroundColor: '#fff', opacity: 0.55 * flash}} />
		</SvgScene>
	);
};

// ─── Сцена 03 — Мощнейший катаклизм (28–38) ────────────────────────
const BASE3: [number, number] = [960, 1000];
export const Scene03: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const grow = p(t, 28, 32, ease.outCubic);
	return (
		<SvgScene
			dir={`${DIR}/scene-03_cataclysm`}
			layers={['00_sky', '05_sea', '20_eruption', '30_base-surge', '80_vignette', '90_labels', '95_grain']}
			camera={(tt) => {
				const s = tz(tt);
				return {scale: mix(1.12, 1.0, ease.inOutSine(p(s, 28, 38))), origin: [960, 900], rotate: wave(s, 0.11, 0.08)};
			}}
			cameraExclude={['80_vignette', '90_labels', '95_grain']}
			animate={() => ({
				eruption: {transform: `scaleX(${mix(0.5, 1, p(t, 29, 34, ease.outCubic)) * (1 + 0.03 * p(t, 34, 38))})`, origin: BASE3},
				'eruption-col': {transform: `scaleY(${mix(0.3, 1, grow) * (1 + 0.03 * p(t, 32, 38))})`, origin: BASE3},
				'base-surge': {transform: `scaleX(${mix(0.5, 1.3, p(t, 28, 38, ease.outCubic))})`, origin: BASE3, opacity: p(t, 28, 29)},
				'label-power': HIDE,
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 04 — 58 км, в мезосферу (38–50) ─────────────────────────
const BASE4: [number, number] = [820, 1000];
export const Scene04: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const h = p(t, 39, 41.2, ease.outCubic);
	return (
		<SvgScene
			dir={`${DIR}/scene-04_58km`}
			layers={['00_atmo', '20_eruption', '25_ground', '30_ruler', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.0, 1.05, ease.inOutSine(p(tz(tt), 38, 50))), origin: [960, 540]})}
			cameraExclude={['95_grain']}
			animate={() => ({
				eruption: {transform: `scaleY(${mix(0.05, 1, h) * (1 + 0.01 * Math.sin(t))}) scaleX(${mix(0.4, 1, h)})`, origin: BASE4},
				'altitude-ruler': {draw: p(t, 38, 39.5, ease.outCubic), opacity: 1},
				'everest-mark': fade(t, 38.5, 39.3),
				'plane-mark': {opacity: p(t, 39, 39.6), transform: `translateX(${mix(-40, 0, p(t, 39, 40.5, ease.outCubic))}px)`},
				'label-everest': fade(t, 38.8, 39.4),
				'label-plane': fade(t, 39.2, 39.8),
				'label-58': {...fade(t, 39.2, 39.6), text: t < 41.2 ? `${Math.round(58 * h)} км` : '58 км'},
				'karman-line': {draw: p(t, 47, 48.4, ease.inOutCubic), opacity: 1},
				'label-karman': rise(t, 47.6),
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 05 — 2 600 молний в минуту (50–67) ──────────────────────
export const Scene05: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const {fps} = useVideoConfig();
	const fr = Math.floor(t * fps);
	// Частота вспышек: редкие после «трения», строб после «грозы».
	const rate = t < 52 ? 0 : t < 58 ? 0.25 : 0.8;
	const on = rand(fr * 3.1) < rate;
	const a = rand(fr * 7.7) * 60;
	const b = rand(fr * 5.3) * 60;
	const count = p(t, 63, 64.2, ease.outCubic);
	return (
		<SvgScene
			dir={`${DIR}/scene-05_lightning-storm`}
			layers={['00_night', '20_eruption', '30_lightning', '40_sea', '90_labels', '95_grain']}
			camera={(tt) => {
				const s = tz(tt);
				return {scale: mix(1.0, 1.08, ease.inOutSine(p(s, 50, 67))), origin: [960, 420], rotate: wave(s, 0.09, 0.06)};
			}}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => ({
				eruption: {transform: `scale(${1 + 0.02 * Math.sin(t / 1.5)})`, origin: [960, 1000]},
				lightning: {mixBlendMode: 'screen', opacity: on ? 0.6 + 0.4 * rand(fr) : 0, clipPath: `inset(0 ${a / 2}% 0 ${b / 2}%)`},
				'flash-glow': {mixBlendMode: 'screen', opacity: on ? 0.3 + 0.6 * rand(fr * 1.9) : 0.05},
				'label-count': {...pop(t, 63, [1610, 170]), text: count < 1 ? fmt(2600 * count) : '2 600+'},
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 06 — Звук до Аляски (67–76) ─────────────────────────────
const TONGA6: [number, number] = [847, 894];
export const Scene06: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const ring = (t - 68) / 3;
	return (
		<SvgScene
			dir={`${DIR}/scene-06_alaska`}
			layers={['00_space', '10_earth', '20_clouds', '30_light', '40_waves', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.0, 1.08, ease.inOutSine(p(tz(tt), 67, 76))), origin: [930, 560]})}
			cameraExclude={['95_grain']}
			animate={() => ({
				clouds: {transform: `translateX(${-20 * p(t, 67, 76)}px)`},
				'sound-wave': {opacity: t < 68 ? 0 : 1 - 0.6 * (ring % 1), transform: `scale(${t < 68 ? 0 : Math.min(1, ring) + 0.04 * Math.sin(t * 3)})`, origin: TONGA6},
				route: {draw: p(t, 71, 72.5, ease.inOutCubic), opacity: p(t, 71, 71.1)},
				'pin-tonga': pulse(t, 67.3, TONGA6),
				'pin-alaska': pulse(t, 72.3, [1013, 216]),
				'label-distance': firstLine(pop(t, 72.6, [1580, 880]), 46),
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 07 — Волна давления обошла планету (76–88) ──────────────
export const Scene07: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const pass = (t0: number) => Math.max(0, 1 - Math.abs(t - t0) / 0.8);
	const passes = Math.max(pass(82), pass(83.6), pass(85.2));
	return (
		<SvgScene
			dir={`${DIR}/scene-07_pressure-wave`}
			layers={['00_space', '10_earth', '20_clouds', '30_light', '40_waves', '50_barogram', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.0, 1.06, ease.inOutSine(p(tz(tt), 76, 88))), focus: [1000, 540]})}
			cameraExclude={['95_grain']}
			animate={() => ({
				clouds: {transform: `translateX(${-20 * p(t, 76, 88)}px)`},
				'pressure-wave': {opacity: 0.35 + 0.65 * passes, transform: `scale(${1 + 0.05 * Math.sin((t - 76) * 1.4)})`, origin: [560, 900]},
				barogram: {
					opacity: p(t, 80.8, 81.2),
					transform: `translateX(${mix(300, 0, p(t, 80.8, 81.6, ease.outCubic))}px)`,
					clipPath: revealX(p(t, 81.2, 85.8)),
				},
				'pin-europe': pulse(t, 80.8, [946, 219]),
				'label-around': HIDE,
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 08 — Цунами и оборванный кабель (88–102) ────────────────
const BREAK = 96.6;
export const Scene08: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const sparks = t > BREAK ? Math.max(0, 1 - (t - BREAK) / 1.2) : 0;
	return (
		<SvgScene
			dir={`${DIR}/scene-08_tsunami-cable`}
			layers={['00_water', '05_light-rays', '10_seafloor', '20_cable', '30_debris', '40_tsunami', '70_snow', '90_labels', '95_grain']}
			camera={(tt) => {
				const s = tz(tt);
				const hit = s > BREAK && s < BREAK + 1.2 ? wave(s, 0.07, 4 * (1 - p(s, BREAK, BREAK + 1.2))) : 0;
				return {scale: mix(1.0, 1.1, ease.inOutSine(p(s, 88, 102))), origin: [930, 900 + hit]};
			}}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => ({
				'light-rays': {mixBlendMode: 'screen', opacity: 0.7 + 0.3 * Math.sin(t / 1.3), transform: `translateX(${wave(t, 7, 20)}px)`},
				tsunami: {transform: `translateX(${mix(-1920, 0, p(t, 91, 93.5, ease.outCubic)) + wave(t, 4, 30)}px)`},
				'debris-flow': {opacity: p(t, 95, 95.5), transform: `translateX(${mix(-400, 0, p(t, 95, 97.5, ease.outCubic)) + 30 * p(t, 97.5, 102)}px)`},
				cable: {filter: sparks > 0 ? `brightness(${1 + 2 * sparks * (0.5 + 0.5 * Math.sin(t * 40))})` : undefined},
				'marine-snow': {transform: `translateY(${-80 * p(t, 88, 102)}px)`},
				'label-cable': firstLine(rise(t, 89.5), 32),
				'label-tsunami': HIDE,
				'film-grain': grain(t),
			})}
		>
			{/* Целый кусок кабеля над разрывом из слоя — исчезает в момент обрыва под облаком мути. */}
			<svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0, opacity: 1 - p(t, BREAK - 0.15, BREAK + 0.1)}}>
				<path d="M850,928 C900,927 950,927 1010,926" stroke="#151515" strokeWidth={14} fill="none" />
				<path d="M850,924 C900,923 950,923 1010,922" stroke="#5a5f66" strokeWidth={4} fill="none" />
			</svg>
		</SvgScene>
	);
};

// ─── Сцена 09 — Водяной пар в стратосфере (102–116) ────────────────
export const Scene09: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const spread = p(t, 106, 108.2, ease.inOutCubic);
	return (
		<SvgScene
			dir={`${DIR}/scene-09_stratosphere-vapor`}
			layers={['00_space', '10_limb', '20_clouds', '30_vapor', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.0, 1.08, ease.inOutSine(p(tz(tt), 102, 116))), origin: [960, 560]})}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => ({
				'earth-limb': {transform: `translateY(${mix(30, 0, p(t, 102, 116, ease.outCubic))}px)`},
				'cloud-tops': {transform: `translateX(${-40 * p(t, 102, 116)}px)`},
				'vapor-layer': {opacity: spread * (0.85 + 0.15 * Math.sin(t * 1.3)), transform: `scaleX(${mix(0.15, 1, spread)})`, origin: [960, 528]},
				'label-vapor': rise(t, 106.6),
				'label-climate': HIDE,
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 10 — Почему этот ад игнорировали? (116–135) ─────────────
export const Scene10: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const sepia = p(t, 128, 135, ease.inOutSine);
	const tone: ElStyle = {filter: `sepia(${0.8 * sepia}) brightness(${1.35 - 0.2 * sepia})`};
	return (
		<SvgScene
			dir={`${DIR}/scene-10_why-ignored`}
			layers={['00_sky', '10_sea', '20_island', '30_haze', '80_vignette', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.1, 1.0, ease.outCubic(p(tz(tt), 116, 128))) * (1 + 0.04 * p(tz(tt), 128, 135)), origin: [960, 640]})}
			cameraExclude={['80_vignette', '90_labels', '95_grain']}
			layerStyle={() => ({'00_sky': tone, '10_sea': tone, '20_island': tone, '30_haze': tone})}
			animate={() => ({
				sea: {transform: `translateY(${wave(t, 6, 3)}px)`},
				'island-remnant': {transform: `translateY(${wave(t, 6, 2, 0.2)}px)`},
				haze: {transform: `translateX(${-60 * p(t, 116, 135)}px)`},
				'label-question': HIDE,
				'film-grain': grain(t),
			})}
		/>
	);
};
