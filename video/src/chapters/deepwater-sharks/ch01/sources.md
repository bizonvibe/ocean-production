# Акулы глубоководья. Глава 1

Хронометраж — 1:40. Дословная запись Orus начинается в первом кадре. Из исходного WAV убраны 230 мс тишины. Исходный текст и синтез сохранены.

| Категория | Длительность |
|---|---:|
| Анимации из SVG-слоёв Ocean Animations | 61.63 с |
| Документальные видео Ocean Stocks Video | 22.00 с |
| Стоковые фотографии Ocean Stocks Video | 8.57 с |
| Готовые реконструкции Ocean Stocks Video | 7.80 с |

Глава начинается с документальной съёмки гренландской акулы. [Монтажный план](edit.json) содержит кадр склейки и исходные тайминги ключевых слов. [Композиции SVG](layers.tsx) задают движение и моменты появления каждого слоя, в том числе телескопа, рифовой акулы, шкалы глубины, температуры и четырёх адаптаций. Один и тот же слой с телом гренландской акулы используется только в сцене её появления. Сцены Галилея и сравнения скорости используют остальные слои. Оценка возраста в готовом ТЗ отличается от абсолютных дат первоначального сценария. Порядок визуальных планов в начале следует словам диктора.

## Изображение

- Девять анимаций собраны в Remotion из отдельных SVG-слоёв Ocean Animations. Тестовые MP4 из репозитория отсутствуют на таймлайне. [Папка сцен](https://github.com/bizonvibe/ocean-animations/tree/a184420f/projects/deep-sea-sharks/01_evolutionary-philosophy)
- Гренландская акула. NOAA Ocean Exploration, Northeast U.S. Canyons Expedition 2013, public domain. [Источник](https://oceanexplorer.noaa.gov/multimedia/video-playlist-ex1304-greenlandshark/)
- Средние слои океана и глубоководная акула. NOAA Ocean Exploration, Deep Connections 2019, public domain. [Средние слои](https://oceanexplorer.noaa.gov/multimedia/video-playlist-column-midwaterex/) · [Акула](https://oceanexplorer.noaa.gov/multimedia/video-shorts-ex1905-dogfish-shark/)
- Морской снег. NOAA/UAF/Oceaneering, public domain. [Источник](https://oceanexplorer.noaa.gov/multimedia/explorations-19gulfofalaska-logs-aug1-media-video-marine-snow/)
- Фото глубоководной акулы. NOAA Ocean Exploration, Beyond the Blue 2025, public domain. [Источник](https://oceanexplorer.noaa.gov/multimedia/deep-sea-shark/)
- Земля. NASA / экипаж Artemis II. [Источник](https://images.nasa.gov/details/art002e000192) · [Условия использования](https://www.nasa.gov/nasa-brand-center/images-and-media/)
- Глаз гренландской акулы и рифовая акула. Готовые реконструкции OpenAI ImageGen из Ocean Stocks Video, с пометкой «AI-generated reconstruction». [Условия использования](https://openai.com/policies/terms-of-use/)

## Музыка

Использованы два трека Ocean Music Sounds, Kevin MacLeod, Incompetech, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Подложки сведены с плавным переходом.

- [Inspired](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1600022)
- [Shadowlands 1 - Horizon](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1700034)

Для локального предпросмотра сложить файлы по путям из `edit.json` под `video/public/projects/deepwater-sharks/ch01/`. Из `voice.wav` подготовить `voice-trim-230ms.wav` командой `ffmpeg -ss 0.23 -i voice.wav -c:a pcm_s16le voice-trim-230ms.wav`.

SVG-слои из каталогов `scene-*/layers/` коммита Ocean Animations `a184420f` кладутся в `video/public/projects/deepwater-sharks/ch01/svg/` с сохранением структуры каталогов.
