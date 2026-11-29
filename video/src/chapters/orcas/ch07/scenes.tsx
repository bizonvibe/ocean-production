import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {SvgScene, type ElStyle} from '../../../svg/SvgScene';
import {ease, mix, p, wave, type TimeMap} from '../../../svg/motion';
import {DIR} from './paths';

/**
 * Глава 7 «Таран яхт в Гибралтаре и колоссальный самоконтроль» (сценарий «Загадка косаток») — 6 сцен по ТЗ
 * ocean-animations (projects/orcas/07_taran-yakht/README.md). Времена в коде — секунды ТЗ.
 * Подписи, повторяющие диктора, скрыты (субтитров нет): «косатки объявили войну людям»?, «люди беспомощны…»,
 * чек-лист «не кусают / не топят / не едят», «они просто уплывают», «но табу соблюдается…»; на карточках гипотез
 * остаются только «гипотеза 1» и «гипотеза 2» (тексты гипотез дословно повторяют диктора).
 */
type P = {tz: TimeMap};

const useT = (tz: TimeMap) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	return tz(f / fps);
};
const fade = (t: number, t0: number, t1: number): ElStyle => ({opacity: p(t, t0, t1)});
const HIDE: ElStyle = {opacity: 0};
const Flash: React.FC<{opacity: number; color?: string}> = ({opacity, color = '#ffffff'}) =>
	opacity > 0.001 ? <AbsoluteFill style={{backgroundColor: color, opacity, pointerEvents: 'none'}} /> : null;

/** Кусочно-линейная траектория по точкам [t, x, y]. */
const path = (t: number, pts: [number, number, number][]): [number, number] => {
	if (t <= pts[0][0]) return [pts[0][1], pts[0][2]];
	for (let i = 1; i < pts.length; i++) {
		const [t1, x1, y1] = pts[i];
		const [t0, x0, y0] = pts[i - 1];
		if (t <= t1) {
			const k = ease.inOutSine((t - t0) / (t1 - t0));
			return [mix(x0, x1, k), mix(y0, y1, k)];
		}
	}
	const last = pts[pts.length - 1];
	return [last[1], last[2]];
};

// ─── Сцена 01 — Карта: Испания и Португалия (0–20) ─────────────────
const SPOTS: [number, number][] = [
	[560, 350],
	[540, 450],
	[580, 560],
	[620, 680],
	[720, 790],
	[820, 870],
	[880, 880],
];
export const Scene01: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const styles: Record<string, ElStyle> = {
		land: fade(t, 0, 1),
		'label-countries': fade(t, 0.3, 1.2),
		title: {opacity: p(t, 1, 2), transform: `translateY(${-16 * (1 - p(t, 1, 2, ease.outCubic))}px)`},
		'label-spots': fade(t, 4.6, 5.4),
		'label-gibraltar': fade(t, 7, 7.6),
	};
	SPOTS.forEach(([x, y], i) => {
		const t0 = 3 + i * 0.3;
		const pop = p(t, t0, t0 + 0.25, ease.outCubic) * 1.3 - 0.3 * p(t, t0 + 0.25, t0 + 0.5, ease.inOutSine);
		const pulse = t > t0 + 0.5 ? 1 + 0.12 * Math.sin((t - t0) * 3.2) : 1;
		styles[`#hotspots circle:nth-of-type(${i + 1})`] = {opacity: p(t, t0, t0 + 0.1), transform: `scale(${pop * pulse})`, origin: [x, y]};
	});
	// Значок косатки идёт вдоль побережья к Гибралтару (в воде, рядом с точками встреч).
	const [dx, dy] = path(t, [
		[4.4, 0, 0],
		[5.8, 100, 110],
		[7.2, 250, 230],
		[8.4, 350, 270],
	]);
	styles['orca-icon'] = {
		opacity: p(t, 1.6, 2.4),
		transform: `translate(${dx + wave(t, 3, 8)}px, ${dy + wave(t, 2.2, 6)}px) rotate(${t > 4.4 && t < 8.4 ? 18 : 0}deg)`,
		origin: [370, 590],
	};
	return (
		<SvgScene
			dir={`${DIR}/scene-01_iberia-map`}
			layers={['00_background', '10_land', '20_hotspots', '30_orca-icon', '90_labels']}
			camera={(tt) => {
				const z = tz(tt);
				const dive = p(z, 8.0, 9.6, ease.inCubic);
				return {
					scale: mix(1.08, 1, p(z, 0, 1, ease.outCubic)) + 0.04 * p(z, 1, 8.0) + 0.9 * dive,
					focus: [mix(960, 850, dive), mix(540, 860, dive)],
				};
			}}
			animate={() => styles}
		/>
	);
};

// ─── Сцена 02 — Косатки окружают яхту (20–35) ─────────────────────
const SURROUND: [string, number, number, number][] = [
	// id, откуда входит (dx), фаза круга, центр косатки по X (для эллипса)
	['orca-1', -700, 0, 0],
	['orca-2', 800, 0.33, 0],
	['orca-3', 0, 0.66, 0],
];
export const Scene02: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const hit = (t0: number) => Math.max(0, 1 - Math.abs(t - t0) / 0.15);
	const jolt = 2.5 * (hit(25.4) + hit(28.2));
	const styles: Record<string, ElStyle> = {
		bg: {opacity: 1},
		yacht: {
			transform: `rotate(${wave(t, 3, 2) + jolt}deg) translateY(${wave(t, 3, 4, 0.25)}px)`,
			origin: [930, 430],
		},
		'label-war': HIDE,
	};
	SURROUND.forEach(([id, dx, ph], i) => {
		const t0 = 20.5 + i * 0.4;
		const k = p(t, t0, t0 + 3, ease.outCubic);
		const c = p(t, 24, 35); // нарезают круги под корпусом
		const a = 2 * Math.PI * (ph + c * 1.6);
		const ex = c > 0 ? 70 * Math.sin(a) * p(t, 24, 25) : 0;
		const ey = c > 0 ? 28 * Math.cos(a) * p(t, 24, 25) : 0;
		styles[id] = {
			opacity: p(t, t0, t0 + 0.6),
			transform: `translate(${dx * (1 - k) + ex + wave(t, 2.4, 6, i * 0.3)}px, ${(i === 2 ? 300 : 0) * (1 - k) + ey + wave(t, 1.9, 5, i * 0.2)}px)`,
		};
	});
	return (
		<SvgScene
			dir={`${DIR}/scene-02_surround-yacht`}
			layers={['00_background', '10_yacht', '20_orcas', '90_labels']}
			camera={(tt) => {
				const z = tz(tt);
				const under = p(z, 33.6, 35, ease.inCubic);
				return {scale: 1.02 + 0.05 * p(z, 20, 33.6) + 0.25 * under, focus: [960, mix(540, 760, under)]};
			}}
			animate={() => styles}
		/>
	);
};

// ─── Сцена 03 — Удар по рулю (35–80) ──────────────────────────────
export const Scene03: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const approach = p(t, 36, 40, ease.inQuad);
	const back = p(t, 41, 43, ease.outCubic);
	const again = p(t, 43, 45, ease.inQuad);
	const ox = t < 40 ? -300 * (1 - approach) : t < 43 ? -200 * back : -200 * (1 - again);
	const oy = t < 40 ? 200 * (1 - approach) : t < 43 ? 120 * back : 120 * (1 - again);
	const drift = t > 49 ? p(t, 49, 51, ease.inOutSine) : 0;
	const imp = (t0: number) => (t >= t0 && t < t0 + 0.5 ? p(t, t0, t0 + 0.5, ease.outCubic) : -1);
	const i1 = imp(40);
	const i2 = imp(45);
	const ii = i2 >= 0 ? i2 : i1;
	const rot = mix(0, 8, p(t, 40, 40.4, ease.outBack(2))) + mix(0, 12, p(t, 45, 45.4, ease.outBack(2)));
	const breakK = p(t, 47, 49, ease.inCubic);
	const shake = (t0: number) => (t >= t0 && t < t0 + 0.4 ? wave(t, 0.08, 6 * (1 - (t - t0) / 0.4)) : 0);
	return (
		<AbsoluteFill>
			<SvgScene
				dir={`${DIR}/scene-03_rudder-ram`}
				layers={['00_background', '10_hull', '20_rudder', '30_orca', '40_impact', '50_scale-card', '90_labels']}
				camera={(tt) => {
					const z = tz(tt);
					return {scale: 1.02 + 0.03 * p(z, 35, 56), focus: [990, 540], rotate: shake(40) * 0.1 + shake(45) * 0.1};
				}}
				animate={() => ({
					hull: {opacity: p(t, 35, 35.6), transform: `translateY(${shake(40) + shake(45) + wave(t, 3.2, 3)}px)`},
					rudder: {
						opacity: p(t, 35, 35.6) * (1 - p(t, 48.2, 49)),
						transform: `translate(${shake(40) + shake(45) + 40 * breakK}px, ${600 * breakK}px) rotate(${rot + 50 * breakK}deg)`,
						origin: [250, 170],
					},
					orca: {
						opacity: p(t, 35.6, 36.4),
						transform: `translate(${ox + mix(0, 280, drift) + (t > 49 ? wave(t, 5, 40) : 0)}px, ${oy + mix(0, 60, drift) + wave(t, 2.6, 8)}px)`,
					},
					impact: ii < 0 ? HIDE : {opacity: 1 - ii, transform: `scale(${mix(0.3, 1.2, ii)})`, origin: [250, 470]},
					'scale-card': {opacity: p(t, 52, 53), transform: `scale(${mix(0.8, 1, p(t, 52, 54, ease.outBack(1.3)))})`, origin: [1480, 750]},
					'label-rudder': {opacity: p(t, 35.4, 36.2) * (1 - p(t, 47, 47.6))},
				})}
			/>
			<Flash opacity={Math.max(0, 0.25 - Math.abs(t - 40.05) * 2, 0.25 - Math.abs(t - 45.05) * 2)} />
		</AbsoluteFill>
	);
};

// ─── Сцена 04 — Яхта тонет (80–100) ───────────────────────────────
export const Scene04: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const sink = p(t, 80, 90, ease.inCubic);
	const crew = p(t, 84, 86, ease.outCubic);
	const slow = p(t, 80, 92, ease.outCubic); // скорость дрейфа → 0 к «прекращают агрессию»
	return (
		<SvgScene
			dir={`${DIR}/scene-04_sinking`}
			layers={['00_background', '10_yacht', '20_waves', '30_crew', '40_orcas', '90_labels']}
			camera={(tt) => ({scale: 1.02 + 0.05 * p(tz(tt), 80, 100)})}
			animate={() => ({
				yacht: {transform: `translateY(${300 * sink + wave(t, 3, 4)}px) rotate(${21 * sink}deg)`, origin: [960, 450]},
				waves: {transform: `translateX(${wave(t, 4, 30)}px)`},
				crew: {opacity: p(t, 84, 84.8), transform: `translateY(${40 * (1 - crew) + wave(t, 2.2, 6)}px)`},
				'orca-1': {transform: `translate(${260 * slow}px, ${wave(t, 3, 6)}px)`},
				'orca-2': {transform: `translate(${200 * slow}px, ${wave(t, 3.4, 6, 0.4)}px)`},
				'label-helpless': HIDE,
			})}
		/>
	);
};

// ─── Сцена 05 — Просто уплывают (100–128) ─────────────────────────
export const Scene05: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const come = p(t, 100, 104, ease.outCubic);
	const leave = p(t, 106, 112, ease.inOutSine);
	const away = p(t, 106, 114, ease.inCubic);
	return (
		<SvgScene
			dir={`${DIR}/scene-05_orcas-leave`}
			layers={['00_background', '10_crew-from-below', '20_orca-look', '30_orcas-away', '40_checklist', '90_labels']}
			camera={(tt) => {
				// Вторая часть сцены (после стока) — крупнее и ниже: косатка уходит в глубину.
				const k = p(tz(tt), 104.5, 107, ease.inOutSine);
				return {scale: 1.02 + 0.04 * p(tz(tt), 100, 104.5) + 0.12 * k, focus: [mix(960, 1060, k), mix(540, 640, k)]};
			}}
			animate={() => ({
				'crew-below': {opacity: p(t, 100, 101), transform: `translateY(${wave(t, 2.4, 6)}px) rotate(${wave(t, 3.1, 0.6)}deg)`, origin: [960, 80]},
				'orca-look': {
					opacity: p(t, 100, 100.8) * (1 - p(t, 110, 112)),
					transform: `translate(${-200 * (1 - come) + 500 * leave}px, ${400 * leave + wave(t, 2.8, 6)}px) rotate(${36 * leave}deg)`,
					origin: [450, 560],
				},
				'orca-away-1': {opacity: 1 - away, transform: `translate(${300 * away + wave(t, 3, 10)}px, ${300 * away}px)`},
				'orca-away-2': {opacity: 1 - away, transform: `translate(${300 * away + wave(t, 3.4, 10, 0.3)}px, ${300 * away}px)`},
				checklist: HIDE,
				'label-leave': HIDE,
			})}
		/>
	);
};

// ─── Сцена 06 — Гипотезы и табу (128–150) ─────────────────────────
export const Scene06: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const off = 1 - p(t, 138, 139); // к «табу» карточки и заголовок уходят, остаётся щит
	const card = (t0: number): ElStyle => ({
		opacity: p(t, t0, t0 + 1) * off,
		transform: `translateY(${40 * (1 - p(t, t0, t0 + 1, ease.outCubic)) + wave(t, 4, 3)}px)`,
	});
	// Только «гипотеза N» — крупно по центру карточки; сам текст гипотезы произносит диктор.
	const num: ElStyle = {transform: 'translateY(60px) scale(1.6)', origin: [0, 0]};
	const shield = p(t, 141, 142.4, ease.outCubic);
	return (
		<SvgScene
			dir={`${DIR}/scene-06_taboo`}
			layers={['00_background', '10_hyp-trauma', '20_hyp-fad', '30_taboo', '90_labels']}
			camera={(tt) => {
				// «Табу»: камера наезжает на человека под щитом.
				const z = tz(tt);
				const k = p(z, 137, 138.6, ease.inOutSine);
				return {scale: mix(1.02 + 0.04 * p(z, 128, 137), 1.6, k) + 0.04 * p(z, 138.6, 146), focus: [960, mix(540, 760, k)]};
			}}
			animate={() => ({
				title: {opacity: p(t, 128, 129) * off},
				'hyp-trauma': card(131),
				'hyp-fad': card(134),
				'#hyp-trauma text:nth-of-type(1)': {...num, origin: [530, 320]},
				'#hyp-fad text:nth-of-type(1)': {...num, origin: [1390, 320]},
				'#hyp-trauma text:nth-of-type(2)': HIDE,
				'#hyp-trauma text:nth-of-type(3)': HIDE,
				'#hyp-fad text:nth-of-type(2)': HIDE,
				'#hyp-fad text:nth-of-type(3)': HIDE,
				'taboo-shield': {opacity: p(t, 138, 139), transform: `scale(${mix(0.8, 1, shield) * (1 + 0.015 * Math.sin(t * 2))})`, origin: [960, 790]},
				'#taboo-shield > circle': {draw: shield},
				'#taboo-shield > path': {draw: shield},
				'label-taboo': HIDE,
			})}
		/>
	);
};

/** Звуковые акценты ТЗ (время ТЗ). */
export const SCENE_SFX: {tz: number; src: string; volume: number}[] = [
	{tz: 25.4, src: 'sfx/thud.wav', volume: 0.3},
	{tz: 28.2, src: 'sfx/thud.wav', volume: 0.3},
	{tz: 33.8, src: 'sfx/whoosh.wav', volume: 0.2},
	{tz: 40.0, src: 'sfx/hit.wav', volume: 0.45},
	{tz: 45.0, src: 'sfx/hit.wav', volume: 0.45},
	{tz: 47.0, src: 'sfx/crunch.wav', volume: 0.4},
	{tz: 82.0, src: 'sfx/gulp.wav', volume: 0.25},
	{tz: 106.0, src: 'sfx/orca-calls-a.wav', volume: 0.2},
	{tz: 141.0, src: 'sfx/swish.wav', volume: 0.2},
];
