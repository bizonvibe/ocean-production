import {OffthreadVideo, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {SvgScene, type ElStyle} from '../../../svg/SvgScene';
import {ease, mix, p, wave, type TimeMap} from '../../../svg/motion';
import {CreditTag} from '../../../templates/Footage';
import {BASE, DIR} from './paths';

/**
 * Глава 7 «Гонка холодной войны и трофейный рекорд» («Тайны Тонга») — 8 сцен по ТЗ ocean-animations
 * (projects/tonga-trench/07_gonka-kholodnoy-voyny/README.md). Времена в коде — секунды ТЗ (0–135).
 * Сцена 6 дополнена фазой 74–79: Бездна Горизонт (экспедиция судна «Горизонт», 1952) — по исправленному тексту.
 * Подписи, дублирующие диктора или противоречащие исправленному тексту, скрыты или заменены:
 * «спорт политических систем», «США нужен реванш», «нужен неоспоримый рекорд», «второе место не даёт заголовков» —
 * скрыты; «100 % денег…» → «львиная доля денег и прессы», «0 %» → «судно «Горизонт» · 1952» / «Бездна Горизонт» / «крохи»;
 * «конструктор — Огюст Пикар · ВМС США» → «проект Огюста Пикара · куплен ВМС США в 1958»; рамка под портрет Пикара
 * скрыта (портрета в стоках нет); в рамку хроники сцены 1 подставлена кинохроника Universal (1957).
 */
type P = {tz: TimeMap};

const useT = (tz: TimeMap) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	return tz(f / fps);
};
const fade = (t: number, t0: number, t1: number): ElStyle => ({opacity: p(t, t0, t1, ease.outCubic)});
const pop = (t: number, t0: number, origin: [number, number]): ElStyle => ({
	opacity: p(t, t0, t0 + 0.2),
	transform: `scale(${mix(0.6, 1, p(t, t0, t0 + 0.4, ease.outBack(1.6)))})`,
	origin,
});
const grain = (t: number): ElStyle => ({transform: `translate(${Math.round(wave(t, 0.13, 3))}px, ${Math.round(wave(t, 0.17, 3, 0.3))}px)`});
const HIDE: ElStyle = {opacity: 0};
const OVER = ['80_vignette', '90_labels', '95_grain'];

/** Подпись источника внутри анимации: с запасом от края, чтобы «живая камера» (наезд до 12 %) не вытолкнула её из кадра. */
const InsetCredit: React.FC<{text: string}> = ({text}) => (
	<div style={{position: 'absolute', inset: '0 70px 70px 0'}}>
		<CreditTag text={text} />
	</div>
);

// ─── Сцена 01 — Назад в холодную войну (0–17) ──────────────────────
export const Scene01: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const frame = p(t, 3, 5, ease.outCubic);
	return (
		<>
			<SvgScene
				dir={`${DIR}/scene-01_cold-war`}
				layers={['00_sepia', '20_archive', '80_vignette', '90_labels', '95_grain']}
				camera={(tt) => ({scale: mix(1.0, 1.08, ease.inOutSine(p(tz(tt), 0, 17))), origin: [960, 520]})}
				cameraExclude={OVER}
				animate={() => ({
					sepia: {filter: `brightness(${0.9 + 0.05 * Math.sin(t * 7) + 0.03 * Math.sin(t * 23)})`},
					'archive-1950s': {opacity: frame, transform: `scale(${mix(0.94, 1, frame)})`, origin: [960, 520]},
					'label-era': {...fade(t, 10, 11), transform: `translateY(${mix(16, 0, p(t, 10, 11, ease.outCubic))}px)`},
					'film-grain': grain(t),
				})}
			>
				{/* Хроника в рамке: кинохроника Universal-International о запуске Спутника (анимированная ракета на старте). */}
				<div style={{position: 'absolute', left: 362, top: 182, width: 1196, height: 676, overflow: 'hidden', opacity: frame}}>
					<OffthreadVideo
						src={staticFile(`${BASE}/stock/универсал-кинохроника-спутник-1957.mp4`)}
						trimBefore={Math.round(9.2 * 30)}
						muted
						style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'sepia(0.55) contrast(1.1) brightness(0.95)'}}
					/>
				</div>
			</SvgScene>
			<InsetCredit text="Newsreel: Universal-International News (1957), public domain / Wikimedia Commons" />
		</>
	);
};

// ─── Сцена 02 — Космос и глубина (17–35) ───────────────────────────
export const Scene02: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const lift = p(t, 26, 31, ease.inQuad);
	const dive = p(t, 30, 35, ease.inOutSine);
	return (
		<SvgScene
			dir={`${DIR}/scene-02_space-and-depth`}
			layers={['00_split', '10_stars', '20_rocket', '30_bathyscaphe', '40_divider', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.02, 1.08, ease.inOutSine(p(tz(tt), 17, 35))), origin: [960, 520]})}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => ({
				stars: {opacity: 0.8 + 0.2 * Math.sin(t * 2.3), transform: `translateY(${10 * p(t, 17, 35)}px)`},
				rocket: {transform: `translate(${wave(t, 0.09, 1.5 * p(t, 24, 26))}px, ${-200 * lift - 260 * p(t, 31, 35, ease.inQuad)}px)`},
				flame: {opacity: p(t, 24.5, 25.5) * (0.75 + 0.25 * Math.sin(t * 31)), transform: `translateY(${-200 * lift - 260 * p(t, 31, 35, ease.inQuad)}px) scaleY(${1 + 0.6 * p(t, 25, 27)})`, origin: [560, 360]},
				'rocket-exhaust': {opacity: 0.6 + 0.4 * p(t, 25, 28), transform: `scale(${mix(0.9, 1.25, p(t, 24, 33, ease.outCubic))}) translateX(${wave(t, 9, 6)}px)`, origin: [560, 420]},
				bathyscaphe: {transform: `translateY(${mix(-100, 100, dive) + wave(t, 3.4, 4)}px) rotate(${wave(t, 4.6, 1.2)}deg)`, origin: [1360, 800]},
				'label-space': {...fade(t, 26, 26.8), transform: `translateY(${mix(14, 0, p(t, 26, 26.8, ease.outCubic))}px)`},
				// Подпись «глубина» перенесена к батискафу: в ТЗ её закрывает облако пара ракеты.
				'label-depth': {...fade(t, 30, 30.8), transform: `translate(800px, ${mix(14, 0, p(t, 30, 30.8, ease.outCubic)) - 180}px)`},
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 03 — Спорт политических систем (35–54) ─────────────────
const CARD_T = [37, 38.4, 39.8]; // карточки появляются («жизнь», «геологию»)
const CROSS_T = [44, 45.6, 47.2]; // перечёркиваются («экосистемам», «биологии», «геологии»)
export const Scene03: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const card = (i: number): ElStyle => ({
		opacity: p(t, CARD_T[i], CARD_T[i] + 0.4),
		transform: `translateX(${mix(-60, 0, p(t, CARD_T[i], CARD_T[i] + 0.6, ease.outCubic))}px) rotate(${(i - 1) * 0.6 * (1 - p(t, CROSS_T[i], CROSS_T[i] + 0.3))}deg)`,
		origin: [480, 360 + i * 170],
		filter: `saturate(${mix(1, 0.4, p(t, CROSS_T[i], CROSS_T[i] + 0.4))}) brightness(${mix(1, 0.75, p(t, CROSS_T[i], CROSS_T[i] + 0.4))})`,
	});
	const rise = p(t, 49, 50.4, ease.outBack(1.3));
	return (
		<SvgScene
			dir={`${DIR}/scene-03_sport-of-systems`}
			layers={['00_studio', '05_key-light', '20_objects', '80_vignette', '90_labels', '95_grain']}
			camera={(tt) => {
				const z = tz(tt);
				const k = ease.inOutCubic(p(z, 48, 50.5));
				return {scale: mix(1.06, 1.12, p(z, 35, 54)), focus: [mix(910, 1060, k), 520]};
			}}
			cameraExclude={OVER}
			animate={() => ({
				'key-light': {opacity: 0.85 + 0.15 * Math.sin(t * 0.9)},
				'card-0': card(0),
				'card-1': card(1),
				'card-2': card(2),
				'#card-0 line': {draw: p(t, CROSS_T[0], CROSS_T[0] + 0.25)},
				'#card-1 line': {draw: p(t, CROSS_T[1], CROSS_T[1] + 0.25)},
				'#card-2 line': {draw: p(t, CROSS_T[2], CROSS_T[2] + 0.25)},
				trophy: {
					opacity: p(t, 49, 49.4),
					transform: `translateY(${mix(200, 0, rise) + wave(t, 3.2, 4) * p(t, 50.4, 51)}px)`,
					filter: `brightness(${1 + 0.45 * Math.max(0, 1 - Math.abs(t - 51) / 0.5) + 0.08 * Math.sin(t * 2)})`,
				},
				// Подпись дублирует диктора — скрыта.
				'label-sport': HIDE,
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 04 — Спутник, 4 октября 1957 (54–66) ────────────────────
export const Scene04: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const fly = p(t, 54, 57, ease.outCubic);
	return (
		<SvgScene
			dir={`${DIR}/scene-04_sputnik`}
			layers={['00_space', '10_earth', '20_clouds', '30_light', '40_sputnik', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.0, 1.1, ease.inOutSine(p(tz(tt), 54, 66))), origin: [1100, 480]})}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => ({
				land: {transform: `translateX(${-30 * p(t, 54, 66)}px)`},
				ocean: {transform: `translateX(${-30 * p(t, 54, 66)}px)`},
				clouds: {transform: `translateX(${-55 * p(t, 54, 66)}px)`},
				sunlight: {opacity: 0.8 + 0.2 * Math.sin(t * 0.7)},
				sputnik: {
					transform: `translate(${mix(-600, 0, fly) + 90 * p(t, 57, 66)}px, ${mix(80, 0, fly) - 20 * p(t, 57, 66)}px) rotate(${8 * Math.sin(t * 0.8)}deg)`,
					origin: [1100, 420],
					filter: `brightness(${1 + 0.25 * Math.max(0, Math.sin(t * 1.6))})`,
				},
				'label-sputnik': pop(t, 56.5, [1100, 190]),
				// «США нужен реванш» дублирует диктора — скрыта.
				'label-revenge': HIDE,
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 05 — Нужен абсолютный рекорд (66–74) ───────────────────
export const Scene05: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const up = p(t, 66.6, 68.6, ease.outCubic);
	const shine = p(t, 70, 71.4, ease.inOutSine);
	return (
		<SvgScene
			dir={`${DIR}/scene-05_absolute-record`}
			layers={['00_water', '05_light-rays', '20_plaque', '70_snow', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.0, 1.1, ease.inOutSine(p(tz(tt), 66, 74))), origin: [960, 520]})}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => ({
				'light-rays': {opacity: 0.7 + 0.3 * Math.sin(t * 0.9), transform: `translateX(${wave(t, 7, 18)}px)`},
				'record-plaque': {
					opacity: up,
					transform: `translateY(${mix(120, 0, up) + wave(t, 4, 6)}px) scale(${mix(0.6, 1, up)}) rotate(${wave(t, 5.5, 0.8)}deg)`,
					origin: [960, 520],
					filter: `brightness(${1 + 0.35 * Math.max(0, 1 - Math.abs(shine - 0.5) * 2.5)})`,
				},
				'marine-snow': {transform: `translateY(${70 * p(t, 66, 74)}px)`},
				// Подпись дублирует диктора — скрыта.
				'label-need': HIDE,
				'film-grain': grain(t),
			})}
		>
			{/* Блик пробегает по табличке слева направо («неоспоримый рекорд»). */}
			<svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0, opacity: up}}>
				<defs>
					<clipPath id="ch07-plaque">
						<rect x={560} y={300} width={800} height={440} rx={24} />
					</clipPath>
					<linearGradient id="ch07-shine" x1="0" x2="1">
						<stop offset="0" stopColor="#fff" stopOpacity={0} />
						<stop offset="0.5" stopColor="#fff" stopOpacity={0.55} />
						<stop offset="1" stopColor="#fff" stopOpacity={0} />
					</linearGradient>
				</defs>
				<g clipPath="url(#ch07-plaque)" style={{transform: `translateY(${mix(120, 0, up) + wave(t, 4, 6)}px)`}}>
					<rect x={mix(360, 1400, shine)} y={260} width={180} height={520} fill="url(#ch07-shine)" transform={`skewX(-20)`} style={{transformOrigin: '960px 520px'}} opacity={shine > 0 && shine < 1 ? 1 : 0} />
				</g>
			</svg>
		</SvgScene>
	);
};

// ─── Сцена 06 — Бездна Горизонт (74–79) → Марианская глубже (79–88) → деньги — Марианской (88–101) ─
const BILLS = 22;
export const Scene06: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const bill = (k: number): ElStyle => {
		const t0 = 88 + k * 0.12;
		const d = p(t, t0, t0 + 0.45, ease.outBack(1.2));
		return {opacity: p(t, t0, t0 + 0.08), transform: `translateY(${mix(-420, 0, d)}px)`};
	};
	const styles: Record<string, ElStyle> = {};
	for (let k = 0; k < BILLS; k++) {
		styles[`#money-mariana rect:nth-of-type(${2 * k + 1})`] = bill(k);
		styles[`#money-mariana rect:nth-of-type(${2 * k + 2})`] = bill(k);
	}
	const blink = t > 96 ? 0.55 + 0.45 * Math.abs(Math.cos((t - 96) * 3.2)) : 1;
	return (
		<SvgScene
			dir={`${DIR}/scene-06_all-money-to-mariana`}
			layers={['00_studio', '05_key-light', '20_money', '30_empty', '90_labels', '95_grain']}
			camera={(tt) => {
				const z = tz(tt);
				const k = ease.inOutCubic(p(z, 78.5, 80.5));
				return {scale: mix(1.3, 1.02, k) + 0.04 * p(z, 80.5, 101) + 0.05 * p(z, 76, 78.4), focus: [mix(1150, 960, k), mix(640, 540, k)]};
			}}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => ({
				...styles,
				'key-light': {opacity: 0.85 + 0.15 * Math.sin(t * 0.8)},
				'tonga-empty': {opacity: p(t, 74.6, 75.4) * blink},
				'label-tonga': fade(t, 75, 75.8),
				'#label-tonga text:nth-of-type(2)': {
					opacity: t < 95.8 ? p(t, 76.6, 77.2) * (1 - p(t, 78.4, 78.8)) : p(t, 96, 96.4),
					text: t < 77.7 ? 'судно «Горизонт» · 1952' : t < 95.8 ? 'Бездна Горизонт' : 'крохи',
				},
				'label-mariana': {...fade(t, 79, 79.8), transform: 'translateY(-70px)'},
				'#label-mariana text:nth-of-type(2)': {opacity: p(t, 88.5, 89.2), text: 'львиная доля денег и прессы'},
				'label-100m': {...pop(t, 80.2, [960, 995]), transform: `translateY(-130px) scale(${mix(0.6, 1, p(t, 80.2, 80.6, ease.outBack(1.6)))})`},
				'film-grain': grain(t),
			})}
		>
			{/* Промер 1952 года: лот уходит с поверхности ко дну Тонги, эхо-импульсы на дне («измерил»). */}
			<svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0, opacity: 1 - p(t, 78.2, 78.8)}}>
				<line x1={1380} y1={120} x2={1380} y2={mix(120, 836, p(t, 76.6, 77.5, ease.inOutSine))} stroke="#cfe6f4" strokeOpacity={0.7} strokeWidth={3} strokeDasharray="14 10" strokeDashoffset={-t * 40} />
				{[0, 1, 2].map((i) => {
					const ph = t < 77.4 ? -1 : ((t - 77.4 - i * 0.35) % 1.05) / 1.05;
					return ph < 0 ? null : <ellipse key={i} cx={1380} cy={840} rx={mix(10, 170, ph)} ry={mix(3, 40, ph)} fill="none" stroke="#9fd8ff" strokeWidth={3} opacity={1 - ph} />;
				})}
			</svg>
		</SvgScene>
	);
};

// ─── Сцена 07 — Второе место без заголовков (101–110) ─────────────
export const Scene07: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const inF = p(t, 101.6, 102.4, ease.outCubic);
	const inT = p(t, 105.6, 106.4, ease.outCubic);
	return (
		<SvgScene
			dir={`${DIR}/scene-07_no-headlines`}
			layers={['00_studio', '05_key-light', '20_papers', '80_vignette', '90_labels', '95_grain']}
			camera={(tt) => ({scale: mix(1.0, 1.1, ease.inOutSine(p(tz(tt), 101, 110))), origin: [1200, 640]})}
			cameraExclude={OVER}
			animate={() => ({
				'key-light': {opacity: 0.85 + 0.15 * Math.sin(t * 0.8)},
				'paper-front': {opacity: p(t, 101.6, 101.8), transform: `rotate(${mix(-16, 0, inF)}deg) scale(${mix(1.4, 1, inF)})`, origin: [710, 520]},
				'paper-tonga': {opacity: p(t, 105.6, 105.8), transform: `translateX(${mix(620, 0, inT)}px) rotate(${mix(8, 0, inT)}deg)`, origin: [1500, 710]},
				// Подпись дублирует диктора — скрыта.
				'label-second': HIDE,
				'film-grain': grain(t),
			})}
		/>
	);
};

// ─── Сцена 08 — Батискаф «Триест» (110–135) ───────────────────────
export const Scene08: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const lower = p(t, 113.5, 117, ease.inOutSine);
	const sink = p(t, 128.5, 134.5, ease.inQuad);
	const dy = mix(-120, 0, lower) + 260 * sink + (t > 117 && t < 128.5 ? wave(t, 3, 4) : 0);
	const sway = (1 - lower) * wave(t, 2.6, 2) + (t > 117 ? wave(t, 3.8, 0.8) : 0);
	const splash = p(t, 117, 118.6, ease.outCubic);
	const cable = 1 - p(t, 127.5, 128.5);
	return (
		<SvgScene
			dir={`${DIR}/scene-08_trieste-launch`}
			layers={['00_sky', '10_ship', '20_trieste', '30_cable', '40_waves', '60_archive', '90_labels', '95_grain']}
			camera={(tt) => {
				const z = tz(tt);
				const d = ease.inOutCubic(p(z, 128.5, 135));
				return {scale: mix(1.02, 1.08, p(z, 110, 128)) + 0.25 * d, focus: [mix(1000, 920, p(z, 110, 128)), 540 + 130 * d]};
			}}
			cameraExclude={['90_labels', '95_grain']}
			animate={() => ({
				sky: {transform: `translateX(${-20 * p(t, 110, 135)}px)`},
				ship: {transform: `translateY(${wave(t, 5, 3)}px) rotate(${wave(t, 6, 0.4)}deg)`, origin: [1200, 600]},
				trieste: {transform: `translateY(${dy}px) rotate(${sway}deg)`, origin: [900, 640], opacity: 1 - 0.65 * sink},
				// Трос рисуем сами: конец идёт за батискафом.
				'crane-cable': HIDE,
				waves: {transform: `translateX(${wave(t, 4, 14)}px)`},
				// Портрета Пикара в стоках нет — рамка скрыта.
				'archive-piccard': HIDE,
				'label-trieste': {opacity: p(t, 117.4, 118.2) * (1 - p(t, 128, 129)), transform: `translateY(${mix(-70, -90, p(t, 117.4, 118.2, ease.outCubic))}px)`},
				'#label-trieste text:nth-of-type(2)': {text: 'проект Огюста Пикара · куплен ВМС США в 1958'},
				'film-grain': grain(t),
			})}
		>
			<svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
				<path d={`M1820,340 L1320,300 L905,${540 + dy}`} stroke="#222" strokeWidth={3} fill="none" opacity={cable} />
				{/* Брызги при касании воды. */}
				<g opacity={splash > 0 ? 1 - splash : 0}>
					<ellipse cx={900} cy={606} rx={mix(120, 420, splash)} ry={mix(10, 34, splash)} fill="none" stroke="#f4f8fb" strokeWidth={6} />
					<ellipse cx={900} cy={600} rx={mix(80, 300, splash)} ry={mix(20, 60, splash)} fill="#ffffff" opacity={0.35} />
				</g>
			</svg>
		</SvgScene>
	);
};
