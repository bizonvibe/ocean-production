import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {fonts} from '../../../theme';
import {at, type Art} from './timeline';

const clamp = (v: number) => Math.max(0,Math.min(v,1));
const ease = (v: number) => {const x=clamp(v);return x*x*(3-2*x);};
const layerPath = (scene: number, file: string) =>
	staticFile(`projects/deepwater-sharks/ch03/svg/scene-${String(scene).padStart(2,'0')}/layers/${file}.svg`);
const Note: React.FC<{children: React.ReactNode; y?: number; opacity?: number}> = ({children,y=867,opacity=1}) =>
	<div style={{position:'absolute',left:104,top:y,fontFamily:fonts.body,color:'#dfedf1',
		fontSize:38,fontWeight:650,opacity}}>{children}</div>;

export const SensesArt: React.FC<{shot: Art; duration: number}> = ({shot,duration}) => {
	const frame=useCurrentFrame();
	const chapterFrame=shot.frame+frame;
	const t=frame/Math.max(1,duration-1);
	const on=(word: string, length=16, occurrence=1)=>ease((chapterFrame-at(word,occurrence))/length);
	const L=(file: string, style?: React.CSSProperties, scene=shot.scene)=><Img src={layerPath(scene,file)}
		style={{position:'absolute',inset:0,width:1920,height:1080,...style}}/>;
	const camera=(children: React.ReactNode, zoom: number, x=960, y=540)=>
		<AbsoluteFill style={{transformOrigin:'0 0', transform:`translate(${960-x*zoom}px,${540-y*zoom}px) scale(${zoom})`}}>
			{children}
		</AbsoluteFill>;
	const bg=(children: React.ReactNode, palette: [string,string]=['#163643','#030d19'])=><AbsoluteFill style={{
		overflow:'hidden',background:`radial-gradient(ellipse at ${30+t*21}% 4%,${palette[0]},${palette[1]} 80%)`,
	}}>{children}</AbsoluteFill>;
	const particles=()=>L('80_particles',{opacity:.64,transform:`translate(${-46*t}px,${-22*t}px)`});
	const eyeSection=()=>L('20_eye-section');
	const rayIn=(progress: number)=>L('40_ray-in',{clipPath:`inset(0 ${Math.max(0,69.7-31*progress)}% 0 0)`,transformOrigin:'593px 500px',transform:'scaleX(1.092)'});
	const rayReturn=(progress: number)=>L('50_ray-return',{opacity:progress,clipPath:'inset(0 0 24% 0)',transformOrigin:'660px 560px',transform:'translateY(-60px) scaleX(1.081)'});
	const subject=(opacity=1)=>L('20_subject',{opacity});

	switch(shot.phase){
		case 'descent':
			return bg(<>{particles()}<AbsoluteFill style={{background:'#020a15',opacity:.12+.56*on('угасает',13)}}/></>,['#32657b','#061623']);
		case 'senses':
			return bg(<>{camera(subject(.75+.25*t),1.19+.11*t,1270,540)}{particles()}</>,['#274754','#07131b']);
		case 'scale':
			return bg(<>{camera(subject(),1+.034*t)}{L('40_length',{opacity:on('5',14),clipPath:'inset(74% 0 21% 0)'})}
				<Note y={820} opacity={on('5',14)}>Ориентир по длине · 5 м</Note>
				<Note y={889} opacity={on('2,5',12)}>Глубина обитания вида · до 2,5 км</Note>
			</>,['#253d49','#081621']);
		case 'anatomy':
			return bg(<>{camera(<>{eyeSection()}{L('30_retina',{opacity:on('сетчаткой',12)})}</>,1.1+.035*t)}
				<Note y={823} opacity={on('топетум-луцидум')}>Тапетум · отражающий слой</Note>
			</>,['#365662','#10212b']);
		case 'incoming':
			return bg(<>{camera(<>{eyeSection()}{rayIn(on('Фотоны',60))}{rayReturn(on('отражаются',15)*.72)}</>,1.48+.05*t,908,532)}
				<Note>Первый проход света</Note></>,['#496370','#142d41']);
		case 'return':
			return bg(<>{camera(<>{eyeSection()}{rayReturn(.75+.25*on('второй'))}</>,1.52+.19*t,1107,528)}
				<Note>Обратный проход через сетчатку</Note></>,['#103b38','#052019']);
		case 'contrast':
			return bg(<>{camera(<>{eyeSection()}{rayIn(1)}{rayReturn(.74)}</>,.86+.035*t)}
				<Note y={833}>Больше шансов уловить слабый свет</Note></>,['#345764','#142130']);
		case 'biolight':
			return bg(<>{L('40_biolight',{opacity:.78*Math.sin(Math.PI*t)**2,transform:`scale(${1+.15*t})`})}{particles()}</>,['#172b48','#030812']);
		case 'parasite': {
			const zoom=1.03+.41*on('рачков',35)-.24*on('охотятся',13);
			return bg(<>{camera(L('20_subject',{clipPath:'inset(24% 26% 19% 26%)'}),zoom,960,550)}{particles()}
				<Note opacity={on('рачков',12)}>Глазной рачок</Note>
			</>,['#314555','#061020']);
		}
		case 'pores':
			return bg(<>{camera(<>{L('20_subject',{clipPath:'inset(22% 18% 16% 17%)'})}{L('40_pores',{opacity:.2+.8*on('пор',26)})}</>,1.12+.11*t,1020,557)}
				<Note opacity={on('Ампулы',13)}>Ампулы Лоренцини</Note>
			</>,['#284952','#081d22']);
		case 'canal':
			return bg(<>{camera(<>{L('20_canal')}{L('40_signal',{opacity:on('чувствительные',30)})}
				{L('60_annotation',{opacity:on('гелем',18)})}</>,1+.23*on('канал',45))}</>,['#594432','#171e28']);
		case 'source':
			return bg(<>{camera(L('20_prey'),1.17+.1*t,890,543)}{L('40_field',{opacity:on('электрические',22)*(.65+.32*Math.sin(frame/7)**2)})}
				<Note opacity={on('электрические',20)}>Слабое поле · условная схема</Note>
			</>,['#183f45','#061721']);
		case 'field':
			return bg(<>{L('20_subject',{transformOrigin:'960px 540px',transform:`translate(${270-65*t}px,-42px) scale(1.06)`},12)}
				{L('40_field',{opacity:.44+.42*Math.sin(frame/10)**2,transformOrigin:'935px 530px',transform:'translate(-430px,72px) scale(.72)'})}
				<Note y={815}>Электрорецепция вблизи добычи</Note><Note y={877}>Условная схема</Note>
			</>,['#254860','#07101e']);
		case 'sediment':
			return bg(<>{L('30_sediment')}{camera(L('20_prey',{opacity:on('зарылась',13)*.8,clipPath:'inset(43% 0 0 0)'}),.79,960,408)}
				{L('40_field',{opacity:on('зарылась',48)*.62})}{particles()}
			</>,['#3b4c43','#101b20']);
		default:throw new Error(`Неизвестная фаза ${shot.phase}`);
	}
};
