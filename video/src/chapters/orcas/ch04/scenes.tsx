import {useCurrentFrame, useVideoConfig} from 'remotion';
import {SvgScene, type ElStyle} from '../../../svg/SvgScene';
import {ease, mix, p, wave, type TimeMap} from '../../../svg/motion';
import {DIR} from './paths';

/**
 * Глава 4 «Законы матриархата» (сценарий «Загадка косаток») — 7 сцен по ТЗ ocean-animations
 * (projects/orcas/04_zakony-matriarkhata/README.md). Времена в коде — секунды ТЗ.
 * Подписи, повторяющие диктора, скрыты (субтитров нет). В сцене 6 скрыты лишние подписи карты
 * («Северная Америка», «о. Ванкувер» — попали в слой по ошибке).
 */
type P = {tz: TimeMap};

const useT = (tz: TimeMap) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	return tz(f / fps);
};
const fade = (t: number, t0: number, t1: number): ElStyle => ({opacity: p(t, t0, t1)});
const HIDE: ElStyle = {opacity: 0};
const rise = (t: number, t0: number, dy = 60): ElStyle => {
	const k = p(t, t0, t0 + 0.8, ease.outCubic);
	return {opacity: k, transform: `translateY(${dy * (1 - k)}px)`};
};

// ─── Сцена 01 — Знания по поколениям (0–20) ───────────────────────
export const Scene01: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const swim = (d: number, ph: number): ElStyle => {
		const k = p(t, d, d + 1, ease.outCubic);
		return {opacity: k, transform: `translate(${-200 * (1 - k) + 30 * p(t, 0, 20)}px, ${wave(t, 3, 8, ph)}px)`};
	};
	return (
		<SvgScene
			dir={`${DIR}/scene-01_generations`}
			layers={['00_background', '10_grandmother', '20_mother', '30_calf', '40_knowledge', '90_labels']}
			camera={(tt) => ({scale: 1.02 + 0.04 * p(tz(tt), 0, 20)})}
			animate={() => ({
				bg: fade(t, 0, 0.8),
				grandmother: swim(0, 0),
				mother: swim(0.2, 0.15),
				calf: swim(0.4, 0.3),
				title: fade(t, 2.6, 3.2),
				'#knowledge-icons > g:nth-of-type(1)': {opacity: p(t, 5, 5.3) * (1 - 0.15 * Math.sin(t * 2))},
				'#knowledge-flow > line:nth-of-type(1)': {draw: p(t, 5.6, 6.2)},
				'#knowledge-flow > polygon:nth-of-type(1)': fade(t, 6.1, 6.3),
				'#knowledge-icons > g:nth-of-type(2)': fade(t, 6.3, 6.6),
				'#knowledge-flow > line:nth-of-type(2)': {draw: p(t, 6.8, 7.4)},
				'#knowledge-flow > polygon:nth-of-type(2)': fade(t, 7.3, 7.5),
				'#knowledge-icons > g:nth-of-type(3)': fade(t, 7.5, 7.8),
				'label-grandmother': fade(t, 8, 8.6),
				'label-mother': fade(t, 8.2, 8.8),
				'label-calf': fade(t, 8.4, 9),
			})}
		/>
	);
};

// ─── Сцена 02 — Карта экотипов (20–45) ────────────────────────────
export const Scene02: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const pop = (t0: number, o: [number, number]): ElStyle => ({opacity: p(t, t0, t0 + 0.3), transform: `scale(${p(t, t0, t0 + 1, ease.outBack(1.3))})`, origin: o});
	const patrol = (t0: number, ph: number): ElStyle => ({
		opacity: p(t, t0, t0 + 0.5),
		transform: `translate(${wave(t, 5, 30, ph)}px, ${wave(t, 3.7, 20, ph + 0.2)}px)`,
	});
	return (
		<SvgScene
			dir={`${DIR}/scene-02_ecotype-map`}
			layers={['00_background', '10_land', '20_zone-residents', '30_zone-transients', '40_zone-offshore', '50_icons', '90_labels']}
			camera={(tt) => ({scale: mix(1.05, 1, p(tz(tt), 20, 21.5, ease.outCubic)) + 0.03 * p(tz(tt), 22, 45)})}
			animate={() => ({
				bg: fade(t, 20, 21),
				land: fade(t, 20, 21),
				'label-places': fade(t, 20.4, 21.2),
				title: fade(t, 20.2, 21),
				'zone-residents': pop(22, [1060, 660]),
				'icon-res': patrol(22.4, 0),
				'label-residents': fade(t, 22.4, 23),
				'zone-transients': {draw: p(t, 23, 24, ease.inOutCubic)},
				'icon-tra': patrol(23.4, 0.3),
				'label-transients': fade(t, 23.4, 24),
				'zone-offshore': pop(24, [520, 540]),
				'icon-off': patrol(24.4, 0.6),
				'label-offshore': fade(t, 24.4, 25),
				'label-rule': HIDE,
			})}
		/>
	);
};

// ─── Сцена 03 — Резиденты и чавыча (45–60) ────────────────────────
export const Scene03: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const arc = t >= 52 && t < 56.8 ? ((t - 52) % 0.8) / 0.8 : -1;
	const follow = p(t, 54, 58, ease.inOutSine);
	return (
		<SvgScene
			dir={`${DIR}/scene-03_residents-salmon`}
			layers={['00_background', '10_salmon-school', '20_resident-mother', '30_resident-calf', '40_teaching', '90_labels']}
			camera={(tt) => ({scale: 1.02 + 0.04 * p(tz(tt), 45, 60)})}
			animate={() => ({
				bg: fade(t, 45, 46),
				'salmon-school': {opacity: p(t, 45, 46) * (0.9 + 0.1 * Math.sin(t * 6)), transform: `translate(${-120 * p(t, 45, 60)}px, ${wave(t, 2.2, 8)}px)`},
				'resident-mother': {opacity: p(t, 45, 46), transform: `translate(${40 * p(t, 45, 60)}px, ${wave(t, 3, 6)}px)`},
				'resident-calf': {opacity: p(t, 45.2, 46.2), transform: `translate(${200 * follow}px, ${-60 * follow + wave(t, 2.4, 5, 0.3)}px)`},
				title: fade(t, 47, 48),
				'label-chinook': fade(t, 49.4, 50.2),
				'teaching-arcs': arc < 0 ? HIDE : {opacity: 1 - arc, transform: `scale(${mix(0.5, 1.2, arc)})`, origin: [760, 500]},
				'label-teach': HIDE,
			})}
		/>
	);
};

// ─── Сцена 04 — Тюлень «невидим» (60–80) ──────────────────────────
export const Scene04: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const seal = p(t, 61.4, 64, ease.outCubic);
	const pass = p(t, 65, 70, ease.inOutSine);
	return (
		<SvgScene
			dir={`${DIR}/scene-04_ignored-seal`}
			layers={['00_background', '10_resident', '20_seal', '30_ignore', '40_salmon', '90_labels']}
			camera={(tt) => ({scale: 1.02 + 0.04 * p(tz(tt), 60, 75)})}
			animate={() => ({
				bg: fade(t, 60, 61),
				resident: {opacity: p(t, 60, 61), transform: `translate(${500 * pass}px, ${40 * pass + wave(t, 3, 6)}px)`},
				seal: {opacity: p(t, 61.4, 62), transform: `translate(${600 * (1 - seal)}px, ${wave(t, 2, 6)}px)`},
				'label-seal': fade(t, 62.8, 63.4),
				'ignore-mark': {opacity: p(t, 64.6, 64.9), transform: `rotate(${mix(-60, 0, p(t, 64.6, 65.4, ease.outCubic))}deg)`, origin: [1260, 370]},
				'#ignore-mark circle': {clipPath: `inset(0 ${(1 - p(t, 64.6, 65.4)) * 100}% 0 0)`},
				'target-salmon': {opacity: p(t, 63, 64), transform: `translate(${wave(t, 1.6, 14)}px, ${wave(t, 1.2, 5)}px)`},
				'label-focus': HIDE,
			})}
		/>
	);
};

// ─── Сцена 05 — Диалекты (80–100) ─────────────────────────────────
export const Scene05: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const styles: Record<string, ElStyle> = {
		bg: fade(t, 80, 80.6),
		title: fade(t, 80, 80.6),
		'spectro-residents': fade(t, 80.4, 81),
		'spectro-transients': fade(t, 88, 88.6),
		'label-lang': fade(t, 96, 96.8),
	};
	for (let i = 1; i <= 8; i++) {
		const r0 = 81 + (i - 1) * 0.85;
		const t0 = 88.5 + (i - 1) * 0.85;
		styles[`#spectro-residents path:nth-of-type(${i})`] = {draw: p(t, r0, r0 + 0.6)};
		styles[`#spectro-transients path:nth-of-type(${i})`] = {draw: p(t, t0, t0 + 0.6)};
	}
	return (
		<SvgScene
			dir={`${DIR}/scene-05_dialects`}
			layers={['00_background', '10_spectro-residents', '20_spectro-transients', '90_labels']}
			camera={(tt) => ({scale: 1.02 + 0.03 * p(tz(tt), 80, 100)})}
			animate={() => styles}
		/>
	);
};

// ─── Сцена 06 — Голод сильнее? Нет (100–125) ──────────────────────
export const Scene06: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const styles: Record<string, ElStyle> = {
		bg: fade(t, 100, 101),
		title: fade(t, 100, 101),
		'thin-orca': {transform: `scaleY(${mix(1.24, 1, p(t, 103, 107, ease.inOutSine))}) translateY(${wave(t, 3.4, 4)}px)`, origin: [450, 560]},
		'label-thin': fade(t, 106, 106.8),
		'#salmon-decline > line': fade(t, 100.6, 101),
		'decline-icon': fade(t, 101, 101.6),
		'seals-nearby': {opacity: p(t, 104, 105), transform: `translateX(${wave(t, 4, 40)}px)`},
		'label-places': HIDE,
		'label-rule': HIDE,
	};
	for (let i = 1; i <= 5; i++) {
		const t0 = 101 + (i - 1) * 0.4;
		styles[`#salmon-decline > rect:nth-of-type(${i})`] = {clipPath: `inset(${(1 - p(t, t0, t0 + 0.5, ease.outCubic)) * 100}% 0 0 0)`};
	}
	styles['#salmon-decline > line:nth-of-type(2)'] = {draw: p(t, 103, 104.4)};
	styles['#salmon-decline > polygon'] = fade(t, 104.2, 104.5);
	return (
		<SvgScene
			dir={`${DIR}/scene-06_starving-residents`}
			layers={['00_background', '10_thin-orca', '20_salmon-decline', '30_seals', '90_labels']}
			camera={(tt) => ({scale: 1.02 + 0.04 * p(tz(tt), 100, 115)})}
			animate={() => styles}
		/>
	);
};

// ─── Сцена 07 — В меню нет человека (125–150) ─────────────────────
export const Scene07: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const cross = (t0: number): ElStyle => ({opacity: p(t, t0, t0 + 0.3), transform: `scale(${p(t, t0, t0 + 0.5, ease.outBack(1.6))})`});
	return (
		<SvgScene
			dir={`${DIR}/scene-07_menus-no-human`}
			layers={['00_background', '10_menu-residents', '20_menu-transients', '30_menu-offshore', '90_labels']}
			camera={(tt) => ({scale: 1.02 + 0.04 * p(tz(tt), 125, 145)})}
			animate={() => ({
				bg: fade(t, 125, 125.6),
				title: fade(t, 125, 126),
				'menu-residents': rise(t, 125),
				'menu-transients': rise(t, 126.6),
				'menu-offshore': rise(t, 129),
				'menu-residents-human': {...cross(133), origin: [490, 650]},
				'menu-transients-human': {...cross(133.3), origin: [1110, 650]},
				'menu-offshore-human': {...cross(133.6), origin: [1730, 650]},
				'label-never': HIDE,
				'label-invisible': HIDE,
			})}
		/>
	);
};

/** Звуковые акценты ТЗ (время ТЗ). Вместо записей голосов — синтезированные позывки (scripts/sfx.sh). */
export const SCENE_SFX: {tz: number; src: string; volume: number}[] = [
	{tz: 5.0, src: 'sfx/ding.wav', volume: 0.15},
	{tz: 22.0, src: 'sfx/swish.wav', volume: 0.2},
	{tz: 52.0, src: 'sfx/clicks.wav', volume: 0.25},
	{tz: 64.6, src: 'sfx/swish.wav', volume: 0.2},
	{tz: 81.0, src: 'sfx/orca-calls-a.wav', volume: 0.5},
	{tz: 88.5, src: 'sfx/orca-calls-b.wav', volume: 0.5},
	{tz: 133.0, src: 'sfx/tick.wav', volume: 0.25},
	{tz: 133.3, src: 'sfx/tick.wav', volume: 0.25},
	{tz: 133.6, src: 'sfx/tick.wav', volume: 0.25},
];
