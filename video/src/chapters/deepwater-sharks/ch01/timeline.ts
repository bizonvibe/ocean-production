import captions from './voice.captions.json';

const fps = 30;
export const total = 3000;
const clean = (word: string) => word.toLowerCase().replace(/ё/g, 'е').replace(/[^\p{L}\p{N}-]/gu, '');
export const at = (word: string, occurrence = 1) => {
	const match = captions.filter(caption => clean(caption.text) === clean(word))[occurrence - 1];
	if (!match) throw new Error(`Нет слова «${word}» №${occurrence}`);
	return Math.max(0, Math.round((match.startMs - 230) * fps / 1000));
};
const cut = (word: string, occurrence = 1) => at(word, occurrence) - 9;
type Material = 'video' | 'photo' | 'generated';
export type Stock = {frame: number; kind: Material; src: string; credit: string; offset?: number};
export type Art = {frame: number; kind: 'animation'; scene: string};
const art = (frame: number, scene: string): Art => ({frame, kind: 'animation', scene});
const video = (frame: number, src: string, credit: string, offset: number): Stock => ({frame, kind: 'video', src, credit, offset});
const photo = (frame: number, src: string, credit: string): Stock => ({frame, kind: 'photo', src, credit});
const generated = (frame: number, src: string): Stock => ({frame, kind: 'generated', src, credit: 'Сгенерировано OpenAI'});

export const edit = [
	video(0, 'гренландская-акула-в-глубине.mp4', 'NOAA Ocean Exploration · Northeast U.S. Canyons 2013', 54),
	art(cut('Галилео') + 1, 'era'),
	art(cut('движется'), 'speed'),
	art(cut('глазах'), 'copepod'),
	generated(at('паразитов') + 9, 'ии-глаз-гренландской-акулы-с-веслоногим-рачком.jpg'),
	photo(cut('глубине') + 6, 'глубоководная-акула-в-луче-аппарата.jpg', 'Вероятно, акула-фонарь · NOAA Ocean Exploration'),
	generated(cut('наше'), 'ии-рифовая-акула-над-коралловым-рифом.jpg'),
	art(cut('рифовую'), 'reef'),
	video(cut('воду'), 'noaa-reef-sharks.mp4', 'NOAA Fisheries · B-roll: Sharks', 33),
	photo(cut('но'), 'noaa-gray-reef-shark.png', 'NOAA Fisheries · остров Бейкер'),
	art(cut('солнечного') - 4, 'resources'),
	video(cut('еда'), 'съемка-в-средних-слоях-океана.mp4', 'NOAA Ocean Exploration · Deep Connections 2019', 12),
	generated(cut('но', 2), 'ии-лучи-солнца-гаснут-в-темно-синей-воде.jpg'),
	art(cut('туда') + 2, 'light'),
	art(cut('уходит'), 'cold'),
	art(cut('иссякает'), 'snow'),
	video(at('сам') + 1, 'морской-снег-в-толще-воды.mp4', 'NOAA / UAF / Oceaneering', 0.6),
	art(cut('Добро'), 'world'),
	art(cut('Чтобы', 1), 'limits'),
	video(cut('рыбами'), 'глубоководная-акула-отряда-катранообразных.mp4', 'NOAA Ocean Exploration · Deep Connections 2019', 10),
	art(cut('аккумуляторы'), 'teaser'),
	art(cut('Сегодня'), 'eye'),
	art(at('акулы') + 20, 'finale'),
	photo(cut('планете') - 16, 'земля-из-космоса-артемида-2.jpg', 'NASA · экипаж Artemis II'),
] satisfies (Art | Stock)[];

export const durations = edit.map((shot, index) => (edit[index + 1]?.frame ?? total) - shot.frame);
