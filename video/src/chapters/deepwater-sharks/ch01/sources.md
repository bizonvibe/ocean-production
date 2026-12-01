# Акулы глубоководья. Глава 1

Хронометраж — 1:40. Дословная запись Orus начинается в первом кадре. Из исходного WAV убраны 230 мс тишины. Исходный текст и синтез сохранены.

| Категория | Длительность |
|---|---:|
| Анимации Ocean Animations | 48 с |
| Видео Ocean Stocks Video | 28 с |
| Стоковые фотографии Ocean Stocks Video | 9 с |
| Готовые реконструкции Ocean Stocks Video | 15 с |

[Монтажный план](edit.json) содержит таймкоды и входные точки. Каждый исходник использован один раз. Глава начинается с рифового изображения, пока диктор произносит первую фразу о гренландской акуле. В готовом клипе о возрасте используется научная оценка из Ocean Animations. Отдельной шкалы 1620–2026 в материалах нет.

## Изображение

- Семь тестовых сцен из Ocean Animations, 720p, без исходной звуковой дорожки в монтаже. [Папка сцен](https://github.com/bizonvibe/ocean-animations/tree/claude/admiring-carson-rmyhm0/projects/deep-sea-sharks/01_evolutionary-philosophy)
- Гренландская акула. NOAA Ocean Exploration, Northeast U.S. Canyons Expedition 2013, public domain. [Источник](https://oceanexplorer.noaa.gov/multimedia/video-playlist-ex1304-greenlandshark/)
- Средние слои океана и глубоководная акула. NOAA Ocean Exploration, Deep Connections 2019, public domain. [Средние слои](https://oceanexplorer.noaa.gov/multimedia/video-playlist-column-midwaterex/) · [Акула](https://oceanexplorer.noaa.gov/multimedia/video-shorts-ex1905-dogfish-shark/)
- Морской снег. NOAA/UAF/Oceaneering, public domain. [Источник](https://oceanexplorer.noaa.gov/multimedia/explorations-19gulfofalaska-logs-aug1-media-video-marine-snow/)
- Фото глубоководной акулы. NOAA Ocean Exploration, Beyond the Blue 2025, public domain. [Источник](https://oceanexplorer.noaa.gov/multimedia/deep-sea-shark/)
- Земля. NASA / экипаж Artemis II. [Источник](https://images.nasa.gov/details/art002e000192) · [Условия использования](https://www.nasa.gov/nasa-brand-center/images-and-media/)
- Риф, глаз и лучи под водой. Готовые реконструкции OpenAI ImageGen из Ocean Stocks Video, с пометкой «AI-generated reconstruction». [Условия использования](https://openai.com/policies/terms-of-use/)

## Музыка

Использованы два трека Ocean Music Sounds, Kevin MacLeod, Incompetech, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Подложки сведены с плавным переходом.

- [Inspired](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1600022)
- [Shadowlands 1 - Horizon](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1700034)

Для локального предпросмотра сложить файлы по путям из `edit.json` под `video/public/projects/deepwater-sharks/ch01/`. Из `voice.wav` подготовить `voice-trim-230ms.wav` командой `ffmpeg -ss 0.23 -i voice.wav -c:a pcm_s16le voice-trim-230ms.wav`.
