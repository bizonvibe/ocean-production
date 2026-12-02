# Задача агента: смонтировать одну главу фильма «Тайны Тонга» (проект `tonga`)

Ты — субагент. Делаешь ОДНУ главу NN (номер в задании). Параллельно в ТОМ ЖЕ каталоге другие агенты делают
другие главы — трогай только свои файлы. Пользователю ничего не присылай и вопросов не задавай — в конце отчёт
основному агенту.

## Где что
- Монтаж: `/home/user/ocean-production` (Remotion в `video/`). Прочитай: `AGENTS.md`, `docs/03-montage-rules.md`,
  **`docs/09-sync-prompt.md`** (метод синхронизации картинки и диктора — главное). Сценарий: `docs/scripts/tonga.md` (эпизод NN).
- **Образцы — делай ТОЧНО так же:** `video/src/chapters/tonga/ch01/` и `ch03/` (сцены по ТЗ ocean-animations через
  `SvgScene`, время сцен = секунды ТЗ; `chNN.config.tsx` — раскадровка по словам с якорями `at('слово', N)`).
- Материалы (перед началом `git -C <репо> pull` во всех трёх):
  - анимации: `/home/user/ocean-animations/projects/tonga-trench/NN_*/` (README.md — ТЗ, `scene-*/layers/*.svg`, `preview.svg`);
  - стоки: `/home/user/ocean-stocks-video/ТАЙНЫ ТОНГА: САМОЕ ОПАСНОЕ МЕСТО НА ЗЕМЛЕ/NN …/` (+ `LICENSES.txt`);
  - музыка: `/home/user/ocean-music-sounds/Тайны Тонга/NN …/` (+ «Подбор и лицензия.txt» — пожелания к смене трека).
  - `cd video && python3 scripts/collect.py tonga NN` копирует всё в `video/public/projects/tonga/chNN/` (anim/, stock/, music/).

## Шаги (статус после каждого — одной строкой в `video/out/status/tonga-chNN.md`: этап + время)
1. **Текст диктора** `voiceover/tonga/NN/voice.txt` — по сценарию эпизода, БЕЗ ссылок [N]. **Проверь факты**
   (WebSearch: научные статьи, NOAA, USGS, университеты). Ложное/преувеличенное — исправь минимально и честно.
   Английские слова в тексте («slam'ится», «subduction zone», «Whale Fall», «PSI») — по-русски. Числа — словами.
   Ударения в трудных словах ставь знаком «́» (Эвере́ст, Бе́здна, о́коло перед числом) — пользователь замечает ошибки.
   Список правок с источниками — в отчёт. Коммит + push (см. Git) — ДО запуска озвучки.
2. **Озвучка**: `gh api -X POST repos/bizonvibe/ocean-production/actions/workflows/tts.yml/dispatches -f ref=claude/jolly-edison-y3zkrd -f 'inputs[mode]=chapter' -f 'inputs[project]=tonga' -f 'inputs[chapter]=NN' -f 'inputs[voice]=Orus'`.
   Жди в ветке `voice` коммит «Тайминги слов: tonga/NN» (Monitor с until-циклом `git fetch -q origin voice`, раз в 30 с,
   до 40 мин; ищи в `git log -5 origin/voice`, а не только в последнем). Если запуск упал из-за квоты (429) —
   подожди 20 мин и перезапусти. Готовое: `git show <коммит>:voice/tonga/NN/voice.wav > video/public/projects/tonga/chNN/voice.wav`;
   `voice.json`, `voice.captions.json`, `voice.silences.json` → `video/src/chapters/tonga/chNN/`.
3. **Материалы**: collect.py (см. выше). Посмотри ТЗ README главы и превью сцен
   (`cd /home/user/ocean-animations && node tools/render_png.js <путь>/scene-*/preview.svg`, лист через ffmpeg tile, Read;
   PNG потом удали). Посмотри стоки контакт-листом (ffmpeg `fps=…,tile`) — выбери моменты без вшитого текста и логотипов.
   Громкость треков: `ffmpeg -i x.mp3 -af ebur128 -f null - 2>&1 | grep ' I:' | tail -1`.
4. **Сцены** `scenes.tsx` — каждая сцена ТЗ через `SvgScene` (слои из `anim/scene-…/layers`), анимации по покадровому
   плану ТЗ (id элементов — из SVG). Подписи в SVG, которые противоречат исправленному тексту диктора или дублируют
   фразы диктора, — скрыть (`opacity: 0`) или заменить (`text`). Счётчики чисел — через `text`. Каждая сцена всё время
   движется (камера, дрейф, частицы); застывших кадров нет. CSS `clipPath` на группах с фильтрами рельефа ломает
   картинку — для «раскрытия» таких слоёв используй opacity + translate.
5. **Раскадровка** `chNN.config.tsx` (`buildChapter`), ПО МЕТОДУ docs/09-sync-prompt.md:
   - сцены ТЗ привязаны якорями к словам: `anchors: [[at('слово'), секунда ТЗ], …]` (смена плана на 0,3 с раньше слова);
   - **60 % анимации / 40 % стоков** (`stockTarget: 0.4`, допуск ±7 %: движок пишет «стоки занимают X %» — исправь);
   - стоки CC BY-SA «без переработки» — НЕ брать; крупные улыбающиеся лица — НЕ брать; логотипы/вшитые титры —
     обрезать `zoom`/`origin` или брать другой момент; рисунки из статей с мелкими англ. подписями — не брать;
     ИИ-картинки — подпись `'AI-generated reconstruction (OpenAI ImageGen)'`;
   - паузы `gaps` — только там, где в `voice.silences.json` есть тишина; слово с повторами — номер вхождения;
     якоря — как РАСПОЗНАНО WhisperX (сверяй `voice.captions.json`, частая ошибка — не то вхождение);
   - две музыки: первая в `music` (`once: true`, `startFromSeconds: 4`), вторая в `extraSfx` с `crossfadeMusic: 2`
     в точке, которую советует «Подбор и лицензия.txt» (смена без наложения; затухание в конце главы движок делает сам);
   - хвост под музыку в конце главы — `tailS` (если ТЗ даёт «план под музыку»);
   - **пуш-уведомление «Подпишись»** (docs/10-subscribe-push.md) — ТОЛЬКО в главах **04, 10 и 15** (3 раза за фильм):
     `subscribePush: ({at}) => at('слово') + сдвиг` — на спокойном стоковом плане ≥ 5 с, внизу кадра нет подписей сравнений;
     проверь кадрами, что плашка ничего не перекрывает (образец — deep-sea-giants ch02/ch07/ch12);
   - `CREDITS_TONGA_CHNN` — все источники (стоки, анимации, музыка, голос, научные источники).
6. **Регистрация** в `video/src/Root.tsx` sed-вставкой: импорт после последней строки `import {tongaCh…}`,
   элемент — в конец массива `CHAPTERS`; проверь, что не задвоилось. `cd video && npm run -s typecheck`.
7. **Кадры**: `scripts/stills.sh Tonga-chNN <15–18 кадров>` → лист → Read. Исправь пустые/застывшие кадры, наложения,
   вылезающий текст, неподходящие моменты стоков.
8. **Рендер**: `scripts/render.sh Tonga-chNN tonga-chNN` (в фоне), громкость ≈ −14 LUFS,
   `out/tonga-chNN.qc.json`: реальные застывшие места (`pace_4s_similar`) исправь; «длинные планы» анимаций — можно.
9. **Git** (общий каталог!): `git add <свои пути> && git commit -m "…" -- <свои пути> [video/src/Root.tsx]`, затем
   `git push origin claude/jolly-edison-y3zkrd` (при отказе: `git fetch origin claude/jolly-edison-y3zkrd && git merge --no-edit FETCH_HEAD`,
   повтор; НЕ rebase/force). В конце сообщения: `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>` и
   `Claude-Session: https://claude.ai/code/session_016gVn2Lqp1NTYbVUd7cNMpf`. `credits/tonga.md` НЕ трогай. MP4 в git НЕ класть.
   Временные тестовые файлы удали до коммита.
10. **Отчёт** (кратко, по-русски): путь к MP4, длительность, доля стоков, взятые/невзятые стоки и почему,
    правки текста по фактам (с источниками), скрытые подписи, замечания QC, громкость, слова, которые WhisperX
    распознал странно (возможная ошибка произношения).
