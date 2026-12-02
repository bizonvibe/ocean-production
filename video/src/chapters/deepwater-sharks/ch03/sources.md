# Акулы глубоководья. Глава 3. Зеркала тьмы

Длительность 1:52,2, 1920×1080, 30 кадров/с. Основная запись Orus занимает 108,15 с. Начальные 270 мс тишины удалены, темп приведён к 1,11 от исходного без изменения высоты. [Дикторский текст](../../../../../voiceover/deepwater-sharks/03/voice.txt) · [Исходная запись и тайминги](https://github.com/bizonvibe/ocean-production/tree/db8d4164d0952298f974731a3ef9edda572d51cd/voice/deepwater-sharks/03)

23 плана, 3 366 кадров. По категориям 2 020 кадров анимации, 673 видео, 337 фотографий и 336 ИИ-изображений. Соседние планы среза глаза показывают четыре фазы одного процесса. Общий растровый фон Ocean Animations использован только во вступлении. [Планы](timeline.ts) · [ТЗ и SVG](https://github.com/bizonvibe/ocean-animations/tree/c3918f044aec86f49b679bec395b688c7176d8a8/projects/deep-sea-sharks/03_senses-in-the-dark)

Съёмки NOAA показывают донных рыб и акул, не имитируя съёмку конкретного импульса. Отдельно подписаны размер и глубина ареала шестижаберной, которые не относятся к особи на записи. Макроснимки OpenAI подписаны внизу. [Принадлежность файлов и хеши](media.json)

Музыка Kevin MacLeod из Ocean Music Sounds. У фразы «отражать становится нечего» заканчивается первый трек и плавно вступает второй. Последние пять секунд музыка постепенно затихает до нуля. [The Snow Queen](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100872) · [Ossuary 6 — Air](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1500048) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

Для сборки из каталога `video/`:

```bash
python3 src/chapters/deepwater-sharks/ch03/prepare.py
npx tsc -p .
CONCURRENCY=2 scripts/render.sh DeepwaterSharks-ch03 deepwater-sharks-ch03
```
