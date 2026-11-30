import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {ease, mix, p, rand, wave, type TimeMap} from '../../../svg/motion';
import {fonts} from '../../../theme';
import {CreditTag} from '../../../templates/Footage';
import {BLOOP_SPEC} from './bloopSpec';
import {LAND, latY, lonX} from './land';

/**
 * Глава 12 «Акустический океан — голоса гидрофонов» (сценарий «Тайны глубоководных гигантов»).
 * Раскадровки в ocean-animations нет — сцены нарисованы здесь в стиле глав 1–11
 * (глубокий синий, бирюзовые линии, коралловые акценты, «морской снег»).
 * Время — собственная шкала сцены в секундах (растягивается по якорям озвучки).
 * Текст в кадре — только цифры, единицы и короткие подписи сравнений.
 * Карта: Natural Earth 1:110m (public domain); спектрограмма посчитана из записи NOAA PMEL.
 */
type P = {tz: TimeMap};

const TURQ = '#46e0d4';
const CORAL = '#ff7a5c';
const ICE = '#dff6ff';
const WHALE = '#6f9fc4';
const BG = 'radial-gradient(ellipse at 50% 40%, #0a2a47 0%, #04162a 55%, #010409 95%)';

const useT = (tz: TimeMap) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	return tz(f / fps);
};

const Snow: React.FC<{t: number; n?: number; o?: number; seed?: number}> = ({t, n = 90, o = 0.45, seed = 1200}) => (
	<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
		{Array.from({length: n}, (_, i) => {
			const x = (rand(i + seed) * 1920 + wave(t, 7 + rand(i + 7) * 6, 16, rand(i + 3))) % 1920;
			const y = ((((rand(i + seed + 11) * 1080 + t * (6 + rand(i + 5) * 12)) % 1180) + 1180) % 1180) - 50;
			return <circle key={i} cx={x} cy={y} r={0.8 + rand(i + 13) * 2} fill="#cfefff" opacity={o * (0.3 + 0.7 * rand(i + 17))} />;
		})}
	</svg>
);

const Txt: React.FC<{x: number; y: number; o: number; size?: number; color?: string; anchor?: 'start' | 'middle' | 'end'; children: React.ReactNode}> = ({
	x,
	y,
	o,
	size = 40,
	color = '#e6f7ff',
	anchor = 'middle',
	children,
}) => (
	<text x={x} y={y} fontFamily={fonts.display} fontSize={size} fontWeight={700} fill={color} textAnchor={anchor} opacity={o}>
		{children}
	</text>
);

/** Усатый кит, нос вправо: длина 100 единиц (хвост x=0 … нос x=100), центр по y=0. */
export const BaleenWhale: React.FC<{t: number; color?: string; dashed?: boolean}> = ({t, color = WHALE, dashed = false}) => {
	const fl = wave(t, 3.2, 2.2);
	const body = `M100,0 C97,-6 82,-10 62,-10 C42,-10 24,-6 10,-2 L5,-1 C3,${-6 + fl} -1,${-10 + fl} -6,${-12 + fl} C-4,${-6 + fl} -2,-2 0,0 C-2,2 -4,${6 + fl} -6,${12 + fl} C-1,${10 + fl} 3,${6 + fl} 5,1 L10,2 C24,6 42,9 62,9 C82,9 97,5 100,0 Z`;
	return dashed ? (
		<path d={body} fill="none" stroke={color} strokeWidth={0.5} strokeDasharray="2 1.6" />
	) : (
		<g>
			<path d={body} fill={color} />
			<path d="M70,5 C66,13 60,17 55,18 C59,12 62,8 63,6 Z" fill={color} />
			<path d="M25,-5 L20,-8.5 L18,-4 Z" fill={color} />
			<path d="M64,1 C78,2 90,2 99,0" stroke="#0d2236" strokeWidth={0.5} fill="none" opacity={0.6} />
		</g>
	);
};

const MapBase: React.FC<{o?: number}> = ({o = 1}) => (
	<g opacity={o}>
		{/* сетка широт/долгот */}
		{[-60, -30, 0, 30, 60].map((la) => (
			<line key={`la${la}`} x1={0} x2={1920} y1={latY(la)} y2={latY(la)} stroke={TURQ} strokeWidth={1} opacity={0.08} />
		))}
		{[-180, -150, -120, -90, -60, -30, 0, 150].map((lo) => (
			<line key={`lo${lo}`} y1={0} y2={1080} x1={lonX(lo)} x2={lonX(lo)} stroke={TURQ} strokeWidth={1} opacity={0.08} />
		))}
		<path d={LAND} fill="#123a55" stroke={TURQ} strokeWidth={1.2} strokeOpacity={0.35} />
	</g>
);

// ─── Сцена 1 — скорость звука: одна дистанция в воздухе и в воде (0–14) ───
/**
 * Фаза A (0–8): две дорожки одинаковой длины (1,5 км). Импульсы стартуют одновременно;
 * в воде фронт доходит за 1 с, в воздухе — за 4,4 с (честное соотношение 1500 / 340).
 * Фаза B (8–14): дорожки превращаются в полоски скоростей 340 и 1500 м/с в одном масштабе.
 */
export const SceneSpeed: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const X0 = 260;
	const X1 = 1660;
	const yAir = 380;
	const yWat = 700;
	const lanes = p(t, 0.2, 1.4, ease.outCubic);
	const go = 2.2; // старт импульсов
	const K = 1.3; // секунд сцены на 1 с реального пробега
	const tw = p(t, go, go + 1.0 * K); // вода: 1 с
	const ta = p(t, go, go + (1500 / 340) * K); // воздух: 4,4 с
	const outA = p(t, 8.2, 9.2, ease.inOutCubic);
	const bars = p(t, 9.0, 11.2, ease.outCubic);
	const lab = p(t, 10.6, 11.6, ease.outCubic);
	const camZ = 1 + 0.04 * p(t, 0, 14);
	const Lane: React.FC<{y: number; pr: number; color: string; fill: string; label: string; done: number; secs: string; seed: number}> = ({y, pr, color, fill, label, done, secs, seed}) => {
		const x = mix(X0, X1, pr);
		return (
			<g opacity={lanes}>
				<rect x={X0 - 40} y={y - 110} width={(X1 - X0 + 80) * lanes} height={220} rx={24} fill={fill} />
				{/* частицы среды: в воде — плотные, в воздухе — редкие */}
				{Array.from({length: seed > 5 ? 70 : 22}, (_, i) => {
					const px = X0 - 30 + rand(i + seed * 100) * (X1 - X0 + 60);
					const dx = Math.max(0, 1 - Math.abs(px - x) / 60) * 10 * (pr > 0 && pr < 1 ? 1 : 0);
					return <circle key={i} cx={px + dx} cy={y - 95 + rand(i + seed * 100 + 7) * 190 + wave(t, 5, 3, rand(i))} r={seed > 5 ? 3 : 2.4} fill={color} opacity={0.35 * lanes} />;
				})}
				{/* источник и приёмник */}
				<circle cx={X0} cy={y} r={18} fill={CORAL} />
				<circle cx={X0} cy={y} r={18 + 30 * ((t * 1.2) % 1)} fill="none" stroke={CORAL} strokeWidth={3} opacity={(1 - ((t * 1.2) % 1)) * 0.7} />
				<circle cx={X1} cy={y} r={20} fill="none" stroke={done > 0 ? TURQ : '#7fa3b8'} strokeWidth={5} />
				<circle cx={X1} cy={y} r={10 + 30 * done} fill={TURQ} opacity={done * 0.5 * (1 - 0.3 * Math.sin(t * 6))} />
				{/* фронт волны */}
				{pr > 0 && pr < 1
					? [0, 1, 2].map((k) => (
							<path
								key={k}
								d={`M${x - k * 26},${y - 80} Q${x + 40 - k * 26},${y} ${x - k * 26},${y + 80}`}
								stroke={color}
								strokeWidth={6 - k * 1.5}
								fill="none"
								opacity={0.9 - k * 0.3}
							/>
						))
					: null}
				<Txt x={X0 - 70} y={y + 14} o={lanes} size={34} anchor="end" color="#cfe6f2">
					{label}
				</Txt>
				<Txt x={X1 + 70} y={y + 14} o={done} size={44} anchor="start" color={TURQ}>
					{secs}
				</Txt>
			</g>
		);
	};
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: BG}}>
			<Snow t={t} n={60} o={0.3} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, transform: `scale(${camZ})`, transformOrigin: '960px 540px'}}>
				<g opacity={1 - outA}>
					<Lane y={yAir} pr={ta} color="#bcd9ea" fill="rgba(140,190,220,0.10)" label="воздух" done={p(t, go + 4.41 * K, go + 4.41 * K + 0.3)} secs="4,4 с" seed={1} />
					<Lane y={yWat} pr={tw} color={TURQ} fill="rgba(20,90,140,0.45)" label="вода" done={p(t, go + K, go + K + 0.3)} secs="1 с" seed={9} />
					{/* общая дистанция */}
					<g opacity={lanes}>
						<line x1={X0} x2={X1} y1={190} y2={190} stroke="#cfe6f2" strokeWidth={2} />
						<line x1={X0} x2={X0} y1={176} y2={204} stroke="#cfe6f2" strokeWidth={2} />
						<line x1={X1} x2={X1} y1={176} y2={204} stroke="#cfe6f2" strokeWidth={2} />
						<Txt x={960} y={170} o={lanes} size={36} color="#cfe6f2">
							1,5 км
						</Txt>
					</g>
				</g>
				{/* Фаза B: скорости в одном масштабе (1500 м/с = 1100 px) */}
				<g opacity={p(t, 8.8, 9.4)} transform={`translate(0 ${wave(t, 6, 4)})`}>
					{[
						{y: 430, v: 340, c: '#bcd9ea', l: 'воздух'},
						{y: 650, v: 1500, c: TURQ, l: 'вода'},
					].map((b, i) => {
						const w = (b.v / 1500) * 1100 * p(bars, i * 0.15, 0.7 + i * 0.3);
						return (
							<g key={b.l}>
								<Txt x={290} y={b.y + 14} o={1} size={34} anchor="end" color="#cfe6f2">
									{b.l}
								</Txt>
								<rect x={320} y={b.y - 50} width={w} height={100} rx={14} fill={b.c} opacity={0.85} />
								<rect x={320 + w - 30} y={b.y - 50} width={30} height={100} rx={14} fill="#ffffff" opacity={0.25 * (0.5 + 0.5 * Math.sin(t * 3 + i))} />
								<Txt x={340 + w + 20} y={b.y + 16} o={lab} size={46} anchor="start" color={b.c}>
									{`${b.v} м/с`}
								</Txt>
							</g>
						);
					})}
					{/* мерка: сколько «воздушных» полосок укладывается в «водную» */}
					{[0, 1, 2, 3].map((k) => (
						<rect key={k} x={320 + k * (340 / 1500) * 1100} y={760} width={(340 / 1500) * 1100 - 6} height={16} rx={6} fill="#bcd9ea" opacity={0.6 * p(t, 11.8 + k * 0.4, 12.2 + k * 0.4)} />
					))}
					<Txt x={320 + 4.41 * (340 / 1500) * 1100 + 30} y={782} o={p(t, 13.4, 14)} size={48} anchor="start" color={CORAL}>
						×4,4
					</Txt>
				</g>
			</svg>
		</AbsoluteFill>
	);
};

// ─── Сцена 2 — звуковой канал (SOFAR) (0–16) ───
/**
 * Разрез океана: слева профиль скорости звука с минимумом на ~1 км (ось канала).
 * Фаза A (0–5): профиль рисуется, ось канала проявляется. Фаза B (5–11): лучи от источника
 * колеблются вокруг оси, не доходя до поверхности и дна; крутой луч уходит ко дну и гаснет.
 * Фаза C (11–16): камера отъезжает — лучи уходят далеко, у далёкого приёмника вспыхивает сигнал.
 */
export const SceneSofar: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const SURF = 110;
	const KM = 175; // px на километр глубины
	const AX = SURF + KM; // ось канала ~1 км
	const SRC = 520;
	const prof = p(t, 0.4, 3.2, ease.inOutSine);
	const axis = p(t, 2.8, 4.2, ease.outCubic);
	const rays = p(t, 5.0, 11.5, ease.linear);
	const out = p(t, 10.8, 15.0, ease.inOutCubic);
	const camS = mix(1, 0.42, out);
	// скорость звука: минимум ~1480 м/с на 1 км, выше теплее, ниже растёт давление
	const c = (z: number) => (z < 1 ? 1480 + 40 * Math.pow(1 - z, 2) : 1480 + 17 * (z - 1));
	const prX = (v: number) => 130 + (v - 1470) * 3.4;
	const profPts = Array.from({length: 51}, (_, i) => {
		const z = (i / 50) * 5;
		return `${i ? 'L' : 'M'}${prX(c(z)).toFixed(1)},${(SURF + z * KM).toFixed(1)}`;
	}).join(' ');
	const RAYS = [
		{a: 60, l: 330},
		{a: 105, l: 420},
		{a: 140, l: 520},
		{a: 165, l: 600},
	];
	const reach = SRC + rays * 4200;
	const rx = (k: number) => Array.from({length: 240}, (_, i) => SRC + i * 18).filter((x) => x <= reach);
	const rcv = SRC + 2200;
	const hit = p(t, 13.2, 13.8);
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: 'linear-gradient(180deg, #0d3a5c 0%, #06223b 30%, #031426 70%, #01070f 100%)'}}>
			<Snow t={t} n={70} o={0.3} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
				{/* поверхность */}
				<path d={`M0,${SURF} ${Array.from({length: 49}, (_, i) => `L${i * 40},${SURF + wave(t + i * 0.3, 4, 4)}`).join(' ')}`} stroke="#9fd8f0" strokeWidth={3} fill="none" opacity={0.7 * (1 - out)} />
				{/* профиль скорости звука */}
				<g opacity={1 - p(t, 10.4, 11.4)}>
					<line x1={60} x2={60} y1={SURF} y2={SURF + 5 * KM} stroke="#cfe6f2" strokeWidth={2} opacity={0.4} />
					<path d={profPts} stroke={CORAL} strokeWidth={5} fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - prof} />
					<circle cx={prX(1480)} cy={AX} r={10 * axis} fill={CORAL} />
				</g>
				{/* ось канала и подпись глубины */}
				<line x1={0} x2={1920} y1={AX} y2={AX} stroke={TURQ} strokeWidth={2} strokeDasharray="14 12" strokeDashoffset={-t * 20} opacity={0.55 * axis} />
				<Txt x={70} y={AX - 18} o={axis * (1 - p(t, 10.4, 11.4))} size={34} anchor="start" color={TURQ}>
					1 км
				</Txt>
				<g transform={`translate(${SRC} ${AX}) scale(${camS}) translate(${-SRC} ${-AX})`}>
					{/* дно */}
					<path d={`M-3000,${SURF + 5 * KM} ${Array.from({length: 60}, (_, i) => `L${-3000 + i * 150},${SURF + 5 * KM - 30 * rand(i + 4)}`).join(' ')} L6000,1600 L-3000,1600 Z`} fill="#071a2a" />
					{/* поверхность далеко за кадром при отъезде */}
					<line x1={-3000} x2={6000} y1={SURF} y2={SURF} stroke="#9fd8f0" strokeWidth={3 / camS} opacity={0.7 * out} />
					{/* лучи внутри канала */}
					{RAYS.map((r, k) => {
						const xs = rx(k);
						if (xs.length < 2) return null;
						const yOf = (x: number) => AX + r.a * Math.sin((2 * Math.PI * (x - SRC)) / r.l) * (k % 2 ? -1 : 1);
						const d = xs.map((x, i) => `${i ? 'L' : 'M'}${x},${yOf(x).toFixed(1)}`).join(' ');
						const hx = xs[xs.length - 1];
						const fadeAlong = 1 - 0.25 * Math.min(1, (hx - SRC) / 4000); // потери малы, но есть
						return (
							<g key={k}>
								<path d={d} stroke={TURQ} strokeWidth={4 / camS} fill="none" opacity={0.55 * fadeAlong} />
								{rays < 1 ? <circle cx={hx} cy={yOf(hx)} r={10 / camS} fill="#e9fffb" opacity={0.9} /> : null}
							</g>
						);
					})}
					{/* крутой луч уходит из канала ко дну и рассеивается */}
					{(() => {
						const pr = p(t, 5.2, 8.5, ease.outCubic);
						const ex = SRC + 620 * pr;
						const ey = AX + (SURF + 5 * KM - AX) * Math.min(1, pr * 1.1);
						return (
							<g opacity={1 - p(t, 8.5, 10.5)}>
								<path d={`M${SRC},${AX} Q${SRC + 240},${AX + 260} ${ex},${ey}`} stroke={CORAL} strokeWidth={4 / camS} fill="none" opacity={0.6} strokeDasharray="10 10" />
								{pr > 0.95 ? [0, 1, 2].map((i) => <circle key={i} cx={ex} cy={ey} r={(20 + i * 30) * p(t, 8.5 + i * 0.2, 10)} fill="none" stroke={CORAL} strokeWidth={3} opacity={0.5 * (1 - p(t, 8.6, 10.5))} />) : null}
							</g>
						);
					})()}
					{/* источник */}
					<circle cx={SRC} cy={AX} r={22} fill={CORAL} />
					{[0, 1, 2].map((i) => {
						const ph = (t * 0.8 + i / 3) % 1;
						return <circle key={i} cx={SRC} cy={AX} r={22 + 90 * ph} fill="none" stroke={CORAL} strokeWidth={3} opacity={(1 - ph) * 0.6 * p(t, 4.6, 5.2)} />;
					})}
					{/* далёкий приёмник: гидрофон на оси канала */}
					<g opacity={p(t, 11.5, 12.5)}>
						<line x1={rcv} x2={rcv} y1={AX + 20} y2={SURF + 5 * KM} stroke="#9fb8c8" strokeWidth={4 / camS} />
						<rect x={rcv - 14 / camS} y={AX - 30 / camS} width={28 / camS} height={60 / camS} rx={10 / camS} fill="#d6e6ef" />
						<circle cx={rcv} cy={AX} r={(16 + 50 * hit) / camS} fill={TURQ} opacity={0.5 * hit * (0.7 + 0.3 * Math.sin(t * 7))} />
					</g>
				</g>
			</svg>
		</AbsoluteFill>
	);
};

// ─── Сцена 3 — карта гидрофонов и путь «Блупа» (0–24) ───
const SOSUS: [number, number][] = [
	[-73, 35],
	[-64, 32],
	[-55, 44],
	[-22, 62],
	[-12, 55],
	[-126, 41],
	[-131, 49],
	[-158, 21],
	[-176, 51],
	[-163, 54],
];
const SHORE: [number, number][] = [
	[-76, 36],
	[-64.7, 32.3],
	[-53, 47],
	[-21, 64],
	[-10, 54],
	[-124, 41],
	[-125, 49],
	[-157, 21],
	[-176.6, 51.9],
	[-162, 55],
];
const SCI: [number, number][] = [
	[-110, 8],
	[-110, -8],
	[-125, 0],
	[-95, 8],
	[-95, -8],
	[-40, 15],
	[-45, 25],
	[-35, 35],
	[160, 15],
	[147, 35],
];
const BLOOP_SRC: [number, number] = [-100, -50];
const BLOOP_RX = SCI.slice(0, 5);

/**
 * Фаза A (0–6): карта; военные гидрофоны (коралловые) с кабелями к берегу, «пинги».
 * Фаза B (6–10): научные гидрофоны (бирюзовые). Фаза C (10–16): звуки — песня кита,
 * подводное землетрясение, треск айсберга. Фаза D (16–24): наезд на юг Тихого океана,
 * кольца звука «Блупа» от Антарктиды доходят до гидрофонов у экватора.
 */
export const SceneMap: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const mapO = p(t, 0, 1.4, ease.outCubic);
	const zoomD = p(t, 15.6, 18.0, ease.inOutCubic);
	const fx = lonX(-104);
	const fy = latY(-22);
	const camS = mix(1.02 + 0.04 * p(t, 0, 15), 1.9, zoomD);
	const cx = mix(960, fx, zoomD);
	const cy = mix(540, fy, zoomD);
	const evO = p(t, 10, 11) * (1 - p(t, 15.4, 16.2));
	const ringR = (t - 18.2) * 260; // радиус фронта «Блупа», px карты
	const src = [lonX(BLOOP_SRC[0]), latY(BLOOP_SRC[1])];
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: 'radial-gradient(ellipse at 50% 50%, #0a2c4a 0%, #041a30 60%, #020a14 100%)'}}>
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
				<g transform={`translate(960 540) scale(${camS}) translate(${-cx} ${-cy})`}>
					<MapBase o={mapO} />
					{/* военная сеть: кабели к берегу и гидрофоны */}
					{SOSUS.map(([lo, la], i) => {
						const a = p(t, 1.4 + i * 0.4, 2.2 + i * 0.4, ease.outCubic);
						const [sx, sy] = [lonX(SHORE[i][0]), latY(SHORE[i][1])];
						const [x, y] = [lonX(lo), latY(la)];
						const ph = (t * 0.6 + rand(i + 3)) % 1;
						return (
							<g key={`s${i}`} opacity={a}>
								<line x1={sx} y1={sy} x2={mix(sx, x, a)} y2={mix(sy, y, a)} stroke={CORAL} strokeWidth={2 / camS} opacity={0.6} />
								<circle cx={x} cy={y} r={7 / Math.sqrt(camS)} fill={CORAL} />
								<circle cx={x} cy={y} r={(8 + 40 * ph) / Math.sqrt(camS)} fill="none" stroke={CORAL} strokeWidth={2 / camS} opacity={(1 - ph) * 0.6} />
							</g>
						);
					})}
					{/* научные гидрофоны */}
					{SCI.map(([lo, la], i) => {
						const a = p(t, 6 + i * 0.3, 6.8 + i * 0.3, ease.outBack(1.4));
						const [x, y] = [lonX(lo), latY(la)];
						const lit = i < 5 && ringR > 0 ? p(ringR, Math.hypot(x - src[0], y - src[1]) - 10, Math.hypot(x - src[0], y - src[1]) + 30) : 0;
						const ph = (t * 0.5 + rand(i + 21)) % 1;
						return (
							<g key={`c${i}`} opacity={Math.min(1, a)}>
								<circle cx={x} cy={y} r={(6 + 3 * a) / Math.sqrt(camS)} fill={TURQ} />
								<circle cx={x} cy={y} r={(8 + 34 * ph) / Math.sqrt(camS)} fill="none" stroke={TURQ} strokeWidth={2 / camS} opacity={(1 - ph) * 0.5} />
								<circle cx={x} cy={y} r={(14 + 26 * lit) / camS} fill="#e9fffb" opacity={lit * 0.8 * (1 - p(t, 23, 24))} />
							</g>
						);
					})}
					{/* фаза C: голоса и шумы океана */}
					<g opacity={evO}>
						{/* песня кита в северной части Тихого океана */}
						<g transform={`translate(${lonX(-142)} ${latY(30)})`}>
							<g transform="scale(1.3) translate(-50 0)">
								<BaleenWhale t={t} color="#8fbadb" />
							</g>
							{[0, 1, 2].map((i) => {
								const ph = (t * 0.5 + i / 3) % 1;
								return <path key={i} d={`M${80 + ph * 90},-40 Q${110 + ph * 110},0 ${80 + ph * 90},40`} stroke={TURQ} strokeWidth={3} fill="none" opacity={1 - ph} />;
							})}
						</g>
						{/* подводное землетрясение на Восточно-Тихоокеанском поднятии */}
						<g transform={`translate(${lonX(-108)} ${latY(-28)})`} opacity={p(t, 11.5, 12.3)}>
							<path
								d={`M-50,0 L-30,0 L-22,-20 L-12,22 L-4,-30 L6,26 L14,-14 L22,0 L50,0`}
								stroke={CORAL}
								strokeWidth={4}
								fill="none"
								transform={`scale(1 ${0.7 + 0.3 * Math.sin(t * 9)})`}
							/>
						</g>
						{/* треск айсберга у Антарктиды */}
						<g transform={`translate(${lonX(-50)} ${latY(-54)})`} opacity={p(t, 12.8, 13.6)}>
							<path d="M-40,10 L-30,-18 L-6,-26 L20,-20 L40,10 Z" fill={ICE} opacity={0.9} />
							<path d="M2,-24 L-2,-10 L6,0 L0,10" stroke="#5a8aa8" strokeWidth={3} fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p(t, 13.4, 14.6)} />
						</g>
					</g>
					{/* фаза D: «Блуп» */}
					<g opacity={p(t, 17.2, 18.0) * (1 - p(t, 23.2, 24))}>
						<circle cx={src[0]} cy={src[1]} r={9} fill={ICE} />
						<circle cx={src[0]} cy={src[1]} r={20 + 10 * Math.sin(t * 5)} fill="none" stroke={ICE} strokeWidth={2} opacity={0.6} />
						{[0, 1, 2].map((k) => {
							const r = ringR - k * 70;
							return r > 0 ? <circle key={k} cx={src[0]} cy={src[1]} r={r} fill="none" stroke={ICE} strokeWidth={3 / camS} opacity={0.7 * (1 - k * 0.3) * (1 - Math.min(1, r / 1100))} /> : null;
						})}
					</g>
				</g>
			</svg>
			<CreditTag text="Map: Natural Earth (public domain)" />
		</AbsoluteFill>
	);
};

// ─── Сцена 4 — спектрограмма «Блупа», синхронно с записью (0–12) ───
const cmap = (v: number) => {
	// 0 → глубокий синий, 0.5 → бирюза, 1 → тёплый белый
	const s: [number, number, number][] = [
		[4, 22, 42],
		[20, 90, 130],
		[70, 224, 212],
		[255, 236, 210],
	];
	const x = Math.max(0, Math.min(0.999, v)) * (s.length - 1);
	const i = Math.floor(x);
	const f = x - i;
	const c = s[i].map((a, k) => Math.round(a + (s[i + 1][k] - a) * f));
	return `rgb(${c[0]},${c[1]},${c[2]})`;
};

/** Время сцены = реальное время: запись (10,3 с) стартует с плана в sAt (с). */
export const BLOOP_REC_S = 10.34;
export const BLOOP_SCENE_AT = 4.0;

export const SceneSpectro: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const cols = BLOOP_SPEC.length;
	const rows = BLOOP_SPEC[0].length;
	const X0 = 160;
	const W = 1600;
	const Y0 = 220;
	const H = 600;
	const cw = W / cols;
	const rh = H / rows;
	const play = (t - BLOOP_SCENE_AT) / BLOOP_REC_S; // 0…1
	const shown = Math.max(0, Math.min(cols, Math.floor(play * cols)));
	const frameO = p(t, 0, 0.6, ease.outCubic);
	const hx = X0 + Math.max(0, Math.min(1, play)) * W;
	// «Блуп» — восходящая дуга около 3,1–3,7 с записи
	const mark = p(play * BLOOP_REC_S, 3.0, 3.6) * (1 - p(play, 1.02, 1.1));
	// до записи: бледный «призрак» всей спектрограммы и мерцающая головка в начале
	const ghostO = 0.42 * p(t, 0.3, 1.4) * (1 - p(play, 0.95, 1));
	const camZ = 1 + 0.06 * p(t, 0, 16);
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: BG}}>
			<Snow t={t} n={40} o={0.22} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, transform: `scale(${camZ})`, transformOrigin: '960px 520px'}}>
				<rect x={X0 - 6} y={Y0 - 6} width={W + 12} height={H + 12} rx={10} fill="#020a14" stroke={TURQ} strokeOpacity={0.3} strokeWidth={2} opacity={frameO} />
				{BLOOP_SPEC.map((col, c) =>
					col.map((v, r) => {
						const vv = Math.pow(v, 1.8);
						const o = c < shown ? 0.35 + 0.65 * vv : ghostO * Math.min(1, 0.5 + 2 * vv);
						return vv < 0.06 || o < 0.01 ? null : <rect key={`${c}-${r}`} x={X0 + c * cw} y={Y0 + H - (r + 1) * rh} width={cw + 0.6} height={rh + 0.6} fill={cmap(c < shown ? vv : Math.max(0.5, vv))} opacity={o} />;
					}),
				)}
				{/* бегущая головка воспроизведения */}
				{play < 1 ? (
					<g>
						<line x1={hx} x2={hx} y1={Y0 - 20} y2={Y0 + H + 20} stroke="#e9fffb" strokeWidth={3} opacity={play > 0 ? 0.85 : frameO * (0.4 + 0.4 * Math.sin(t * 4))} />
						<rect x={hx - 40} y={Y0} width={40} height={H} fill="url(#glow12)" />
					</g>
				) : null}
				<defs>
					<linearGradient id="glow12" x1="0" x2="1">
						<stop offset="0" stopColor={TURQ} stopOpacity={0} />
						<stop offset="1" stopColor={TURQ} stopOpacity={0.25} />
					</linearGradient>
				</defs>
				{/* выделение самого «Блупа» */}
				<rect
					x={X0 + (3.0 / BLOOP_REC_S) * W - 20}
					y={Y0 + 40}
					width={(0.7 / BLOOP_REC_S) * W + 40}
					height={H - 60}
					rx={16}
					fill="none"
					stroke={CORAL}
					strokeWidth={4}
					opacity={mark * (0.75 + 0.25 * Math.sin(t * 4))}
				/>
				{/* огибающая громкости под спектрограммой */}
				<path
					d={BLOOP_SPEC.slice(0, shown)
						.map((col, c) => {
							const e = col.reduce((a, b) => a + b, 0) / rows;
							return `${c ? 'L' : 'M'}${(X0 + c * cw).toFixed(1)},${(Y0 + H + 120 - e * 160).toFixed(1)}`;
						})
						.join(' ')}
					stroke={TURQ}
					strokeWidth={3}
					fill="none"
					opacity={0.7 * frameO}
				/>
			</svg>
			<CreditTag text="Recording: NOAA PMEL (public domain), spectrogram: Ocean Production" />
		</AbsoluteFill>
	);
};

// ─── Сцена 5 — частоты: слух человека, инфразвук синего кита, «утиное кряканье» (0–18) ───
const F0 = 5;
const F1 = 20000;
const xF = (f: number) => 180 + ((Math.log10(f) - Math.log10(F0)) / (Math.log10(F1) - Math.log10(F0))) * 1560;

/**
 * Фаза A (0–4): шкала частот (логарифмическая), полоса слуха человека 20–20 000 Гц.
 * Фаза B (4–9): песня синего кита 10–40 Гц; часть полосы левее порога 20 Гц светится.
 * Фаза C (9–18): ритмичные пачки импульсов «утиного кряканья» под знаком вопроса → силуэт малого полосатика.
 */
export const SceneHearing: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const AXY = 860;
	const axis = p(t, 0.2, 1.6, ease.outCubic);
	const human = p(t, 1.4, 3.2, ease.outCubic);
	const blue = p(t, 4.0, 5.6, ease.outCubic);
	const thr = p(t, 5.6, 6.6, ease.outCubic);
	const phaseC = p(t, 9.0, 10.0, ease.inOutCubic);
	const minke = p(t, 13.6, 15.2, ease.outCubic);
	const yH = 560;
	const yB = 700;
	const drift = wave(t, 8, 6);
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: BG}}>
			<Snow t={t} n={70} o={0.3} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
				{/* шкала */}
				<g opacity={axis}>
					<line x1={xF(F0)} x2={mix(xF(F0), xF(F1), axis)} y1={AXY} y2={AXY} stroke="#cfe6f2" strokeWidth={3} />
					{[10, 100, 1000, 10000].map((f) => (
						<g key={f}>
							<line x1={xF(f)} x2={xF(f)} y1={AXY - 10} y2={AXY + 10} stroke="#cfe6f2" strokeWidth={3} />
							<Txt x={xF(f)} y={AXY + 56} o={axis} size={30} color="#9fc2d6">
								{f === 10000 ? '10 000 Гц' : `${f} Гц`}
							</Txt>
						</g>
					))}
				</g>
				<g transform={`translate(0 ${drift})`}>
					{/* слух человека */}
					<g opacity={human * (1 - 0.8 * phaseC)}>
						<rect x={xF(20)} y={yH - 26} width={(xF(20000) - xF(20)) * human} height={52} rx={26} fill={TURQ} opacity={0.35} />
						<g transform={`translate(${xF(20000) + 40} ${yH + 60})`} fill="#d8e6ef">
							<circle cx={0} cy={-104} r={11} />
							<rect x={-15} y={-90} width={30} height={52} rx={9} />
							<rect x={-14} y={-40} width={12} height={40} rx={5} />
							<rect x={2} y={-40} width={12} height={40} rx={5} />
						</g>
					</g>
					{/* порог 20 Гц */}
					<g opacity={thr * (1 - phaseC)}>
						<line x1={xF(20)} x2={xF(20)} y1={380} y2={AXY} stroke="#ffffff" strokeWidth={3} strokeDasharray="12 10" opacity={0.7} />
						<Txt x={xF(20)} y={360} o={1} size={36} color="#ffffff">
							20 Гц
						</Txt>
					</g>
					{/* песня синего кита 10–40 Гц */}
					<g opacity={blue * (1 - phaseC)}>
						<rect x={xF(10)} y={yB - 26} width={xF(40) - xF(10)} height={52} rx={26} fill={CORAL} opacity={0.4} />
						<rect x={xF(10)} y={yB - 26} width={xF(20) - xF(10)} height={52} rx={26} fill={CORAL} opacity={0.35 + 0.35 * thr * (0.5 + 0.5 * Math.sin(t * 3))} />
						<g transform={`translate(${xF(40) + 60} ${yB}) scale(5.2)`}>
							<BaleenWhale t={t} color={WHALE} />
						</g>
						{/* длинные волны низкого звука */}
						{[0, 1, 2].map((i) => {
							const ph = (t * 0.35 + i / 3) % 1;
							const x = xF(40) + 40 - ph * 260;
							return <path key={i} d={`M${x},${yB - 70} Q${x - 50},${yB} ${x},${yB + 70}`} stroke={CORAL} strokeWidth={4} fill="none" opacity={(1 - ph) * 0.7} />;
						})}
					</g>
					{/* «утиное кряканье»: пачки импульсов 50–300 Гц */}
					<g opacity={phaseC}>
						{Array.from({length: 4}, (_, b) =>
							Array.from({length: 5}, (_, k) => {
								const tt = 10.0 + b * 1.0 + k * 0.12;
								const on = p(t, tt, tt + 0.08);
								const x = 520 + b * 220 + k * 26;
								return <rect key={`${b}-${k}`} x={x} y={520 - 120 * on} width={12} height={240 * on} rx={6} fill={TURQ} opacity={0.4 + 0.6 * on * (1 - 0.6 * minke)} />;
							}),
						)}
						<line x1={xF(50)} x2={xF(300)} y1={AXY - 30} y2={AXY - 30} stroke={TURQ} strokeWidth={8} strokeLinecap="round" opacity={0.7} />
						<Txt x={1590} y={570} o={(1 - minke) * p(t, 11, 11.8)} size={160} color={CORAL}>
							?
						</Txt>
						<g transform={`translate(${mix(1800, 1420, minke)} ${520 + wave(t, 5, 8)}) scale(3.4)`} opacity={minke}>
							<BaleenWhale t={t} color="#5f7f99" />
						</g>
					</g>
				</g>
			</svg>
		</AbsoluteFill>
	);
};

// ─── Сцена 6 — одинокий кит на 52 Гц: известен маршрут, неизвестен вид (0–14) ───
const TRACK: [number, number][] = [
	[-172, 52],
	[-165, 49],
	[-158, 46],
	[-152, 43],
	[-148, 38],
	[-142, 35],
	[-136, 33],
	[-131, 36],
	[-128, 40],
	[-133, 44],
	[-140, 47],
	[-148, 50],
	[-154, 53],
];

export const SceneLonely: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const mapO = p(t, 0, 1.2, ease.outCubic);
	const zoom = p(t, 0, 3, ease.inOutCubic);
	const camS = mix(1.4, 2.7, zoom) + 0.06 * p(t, 3, 14);
	const cx = lonX(-150);
	const cy = latY(43);
	const tr = p(t, 2.2, 10.5, ease.inOutSine);
	const pts = TRACK.map(([lo, la]) => [lonX(lo), latY(la)] as [number, number]);
	const segs = pts.length - 1;
	const pos = tr * segs;
	const i0 = Math.min(segs - 1, Math.floor(pos));
	const f = pos - i0;
	const head: [number, number] = [mix(pts[i0][0], pts[i0 + 1][0], f), mix(pts[i0][1], pts[i0 + 1][1], f)];
	const ghost = p(t, 10.5, 12.5, ease.outCubic);
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: 'radial-gradient(ellipse at 50% 50%, #0a2c4a 0%, #041a30 60%, #020a14 100%)'}}>
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
				<g transform={`translate(960 540) scale(${camS}) translate(${-cx} ${-cy})`}>
					<MapBase o={mapO} />
					{/* маршрут */}
					<path
						d={[...pts.slice(0, i0 + 1), head].map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ')}
						stroke={CORAL}
						strokeWidth={3 / camS}
						strokeDasharray={`${6 / camS} ${6 / camS}`}
						fill="none"
						opacity={0.85 * p(t, 2.2, 2.6)}
					/>
					<g opacity={p(t, 2.0, 2.6)}>
						<circle cx={head[0]} cy={head[1]} r={8 / camS} fill={CORAL} />
						{[0, 1, 2].map((k) => {
							const ph = (t * 0.7 + k / 3) % 1;
							return <circle key={k} cx={head[0]} cy={head[1]} r={(10 + 50 * ph) / camS} fill="none" stroke={CORAL} strokeWidth={2 / camS} opacity={(1 - ph) * 0.8} />;
						})}
					</g>
				</g>
				{/* подпись частоты рядом с точкой */}
				{(() => {
					const sx = 960 + (head[0] - cx) * camS;
					const sy = 540 + (head[1] - cy) * camS;
					return (
						<g>
							<Txt x={sx + 40} y={sy - 40} o={p(t, 3, 4)} size={44} anchor="start" color={CORAL}>
								52 Гц
							</Txt>
							{/* неизвестный кит: только пунктирный контур */}
							<g transform={`translate(${sx - 280} ${sy + 110 + wave(t, 5, 6)}) scale(3.4)`} opacity={ghost}>
								<BaleenWhale t={t} color="#cfe6f2" dashed />
							</g>
							<Txt x={sx - 110} y={sy + 135} o={ghost * (0.7 + 0.3 * Math.sin(t * 2))} size={90} color="#cfe6f2">
								?
							</Txt>
						</g>
					);
				})()}
			</svg>
			<CreditTag text="Map: Natural Earth (public domain); track after Watkins et al. 2004 (schematic)" />
		</AbsoluteFill>
	);
};
