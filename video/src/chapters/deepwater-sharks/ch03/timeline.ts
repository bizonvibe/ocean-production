import captions from './voice.captions.json';

export const fps = 30;
export const total = 3366;
const normalize = (word: string) => word.toLowerCase().replace(/ё/g,'е').replace(/[^\p{L}\p{N},-]/gu,'').replace(/,$/,'');
export const at = (word: string, occurrence = 1) => {
	const hit = captions.filter(c => normalize(c.text) === normalize(word))[occurrence-1];
	if (!hit) throw new Error(`Слово «${word}» №${occurrence} не найдено`);
	return Math.round(hit.startMs*fps/1000);
};
export type Art = {frame: number; kind: 'animation'; scene: number; phase: string};
type Media = {frame: number; kind: 'video'|'photo'|'generated'; src: string; credit: string; trim?: number};
const art = (frame: number, scene: number, phase: string): Art => ({frame,kind:'animation',scene,phase});
const vid = (frame: number, src: string, credit: string, trim: number): Media => ({frame,kind:'video',src,credit,trim});
const photo = (frame: number, src: string, credit: string): Media => ({frame,kind:'photo',src,credit});
const gen = (frame: number, src: string): Media => ({frame,kind:'generated',src,credit:'Сгенерировано OpenAI'});

export const edit = [
	art(0,5,'descent'),
	vid(56,'eyes.mp4','NOAA Ocean Exploration · 2019 Southeastern U.S. Deep-sea Exploration',18.03),
	art(243,1,'senses'),
	vid(320,'sixgill.mp4','NOAA Ocean Exploration · Voyage to the Ridge 2022',26),
	art(460,2,'scale'),
	photo(593,'rov.jpg','NOAA Ocean Exploration · Deep Discoverer'),
	gen(734,'eye-ai.jpg'),
	art(825,4,'anatomy'),
	art(1000,4,'incoming'),
	art(1141,4,'return'),
	art(1284,4,'contrast'),
	photo(1371,'snail.jpg','NOAA Ocean Exploration · Seascape Alaska · 1365 м'),
	art(1567,5,'biolight'),
	art(1671,6,'parasite'),
	gen(1911,'pores-ai.jpg'),
	art(2081,7,'pores'),
	art(2216,8,'canal'),
	art(2445,9,'source'),
	vid(2681,'red-squid.mp4','NOAA Ocean Exploration · Windows to the Deep 2021',6),
	art(2899,10,'field'),
	gen(3079,'fish-ai.jpg'),
	art(3154,11,'sediment'),
	vid(3238,'ridge.mp4','NOAA Ocean Exploration · Voyage to the Ridge 2022',36),
];

export const frames = edit.map((shot,i)=>(edit[i+1]?.frame ?? total)-shot.frame);
