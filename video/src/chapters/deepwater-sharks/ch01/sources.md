# Акулы глубоководья. Глава 1. Иная эволюционная философия

[Скачать главу MP4](deepwater-sharks-ch01.mp4) · [Монтаж по словам](timeline.ts) · [Тайминги WhisperX](voice.captions.json)

Длительность 1:40, 1920×1080, 30 кадров/с. Orus читает дословный текст сценария. Голос и документальная съёмка гренландской акулы начинаются с первого кадра. Из исходной записи убраны 230 мс начальной тишины. Фраза «Но эта конструкция имеет смысл только при трёх условиях» перезаписана голосом Orus с указанием ударения в слове «смы́сл». 12 сцен ТЗ адаптированы к фактическому темпу диктора. У анатомических схем и сравнений используются предусмотренные ТЗ подписи. [ТЗ и SVG](https://github.com/bizonvibe/ocean-animations/tree/129c98bafa0397eaad29e8a1fe05fc287fd860e8/projects/deep-sea-sharks/01_evolutionary-philosophy)

| Материал | Кадры | Секунды | Доля |
|---|---:|---:|---:|
| Анимация Remotion | 1800 | 60 | 60% |
| Документальное видео | 600 | 20 | 20% |
| Стоковые фотографии | 300 | 10 | 10% |
| ИИ-изображения | 300 | 10 | 10% |

## Изображение

Кадр перед Землёй собран из слоёв корпуса и хвоста сцены 12 Ocean Animations. На реплике о Галилее использован слой телескопа из более ранней версии ТЗ. [Источник телескопа](https://github.com/bizonvibe/ocean-animations/blob/a184420ffcbe3c7f18b85dd2d653515eee59e766/projects/deep-sea-sharks/01_evolutionary-philosophy/scene-01_galileo/layers/40_lens.svg)

- Гренландская акула. NOAA Ocean Exploration, Northeast U.S. Canyons Expedition 2013. [Съёмка](https://oceanexplorer.noaa.gov/multimedia/video-playlist-ex1304-greenlandshark/)
- Акула на рифе. NOAA Fisheries. [Съёмка](https://videos.fisheries.noaa.gov/detail/video/4651707268001/b-roll%3A-sharks) · [Фотография с острова Бейкер](https://commons.wikimedia.org/wiki/File:NOAA_diver_grey_reef_shark_Baker_Island_2023.png)
- Средние слои океана и глубоководная акула. NOAA Ocean Exploration, Deep Connections 2019. [Средние слои](https://oceanexplorer.noaa.gov/multimedia/video-playlist-column-midwaterex/) · [Акула](https://oceanexplorer.noaa.gov/multimedia/video-shorts-ex1905-dogfish-shark/)
- Морской снег. NOAA / UAF / Oceaneering. [Съёмка](https://oceanexplorer.noaa.gov/multimedia/explorations-19gulfofalaska-logs-aug1-media-video-marine-snow/)
- Глубоководная акула. NOAA Ocean Exploration, Beyond the Blue 2025. [Фотография](https://oceanexplorer.noaa.gov/multimedia/deep-sea-shark/)
- Земля. NASA / экипаж Artemis II. [Фотография](https://images.nasa.gov/details/art002e000192) · [Условия использования](https://www.nasa.gov/nasa-brand-center/images-and-media/)
- Глаз гренландской акулы, рифовая акула и лучи в глубине. Реконструкции OpenAI ImageGen из Ocean Stocks Video. [Условия использования](https://openai.com/policies/terms-of-use/)

## Звук

Оба трека Kevin MacLeod (Incompetech) из Ocean Music Sounds. Первый затихает до отметки 00:12, затем второй набирает громкость с нуля. С 01:35 музыка постепенно затихает до нуля к концу главы. [Inspired](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1600022) · [Shadowlands 1 — Horizon](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1700034) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## Сборка

В каталоге `video/` с установленными зависимостями и FFmpeg поместить два исходника NOAA Fisheries в пути `stock/` под `public/projects/deepwater-sharks/ch01/`. Остальные материалы скачивает `prepare.py` по закреплённым версиям. [Файлы и хеши](media.json)

```bash
python3 src/chapters/deepwater-sharks/ch01/prepare.py
CONCURRENCY=2 scripts/render.sh DeepwaterSharks-ch01 deepwater-sharks-ch01
```
