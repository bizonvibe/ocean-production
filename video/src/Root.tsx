import {ChapterFive, hungerFrames} from "./chapters/deepwater-sharks/ch05/ch05.config";
import {ChapterFour, pressureFrames} from "./chapters/deepwater-sharks/ch04/ch04.config";
import {ChapterThree} from './chapters/deepwater-sharks/ch03/ch03.config';
import {total as sensesFrames} from './chapters/deepwater-sharks/ch03/timeline';
import {ChapterTwo} from './chapters/deepwater-sharks/ch02/ChapterTwo';
import {durationInFrames as twilightFrames} from './chapters/deepwater-sharks/ch02/Timeline';
import {TwilightAnimation} from './chapters/deepwater-sharks/ch02/TwilightAnimation';
import {Composition} from 'remotion';
import {ChapterVideo} from './chapter/ChapterVideo';
import {ChannelIntro} from './intro/ChannelIntro';
import {OutroSubscribe} from './intro/OutroSubscribe';
import {MidSubscribe} from './intro/MidSubscribe';
import {ChannelBanner} from './intro/ChannelBanner';
import {Still} from 'remotion';
import {CHAPTER_CARDS, ChapterCard, ORCA_CARDS} from './intro/ChapterCard';
import {chapterDuration, checkChapter} from './chapter/timing';
import type {ChapterConfig} from './chapter/types';
import {exampleCh01} from './chapters/_example/ch01.config';
import {spermWhaleCh01} from './chapters/sperm-whale/ch01/ch01.config';
import {spermWhaleCh02} from './chapters/sperm-whale/ch02/ch02.config';
import {spermWhaleCh03} from './chapters/sperm-whale/ch03/ch03.config';
import {spermWhaleCh04} from './chapters/sperm-whale/ch04/ch04.config';
import {spermWhaleCh05} from './chapters/sperm-whale/ch05/ch05.config';
import {spermWhaleCh06} from './chapters/sperm-whale/ch06/ch06.config';
import {spermWhaleCh07} from './chapters/sperm-whale/ch07/ch07.config';
import {orcasCh01} from './chapters/orcas/ch01/ch01.config';
import {orcasCh02} from './chapters/orcas/ch02/ch02.config';
import {orcasCh03} from './chapters/orcas/ch03/ch03.config';
import {orcasCh04} from './chapters/orcas/ch04/ch04.config';
import {orcasCh07} from './chapters/orcas/ch07/ch07.config';
import {orcasCh05} from './chapters/orcas/ch05/ch05.config';
import {orcasCh06} from './chapters/orcas/ch06/ch06.config';
import {orcasCh08} from './chapters/orcas/ch08/ch08.config';
import {deepSeaGiantsCh01} from './chapters/deep-sea-giants/ch01/ch01.config';
import {deepSeaGiantsCh02} from './chapters/deep-sea-giants/ch02/ch02.config';
import {deepSeaGiantsCh04} from './chapters/deep-sea-giants/ch04/ch04.config';
import {deepSeaGiantsCh05} from './chapters/deep-sea-giants/ch05/ch05.config';
import {deepSeaGiantsCh03} from './chapters/deep-sea-giants/ch03/ch03.config';
import {deepSeaGiantsCh06} from './chapters/deep-sea-giants/ch06/ch06.config';
import {deepSeaGiantsCh08} from './chapters/deep-sea-giants/ch08/ch08.config';
import {deepSeaGiantsCh07} from './chapters/deep-sea-giants/ch07/ch07.config';
import {deepSeaGiantsCh09} from './chapters/deep-sea-giants/ch09/ch09.config';
import {deepSeaGiantsCh10} from './chapters/deep-sea-giants/ch10/ch10.config';
import {deepSeaGiantsCh11} from './chapters/deep-sea-giants/ch11/ch11.config';
import {deepSeaGiantsCh12} from './chapters/deep-sea-giants/ch12/ch12.config';
import {deepSeaGiantsCh13} from './chapters/deep-sea-giants/ch13/ch13.config';
import {ChapterOne} from './chapters/deepwater-sharks/ch01/ch01.config';
import {total as evolutionFrames} from './chapters/deepwater-sharks/ch01/timeline';
import {deepSeaGiantsCh14} from './chapters/deep-sea-giants/ch14/ch14.config';

// Все ролики: 1920×1080, 30 fps. Каждая глава регистрируется здесь (добавить конфиг в CHAPTERS).
const VIDEO = {fps: 30, width: 1920, height: 1080} as const;

const CHAPTERS: ChapterConfig[] = [exampleCh01, spermWhaleCh01, spermWhaleCh02, spermWhaleCh03, spermWhaleCh04, spermWhaleCh05, spermWhaleCh06, spermWhaleCh07, orcasCh01, orcasCh02, orcasCh03, orcasCh07, orcasCh05, orcasCh06, orcasCh08, orcasCh04, deepSeaGiantsCh01, deepSeaGiantsCh02, deepSeaGiantsCh04, deepSeaGiantsCh05, deepSeaGiantsCh03, deepSeaGiantsCh06, deepSeaGiantsCh08, deepSeaGiantsCh07, deepSeaGiantsCh09, deepSeaGiantsCh10, deepSeaGiantsCh11, deepSeaGiantsCh13, deepSeaGiantsCh12, deepSeaGiantsCh14];

export const RemotionRoot: React.FC = () => (
	<>
        <Composition id="DeepwaterSharks-ch01" component={ChapterOne} durationInFrames={evolutionFrames} {...VIDEO} />
        <Composition id="DeepwaterSharks-ch03" component={ChapterThree} durationInFrames={sensesFrames} {...VIDEO} />
        <Composition id="DeepwaterSharks-ch04" component={ChapterFour} durationInFrames={pressureFrames} {...VIDEO} />
        <Composition id="DeepwaterSharks-ch05" component={ChapterFive} durationInFrames={hungerFrames} {...VIDEO} />
        <Composition id="DeepwaterSharks-ch02" component={ChapterTwo} durationInFrames={twilightFrames} {...VIDEO} />
        <Composition id="DeepwaterSharks-ch02-AnimationTest" component={TwilightAnimation} durationInFrames={2100} defaultProps={{test: true}} {...VIDEO} />
        <Composition id="DeepwaterSharks-ch02-Animation" component={TwilightAnimation} durationInFrames={9000} defaultProps={{test: false}} {...VIDEO} />
		{CHAPTERS.map((c) => {
			checkChapter(c);
			return (
				<Composition
					key={c.id}
					id={c.id}
					component={() => <ChapterVideo config={c} />}
					durationInFrames={chapterDuration(c)}
					{...VIDEO}
				/>
			);
		})}
		{/* Заставка канала KoKo Crabs (3.2 с) */}
		<Composition id="Intro-KokoCrabs" component={ChannelIntro} durationInFrames={96} {...VIDEO} />
		{/* Слайды перед главами (3 с) */}
		{CHAPTER_CARDS.map((c) => (
			<Composition key={c.n} id={`Card-ch0${c.n}`} component={() => <ChapterCard {...c} />} durationInFrames={90} {...VIDEO} />
		))}
		{ORCA_CARDS.map((c) => (
			<Composition key={`o${c.n}`} id={`Card-orcas-ch0${c.n}`} component={() => <ChapterCard {...c} />} durationInFrames={60} {...VIDEO} />
		))}
		{/* Шапка YouTube-канала 2560×1440 (Still) и вариант с разметкой безопасной зоны */}
		<Still id="Banner-KokoCrabs" component={ChannelBanner} width={2560} height={1440} />
		<Still id="Banner-KokoCrabs-safe" component={() => <ChannelBanner showSafe />} width={2560} height={1440} />
		{/* Концовка «Подпишись» (4 с) */}
		<Composition id="Outro-Subscribe" component={OutroSubscribe} durationInFrames={120} {...VIDEO} />
		{/* «Подпишись» в середине фильма: remaining — сколько глав впереди. */}
		<Composition id="Mid-Subscribe" component={MidSubscribe} durationInFrames={60} defaultProps={{remaining: 4}} {...VIDEO} />
	</>
);
