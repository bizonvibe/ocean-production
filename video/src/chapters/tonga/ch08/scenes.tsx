import {useCurrentFrame, useVideoConfig} from 'remotion';
import {SvgScene, type ElStyle} from '../../../svg/SvgScene';
import {ease, mix, p, rand, revealX, wave, type TimeMap} from '../../../svg/motion';
import {DIR} from './paths';

/**
 * Глава 8 «20 минут над бездной» («Тайны Тонга») — 9 сцен по ТЗ ocean-animations
 * (projects/tonga-trench/08_20-minut-nad-bezdnoy/README.md). Времена в коде — секунды ТЗ (0–135).
 * Подписи, дублирующие диктора, скрыты («удивительная конструкция», «бензин легче воды…», «железная дробь — балласт»,
 * «нет тока → дробь высыпается», «начало погружения», «грелись шоколадом», «ТРЕСК!», «треснуло наружное стекло…»,
 * «отменить миссию / продолжить погружение», «за окном — только муть…»).
 * «Риск мгновенного схлопывания» скрыт: экипаж был отделён от треснувшего окна входной шахты стальным люком.
 * «22 000 галлонов» → «≈ 22 500 галлонов» (85 000 л); «внутри ≈ +7 °C» дополнено «за бортом ≈ +2 °C».
 * Рамка «архив» в сцене 5 скрыта — настоящее фото экипажа идёт отдельным стоковым планом.
 */
type P = {tz: TimeMap};

const useT = (tz: TimeMap) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	return tz(f / fps);
};
const fade = (t: number, t0: number, t1: number): ElStyle => ({opacity: p(t, t0, t1, ease.outCubic)});
const rise = (t: number, t0: number): ElStyle => ({opacity: p(t, t0, t0 + 0.5), transform: `translateY(${mix(12, 0, p(t, t0, t0 + 0.5, ease.outCubic))}px)`});
const pop = (t: number, t0: number, origin: [number, number]): ElStyle => ({
	opacity: p(t, t0, t0 + 0.2),
	transform: `scale(${mix(0.6, 1, p(t, t0, t0 + 0.4, ease.outBack(1.6)))})`,
	origin,
});
const grain = (t: number): ElStyle => ({transform: `translate(${Math.round(wave(t, 0.13, 3))}px, ${Math.round(wave(t, 0.17, 3, 0.3))}px)`});
const HIDE: ElStyle = {opacity: 0};
const shake = (t: number, t0: number, amp: number, dur: number) =>
	t > t0 && t < t0 + dur ? amp * (1 - (t - t0) / dur) * Math.sin((t - t0) * 70) : 0;
const num = (n: number) => Math.round(n).toLocaleString('ru-RU').replace(/ /g, ' ');
/** Морской снег медленно плывёт (вверх — при спуске аппарата). */
const snow = (t: number, vy: number): ElStyle => ({transform: `translate(${wave(t, 9, 10)}px, ${(t * vy) % 120}px)`});
/** «Триест» покачивается в толще. */
const bob = (t: number, dx = 0, dy = 0): ElStyle => ({
	transform: `translate(${dx}px, ${dy + wave(t, 5.5, 6)}px) rotate(${wave(t, 7, 0.8)}deg)`,
	origin: [960, 520],
});

const WATER = ['00_water', '05_light-rays', '20_trieste'];

// ─── Сцена 01 — Удивительная конструкция (0–5) ─────────────────────
export const Scene01: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	return (
		<SvgScene
			dir={`${DIR}/scene-01_trieste`}
			layers={[...WATER, '70_snow', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.0, 1.08, ease.inOutSine(p(tz(tt), 0, 6))), origin: [900, 560]})}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => ({
				'light-rays': {opacity: 0.8 + 0.2 * Math.sin(t * 1.3)},
				trieste: bob(t, mix(200, 0, ease.outCubic(p(t, 0, 5.5)))),
				'marine-snow': snow(t, -8),
				'label-title': rise(t, 1.2),
				'#label-title text:nth-of-type(2)': HIDE,
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 02 — Поплавок с бензином (5–24) ─────────────────────────
export const Scene02: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	return (
		<SvgScene
			dir={`${DIR}/scene-02_gasoline-float`}
			layers={[...WATER, '30_cutaway', '40_trucks', '70_snow', '90_labels', '95_grain']}
			camera={(tt) => {
				const z = tz(tt);
				return {scale: mix(1.12, 1.0, ease.inOutCubic(p(z, 8.5, 11))) + 0.03 * p(z, 11, 24), focus: [960, mix(470, 540, ease.inOutCubic(p(z, 8.5, 11)))]};
			}}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => ({
				'light-rays': {opacity: 0.8 + 0.2 * Math.sin(t * 1.3)},
				trieste: {...bob(t), opacity: mix(1, 0.8, p(t, 6, 7))},
				// Оболочка «становится прозрачной», бензин заливает отсеки слева направо.
				gasoline: {...bob(t), clipPath: revealX(p(t, 6, 7.5, ease.inOutSine)), opacity: p(t, 6, 6.3) * (0.92 + 0.08 * Math.sin(t * 2.2))},
				'tanker-trucks': {transform: `translateX(${mix(700, 0, p(t, 10, 11.6, ease.outCubic))}px)`, opacity: p(t, 10, 10.4)},
				'label-gas': pop(t, 10, [470, 160]),
				'#label-gas text:nth-of-type(2)': {text: '≈ 22 500 галлонов'},
				'label-why': HIDE,
				'label-trucks': rise(t, 11.8),
				'marine-snow': snow(t, -8),
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 03 — Крошечная стальная сфера (24–34) ───────────────────
export const Scene03: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	return (
		<SvgScene
			dir={`${DIR}/scene-03_steel-sphere`}
			layers={['00_studio', '05_key-light', '20_sphere', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.0, 1.07, ease.inOutSine(p(tz(tt), 24, 34))), origin: [1000, 520]})}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => ({
				'key-light': {opacity: 0.85 + 0.15 * Math.sin(t * 0.9)},
				'sphere-cutaway': {
					opacity: p(t, 24, 24.6),
					transform: `scale(${mix(0.92, 1, p(t, 24, 25.2, ease.outCubic))}) rotate(${wave(t, 12, 1.2)}deg)`,
					origin: [760, 560],
				},
				'dim-inner': {draw: p(t, 27, 27.7, ease.inOutSine), opacity: p(t, 27, 27.1)},
				'label-inner': pop(t, 27.5, [760, 530]),
				'human-scale': {opacity: p(t, 29.5, 30.3), transform: `translateX(${mix(40, 0, p(t, 29.5, 30.5, ease.outCubic))}px)`},
				'label-human': rise(t, 30.3),
				'label-wall': rise(t, 31.2),
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 04 — Балласт на магнитах (34–50) ────────────────────────
export const Scene04: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const up = -40 * p(t, 45.5, 49, ease.inOutSine);
	const on = t < 43 ? p(t, 37, 37.4) : 1 - p(t, 43, 43.3);
	// Поток дроби: после отключения тока — сыплется вниз непрерывно (две «волны» со сдвигом).
	const fall = (k: number) => ((t - 43 + k) % 1.4) / 1.4;
	return (
		<SvgScene
			dir={`${DIR}/scene-04_iron-shot-ballast`}
			layers={[...WATER, '30_shot', '70_snow', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.04, 1.16, ease.inOutSine(p(tz(tt), 34, 50))), origin: [330, 560]})}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => ({
				'light-rays': {opacity: 0.8 + 0.2 * Math.sin(t * 1.3)},
				trieste: bob(t, 0, up),
				magnet: {...bob(t, 0, up), filter: `brightness(${1 + on * (0.9 + 0.5 * Math.abs(Math.sin(t * 7)))}) drop-shadow(0 0 ${12 * on}px #8fd0ff)`},
				'iron-shot':
					t < 43
						? {opacity: 0}
						: {opacity: (1 - fall(0)) * (1 - p(t, 49, 50)), transform: `translateY(${300 * fall(0) + up}px)`},
				'label-shot': HIDE,
				'label-fail': HIDE,
				'marine-snow': snow(t, -8),
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 05 — Погружение 23 января 1960 (50–62) ──────────────────
export const Scene05: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const k = ease.inOutSine(p(t, 50, 62));
	const dark = p(t, 50, 62);
	const depth = 3000 * ease.inQuad(p(t, 51, 62));
	return (
		<SvgScene
			dir={`${DIR}/scene-05_dive-1960`}
			layers={[...WATER, '30_bubbles', '60_archive', '70_snow', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.0, 1.1, ease.inOutSine(p(tz(tt), 50, 62))), origin: [960, 620]})}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => ({
				'light-rays': {opacity: 1 - dark},
				trieste: bob(t, 0, 140 * k),
				bubbles: {transform: `translateY(${-((t - 50) * 60) % 240}px)`, opacity: 0.8},
				'archive-crew': HIDE,
				'marine-snow': snow(t, -40),
				'label-date': rise(t, 50.5),
				'#label-date text:nth-of-type(2)': HIDE,
				'label-depth': rise(t, 51),
				'#label-depth text:nth-of-type(1)': {text: `${num(depth)} м`},
				'#label-depth text:nth-of-type(2)': {text: 'глубина'},
				'film-grain': grain(t),
			})}
		>
			<div style={{position: 'absolute', inset: 0, background: '#00030a', opacity: 0.55 * dark}} />
		</SvgScene>
	);
};

// ─── Сцена 06 — Холод и шоколад (62–77) ────────────────────────────
const HEADS: [number, number][] = [[636, 500], [1290, 500]];
export const Scene06: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const puff = (i: number, j: number) => {
		const ph = ((t + i * 1.7 + j * 1.3) % 4) / 4;
		const [x, y] = HEADS[i];
		return (
			<div
				key={`${i}-${j}`}
				style={{
					position: 'absolute',
					left: x - 60 + 30 * ph + 20 * rand(i * 7 + j),
					top: y - 40 - 110 * ph,
					width: 120 + 80 * ph,
					height: 70 + 40 * ph,
					borderRadius: '50%',
					background: 'radial-gradient(closest-side, rgba(230,240,250,0.55), rgba(230,240,250,0))',
					filter: 'blur(8px)',
					opacity: Math.sin(Math.PI * ph) * 0.7,
				}}
			/>
		);
	};
	return (
		<SvgScene
			dir={`${DIR}/scene-06_cold-sphere`}
			layers={['00_interior', '10_porthole', '20_frost', '30_crew', '40_chocolate', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.0, 1.08, ease.inOutSine(p(tz(tt), 62, 77))), origin: [960, 420]})}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => ({
				frost: {opacity: 0.6 * p(t, 63.5, 65.5, ease.outCubic), transform: `scale(${mix(0.9, 1, p(t, 63.5, 65.5, ease.outCubic))})`, origin: [960, 380]},
				crew: {transform: `translateY(${wave(t, 3.6, 3)}px)`},
				chocolate: {opacity: p(t, 72.6, 73), transform: `translateY(${mix(220, 0, p(t, 72.6, 73.6, ease.outCubic)) + wave(t, 3.6, 3)}px)`},
				'#chocolate rect:nth-of-type(7)': {transform: `translate(${14 * p(t, 74.6, 75.2, ease.outBack(1.4))}px, ${-10 * p(t, 74.6, 75.2)}px) rotate(${6 * p(t, 74.6, 75.2)}deg)`, origin: [1110, 820]},
				'label-cold': rise(t, 64),
				'#label-cold text:nth-of-type(1)': {text: 'за бортом ≈ +2 °C'},
				'#label-cold text:nth-of-type(2)': {text: 'внутри ≈ +7 °C', opacity: p(t, 67, 67.6)},
				'film-grain': grain(t),
			})}
		>
			<div style={{position: 'absolute', inset: 0}}>{[0, 1].flatMap((i) => [0, 1].map((j) => puff(i, j)))}</div>
		</SvgScene>
	);
};

// ─── Сцена 07 — Треск на ≈ 9 000 м (77–90) ─────────────────────────
export const Scene07: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const flash = t > 83 && t < 83.1 ? 1 : Math.max(0, 1 - (t - 83.1) / 0.5) * (t > 83 ? 0.5 : 0);
	const sh = shake(t, 83, 10, 0.8);
	return (
		<SvgScene
			dir={`${DIR}/scene-07_window-crack`}
			layers={['00_interior', '10_porthole', '20_flash', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.0, 1.12, ease.inOutSine(p(tz(tt), 77, 90))), focus: [960 + sh, 520 + sh * 0.6]})}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => ({
				...Object.fromEntries(
					Array.from({length: 9}, (_, i) => [`#porthole > path:nth-of-type(${i + 1})`, {draw: p(t, 83 + 0.02 * i, 83.18 + 0.02 * i), opacity: p(t, 83, 83.02)} as ElStyle]),
				),
				'#porthole > ellipse': {opacity: 0.25 + 0.1 * Math.sin(t * 0.8)},
				'crack-flash': {opacity: flash},
				'label-depth': {...rise(t, 78.6), transform: `translate(${sh}px, ${mix(12, 0, p(t, 78.6, 79.1, ease.outCubic))}px)`},
				'#label-depth text:nth-of-type(1)': {text: `≈ ${num(3000 + 6000 * ease.outCubic(p(t, 78.8, 80.6)))} м`},
				'#label-depth text:nth-of-type(2)': HIDE,
				'label-what': HIDE,
				'film-grain': grain(t),
			})}
		>
			<div style={{position: 'absolute', inset: 0, background: '#fff', opacity: 0.5 * (t > 83 && t < 83.07 ? 1 : 0)}} />
		</SvgScene>
	);
};

// ─── Сцена 08 — Выбор (90–105) ─────────────────────────────────────
export const Scene08: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const go = p(t, 102, 105, ease.inQuad);
	return (
		<SvgScene
			dir={`${DIR}/scene-08_choice`}
			layers={['00_water', '20_trieste', '30_arrows', '70_snow', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.0, 1.08, ease.inOutSine(p(tz(tt), 90, 105))), origin: [960, 620]})}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => ({
				trieste: bob(t, 0, 120 * go),
				'arrow-abort': {draw: p(t, 94, 95.2, ease.inOutSine), opacity: 0.55 * p(t, 94, 94.2) * (1 - 0.8 * p(t, 102, 102.8))},
				'#arrow-abort path:nth-of-type(2)': {opacity: p(t, 95, 95.3)},
				'#arrow-continue path:nth-of-type(2)': {opacity: p(t, 102.6, 102.8)},
				'arrow-continue': {
					draw: p(t, 102, 102.8, ease.outCubic),
					opacity: p(t, 102, 102.2),
					filter: `brightness(${1 + 0.8 * Math.max(0, 1 - Math.abs(t - 102.6) / 0.5)}) drop-shadow(0 0 ${10 * p(t, 102, 102.5)}px #ffd27a)`,
				},
				'label-abort': HIDE,
				'label-continue': HIDE,
				'label-risk': HIDE,
				'marine-snow': snow(t, -10 - 40 * go),
				'film-grain': grain(t),
			})}
		>
			{/* «Схлопывание»: на опасной реплике кадр тускнеет красным по краям. */}
			<div
				style={{
					position: 'absolute',
					inset: 0,
					background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 45%, rgba(120,10,0,0.55) 100%)',
					opacity: p(t, 97.5, 98.3) * (1 - p(t, 101.6, 102.4)) * (0.75 + 0.25 * Math.sin(t * 5)),
				}}
			/>
		</SvgScene>
	);
};

// ─── Сцена 09 — 20 минут на дне (105–135) ──────────────────────────
export const Scene09: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const silt = p(t, 113.5, 117, ease.inOutSine);
	const mins = 20 * ease.inOutSine(p(t, 107, 109));
	const glint = Math.max(0, 1 - Math.abs(t - 121.6) / 0.35);
	const out = p(t, 129, 135, ease.inCubic);
	return (
		<SvgScene
			dir={`${DIR}/scene-09_twenty-minutes`}
			layers={['00_interior', '10_porthole', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.0, 1.12, ease.inOutSine(p(tz(tt), 105, 135))), origin: [960, 520]})}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => ({
				silt: {
					opacity: mix(0.12, 0.9, silt),
					transform: `translate(${wave(t, 6, 20)}px, ${mix(260, 0, silt) + wave(t, 4.4, 8)}px) scale(${mix(0.8, 1.06, silt) + 0.02 * Math.sin(t * 0.9)}) rotate(${wave(t, 9, 3)}deg)`,
					origin: [960, 700],
				},
				'label-timer': rise(t, 106.6),
				'#label-timer text:nth-of-type(1)': {text: `${String(Math.floor(mins)).padStart(2, '0')}:00`},
				'label-record': {...pop(t, 121, [360, 150]), filter: `brightness(${1 + 0.8 * glint})`},
				'label-silt': HIDE,
				'film-grain': grain(t),
			})}
		>
			<div style={{position: 'absolute', inset: 0, background: '#000', opacity: 0.85 * out}} />
		</SvgScene>
	);
};
