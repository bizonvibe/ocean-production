import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {SvgScene, type ElStyle} from '../../../svg/SvgScene';
import {ease, mix, p, rand, wave, type TimeMap} from '../../../svg/motion';
import {DIR} from './paths';

/**
 * Глава 5 «Акустический пришелец: сонар, лёгкие и ошибка 1972 года» (сценарий «Загадка косаток») — 6 сцен по ТЗ
 * ocean-animations (projects/orcas/05_akusticheskiy-prishelets/README.md). Времена в коде — секунды ТЗ.
 * Подписи, повторяющие диктора, скрыты или укорочены (субтитров нет): «полый металлический пришелец»,
 * «людей огибают, как дорожные конусы», «косатка по ошибке хватает серфера за ногу», «запрет оказался сильнее
 * инстинкта», «челюсти разжаты мгновенно» — скрыты; «2 больших мешка воздуха — лёгкие» → «лёгкие», «косатки охотятся на косяк сельди» → «сельдь»,
 * «человеческую кость» → «кость».
 */
type P = {tz: TimeMap};

const useT = (tz: TimeMap) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	return tz(f / fps);
};
const fade = (t: number, t0: number, t1: number): ElStyle => ({opacity: p(t, t0, t1)});
const HIDE: ElStyle = {opacity: 0};
const glow = (k: number, color: string) => (k > 0.01 ? `drop-shadow(0 0 ${22 * k}px ${color})` : undefined);
const Flash: React.FC<{opacity: number; color?: string}> = ({opacity, color = '#ffffff'}) =>
	opacity > 0.001 ? <AbsoluteFill style={{backgroundColor: color, opacity, pointerEvents: 'none'}} /> : null;

/** Фаза 0…1 повторяющегося цикла длиной period, начиная с t0 (до t0 — −1). */
const cyc = (t: number, t0: number, period: number) => (t < t0 ? -1 : ((t - t0) % period) / period);
/** Волна щелчков: дуги расходятся из точки (scale 0.4→1.3, opacity 1→0). */
const ripple = (k: number, origin: [number, number]): ElStyle =>
	k < 0 ? HIDE : {opacity: 1 - k, transform: `scale(${mix(0.4, 1.3, k)})`, origin};

// ─── Сцена 01 — Эхо в нижнюю челюсть (0–25) ───────────────────────
export const Scene01: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	// 4–6: щелчки каждые 0.5 с; с 10 с — цикл «щелчок-эхо» раз в 1.5 с.
	const kOut = t < 10 ? (t < 6 ? cyc(t, 4, 0.5) : -1) : (() => {
		const c = cyc(t, 10, 1.5);
		return c < 0.33 ? c / 0.33 : -1;
	})();
	const kBack = t < 10 ? p(t, 7, 9) : (() => {
		const c = cyc(t, 10, 1.5);
		return c >= 0.33 && c < 0.8 ? (c - 0.33) / 0.47 : -1;
	})();
	const echoOn = t >= 7 && kBack >= 0 && kBack < 1;
	const jawPulse = Math.sin(Math.PI * p(t, 9, 10));
	const jawLoop = t > 10 ? (() => {
		const c = cyc(t, 10, 1.5);
		return c >= 0.75 ? Math.sin((Math.PI * (c - 0.75)) / 0.25) : 0;
	})() : 0;
	const jaw = Math.max(jawPulse, 0.6 * jawLoop);
	const bubble = Math.sin(Math.PI * p(t, 6, 6.6));
	const styles: Record<string, ElStyle> = {
		bg: fade(t, 0, 1),
		orca: {opacity: p(t, 0, 1), transform: `translate(${20 * p(t, 0, 25)}px, ${wave(t, 3.2, 6)}px)`},
		fish: {opacity: p(t, 0, 1), transform: `translate(${wave(t, 2.6, 10)}px, ${wave(t, 1.9, 6, 0.3)}px)`, filter: glow(Math.max(bubble, t > 10 ? 0.5 * Math.max(0, Math.sin(Math.PI * 2 * cyc(t, 10, 1.5) - 1)) : 0), '#5fd3ff')},
		title: fade(t, 1, 2),
		'clicks-out': ripple(kOut, [990, 560]),
		'label-clicks': fade(t, 4, 4.6),
		'echo-back': echoOn
			? {opacity: Math.sin(Math.PI * kBack) * 0.9 + 0.1, transform: `translateX(${-260 * kBack}px)`}
			: HIDE,
		'label-echo': fade(t, 7, 7.6),
		'jaw-receiver': {opacity: p(t, 0, 1) * (t < 9 ? 0.35 : 1), filter: glow(jaw, '#ffb547')},
		'#jaw-receiver path': {strokeWidth: 14 + 8 * jaw},
		'label-jaw': fade(t, 9, 9.6),
	};
	for (let i = 1; i <= 3; i++) styles[`#echo-back path:nth-of-type(${i})`] = {dash: {array: '12 8', offset: 60 * t}};
	return (
		<SvgScene
			dir={`${DIR}/scene-01_echo-jaw`}
			layers={['00_background', '10_orca', '20_jaw-receiver', '30_clicks-out', '40_fish', '50_echo-back', '90_labels']}
			camera={(tt) => ({scale: 1.02 + 0.05 * p(tz(tt), 0, 25)})}
			animate={() => styles}
		/>
	);
};

// ─── Сцена 02 — Различает лосося по пузырю (25–45) ────────────────
export const Scene02: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	// Диктор: «за сотни футов» звучит раньше «один вид… от другого» — поле на 27, вторая рыба на 29.4.
	const fieldIn = p(t, 27, 27.8, ease.outBack(1.3));
	const arrow = p(t, 27.6, 28.6, ease.inOutCubic);
	const styles: Record<string, ElStyle> = {
		bg: fade(t, 25, 25.4),
		title: fade(t, 25, 25.6),
		'salmon-a': {opacity: p(t, 26, 27), transform: `translate(${-80 * (1 - p(t, 26, 27, ease.outCubic)) + wave(t, 3, 12)}px, ${wave(t, 2.2, 5)}px)`},
		'#salmon-a path:nth-of-type(2)': {opacity: 0.7 + 0.3 * Math.sin(t * 4), filter: glow(0.6 + 0.4 * Math.sin(t * 4), '#ffb547')},
		'salmon-b': {opacity: p(t, 29.4, 30.4), transform: `translate(${-80 * (1 - p(t, 29.4, 30.4, ease.outCubic)) + wave(t, 3.4, 12, 0.4)}px, ${wave(t, 2.5, 5, 0.3)}px)`},
		'#salmon-b path:nth-of-type(2)': {opacity: 0.7 + 0.3 * Math.sin(t * 4 + 1.5), filter: glow(0.6 + 0.4 * Math.sin(t * 4 + 1.5), '#7fe38a')},
		'field-compare': {opacity: p(t, 27, 27.4), transform: `scale(${mix(0.8, 1, fieldIn)})`, origin: [1450, 640]},
		// Стрелка дистанции: прорисовка слева направо, затем наконечники.
		'#field-compare line:nth-of-type(2)': {draw: arrow},
		'#field-compare line:nth-of-type(3)': {opacity: p(t, 28.5, 28.6)},
		'#field-compare polygon:nth-of-type(1)': {opacity: p(t, 28.4, 28.6)},
		'#field-compare polygon:nth-of-type(2)': {opacity: p(t, 27.6, 27.8)},
		'label-distance': fade(t, 28.2, 28.8),
	};
	return (
		<SvgScene
			dir={`${DIR}/scene-02_salmon-id`}
			layers={['00_background', '10_salmon-a', '20_salmon-b', '30_field', '90_labels']}
			camera={(tt) => ({scale: 1.02 + 0.05 * p(tz(tt), 25, 40)})}
			animate={() => styles}
		/>
	);
};

// ─── Сцена 03 — Человек звучит как «пришелец» (45–80) ─────────────
export const Scene03: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const lungs = p(t, 52, 53, ease.outBack(1.4));
	const tank = p(t, 56.4, 57.2, ease.outCubic);
	const chaos = t >= 58.2;
	const step = Math.floor(t * 10); // дёрганье раз в 0.1 с
	const styles: Record<string, ElStyle> = {
		bg: fade(t, 45, 45.6),
		title: t < 54.4 ? fade(t, 45, 46) : HIDE, // на крупном плане заголовок срезан кадром
		'body-xray': {opacity: p(t, 45, 46) * (0.9 + 0.1 * Math.sin(t * 3)), transform: `translateY(${wave(t, 4, 4)}px)`},
		// щелчки справа: 46–50 каждые 0.5 с, дальше — реже, раз в 1.2 с
		'clicks-in': ripple(t < 50 ? cyc(t, 46, 0.5) : cyc(t, 50, 1.2), [1700, 560]),
		lungs: {
			opacity: p(t, 52, 52.4),
			transform: `scale(${lungs * (1 + 0.03 * Math.sin(t * 2.4))})`,
			origin: [760, 440],
			filter: glow(t >= 52 ? 0.5 + 0.5 * Math.sin(Math.PI * p(t, 52, 53.5)) : 0, '#9fe6ff'),
		},
		'label-lungs': {...fade(t, 52.4, 53), text: 'лёгкие'},
		bones: {opacity: p(t, 54.6, 55.4), filter: glow(Math.sin(Math.PI * p(t, 54.6, 55.8)), '#efe6d2')},
		tank: {opacity: p(t, 56.4, 57), transform: `translateX(${-60 * (1 - tank)}px)`},
		'label-tank': fade(t, 56.8, 57.4),
		'wetsuit-outline': t < 58.2 ? {draw: p(t, 57.4, 58.2), opacity: p(t, 57.4, 57.5)} : {opacity: 1},
		'label-wetsuit': fade(t, 57.8, 58.4),
		'chaotic-echo': chaos
			? {
					opacity: p(t, 58.2, 58.5) * (rand(step) > 0.15 ? 1 : 0.35),
					transform: `translate(${(rand(step * 3 + 1) - 0.5) * 20}px, ${(rand(step * 7 + 2) - 0.5) * 20}px)`,
					filter: rand(step * 5 + 3) > 0.6 ? 'hue-rotate(160deg) brightness(1.3)' : undefined,
				}
			: HIDE,
		'label-alien': HIDE,
	};
	return (
		<SvgScene
			dir={`${DIR}/scene-03_human-echo`}
			layers={['00_background', '10_body-xray', '20_lungs', '30_bones', '40_tank', '50_wetsuit', '60_chaotic-echo', '70_clicks-in', '90_labels']}
			camera={(tt) => {
				// Фаза 2 (с «иная плотность костей») — план крупнее, на человека и эхо: смена крупности на склейке.
				const z = tz(tt);
				return z < 54.4
					? {scale: 1.02 + 0.04 * p(z, 45, 54.4), focus: [960, 540]}
					: {scale: 1.17 + 0.04 * p(z, 54.4, 61), focus: [mix(820, 860, p(z, 54.4, 61)), 590]};
			}}
			animate={() => styles}
		/>
	);
};

// ─── Сцена 04 — Норвегия: люди как дорожные конусы (80–115) ───────
export const Scene04: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const cones = p(t, 91, 92.4, ease.spring(10, 1.6));
	// Косатка 2 на «сканируют людей» поднимается к человеку и уходит дугой назад.
	const up = Math.sin(Math.PI * p(t, 87, 89.4, ease.inOutSine));
	const styles: Record<string, ElStyle> = {
		bg: fade(t, 80, 80.6),
		title: fade(t, 80, 81),
		'herring-ball': {opacity: p(t, 80, 81), transform: `rotate(${wave(t, 6, 5)}deg) scale(${1 + 0.02 * Math.sin(t * 1.7)})`, origin: [960, 700]},
		'label-herring': {...fade(t, 84, 85), text: 'сельдь'},
		cones: {opacity: p(t, 91, 91.3), transform: `translateY(${60 * (1 - cones)}px)`},
		'avoid-paths': t < 92.4 ? {draw: p(t, 91.4, 92.4), opacity: p(t, 91.4, 91.5)} : {dash: {array: '14 10', offset: -40 * (t - 92.4)}},
		'label-cones': HIDE,
	};
	// Косяк «кипит»: у рыбок свой transform в SVG, поэтому мерцают бликами (opacity), а не смещаются.
	for (let i = 1; i <= 16; i++) {
		styles[`#herring-ball > *:nth-child(${i * 9})`] = {opacity: 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * (5 + i * 0.4) + i))};
	}
	// Косатки кружат по эллипсу вокруг косяка (смещение от их исходной позиции).
	[1, 2, 3].forEach((i) => {
		const a = (2 * Math.PI * (t - 80)) / 14 + i * 2.1;
		let dx = 140 * Math.cos(a);
		let dy = 50 * Math.sin(a);
		if (i === 2) {
			dx += (940 - 1260) * up;
			dy += (420 - 620) * up;
		}
		styles[`orca-${i}`] = {opacity: p(t, 81, 82), transform: `translate(${dx}px, ${dy}px)`};
	});
	[1, 2, 3].forEach((i) => {
		styles[`snorkeler-${i}`] = {opacity: p(t, 80, 81), transform: `translate(${wave(t, 5 + i, 8, i * 0.2)}px, ${wave(t, 2.2 + i * 0.3, 5, i * 0.3)}px)`};
	});
	return (
		<SvgScene
			dir={`${DIR}/scene-04_norway-cones`}
			layers={['00_background', '10_herring-ball', '20_orcas', '30_snorkelers', '40_cones', '50_paths', '90_labels']}
			camera={(tt) => ({scale: 1.02 + 0.05 * p(tz(tt), 80, 95), origin: [960, 0]})}
			animate={() => styles}
		/>
	);
};

// ─── Сцена 05 — 1972: ошибка в мутной воде (115–132) ──────────────
export const Scene05: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const rise = p(t, 118, 121.4, ease.inOutSine);
	const flashK = p(t, 121.6, 122.2);
	const shake = t >= 121.6 && t < 122.4 ? (1 - p(t, 121.6, 122.4)) * 14 : 0;
	const step = Math.floor(t * 30);
	const styles: Record<string, ElStyle> = {
		bg: fade(t, 115, 115.6),
		murk: {opacity: p(t, 115, 116), transform: `translate(${wave(t, 9, 30)}px, ${wave(t, 7, 12, 0.25)}px)`},
		surfer: {opacity: p(t, 115, 116), transform: `translateY(${wave(t, 2.6, 6)}px) rotate(${wave(t, 3.1, 0.8)}deg)`, origin: [1120, 220]},
		title: {...fade(t, 116, 117), text: '1972 · Пойнт-Сюр, Калифорния'},
		orca: {opacity: mix(0.2, 1, rise) * p(t, 117.6, 118.2), transform: `translateY(${300 * (1 - rise)}px)`},
		'bite-flash':
			t < 121.6
				? HIDE
				: {opacity: 1 - 0.6 * p(t, 122.4, 123.4), transform: `scale(${flashK < 0.5 ? mix(0.5, 1.2, flashK * 2) : mix(1.2, 1, (flashK - 0.5) * 2)})`, origin: [830, 300]},
		'label-mistake': HIDE,
	};
	return (
		<AbsoluteFill style={{transform: `translate(${(rand(step) - 0.5) * 2 * shake}px, ${(rand(step + 99) - 0.5) * 2 * shake}px)`}}>
			<SvgScene
				dir={`${DIR}/scene-05_1972-bite`}
				layers={['00_background', '10_murk', '20_surfer', '30_orca', '40_bite-flash', '90_labels']}
				camera={(tt) => ({scale: 1.04 + 0.05 * p(tz(tt), 115, 125)})}
				animate={() => styles}
			/>
			<Flash opacity={Math.max(0, 1 - Math.abs(t - 121.65) / 0.12) * 0.35} color="#ff5a4f" />
		</AbsoluteFill>
	);
};

// ─── Сцена 06 — И сразу отпустила (132–150) ───────────────────────
export const Scene06: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const k1 = p(t, 138.4, 140.6, ease.inOutCubic);
	const k2 = p(t, 140.6, 143, ease.inCubic);
	const dx = -340 * (1 - k1) + 200 * k2;
	const dy = -320 * (1 - k1) + 200 * k2;
	const sense = p(t, 133.4, 134.4, ease.outBack(1.4));
	const styles: Record<string, ElStyle> = {
		bg: fade(t, 132, 132.3),
		murk: {transform: `translate(${wave(t, 9, 30)}px, ${wave(t, 7, 12, 0.25)}px)`},
		surfer: {transform: `translateY(${wave(t, 2.6, 6)}px) rotate(${wave(t, 3.1, 0.8)}deg)`, origin: [1120, 220]},
		orca: {opacity: 1 - p(t, 142, 143.4), transform: `translate(${dx + (t < 138.4 ? wave(t, 0.9, 3) : 0)}px, ${dy}px)`},
		'sense-icons': {opacity: p(t, 133.4, 134), transform: `scale(${mix(0.8, 1, sense)})`, origin: [400, 290]},
		'#sense-icons text:nth-of-type(3)': {text: 'кость'},
		'release-arrow': {draw: p(t, 138, 139), opacity: p(t, 138, 138.1)},
		'label-release': HIDE, // перекрывается уходящей косаткой, почти дословно повторяет диктора
		'label-taboo': HIDE,
	};
	return (
		<SvgScene
			dir={`${DIR}/scene-06_1972-release`}
			layers={['00_background', '10_murk', '20_surfer', '30_orca-leaving', '40_signals', '50_release', '90_labels']}
			camera={(tt) => ({scale: 1.02 + 0.05 * p(tz(tt), 132, 146)})}
			animate={() => styles}
		/>
	);
};

/** Звуковые акценты ТЗ (время ТЗ). Без дыхания акваланга и гула. */
export const SCENE_SFX: {tz: number; src: string; volume: number}[] = [
	{tz: 4.0, src: 'sfx/clicks.wav', volume: 0.4},
	{tz: 7.0, src: 'sfx/click.wav', volume: 0.3},
	{tz: 9.0, src: 'sfx/ding.wav', volume: 0.2},
	{tz: 27.0, src: 'sfx/whoosh.wav', volume: 0.2},
	{tz: 46.0, src: 'sfx/clicks.wav', volume: 0.4},
	{tz: 58.2, src: 'sfx/buzz.wav', volume: 0.25},
	{tz: 86.6, src: 'sfx/orca-calls-a.wav', volume: 0.2},
	{tz: 87.0, src: 'sfx/clicks.wav', volume: 0.35},
	{tz: 91.0, src: 'sfx/clack.wav', volume: 0.3},
	{tz: 121.6, src: 'sfx/thud.wav', volume: 0.45},
	{tz: 121.7, src: 'sfx/slap.wav', volume: 0.3},
	{tz: 138.4, src: 'sfx/whoosh.wav', volume: 0.25},
];
