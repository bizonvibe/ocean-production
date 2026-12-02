import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {fonts} from '../../../theme';
import type {Cut} from './Timeline';

const directories = [
	'', '01_twilight-depth', '02_false-bottom', '03_vertical-migration', '04_silhouette',
	'05_counter-light', '06_cookiecutter-scale', '07_matching-light', '08_collar-hypothesis',
	'09_bite-mechanics', '10_sonar-dome', '11_lanternshark', '12_ninja-lanternshark',
	'13_kitefin-scale', '14_kitefin-glow',
];
const ease = (n: number) => {const v = Math.max(0, Math.min(n, 1)); return v * v * (3 - 2 * v);};
const motion = (n: number, a: number, b: number) => ease((n - a) / (b - a));
const cyan = '#8ce0e5';
const amber = '#edb98c';

const Layer: React.FC<{scene: number; file: string; style?: React.CSSProperties}> = ({scene, file, style}) =>
	<Img src={staticFile(`projects/deepwater-sharks/ch02/svg/scene-${directories[scene]}/layers/${file}.svg`)}
		style={{position: 'absolute', inset: 0, width: 1920, height: 1080, ...style}} />;

const Camera: React.FC<{x?: number; y?: number; scale?: number; children: React.ReactNode}> =
	({x = 960, y = 540, scale = 1, children}) => <AbsoluteFill style={{
		transformOrigin: '0 0', transform: `translate(${960 - scale * x}px,${540 - scale * y}px) scale(${scale})`,
	}}>{children}</AbsoluteFill>;

const Caption: React.FC<{children: React.ReactNode; x?: number; y?: number; size?: number; opacity?: number; color?: string}> =
	({children, x = 100, y = 105, size = 43, color = '#eaf9f6', opacity = 1}) => <div style={{
		position:'absolute', left:x, top:y, fontFamily:fonts.body, fontWeight:650, fontSize:size,
		lineHeight:1.2, whiteSpace:'nowrap', letterSpacing:'.01em', color, opacity, textShadow:color === '#152f37' ? undefined : '0 2px 14px #00151c',
	}}>{children}</div>;

const Sheet: React.FC<{children: React.ReactNode; hue?: number; paper?: boolean; t: number}> = ({children, hue = 199, paper, t}) =>
	<AbsoluteFill style={{overflow:'hidden', background:paper ? `radial-gradient(ellipse at ${32+8*t}% 17%,#d4ddd3,#a3b9b2 63%,#7d9c98)` : `radial-gradient(ellipse at ${35+t*14}% -20%, hsl(${hue} 50% 24%), hsl(${hue+3} 53% 12%) 53%, hsl(${hue+9} 57% 5%) 100%)`}}>{children}</AbsoluteFill>;

const Diagram: React.FC<{children: React.ReactNode}> = ({children}) => <svg viewBox="0 0 1920 1080" style={{position:'absolute', inset:0, width:'100%', height:'100%'}}>{children}</svg>;
const shift = (x: number, y: number) => `translate(${x}px,${y}px)`;

export const ChapterArt: React.FC<{shot: Cut; length: number}> = ({shot, length}) => {
	const f = useCurrentFrame();
	const u = f / Math.max(1, length - 1);
	// Integer positions 1, 2, ... fall exactly on the corresponding recorded words.
	const phaseFrames = [0, ...(shot.phases ?? []).map(n => n - shot.start), length];
	const z = interpolate(f, phaseFrames, phaseFrames.map((_, index) => index));
	const L = (n: number, file: string, style?: React.CSSProperties) => <Layer scene={n} file={file} style={style} />;

	switch (shot.id) {
		case 'depth': {
			const bottom = 314 + 62 * motion(z, 0, 1) + 520 * motion(z, 2, 3);
			return <Sheet t={u}><Camera scale={1.05 + .04*u}>
				{L(1,'10_column')}{L(1,'30_pitches',{clipPath:`inset(0 0 ${1080-bottom}px 0)`})}
				{L(1,'50_depth-scale',{clipPath:`inset(0 0 ${1080-bottom}px 0)`})}
				<Caption x={155} y={160} size={34}>1 поле ≈ 100 м</Caption>
			</Camera></Sheet>;
		}
		case 'sonar': {
			const ping = motion(z,0,1), echo = motion(z,1,2), floor = motion(z,2,3);
			return <Sheet t={u} hue={207}><Camera scale={1.06 + .035*u} y={550}>
				{L(2,'10_vessel')}{L(2,'20_seabed')}
				<Diagram><path d="M335 565 Q620 537 940 560 T1590 550" fill="none" stroke={cyan} opacity={.42+.48*echo} strokeWidth="18" strokeDasharray="3 11 8 6"/></Diagram>
				{L(2,'50_ping',{clipPath:`inset(0 0 ${750-475*ping}px 0)`})}
				{L(2,'55_early-echo',{opacity:echo,clipPath:`inset(${560*(1-echo)}px 0 0)`})}
				{L(2,'60_bottom-echo',{opacity:floor,clipPath:`inset(${795*(1-floor)}px 0 0)`})}
				<Caption x={1160} y={590} size={30} opacity={echo}>Рассеивающий слой</Caption>
				<Caption x={1190} y={880} size={30} opacity={floor}>Дно</Caption>
			</Camera></Sheet>;
		}
		case 'migration': {
			const rise = motion(z,.9,2.3), fall = motion(z,3,4.9);
			return <Sheet t={u}><Camera scale={1.07+.02*u}>
				{L(3,'00_background')}{L(3,'45_migration-path')}
				{L(3,'10_distant-school',{transform:shift(45*u,115-200*rise+210*fall)})}
				{L(3,'30_near-school',{transform:shift(90*u,105-320*rise+330*fall)})}
				<Caption x={290} y={300} size={37}>Ночь</Caption><Caption x={1480} y={780} size={37} opacity={fall}>Рассвет</Caption>
			</Camera></Sheet>;
		}
		case 'target': {
			const drift = -225+380*u;
			return <Sheet t={u}><Camera scale={1.81+.08*u} y={516}>
				{L(4,'10_surface-light')}{L(4,'40_shadow-fish',{transform:shift(drift,15*Math.sin(u*3))})}
			</Camera></Sheet>;
		}
		case 'counterlight': {
			const glow = motion(z,.88,2);
			return <Sheet t={u} hue={194}>{L(5,'00_background')}
				<Camera x={970-36*u} scale={1.30+.08*u}>
					{L(5,'40_shark-lit',{filter:`brightness(${.075+.87*glow})`})}
					{L(5,'30_ventral-light',{opacity:.8*glow})}
				</Camera><Caption x={102} y={855} size={46} opacity={motion(z,2.9,3.15)}>Противоиллюминация</Caption>
			</Sheet>;
		}
		case 'ruler': {
			const open = motion(z,.45,1);
			return <Sheet t={u} paper><Camera x={604} y={552} scale={1.61+.035*u}>
				{L(6,'20_cookiecutter')}{L(6,'30_ruler',{clipPath:`inset(0 ${1726-840*open}px 0 0)`})}
			</Camera><Caption x={155} y={175} color="#152f37" size={64} opacity={motion(z,.94,1.04)}>≈ 50 см</Caption></Sheet>;
		}
		case 'matching': {
			const light = motion(z,1,2);
			return <Sheet t={u} hue={205}><Camera scale={1.01+.045*u}>
				{L(7,'20_before')}{L(7,'40_after',{opacity:.65+.35*light})}
			</Camera></Sheet>;
		}
		case 'collar': {
			const spot = motion(z,.75,1.15), bait = motion(z,2,2.9), tuna = motion(z,3.35,4.35);
			return <Sheet t={u} hue={199}><Camera x={850+155*tuna} scale={1.18-.13*tuna}>
				{L(8,'20_collar-shark',{filter:`brightness(${1-.1*bait})`, maskImage:`radial-gradient(ellipse 138px 125px at 1040px 510px, black 30%, rgba(0,0,0,${1-.84*bait*(1-tuna)}) 100%)`})}
				{L(8,'50_collar-callout',{opacity:spot,clipPath:'inset(0 0 30% 0)'})}
				{L(8,'30_tuna',{opacity:tuna, transform:shift(260*(1-tuna),0)})}
			</Camera><Caption x={120} y={865} size={40} color={amber} opacity={spot}>Возможная приманка · гипотеза</Caption></Sheet>;
		}
		case 'contact': {
			const seal = motion(z,.15,1.5);
			return <Sheet t={u} hue={185}><Diagram>
				<path d="M0 747 Q820 608 1920 729 L1920 1080H0Z" fill="#365f69"/>
				<path d="M0 746 Q820 607 1920 728" fill="none" stroke="#a9c6b8" strokeWidth="9"/>
				<g transform={`translate(0,${-108+110*seal})`}>
					<path d="M610 275 Q665 479 660 543 Q651 645 576 661 Q570 679 649 679 Q734 680 775 591 Q846 501 948 524 Q1082 502 1157 592 Q1191 672 1295 678 Q1352 681 1357 665 Q1276 631 1269 555 Q1271 422 1325 275" fill="#67918f"/>
					<path d="M779 585 Q954 487 1156 589" fill="none" stroke="#a3bbb3" strokeWidth="10"/>
				</g>
				<path d="M436 429L660 530" fill="none" stroke={cyan} strokeWidth="3"/><ellipse cx="969" cy="668" rx={215*seal} ry="14" fill={cyan} opacity={.55*seal}/>
			</Diagram><Caption x={140} y={170} size={43}>Присасывание</Caption><Caption x={325} y={390} size={31}>Губы</Caption></Sheet>;
		}
		case 'teeth':
			return <Sheet t={u} hue={198}><Camera x={944} y={482} scale={2.6+.53*motion(z,1,2.8)}>
				{L(9,'35_teeth',{clipPath:'ellipse(137px 128px at 941px 495px)'})}
			</Camera><Caption x={124} y={865} size={43}>Нижний ряд зубов</Caption></Sheet>;
		case 'rotation': {
			const turn = motion(z,.2,2.25), angle = 360*turn;
			return <Sheet t={u} paper><Diagram>
				<ellipse cx="954" cy="585" rx="531" ry="286" fill="#274654" stroke="#547b82" strokeWidth="5"/>
				<circle cx="954" cy="553" r="211" fill="#142e3b" stroke="#517a80" strokeWidth="5" strokeDasharray="5 15"/>
				<circle cx="954" cy="553" r="211" fill="none" stroke={cyan} strokeWidth="12" pathLength="1" strokeDasharray={`${turn} 1`} transform="rotate(-90 954 553)"/>
				<g transform={`rotate(${angle} 954 553)`}>
					<ellipse cx="954" cy="553" rx="166" ry="151" fill="#648783"/>
					<ellipse cx="954" cy="558" rx="123" ry="90" fill="#1a323b"/>
					{Array.from({length:11}, (_, i) => <path key={i} transform={`rotate(${-62+i*12.4} 954 550)`}
						d="M937 635 L953 598 L967 636Z" fill="#d6d4b8"/>)}
					<path d="M944 379 L954 355 L965 379Z" fill={amber}/>
				</g>
			</Diagram><Caption x={140} y={150} color="#152f37" size={39}>Схема вращения</Caption>
				<Caption x={1515} y={445} color="#152f37" size={64} opacity={motion(z,1.97,2.03)}>360°</Caption>
				<Caption x={1500} y={535} color="#152f37" size={30} opacity={motion(z,1.97,2.03)}>Угол условный</Caption></Sheet>;
		}
		case 'mark': {
			const scoop = motion(z,1.7,2.75);
			return <Sheet t={u} hue={186}><Camera x={1495} y={489} scale={4.05+.38*u}>
				{L(9,'50_round-mark',{clipPath:'ellipse(176px 98px at 1495px 491px)'})}
			</Camera><Diagram><path d={`M748 ${571-91*scoop} Q951 ${677-121*scoop} 1160 ${561-91*scoop} Q955 ${822-134*scoop} 748 ${571-91*scoop}Z`}
				fill="#a2b6a4" opacity={.75*scoop}/></Diagram></Sheet>;
		}
		case 'dome': {
			const evidence = motion(z,1,2);
			return <Sheet t={u} hue={212}><Camera x={959+62*u} y={520} scale={1.3+.06*u}>
				{L(10,'30_reconstruction')}{L(10,'50_marks',{opacity:evidence*.65})}
			</Camera><Caption x={116} y={125} size={55} opacity={motion(z,.98,1.08)}>1970-е</Caption>
				<Caption x={118} y={880} size={35}>Обтекатель гидролокатора · реконструкция</Caption></Sheet>;
		}
		case 'rubber':
			return <Sheet t={u} hue={192}><Camera x={821-22*u} y={586} scale={1.85+.28*u}>
				{L(10,'20_fallback')}
			</Camera><Caption x={135} y={167} size={42}>Резиновое покрытие</Caption>
				<Caption x={135} y={865} size={31} color={amber}>Реконструкция следов</Caption></Sheet>;
		case 'spines': {
			const glow=motion(z,.4,1.3);
			return <Sheet t={u} hue={197}><Camera x={989+16*u} y={529} scale={1.06+.055*u}>
				{L(11,'20_lanternshark')}{L(11,'40_spine-light',{opacity:glow*(.86+.12*Math.sin(8*u))})}
				{L(11,'50_spine-callout',{opacity:glow,clipPath:'inset(0 0 22% 0)'})}
			</Camera><Caption x={115} y={875} size={34} color={amber} opacity={motion(z,2.55,3)}>Предупреждение хищнику · гипотеза</Caption></Sheet>;
		}
		case 'ninja':
			return <Sheet t={u} hue={220}><Camera scale={1.06} x={975-140*u}>
				{L(12,'20_ninja')}{L(12,'60_particles',{transform:shift(-32*u,0)})}
			</Camera><Caption x={128} y={829} size={40}>Ниндзя-акула-фонарь</Caption></Sheet>;
		case 'kitefin-size': {
			const ruler=motion(z,.6,1);
			return <Sheet t={u} hue={192}><Camera y={546} scale={1.02+.035*u}>
				{L(13,'20_kitefin')}{L(13,'30_person',{opacity:ruler})}{L(13,'50_rulers',{opacity:ruler})}
			</Camera><Caption x={180} y={209} size={64} opacity={ruler}>До 1,8 м</Caption>
				<Caption x={1110} y={964} size={31} opacity={ruler}>Рост человека · 1,8 м</Caption></Sheet>;
		}
		case 'ghost': {
			const travel = shift(-120+235*u,25-55*u);
			return <Sheet t={u} hue={222}><Camera scale={1.07+.06*u}>
				{L(14,'20_kitefin',{transform:travel,filter:'brightness(.64)'})}
				{L(14,'40_belly-light',{transform:travel,opacity:.32+.34*motion(z,0,1.5)})}
				{L(14,'70_particles',{transform:shift(-120*u,0)})}
			</Camera><AbsoluteFill style={{background:'#01050a',opacity:motion(f,length-19,length-1)}}/></Sheet>;
		}
		default: throw new Error(`Неизвестная сцена ${shot.id}`);
	}
};
