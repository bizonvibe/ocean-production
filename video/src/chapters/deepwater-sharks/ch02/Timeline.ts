// WhisperX timestamps refer to the untrimmed production WAV. Apply the same edit as prepare.py.
import captions from './voice.captions.json';

export const FPS = 30;
export const durationInFrames = Math.ceil(148.542938 * FPS) + 15;
const clean = (word: string) => word.toLocaleLowerCase('ru').replace(/ё/g, 'е').replace(/[^\p{L}\p{N}-]/gu, '');
export const wordFrame = (word: string, occurrence = 1) => {
	const entry = captions.filter(item => clean(item.text) === clean(word))[occurrence - 1];
	if (!entry) throw new Error(`Нет слова «${word}» №${occurrence}`);
	return Math.max(0, Math.round((entry.startMs / 1000 - 0.26) / 1.15 * FPS));
};

export type Cut = {
	start: number;
	id: string;
	kind: 'animation' | 'video' | 'photo' | 'reconstruction';
	// Frames of meaningful phases inside an animated shot.
	phases?: number[];
	src?: string;
	offset?: number;
	credit?: string;
	origin?: string;
};

const at = wordFrame;
const cut = (word: string, occurrence = 1) => at(word, occurrence) - 9;
const art = (start: number, id: string, ...phases: number[]): Cut => ({start, id, kind: 'animation', phases});
const video = (start: number, id: string, src: string, offset: number, credit: string): Cut =>
	({start, id, kind: 'video', src, offset, credit});
const still = (start: number, id: string, src: string, credit: string, origin = 'center'): Cut =>
	({start, id, kind: 'photo', src, credit, origin});
const recon = (start: number, id: string, src: string, origin: string): Cut =>
	({start, id, kind: 'reconstruction', src, credit: 'OpenAI ImageGen · Ocean Stocks Video', origin});

export const cuts: Cut[] = [
	art(0, 'depth', at('200'), at('метров')),
	video(cut('показывает'), 'remaining-light', 'deep-water-fauna-review.mp4', 1, 'NOAA Ocean Exploration'),
	art(cut('мезопилогиаль'), 'sonar', at('сумеречную'), at('океана')),
	still(cut('разворачивается'), 'echogram', 'echogram-vertical-migration.jpg', 'NOAA Office of Ocean Exploration and Research'),
	art(cut('триллионы'), 'migration', at('поднимаются'), at('поверхности'), at('рассветом'), at('погружаются')),
	video(cut('тьму'), 'midwater-life', 'glass-squid.mp4', 4.8, 'NOAA Ocean Exploration · Musicians Seamounts, 500 м'),
	recon(cut('посмотрите'), 'look-up', 'recon-fish-silhouettes.jpg', '52% 29%'),
	art(cut('черный'), 'target', at('силуэт'), at('хищника'), at('мишень')),
	video(cut('жертвы'), 'prey', 'squid-and-prey.mp4', 5.6, 'NOAA Ocean Exploration · Northeast U.S. Canyons'),
	art(cut('невидимым'), 'counterlight', at('зажить'), at('свет', 2), at('противоэлюминацией')),
	art(cut('сигарная'), 'ruler', at('пол'), at('метра')),
	still(cut('тысячами'), 'photophores', 'isistius-micro.jpg', 'J. Delroisse, L. Duchatelet, P. Flammang, J. Mallefet · CC BY 4.0', '62% 55%'),
	art(cut('свечение') - 1, 'matching', at('сверху'), at('растворяя')),
	still(cut('окула', 2), 'specimen', 'cookiecutter-sample.jpg', 'NOAA Observer Project', '70% 57%'),
	art(cut('борле'), 'collar', at('воротник'), at('снизу', 2), at('рыбёшки'), at('тунец')),
	video(cut('кальмар'), 'squid', 'squid-dark-water.mp4', 15, 'NOAA Ocean Exploration · Remote Pacific MPAs'),
	recon(cut('работает') - 2, 'suction-mouth', 'recon-cookiecutter-collar.jpg', '76% 44%'),
	art(at('присасывается') + 11, 'contact', at('плотными'), at('телу')),
	art(cut('нижнюю'), 'teeth', at('челюсть'), at('пилообразный')),
	art(cut('проворачивается'), 'rotation', at('оси'), at('360')),
	art(cut('вырезает'), 'mark', at('круглый'), at('ложкой')),
	art(cut('1970-х'), 'dome', at('1970-х'), at('ВМС')),
	art(cut('выкусывая'), 'rubber', at('резины'), at('куполов')),
	video(cut('Свет', 3), 'other-light', 'shrimp-bioluminescence.mp4', 2, 'Edie Widder и Nathan Robinson / NOAA Ocean Exploration'),
	recon(cut('Бархатиска-брюхая'), 'lanternshark', 'recon-lanternshark-spines.jpg', '50% 40%'),
	art(cut('шипы') + 3, 'spines', at('шипы'), at('световые'), at('предупреждающие')),
	video(cut('крупных'), 'predator', 'predatory-sharks.mp4', 106.3, 'NOAA Ocean Exploration · Windows to the Deep'),
	art(at('проткнут') + 10, 'ninja'),
	still(cut('2021'), 'study', 'dalatias-study.jpg', 'J. Mallefet, D. W. Stevens, L. Duchatelet · 2021 · CC BY 4.0'),
	art(cut('длиной', 2), 'kitefin-size', at('2'), at('светится'), at('крупного')),
	recon(cut('светящегося') - 2, 'kitefin-underside', 'recon-kitefin-glow.jpg', '48% 57%'),
	art(cut('абсолютной'), 'ghost', at('плывущий'), at('призрак')),
];

export const fadeMusicAt = at('ловушку') - 3 * FPS;
for (const [i, shot] of cuts.entries()) {
	const end = cuts[i + 1]?.start ?? durationInFrames;
	if (end <= shot.start || shot.phases?.some((frame, j, phases) =>
		frame < shot.start || frame >= end || (j > 0 && frame <= phases[j - 1]))) {
		throw new Error(`Проверить порядок якорей: ${shot.id}`);
	}
}
