import {AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {ease, mix, p, rand, wave, type TimeMap} from '../../../svg/motion';
import {fonts} from '../../../theme';
import {STOCK} from './paths';
import {CreditTag} from '../../../templates/Footage';

/**
 * Глава 1 «Проклятие трёхмерной пустоты» (сценарий «Тайны глубоководных гигантов»).
 * В репозитории анимаций для главы есть только раскадровка (storyboard.png), поэтому сцены нарисованы здесь,
 * в стиле проекта: глубокий синий, бирюзовые линии рельефа, коралловые акценты.
 * Время сцен — собственная шкала каждой сцены в секундах (растягивается по якорям озвучки).
 * Текста в кадре минимум: только короткие подписи к сравнениям и цифры.
 */
type P = {tz: TimeMap};

const TURQ = '#46e0d4';
const CORAL = '#ff7a5c';
const DEEP0 = '#0a2a47';
const DEEP1 = '#020914';

const useT = (tz: TimeMap) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	return tz(f / fps);
};

const Backdrop: React.FC<{t: number; glow?: [number, number]}> = ({t, glow = [50, 35]}) => (
	<AbsoluteFill style={{background: `radial-gradient(ellipse at ${glow[0]}% ${glow[1]}%, ${DEEP0} 0%, #04162a 45%, ${DEEP1} 85%)`}}>
		<Snow t={t} />
	</AbsoluteFill>
);

/** «Морской снег»: медленно дрейфующие частицы. */
const Snow: React.FC<{t: number; n?: number; speed?: number; opacity?: number}> = ({t, n = 90, speed = 1, opacity = 0.5}) => (
	<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
		{Array.from({length: n}, (_, i) => {
			const x = (rand(i) * 1920 + wave(t, 7 + rand(i + 7) * 6, 18, rand(i + 3))) % 1920;
			const y = (((rand(i + 11) * 1080 + t * (6 + rand(i + 5) * 14) * speed) % 1180) + 1180) % 1180 - 50;
			return <circle key={i} cx={x} cy={y} r={0.8 + rand(i + 13) * 2.2} fill="#cfefff" opacity={opacity * (0.3 + 0.7 * rand(i + 17))} />;
		})}
	</svg>
);

const Label: React.FC<{x: number; y: number; size?: number; color?: string; o: number; anchor?: 'start' | 'middle' | 'end'; weight?: number; children: React.ReactNode}> = ({
	x,
	y,
	size = 34,
	color = '#e6f7ff',
	o,
	anchor = 'middle',
	weight = 700,
	children,
}) => (
	<text x={x} y={y} fontFamily={fonts.body} fontSize={size} fontWeight={weight} fill={color} textAnchor={anchor} opacity={o}>
		{children}
	</text>
);

// ─── Кальмар (вектор, коралловый) ─────────────────────────────────
/** Гигантский кальмар: мантия, плавники, глаз, 8 рук и 2 ловчих щупальца; t — для волнения рук. Нос смотрит влево. */
export const Squid: React.FC<{t: number; color?: string}> = ({t, color = CORAL}) => {
	const arms = Array.from({length: 8}, (_, i) => {
		const spread = (i - 3.5) * 9;
		const len = 330 + (i % 3) * 30;
		const pts = Array.from({length: 9}, (_, k) => {
			const s = k / 8;
			const a = ((spread + 20 * Math.sin(t * 1.6 + i * 0.7 + s * 3)) * Math.PI) / 180;
			return [430 + s * len * Math.cos(a), 0 + s * len * Math.sin(a) + 18 * s * Math.sin(t * 2 + i + s * 4)];
		});
		const d = 'M' + pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' L');
		return <path key={i} d={d} fill="none" stroke={color} strokeWidth={14 - i * 0.6} strokeLinecap="round" opacity={0.92} />;
	});
	const tentacles = [-1, 1].map((sgn) => {
		const pts = Array.from({length: 13}, (_, k) => {
			const s = k / 12;
			return [430 + s * 760, sgn * (30 + 90 * s) + 40 * Math.sin(t * 1.3 + s * 5 + sgn)];
		});
		const d = 'M' + pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' L');
		const [ex, ey] = pts[pts.length - 1];
		return (
			<g key={sgn}>
				<path d={d} fill="none" stroke={color} strokeWidth={6} strokeLinecap="round" opacity={0.9} />
				<ellipse cx={ex - 30} cy={ey} rx={46} ry={14} fill={color} opacity={0.9} />
			</g>
		);
	});
	return (
		<g>
			{tentacles}
			{arms}
			{/* мантия */}
			<path d="M440,-60 C300,-75 120,-60 0,0 C120,60 300,75 440,60 C470,30 470,-30 440,-60 Z" fill={color} />
			{/* плавники */}
			<path d="M0,0 C30,-70 80,-95 120,-70 C90,-40 60,-15 0,0 Z" fill={color} opacity={0.9} />
			<path d="M0,0 C30,70 80,95 120,70 C90,40 60,15 0,0 Z" fill={color} opacity={0.9} />
			{/* пятна */}
			{Array.from({length: 14}, (_, i) => (
				<circle key={i} cx={80 + rand(i + 40) * 320} cy={(rand(i + 60) - 0.5) * 80} r={4 + rand(i + 80) * 5} fill="#c24a33" opacity={0.6} />
			))}
			{/* голова и глаз */}
			<ellipse cx={455} cy={0} rx={38} ry={44} fill={color} />
			<circle cx={458} cy={-6} r={20} fill="#f4e3d6" />
			<circle cx={462} cy={-6} r={11} fill="#111" />
		</g>
	);
};

// ─── Сцена A — Луна, дно и толща воды (0–12) ──────────────────────
export const SceneMoonOcean: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const moon = p(t, 0.2, 1.4, ease.outCubic);
	const floor = p(t, 1.6, 2.8, ease.outCubic);
	const check1 = p(t, 3.2, 3.7);
	const check2 = p(t, 4.2, 4.7);
	const cube = p(t, 6, 7.6, ease.inOutCubic);
	const q = p(t, 8.2, 9);
	const cam = 1.02 + 0.04 * p(t, 0, 12);
	return (
		<AbsoluteFill style={{overflow: 'hidden'}}>
			<Backdrop t={t} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, transform: `scale(${cam}) translateY(110px)`}}>
				<defs>
					<clipPath id="moon-clip">
						<circle cx={420} cy={470} r={190} />
					</clipPath>
					<linearGradient id="vol" x1="0" y1="0" x2="0" y2="1">
						<stop offset="0" stopColor="#0b3a5e" />
						<stop offset="1" stopColor="#010409" />
					</linearGradient>
				</defs>
				{/* Луна — фото Apollo 11 в круге */}
				<g opacity={moon} transform={`translate(${mix(-80, 0, moon)} 0)`}>
					<image href={staticFile(`${STOCK}/полная-луна-с-борта-apollo-11.jpg`)} x={230} y={280} width={380} height={380} clipPath="url(#moon-clip)" preserveAspectRatio="xMidYMid slice" />
					{/* сетка карты поверх Луны */}
					{Array.from({length: 7}, (_, i) => (
						<ellipse key={i} cx={420} cy={470} rx={190 * Math.cos(((i - 3) * Math.PI) / 8)} ry={190} fill="none" stroke={TURQ} strokeWidth={1.5} opacity={0.5 * check1} />
					))}
					{Array.from({length: 5}, (_, i) => (
						<line key={i} x1={420 - 190 * Math.cos(Math.asin((i - 2) / 2.6))} x2={420 + 190 * Math.cos(Math.asin((i - 2) / 2.6))} y1={470 + ((i - 2) / 2.6) * 190} y2={470 + ((i - 2) / 2.6) * 190} stroke={TURQ} strokeWidth={1.5} opacity={0.5 * check1} />
					))}
					<Label x={420} y={720} o={moon}>Луна</Label>
					<path d="M380,780 l22,22 l40,-44" fill="none" stroke={TURQ} strokeWidth={8} strokeLinecap="round" strokeDasharray={120} strokeDashoffset={120 * (1 - check1)} />
				</g>
				{/* Дно океана — схема рельефа */}
				<g opacity={floor * (1 - 0.65 * cube)} transform={`translate(${mix(80, 0, floor)} 0)`}>
					<rect x={760} y={330} width={420} height={280} rx={18} fill="#06223a" stroke={TURQ} strokeWidth={2} opacity={0.9} />
					{Array.from({length: 9}, (_, i) => {
						const y0 = 360 + i * 28;
						const d = Array.from({length: 22}, (_, k) => {
							const x = 780 + k * 18.5;
							const y = y0 + 18 * Math.sin(k * 0.55 + i * 0.8) - (k > 13 && k < 17 ? 30 * Math.sin(((k - 13) * Math.PI) / 4) : 0);
							return `${k ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`;
						}).join(' ');
						return <path key={i} d={d} fill="none" stroke={TURQ} strokeWidth={2} opacity={0.35 + 0.05 * i} />;
					})}
					<Label x={970} y={720} o={floor}>Дно океана</Label>
					<path d="M930,780 l22,22 l40,-44" fill="none" stroke={TURQ} strokeWidth={8} strokeLinecap="round" strokeDasharray={120} strokeDashoffset={120 * (1 - check2)} />
				</g>
				{/* Толща воды — тёмный объём */}
				<g opacity={cube}>
					<g transform={`translate(${mix(1700, 1530, cube)} 470) scale(${mix(0.5, 1, cube)})`}>
						<path d="M-230,-160 L110,-160 L230,-250 L-110,-250 Z" fill="#0d4466" stroke={TURQ} strokeWidth={2} />
						<path d="M110,-160 L230,-250 L230,140 L110,230 Z" fill="#031524" stroke={TURQ} strokeWidth={2} />
						<rect x={-230} y={-160} width={340} height={390} fill="url(#vol)" stroke={TURQ} strokeWidth={2} />
						<text x={-60} y={60} fontFamily={fonts.display} fontSize={150} fontWeight={700} fill={CORAL} textAnchor="middle" opacity={q} style={{filter: `drop-shadow(0 0 ${18 * q}px rgba(255,122,92,0.6))`}}>
							?
						</text>
					</g>
					<Label x={1530} y={760} o={cube}>Толща воды</Label>
					<Label x={1530} y={808} size={30} color={TURQ} o={q}>1,3 млрд км³</Label>
				</g>
			</svg>
			<CreditTag text="Луна: NASA / Apollo 11" />
		</AbsoluteFill>
	);
};

// ─── Сцена B — спутник «видит» дно по горбам на воде (0–12) ───────
export const SceneAltimetry: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const sat = p(t, 0, 1.4, ease.outCubic);
	const bump = p(t, 4, 6.5, ease.inOutSine);
	const reveal = p(t, 7, 9.5, ease.inOutCubic);
	const SEA = 520;
	const surf = (x: number) => SEA + 6 * Math.sin(x / 70 + t * 1.5) - bump * 48 * Math.exp(-(((x - 960) / 190) ** 2)) - bump * 22 * Math.exp(-(((x - 1520) / 150) ** 2));
	const surfD = Array.from({length: 97}, (_, k) => `${k ? 'L' : 'M'}${k * 20},${surf(k * 20).toFixed(1)}`).join(' ');
	const seamount = 'M0,1000 L300,990 C520,975 700,960 820,820 C900,720 940,690 960,690 C980,690 1020,720 1100,820 C1180,920 1300,930 1400,870 C1470,830 1500,800 1520,800 C1560,800 1600,850 1680,930 C1760,1000 1850,1000 1920,1000 L1920,1080 L0,1080 Z';
	const satX = mix(-200, 960, sat) + 260 * p(t, 1.4, 12);
	const ping = ((t - 1.4) % 1.2) / 1.2;
	return (
		<AbsoluteFill style={{overflow: 'hidden'}}>
			<AbsoluteFill style={{background: 'linear-gradient(#020a18 0%, #071a33 38%, #0a2f52 48%, #041526 70%, #010409 100%)'}} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, transform: `scale(${1.02 + 0.03 * p(t, 0, 12)})`}}>
				{/* звёзды */}
				{Array.from({length: 60}, (_, i) => (
					<circle key={i} cx={rand(i) * 1920} cy={rand(i + 5) * 300} r={rand(i + 9) * 1.6 + 0.4} fill="#fff" opacity={0.3 + 0.5 * rand(i + 2)} />
				))}
				{/* вода */}
				<path d={`${surfD} L1920,1080 L0,1080 Z`} fill="#0a3355" opacity={0.85} />
				<path d={surfD} fill="none" stroke="#9fe8ff" strokeWidth={3} />
				{/* дно и подводные горы */}
				<path d={seamount} fill="#06192b" stroke={TURQ} strokeWidth={3} opacity={mix(0.25, 1, reveal)} />
				<path d={seamount} fill="none" stroke={TURQ} strokeWidth={6} opacity={0.6 * reveal} style={{filter: 'drop-shadow(0 0 10px rgba(70,224,212,0.8))'}} strokeDasharray={4000} strokeDashoffset={4000 * (1 - reveal)} />
				{/* горб на воде подсвечен */}
				<path d={surfD} fill="none" stroke={CORAL} strokeWidth={5} opacity={bump * (1 - 0.5 * reveal)} strokeDasharray="2 0" style={{clipPath: 'inset(0 0 0 0)'}} />
				{/* спутник */}
				<g transform={`translate(${satX} 130)`} opacity={sat}>
					<rect x={-26} y={-18} width={52} height={36} rx={6} fill="#d7e3ea" />
					<rect x={-110} y={-10} width={76} height={20} fill="#3c6f9a" stroke="#9fd3ff" strokeWidth={2} />
					<rect x={34} y={-10} width={76} height={20} fill="#3c6f9a" stroke="#9fd3ff" strokeWidth={2} />
					<circle cx={0} cy={22} r={7} fill={TURQ} />
				</g>
				{/* радарный импульс до поверхности воды и обратно */}
				{t > 1.4 && (
					<g opacity={sat * (1 - 0.6 * reveal)}>
						<line x1={satX} y1={152} x2={satX} y2={surf(satX)} stroke={TURQ} strokeWidth={2} strokeDasharray="10 10" strokeDashoffset={-t * 60} opacity={0.7} />
						<circle cx={satX} cy={mix(152, surf(satX), Math.min(1, ping * 2))} r={8} fill={TURQ} opacity={ping < 0.5 ? 1 : 0} />
						<circle cx={satX} cy={mix(surf(satX), 152, Math.max(0, ping * 2 - 1))} r={6} fill="#9fe8ff" opacity={ping >= 0.5 ? 1 : 0} />
					</g>
				)}
			</svg>
		</AbsoluteFill>
	);
};

// ─── Сцена C — лес, от которого на карте осталась только земля (0–12) ──
const TREES = Array.from({length: 13}, (_, i) => ({x: 90 + i * 145 + (rand(i) - 0.5) * 50, h: 330 + rand(i + 3) * 200, w: 130 + rand(i + 6) * 70}));
export const SceneForest: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	const grow = p(t, 0, 1.6, ease.outCubic);
	const life = p(t, 1.6, 2.6);
	const fade = p(t, 4.2, 6.2, ease.inOutCubic); // лес исчезает — остаётся «карта земли»
	const ground = p(t, 5, 7, ease.inOutCubic);
	const GROUND = (x: number) => 860 + 26 * Math.sin(x / 210) + 14 * Math.sin(x / 70 + 1);
	const gD = Array.from({length: 49}, (_, k) => `${k ? 'L' : 'M'}${k * 40},${GROUND(k * 40).toFixed(1)}`).join(' ');
	return (
		<AbsoluteFill style={{overflow: 'hidden'}}>
			<AbsoluteFill style={{background: `linear-gradient(#071f33 0%, #0b2f3e 55%, #041019 100%)`}} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, transform: `scale(${1.02 + 0.04 * p(t, 0, 12)})`}}>
				<g opacity={1 - fade}>
					{TREES.map((tr, i) => {
						const g = p(t, i * 0.06, 1.2 + i * 0.06, ease.outCubic);
						const base = GROUND(tr.x);
						const top = base - tr.h * g;
						const sway = wave(t, 3 + (i % 3), 4, i * 0.2);
						return (
							<g key={i} transform={`rotate(${sway} ${tr.x} ${base})`}>
								<rect x={tr.x - 9} y={top + 40} width={18} height={base - top - 40} fill="#123a33" />
								<ellipse cx={tr.x} cy={top + 40} rx={(tr.w / 2) * g} ry={(tr.w / 2.6) * g} fill={i % 2 ? '#1f6b52' : '#185a45'} />
								<ellipse cx={tr.x - tr.w / 4} cy={top + 75} rx={(tr.w / 3) * g} ry={(tr.w / 4) * g} fill="#1a6049" />
							</g>
						);
					})}
					{/* жизнь между деревьями: птицы, светлячки */}
					{Array.from({length: 7}, (_, i) => {
						const x = 200 + i * 250 + wave(t, 4 + i * 0.4, 40, i * 0.3);
						const y = 330 + rand(i + 20) * 300 + wave(t, 2.5 + i * 0.3, 14, i * 0.17);
						return (
							<path key={i} d={`M${x - 18},${y} q9,-10 18,0 q9,-10 18,0`} fill="none" stroke="#ffd27a" strokeWidth={4} strokeLinecap="round" opacity={life} />
						);
					})}
					{Array.from({length: 26}, (_, i) => (
						<circle key={i} cx={rand(i + 50) * 1920} cy={420 + rand(i + 70) * 400} r={3} fill="#ffe9a8" opacity={life * (0.4 + 0.6 * Math.abs(Math.sin(t * 2 + i)))} />
					))}
				</g>
				<path d={`${gD} L1920,1080 L0,1080 Z`} fill="#0a1a14" />
				{/* «карта»: только линия земли, бирюзовые горизонтали */}
				{Array.from({length: 5}, (_, i) => (
					<path key={i} d={gD} transform={`translate(0 ${i * 34})`} fill="none" stroke={TURQ} strokeWidth={3 - i * 0.4} opacity={(0.9 - i * 0.15) * ground} strokeDasharray={2200} strokeDashoffset={2200 * (1 - ground)} />
				))}
				<path d={gD} fill="none" stroke="#5a7a5a" strokeWidth={4} opacity={1 - ground} />
				{/* пустота над «картой» — вопросительный знак */}
				<text x={960} y={520} fontFamily={fonts.display} fontSize={160} fontWeight={700} fill={CORAL} textAnchor="middle" opacity={p(t, 7.5, 8.5) * 0.9}>
					?
				</text>
			</svg>
			<AbsoluteFill style={{opacity: 0.35 * (1 - fade)}}>
				<Snow t={t} n={0} />
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

// ─── Сцена D — океанский блок: кальмар превращается в точку (0–20) ──
/** Изометрический «кусок океана»: поверхность с волнами, тёмная толща, рельеф дна с желобом. */
const OceanBlock: React.FC<{t: number; draw: number; dark: number}> = ({t, draw, dark}) => {
	const X0 = 240;
	const X1 = 1540;
	const Y0 = 360;
	const Y1 = 900;
	const DX = 160;
	const DY = -120;
	const floor = (x: number) => {
		const u = (x - X0) / (X1 - X0);
		return Y1 - 120 + 50 * Math.sin(u * 9) + 30 * Math.sin(u * 23) - 140 * Math.exp(-(((u - 0.18) / 0.07) ** 2)) + 170 * Math.exp(-(((u - 0.66) / 0.035) ** 2));
	};
	const fD = Array.from({length: 66}, (_, k) => {
		const x = X0 + ((X1 - X0) * k) / 65;
		return `${k ? 'L' : 'M'}${x.toFixed(1)},${Math.min(Y1, floor(x)).toFixed(1)}`;
	}).join(' ');
	const waveTop = (x: number, z: number) => 6 * Math.sin(x / 40 + t * 2 + z) + 4 * Math.sin(x / 17 - t * 1.3);
	const top = Array.from({length: 6}, (_, r) => {
		const z = r / 5;
		return Array.from({length: 40}, (_, k) => {
			const x = X0 + ((X1 - X0) * k) / 39 + DX * z;
			return `${k ? 'L' : 'M'}${x.toFixed(1)},${(Y0 + DY * z + waveTop(x, r)).toFixed(1)}`;
		}).join(' ');
	});
	return (
		<g>
			<defs>
				<linearGradient id="ocean-vol" x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stopColor="#0e5a7e" stopOpacity={mix(0.9, 0.5, dark)} />
					<stop offset="0.35" stopColor="#06304f" />
					<stop offset="1" stopColor="#010409" />
				</linearGradient>
			</defs>
			{/* верх (поверхность) */}
			<path d={`M${X0},${Y0} L${X1},${Y0} L${X1 + DX},${Y0 + DY} L${X0 + DX},${Y0 + DY} Z`} fill="#11557a" opacity={0.85} />
			{top.map((d, i) => (
				<path key={i} d={d} fill="none" stroke="#9fe8ff" strokeWidth={2} opacity={0.35 + 0.1 * i} />
			))}
			{/* правая грань */}
			<path d={`M${X1},${Y0} L${X1 + DX},${Y0 + DY} L${X1 + DX},${Y1 + DY} L${X1},${Y1} Z`} fill="#03182a" stroke={TURQ} strokeWidth={2} opacity={0.9} />
			{/* передняя грань: толща */}
			<rect x={X0} y={Y0} width={X1 - X0} height={Y1 - Y0} fill="url(#ocean-vol)" />
			{/* лучи у поверхности */}
			{Array.from({length: 5}, (_, i) => (
				<path key={i} d={`M${X0 + 120 + i * 90},${Y0} L${X0 + 60 + i * 120},${Y0 + 330} L${X0 + 100 + i * 120},${Y0 + 330} Z`} fill="#bff3ff" opacity={0.05 * (1 - dark)} />
			))}
			{/* рельеф дна */}
			<path d={`${fD} L${X1},${Y1} L${X0},${Y1} Z`} fill="#061826" />
			<path d={fD} fill="none" stroke={TURQ} strokeWidth={3} strokeDasharray={3000} strokeDashoffset={3000 * (1 - draw)} style={{filter: 'drop-shadow(0 0 8px rgba(70,224,212,0.7))'}} />
			{/* сетка глубин */}
			{Array.from({length: 5}, (_, i) => (
				<line key={i} x1={X0} x2={X1} y1={Y0 + ((i + 1) * (Y1 - Y0)) / 6} y2={Y0 + ((i + 1) * (Y1 - Y0)) / 6} stroke={TURQ} strokeWidth={1} opacity={0.18 * draw} />
			))}
			{/* рамка */}
			<rect x={X0} y={Y0} width={X1 - X0} height={Y1 - Y0} fill="none" stroke={TURQ} strokeWidth={2} opacity={0.8} />
			<path d={`M${X0},${Y0} L${X0 + DX},${Y0 + DY} L${X1 + DX},${Y0 + DY}`} fill="none" stroke={TURQ} strokeWidth={2} opacity={0.8} />
		</g>
	);
};

export const SceneBlock: React.FC<P> = ({tz}) => {
	const t = useT(tz);
	// 0–3: общий план блока; 3–6: рельеф прорисовывается; 6–9: «1,3 млрд км³»;
	// 9–15: кальмар крупно → отъезд, он превращается в коралловую точку в толще; 15–20: точка гаснет во тьме.
	const enter = p(t, 0, 1.5, ease.outCubic);
	const draw = p(t, 2, 5.5, ease.inOutCubic);
	const vol = p(t, 6, 7);
	const zoom = p(t, 9, 14, ease.inOutCubic);
	const lost = p(t, 15.5, 19, ease.inOutSine);
	const SQ: [number, number] = [1080, 620]; // где в толще живёт кальмар
	const squidScale = mix(1.15, 0.012, zoom);
	const blockScale = mix(9, 1, zoom);
	const dot = p(t, 12.5, 14);
	const inSquid = t >= 9 && zoom < 1;
	return (
		<AbsoluteFill style={{overflow: 'hidden', backgroundColor: DEEP1}}>
			<Backdrop t={t} glow={[50, 45]} />
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
				{/* блок: при «наезде» на кальмара — сильно увеличен вокруг его точки */}
				<g
					opacity={enter * (t < 9 ? 1 : zoom)}
					transform={`translate(960 540) scale(${t < 9 ? mix(0.92, 1, enter) * (1 + 0.02 * p(t, 0, 9)) : blockScale}) translate(${t < 9 ? -960 : -SQ[0]} ${t < 9 ? -540 : -SQ[1]})`}
				>
					<OceanBlock t={t} draw={draw} dark={mix(0, 1, p(t, 14, 18))} />
				</g>
				{/* подпись объёма */}
				<g opacity={vol * (1 - p(t, 8.4, 9))}>
					<text x={960} y={170} fontFamily={fonts.display} fontSize={56} fontWeight={700} fill="#e6f7ff" textAnchor="middle">
						1,3 млрд км³
					</text>
					<text x={960} y={218} fontFamily={fonts.body} fontSize={30} fontWeight={600} fill={TURQ} textAnchor="middle">
						воды между поверхностью и дном
					</text>
				</g>
				{/* кальмар: крупно в начале «отъезда», затем точка */}
				{inSquid && (
					<g transform={`translate(${mix(960, 960, zoom)} ${mix(540, 540, zoom)}) scale(${squidScale}) translate(-640 0)`} opacity={1 - dot}>
						<Squid t={t} />
					</g>
				)}
				{t >= 9 && (
					<circle
						cx={960}
						cy={540}
						r={mix(10, 6, lost)}
						fill={CORAL}
						opacity={dot * (1 - lost)}
						style={{filter: `drop-shadow(0 0 ${12 * (1 - lost)}px rgba(255,122,92,0.9))`}}
					/>
				)}
				{/* линейка «12 м» рядом с кальмаром на крупном плане */}
				{t >= 9 && (
					<g opacity={p(t, 9.2, 9.8) * (1 - p(t, 10.6, 11.2))}>
						<line x1={260} x2={1660} y1={880} y2={880} stroke={TURQ} strokeWidth={4} />
						<line x1={260} x2={260} y1={862} y2={898} stroke={TURQ} strokeWidth={4} />
						<line x1={1660} x2={1660} y1={862} y2={898} stroke={TURQ} strokeWidth={4} />
						<text x={960} y={940} fontFamily={fonts.display} fontSize={48} fontWeight={700} fill="#e6f7ff" textAnchor="middle">
							≈ 12 м
						</text>
					</g>
				)}
			</svg>
		</AbsoluteFill>
	);
};

/** Звуковые акценты (время сцен не используется — звуки ставятся по словам в конфиге). */
export const IMG = (name: string) => staticFile(`${STOCK}/${name}`);
export {Img};
