import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {fonts} from '../theme';
import {CYAN, DEEP, Particles} from './ChannelIntro';

/**
 * Слайд перед главой (3 с) в стиле заставки KoKo Crabs: «ГЛАВА N», название, о чём глава.
 * 0–8 из чёрного · 6–20 текст собирается · 24–40 блик · 80–90 в чёрное.
 * Без звука (по решению пользователя) — тихая пауза перед главой.
 */
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const p = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], clamp);

export type CardProps = {n: number; title: string; subtitle: string};

export const CHAPTER_CARDS: CardProps[] = [
	{n: 1, title: 'Вторжение воздуха в вечный мрак', subtitle: 'Почему хищник, дышащий воздухом, правит бездной'},
	{n: 2, title: 'Рацион хищника против мирных гигантов', subtitle: 'Чем зубатый кит отличается от усатых великанов'},
	{n: 3, title: 'Чудо биоакустики и тайна огромного черепа', subtitle: 'Как голова-контейнер стала самым мощным сонаром планеты'},
	{n: 4, title: 'Инженерия бешеных глубин', subtitle: 'Как пережить давление в сотни атмосфер и не заболеть кессонной болезнью'},
	{n: 5, title: 'Титаны бездны', subtitle: 'Битвы с гигантскими кальмарами и секрет амбры'},
	{n: 6, title: 'Сверхмозг, кланы и морская морзянка', subtitle: 'Самый большой мозг на Земле, семьи и язык щелчков'},
	{n: 7, title: 'Застывшие монолиты и двигатель планеты', subtitle: 'Сон, оборона от косаток и роль кашалотов в жизни океана'},
];

/** Слайды глав фильма «Загадка косаток» — 2 с (60 кадров), без звука. */
export const ORCA_CARDS: CardProps[] = [
	{n: 1, title: 'Парадокс цифры ноль', subtitle: 'Почему суперхищник не трогает человека'},
	{n: 2, title: 'Механика идеального убийцы', subtitle: 'От синих китов до «хирургии» белых акул'},
	{n: 3, title: 'Калорийный расчёт', subtitle: 'Почему мы невыгодная добыча'},
	{n: 4, title: 'Законы матриархата', subtitle: 'Культура, диалекты и запретная еда'},
	{n: 5, title: 'Акустический пришелец', subtitle: 'Как сонар косатки «слышит» человека'},
	{n: 6, title: 'Мозг суперхищника', subtitle: 'Самоконтроль и трагедия Тиликума'},
	{n: 7, title: 'Таран яхт в Гибралтаре', subtitle: 'Агрессия без единой жертвы'},
	{n: 8, title: 'Историческая память', subtitle: 'Последние южные резиденты и великое благородство'},
];

/** Слайды глав фильма «Тайны глубоководных гигантов» — 3 с (90 кадров), без звука. */
export const DSG_CARDS: CardProps[] = [
	{n: 1, title: 'Проклятие трёхмерной пустоты', subtitle: 'Почему мы знаем дно, но не знаем толщу воды'},
	{n: 2, title: 'Улики из бездны', subtitle: 'Загадка шрамов кашалота'},
	{n: 3, title: 'Парадокс субмарин', subtitle: 'Почему наука слепа'},
	{n: 4, title: 'Ирония открытий', subtitle: 'Когда помогает только случай'},
	{n: 5, title: 'Анатомия невидимок', subtitle: 'Прозрачность, чернота и стелс в толще воды'},
	{n: 6, title: 'Революция eDNA', subtitle: 'Генетические призраки в литре воды'},
	{n: 7, title: 'Желатиновые титаны', subtitle: 'Гиганты почти из одной воды'},
	{n: 8, title: 'Проект «Медуза»', subtitle: 'Торжество тишины'},
	{n: 9, title: 'Пассивные ловушки будущего', subtitle: 'Гипотеза макроприманки'},
	{n: 10, title: 'Крушение мифа о мегалодоне', subtitle: 'Энергетический расчёт'},
	{n: 11, title: 'Бесшумное оружие', subtitle: 'Анатомия глубоководной угрозы'},
	{n: 12, title: 'Акустический океан', subtitle: 'Голоса гидрофонов'},
	{n: 13, title: 'Угроза из бездны', subtitle: 'Промышленный пылесос на дне'},
	{n: 14, title: 'Философия бездны', subtitle: 'Зачем миру нераскрытые тайны'},
];

export const TONGA_CARDS: CardProps[] = [
	{n: 1, title: 'Великое заблуждение бездны', subtitle: 'Не самый глубокий, но самый яростный'},
	{n: 2, title: 'Физика сокрушительного давления', subtitle: 'Тонна на каждый квадратный сантиметр'},
	{n: 3, title: 'Океанический K2', subtitle: 'Синдром второго пика'},
	{n: 4, title: 'Тектоническое безумие', subtitle: 'Самые быстрые плиты на Земле'},
	{n: 5, title: 'Фабрика землетрясений', subtitle: 'Плиты, магма и вулканы'},
	{n: 6, title: 'Апокалипсис Хунга-Тонга', subtitle: 'Взрыв, который услышала планета'},
	{n: 7, title: 'Гонка холодной войны', subtitle: 'Трофейный рекорд'},
	{n: 8, title: '20 минут над бездной', subtitle: 'Погружение «Триеста»'},
	{n: 9, title: 'Великая пауза', subtitle: 'Полвека во тьме'},
	{n: 10, title: 'Инвертированные острова', subtitle: 'Изолированные миры глубин'},
	{n: 11, title: 'Ходячее желе', subtitle: 'Рыбы-слизни глубоких желобов'},
	{n: 12, title: 'Гиганты из мрака', subtitle: 'Амфиподы-броненосцы'},
	{n: 13, title: 'Пир на дне', subtitle: 'Падение кита'},
	{n: 14, title: 'Проклятие пластика', subtitle: 'Наш след быстрее учёных'},
	{n: 15, title: 'Великий спор о глубине', subtitle: 'Эхолоты против бездны'},
	{n: 16, title: 'Миссия Виктора Весково', subtitle: 'Прорыв «Limiting Factor»'},
	{n: 17, title: 'Геологическая зона войны', subtitle: 'Подводные лавины желоба'},
	{n: 18, title: 'Эра ответов', subtitle: 'Финал'},
];

export const ChapterCard: React.FC<CardProps> = ({n, title, subtitle}) => {
	// Тайминги рассчитаны на 90 кадров; при другой длине слайда (например, 60) время масштабируется.
	const {fps, width, height, durationInFrames} = useVideoConfig();
	const f = (useCurrentFrame() * 90) / durationInFrames;
	const head = spring({frame: f - 4, fps, config: {damping: 18, stiffness: 140}});
	const ti = spring({frame: f - 9, fps, config: {damping: 16, stiffness: 120}});
	const sub = p(f, 18, 30);
	const sheen = interpolate(f, [24, 42], [-30, 130], clamp);
	const push = interpolate(f, [0, 90], [1, 1.04], clamp);
	const fade = Math.max(1 - p(f, 0, 8), p(f, 80, 90));
	return (
		<AbsoluteFill style={{backgroundColor: DEEP, overflow: 'hidden'}}>
			<AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, #0f3a5a 0%, #061c30 42%, #020a14 82%)'}} />
			<Particles f={f} speed={0.5} seed={n * 17} count={55} />
			<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', transform: `scale(${push})`, padding: '0 160px'}}>
				<div
					style={{
						display: 'flex',
						alignItems: 'center',
						gap: 26,
						opacity: head,
						fontFamily: fonts.body,
						fontWeight: 700,
						fontSize: 34,
						letterSpacing: `${interpolate(head, [0, 1], [0.6, 0.4])}em`,
						color: CYAN,
						marginBottom: 34,
					}}
				>
					<span style={{width: 90 * head, height: 2, background: CYAN, display: 'inline-block'}} />
					ГЛАВА {n}
					<span style={{width: 90 * head, height: 2, background: CYAN, display: 'inline-block'}} />
				</div>
				<div
					style={{
						fontFamily: fonts.display,
						fontWeight: 700,
						fontSize: title.length > 30 ? 74 : 92,
						lineHeight: 1.15,
						textAlign: 'center',
						maxWidth: 1500,
						opacity: ti,
						transform: `translateY(${interpolate(ti, [0, 1], [30, 0])}px)`,
						filter: `blur(${(1 - ti) * 10}px) drop-shadow(0 0 24px rgba(127,233,255,0.3))`,
						backgroundImage: `linear-gradient(100deg, #eafaff 0%, #eafaff ${sheen - 12}%, #ffffff ${sheen}%, ${CYAN} ${sheen + 4}%, #eafaff ${sheen + 14}%, #eafaff 100%)`,
						WebkitBackgroundClip: 'text',
						WebkitTextFillColor: 'transparent',
					}}
				>
					{title}
				</div>
				<div
					style={{
						marginTop: 34,
						fontFamily: fonts.body,
						fontWeight: 500,
						fontSize: 38,
						textAlign: 'center',
						maxWidth: 1400,
						color: 'rgba(205,240,255,0.85)',
						opacity: sub,
						transform: `translateY(${interpolate(sub, [0, 1], [14, 0])}px)`,
					}}
				>
					{subtitle}
				</div>
			</AbsoluteFill>
			<AbsoluteFill style={{background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 50%, rgba(0,0,0,0.75) 100%)'}} />
			<AbsoluteFill style={{backgroundColor: '#000', opacity: fade}} />
			{/* width/height используются частицами */}
			<div style={{display: 'none'}}>{width + height}</div>
		</AbsoluteFill>
	);
};
