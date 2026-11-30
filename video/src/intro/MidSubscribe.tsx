import {AbsoluteFill, Audio, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {fonts} from '../theme';
import {CYAN, DEEP, Emblem, Particles} from './ChannelIntro';

/**
 * Вставка «Подпишись» в середине фильма (между главами) — 5 с, в стиле заставки и концовки KoKo Crabs,
 * но спокойнее концовки: без удара и вспышки, как короткая пауза-приглашение.
 * 0–10   из чёрного; глубина, лучи, частицы
 * 6–24   сверху маленькая эмблема и KOKO CRABS
 * 14–34  вопрос «Нравятся истории из глубины?»
 * 34–58  прорисовывается кнопка «ПОДПИСАТЬСЯ» и колокольчик
 * 66–80  «нажатие»: кнопка заливается светом, колокольчик качается (мягкий звонок)
 * 84–100 подпись «впереди ещё N глав»
 * 135–150 в чёрное.
 */
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const p = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], clamp);

/** «ещё 4 главы», «ещё 5 глав», «ещё 1 глава». */
const chaptersLeft = (n: number) => {
	const m10 = n % 10;
	const m100 = n % 100;
	const word = m10 === 1 && m100 !== 11 ? 'глава' : m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? 'главы' : 'глав';
	return `впереди ещё ${n} ${word}`;
};

const Bell: React.FC<{swing: number; size?: number}> = ({swing, size = 84}) => (
	<svg
		width={size}
		height={size * 1.15}
		viewBox="-65 -75 130 150"
		style={{transform: `rotate(${swing}deg)`, transformOrigin: '50% 8%', filter: 'drop-shadow(0 0 12px rgba(127,233,255,0.6))'}}
	>
		<path d="M0,-62 L0,-50" stroke={CYAN} strokeWidth={8} strokeLinecap="round" />
		<path d="M-40,30 Q-40,-50 0,-50 Q40,-50 40,30 L52,44 L-52,44 Z" fill="none" stroke={CYAN} strokeWidth={8} strokeLinejoin="round" />
		<path d="M-14,56 Q0,70 14,56" fill="none" stroke={CYAN} strokeWidth={8} strokeLinecap="round" />
	</svg>
);

export type MidSubscribeProps = {/** Сколько глав осталось после вставки; 0 — без подписи. */ remaining?: number};

export const MidSubscribe: React.FC<MidSubscribeProps> = ({remaining = 0}) => {
	const f = useCurrentFrame();
	const {fps, width, height} = useVideoConfig();

	const head = p(f, 6, 24);
	const q = spring({frame: f - 14, fps, config: {damping: 18, stiffness: 110}});
	const draw = p(f, 34, 56);
	const label = p(f, 44, 56);
	const press = f >= 66 && f < 74 ? 1 - 0.04 * Math.sin((Math.PI * (f - 66)) / 8) : 1;
	const fill = interpolate(f, [68, 80], [0, 1], {...clamp, easing: (x) => 1 - Math.pow(1 - x, 3)});
	const ring = p(f, 68, 92);
	const swing = f >= 74 && f < 100 ? 16 * Math.sin((f - 74) * 0.85) * (1 - (f - 74) / 26) : 0;
	const sub = p(f, 84, 100);
	const breathe = f > 80 ? 0.5 + 0.5 * Math.sin((f - 80) / 8) : 0;
	const push = interpolate(f, [0, 150], [1, 1.04], clamp);
	const black = Math.max(1 - p(f, 0, 10), p(f, 135, 150));

	const BW = 620;
	const BH = 112;
	const per = 2 * (BW + BH - 2 * 56) + 2 * Math.PI * 56; // периметр скруглённого прямоугольника (r = 56)

	return (
		<AbsoluteFill style={{backgroundColor: DEEP, overflow: 'hidden'}}>
			<AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 42%, #0f3a5a 0%, #061c30 42%, #020a14 82%)'}} />
			<AbsoluteFill style={{opacity: 0.14, mixBlendMode: 'screen'}}>
				<svg width={width} height={height}>
					<defs>
						<linearGradient id="ray-mid" x1="0" y1="0" x2="0" y2="1">
							<stop offset="0" stopColor="#bdf3ff" stopOpacity="0.9" />
							<stop offset="1" stopColor="#bdf3ff" stopOpacity="0" />
						</linearGradient>
					</defs>
					{Array.from({length: 6}, (_, i) => (
						<path
							key={i}
							d={`M${width * (0.22 + i * 0.11) + Math.sin(f * 0.04 + i) * 26},-20 L${width * (0.08 + i * 0.15)},${height} L${width * (0.12 + i * 0.15)},${height} Z`}
							fill="url(#ray-mid)"
						/>
					))}
				</svg>
			</AbsoluteFill>
			<Particles f={f} speed={0.5} seed={77} count={60} />

			<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', transform: `scale(${push})`}}>
				{/* Эмблема канала */}
				<div style={{position: 'absolute', top: 90, display: 'flex', alignItems: 'center', gap: 18, opacity: head}}>
					<div style={{transform: 'scale(0.36)', margin: -110}}>
						<Emblem draw={head} glow={0.4} />
					</div>
					<div style={{fontFamily: fonts.display, fontWeight: 700, fontSize: 40, letterSpacing: '0.16em', color: '#eafaff'}}>KOKO CRABS</div>
				</div>

				{/* Вопрос */}
				<div
					style={{
						fontFamily: fonts.display,
						fontWeight: 700,
						fontSize: 66,
						color: '#eafaff',
						textAlign: 'center',
						opacity: q,
						transform: `translateY(${interpolate(q, [0, 1], [24, -40])}px)`,
						filter: `blur(${(1 - q) * 8}px) drop-shadow(0 0 20px rgba(127,233,255,0.25))`,
					}}
				>
					Нравятся истории из глубины?
				</div>

				{/* Кнопка + колокольчик */}
				<div style={{display: 'flex', alignItems: 'center', gap: 34, marginTop: 40, transform: `translateY(40px) scale(${press})`}}>
					<div style={{position: 'relative', width: BW, height: BH}}>
						<svg width={BW} height={BH} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
							<defs>
								<clipPath id="btn-clip">
									<rect x={0} y={0} width={BW * fill} height={BH} />
								</clipPath>
							</defs>
							<rect
								x={3}
								y={3}
								width={BW - 6}
								height={BH - 6}
								rx={53}
								fill="none"
								stroke={CYAN}
								strokeWidth={5}
								strokeDasharray={per}
								strokeDashoffset={per * (1 - draw)}
								style={{filter: `drop-shadow(0 0 ${10 + 14 * breathe}px rgba(127,233,255,${0.45 + 0.3 * breathe}))`}}
							/>
							<rect x={3} y={3} width={BW - 6} height={BH - 6} rx={53} fill={CYAN} clipPath="url(#btn-clip)" />
							{/* Расходящееся кольцо от «нажатия» */}
							{ring > 0 && ring < 1 && (
								<rect
									x={3 - 30 * ring}
									y={3 - 30 * ring}
									width={BW - 6 + 60 * ring}
									height={BH - 6 + 60 * ring}
									rx={53 + 30 * ring}
									fill="none"
									stroke={CYAN}
									strokeWidth={3}
									opacity={0.7 * (1 - ring)}
								/>
							)}
						</svg>
						<div
							style={{
								position: 'absolute',
								inset: 0,
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'center',
								fontFamily: fonts.display,
								fontWeight: 800,
								fontSize: 44,
								letterSpacing: '0.12em',
								color: fill > 0.5 ? DEEP : '#eafaff',
								opacity: label,
							}}
						>
							ПОДПИСАТЬСЯ
						</div>
					</div>
					<div style={{opacity: label}}>
						<Bell swing={swing} />
					</div>
				</div>

				{/* Сколько глав впереди */}
				{remaining > 0 && (
					<div
						style={{
							position: 'absolute',
							top: height / 2 + 215,
							display: 'flex',
							alignItems: 'center',
							gap: 20,
							opacity: sub,
							transform: `translateY(${interpolate(sub, [0, 1], [12, 0])}px)`,
							fontFamily: fonts.body,
							fontWeight: 600,
							fontSize: 32,
							letterSpacing: `${interpolate(sub, [0, 1], [0.4, 0.22])}em`,
							textTransform: 'uppercase',
							color: 'rgba(200,240,255,0.85)',
						}}
					>
						<span style={{width: 60 * sub, height: 2, background: CYAN, display: 'inline-block'}} />
						{chaptersLeft(remaining)}
						<span style={{width: 60 * sub, height: 2, background: CYAN, display: 'inline-block'}} />
					</div>
				)}
			</AbsoluteFill>

			<AbsoluteFill style={{background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 50%, rgba(0,0,0,0.75) 100%)'}} />
			<AbsoluteFill style={{backgroundColor: '#000', opacity: black}} />
			{/* Мягкий звук: шорох появления и звонок колокольчика на «нажатии» (звук глав в film.sh выравнивается отдельно). */}
			<Sequence from={10} layout="none">
				<Audio src={staticFile('sfx/swish.wav')} volume={0.25} />
			</Sequence>
			<Sequence from={68} layout="none">
				<Audio src={staticFile('sfx/ding.wav')} volume={0.45} />
			</Sequence>
		</AbsoluteFill>
	);
};
