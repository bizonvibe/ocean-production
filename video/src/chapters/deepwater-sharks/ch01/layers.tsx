import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {fonts} from '../../../theme';
import {at, type Art} from './timeline';

const dirs = [
	'01_galileo', '01_greenland-shark', '02_slow-swimming', '03_eye-copepod', '04_reef-shark',
	'05_reef-resources', '06_vanishing-light', '07_cooling-water', '08_scarce-food',
	'09_new-world', '10_deep-adaptations', '11_adaptation-teaser', '12_evolution-finale',
];
const clamp = (value: number) => Math.max(0, Math.min(1, value));
const smooth = (n: number) => n*n*(3-2*n);
const translate = (x: number, y: number) => `translate(${x}px, ${y}px)`;

const Layer: React.FC<{scene: number; file: string; style?: React.CSSProperties}> = ({scene, file, style}) =>
	<Img src={staticFile(`projects/deepwater-sharks/ch01/spec-svg/scene-${dirs[scene]}/layers/${file}.svg`)}
		style={{position:'absolute', inset:0, width:1920, height:1080, ...style}} />;

const Note: React.FC<{children: React.ReactNode; top?: number; left?: number}> = ({children, top = 110, left = 100}) =>
	<div style={{position:'absolute',top,left,color:'#f2fbfa',fontFamily:fonts.body,fontSize:43,fontWeight:650}}>{children}</div>;

export const SharkLayers: React.FC<{shot: Art; duration: number}> = ({shot, duration}) => {
	const f = useCurrentFrame();
	const frame = f + shot.frame;
	const u = f / Math.max(1, duration-1);
	const ramp = (word: string, seconds = .55, occurrence = 1, delay = 0) =>
		smooth(clamp((frame-at(word, occurrence)-delay*30)/(seconds*30)));
	const L = (scene: number, file: string, style?: React.CSSProperties) => <Layer scene={scene} file={file} style={style}/>;
	const group = (items: React.ReactNode, style: React.CSSProperties) => <AbsoluteFill style={style}>{items}</AbsoluteFill>;
	const fade = (scene: number, file: string, opacity: number) => L(scene, file, {opacity});
	const move = (scene: number, file: string, x: number, y: number, opacity = 1) =>
		L(scene, file, {transform:translate(x,y),opacity});
	const bg = (children: React.ReactNode, hue = 204, top = 19) =>
		<AbsoluteFill style={{overflow:'hidden',background:`radial-gradient(ellipse at ${36+15*u}% -10%,hsl(${hue} 65% ${top}%),hsl(${hue+9} 65% 7%) 72%,#020910)`}}>{children}</AbsoluteFill>;

	switch (shot.scene) {
		case 'era': {
			const label = ramp('Галилео', .23);
			const lens = ramp('наводил', .8);
			return bg(<>{L(2,'00_background')}
				{fade(1,'91_era',label)}
				{L(0,'40_lens',{opacity:lens,transformOrigin:'79% 54%',
					transform:`translate(-540px,-26px) scale(${1.15+.13*u})`})}
			</>);
		}
		case 'speed': {
			const progress = clamp((frame-at('медленнее'))/Math.max(1,shot.frame+duration-at('медленнее')-8));
			return bg(<>{L(2,'10_tracks')}{move(2,'30_shark',-306*(1-progress),0)}{move(2,'40_person',-900*(1-progress),3*Math.sin(f*.45))}
				{fade(2,'20_markers',progress)}{L(2,'90_labels')}
			</>,189,27);
		}
		case 'copepod':
			return bg(<>{L(3,'50_eye',{transformOrigin:'1550px 351px',transform:`translate(-510px,190px) scale(${1.48+.24*u})`})}</>,203,23);
		case 'reef': {
			const x = -950+2000*u;
			return bg(<>{L(4,'10_reef')}{move(4,'20_caustics',45*u,-12*u)}
				{group(<>{L(4,'30_reef_tail',{transformOrigin:'628px 597px',transform:`rotate(${7*Math.sin(f*Math.PI*2/28)}deg)`})}{L(4,'40_shark')}</>,{transform:translate(x,0)})}
			</>,184,31);
		}
		case 'resources':
			return bg(<>
				{fade(5,'20_card',ramp('солнечного'))}{fade(5,'30_card',ramp('теплая'))}
				{fade(5,'40_card',ramp('сокращения',.45))}
				{L(5,'90_labels')}
			</>,178,31);
		case 'light': {
			const dark = ramp('исчезает', 1.55);
			return bg(<>{L(6,'00_background')}{move(6,'10_water',0,-62*u,1-.5*dark)}
				{move(6,'15_light',0,-120*u,.8-.72*dark)}{L(6,'20_fields')}
				{move(6,'40_guide',0,-85+160*u)}{L(6,'90_labels')}
			</>,213);
		}
		case 'cold':
			return bg(<>{L(7,'20_thermometer')}{L(7,'30_liquid',{transformOrigin:'960px 746px',transform:`scaleY(${4.1-3.1*ramp('уходит',1.53)})`})}
				{L(7,'35_reservoir')}{L(7,'40_scale')}{L(7,'50_drop')}
			</>,218,26);
		case 'snow':
			return bg(<>{move(8,'30_snow',0,75*u,.8-.5*u)}<Note>Поток органики редеет</Note></>,217,13);
		case 'world': {
			const turn = ramp('вывернуты',.95);
			return bg(<>
				{L(9,'20_surface',{opacity:ramp('Добро',.6),transform:`scale(${1+.04*u})`})}
				{fade(9,'40_depth',ramp('вывернуты',.7))}
				{L(9,'30_flip',{opacity:.42+.58*turn,transformOrigin:'960px 510px',transform:`rotate(${180*turn}deg)`})}
				{fade(9,'60_rule',turn)}
			</>,199,21);
		}
		case 'limits': {
			const cuts = ['60_cross_light','65_cross_heat','70_cross_food'];
			return bg(<>
				{L(10,'20_light')}{L(10,'30_heat')}{L(10,'40_food')}
				{cuts.map((file,i) => <Layer key={file} scene={10} file={file} style={{
					clipPath:`inset(0 0 ${(1-ramp('отказаться',.55,1,i*.63))*100}% 0)`,
				}}/>)}
				{fade(10,'85_context',ramp('отказаться',.45,1,1.7))}
			</>,188,33);
		}
		case 'teaser': {
			const battery = ramp('аккумуляторы',.25), jaw = ramp('челюстями',.25), light = ramp('мечи',.42), pressure = ramp('давление',.48);
			return bg(<>
				{fade(11,'20_battery',battery)}{fade(11,'21_charge',ramp('аккумуляторы',.65))}
				{fade(11,'30_jaw-photo',ramp('стрелять',.4))}{fade(11,'32_jaw_image',ramp('стрелять',.4))}
				{move(11,'33_jaw_moving',48*jaw,0,jaw)}{fade(11,'34_jaw_arrow',jaw)}
				{fade(11,'40_light-organ',ramp('световые',.3))}{fade(11,'43_halo',.8*light)}
				{fade(11,'50_pressure',ramp('физическое',.28))}
				{L(11,'56_pressure_arrows',{opacity:pressure,transformOrigin:'1624px 526px',transform:`scaleX(${1.22-.22*pressure})`})}
				{L(11,'88_note')}
			</>,210,25);
		}
		case 'eye': {
			const dive = ramp('погрузимся',3);
			return bg(group(<>{L(12,'20_skin')}{L(12,'30_eye')}{fade(12,'35_reflection',.6+.32*dive)}</>,
				{transformOrigin:'958px 516px',transform:`scale(${1+.32*dive})`}),221);
		}
		case 'finale': {
			const rise = ramp('триумф',.64);
			return bg(group(<>
				{L(12,'30_tail',{transformOrigin:'468px 533px',transform:`rotate(${4*Math.sin(f/32)}deg)`})}
				{L(12,'40_shark')}
			</>,{opacity:.58+.42*rise,transform:translate(-102+155*u,17-31*u)}),223,22);
		}
		default: throw new Error(`Неизвестная сцена ${shot.scene}`);
	}
};
