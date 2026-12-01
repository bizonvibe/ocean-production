# Задача агента: смонтировать одну главу фильма «Тайны глубоководных гигантов» (проект `deep-sea-giants`)

Ты — субагент. Делаешь ОДНУ главу NN (номер в задании). Параллельно в ТОМ ЖЕ каталоге другие агенты делают
другие главы — трогай только свои файлы. Пользователю ничего не присылай и вопросов не задавай — в конце отчёт
основному агенту.

## Где что
- Монтаж: `/home/user/ocean-production` (Remotion в `video/`). Правила: `AGENTS.md`, `docs/01-pipeline.md`,
  `docs/03-montage-rules.md`. Сценарий фильма: `docs/scripts/deep-sea-giants.md` (эпизод NN).
- Образцы — делай ТОЧНО так же: `video/src/chapters/deep-sea-giants/ch01/` и `ch02/`
  (`paths.ts`, `scenes.tsx` — анимации нарисованы прямо в React/SVG, `chNN.config.tsx` — раскадровка по словам).
  Компоненты `Squid` (ch01) и `SpermWhale` (ch02) можно импортировать.
- Материалы: стоки `/home/user/ocean-stocks-video/Тайны глубоководных гигантов/NN …/`, музыка
  `/home/user/ocean-music-sounds/Тайны глубоководных гигантов/NN …/`; анимаций в ocean-animations для глав 2+ НЕТ —
  рисуешь сам (если в `ocean-animations/projects/deep-sea-giants/NN_*` появилась раскадровка — следуй ей).
  Перед началом `git -C <репо> pull` во всех трёх репозиториях-источниках.

Перед раскадровкой прочитай **docs/09-sync-prompt.md** — метод синхронизации картинки со словами диктора.

## Шаги (статус после каждого — одной строкой в `video/out/status/dsg-chNN.md`: этап + время)
1. **Текст диктора** `voiceover/deep-sea-giants/NN/voice.txt` — по сценарию эпизода, БЕЗ ссылок в скобках.
   **Проверь факты** (цифры, даты, имена, «рекорды», «впервые», «километровые» и т. п.) по надёжным источникам
   (WebSearch: научные статьи, NOAA, университеты, музеи). Ложное или преувеличенное — исправь минимально и честно
   (как в главах 1–2: «наивный пересчёт… но есть объяснение скромнее»). Числа — словами. Абзацы через пустую строку.
   Список правок с источниками — в отчёт. Коммит + push (см. Git) — ДО запуска озвучки.
2. **Озвучка**: `gh api -X POST repos/bizonvibe/ocean-production/actions/workflows/tts.yml/dispatches -f ref=claude/jolly-edison-y3zkrd -f 'inputs[mode]=chapter' -f 'inputs[project]=deep-sea-giants' -f 'inputs[chapter]=NN' -f 'inputs[voice]=Orus'`.
   Жди в ветке `voice` коммит «Тайминги слов: deep-sea-giants/NN» (Monitor с until-циклом `git fetch -q origin voice`,
   раз в 30 с, до 40 мин). Если запуск упал (`gh api repos/bizonvibe/ocean-production/actions/workflows/tts.yml/runs?per_page=10`)
   из-за квоты Gemini (429) — подожди 20 мин и перезапусти; если снова — запиши статус «ждёт квоту озвучки» и
   продолжай со сценами, потом вернись. Готовое: `git show origin/voice:voice/deep-sea-giants/NN/voice.wav >
   video/public/projects/deep-sea-giants/chNN/voice.wav`; `voice.json`, `voice.captions.json`, `voice.silences.json`
   → `video/src/chapters/deep-sea-giants/chNN/`. Проверь темп (110–130 сл/мин) и что `voice.captions.json` — ТВОЙ текст.
3. **Материалы**: `cd video && python3 scripts/collect.py deep-sea-giants NN`. Прочитай `stock/LICENSES.txt`
   и «Подбор и лицензия.txt» (там пожелания к музыке). Громкость треков: `ffmpeg -i x.mp3 -af ebur128 -f null - 2>&1 | grep ' I:' | tail -1`.
   Посмотри стоки контакт-листом (ffmpeg xstack / tile) — Read.
4. **Анимации** `scenes.tsx`: 3–5 сцен по видеоряду сценария, стиль проекта — глубокий синий фон, бирюзовые линии
   (#46e0d4), коралловые акценты (#ff7a5c), частицы «морского снега», плавные кривые (`ease`, `wave` из `svg/motion`).
   Сравнения — честный масштаб с понятным предметом (автобус, человек, кит, футбольное поле). Текст в кадре —
   ТОЛЬКО цифры/единицы/короткие подписи сравнений; фразы диктора не дублировать. Каждая сцена всё время
   движется; заметное изменение кадра не реже раза в 6–8 с. Проверь сцены временной композицией (как
   `src/dsg-test.tsx` в истории) и удали её до коммита.
5. **Раскадровка** `chNN.config.tsx` (`buildChapter`): 60 % анимации / 40 % стоков (`stockTarget: 0.4`, допуск ±7 %).
   Стоки CC BY-SA «без переработки» — НЕ брать; фото крупного улыбающегося лица человека — НЕ брать; логотипы
   в углу видео — обрезать `zoom`/`origin`; рисунки с мелкими англ. подписями — по возможности не брать.
   ИИ-картинки — подпись `'AI-generated reconstruction (OpenAI ImageGen)'`. Анимация с чужим фото внутри — `CreditTag`.
   `leadS` 1–3, в начале только музыка (без дыхания/гула). Паузы `gaps` — только в тишине (`voice.silences.json`);
   слово с повторами — третьим аргументом номер вхождения. Якоря `at('слово', N)` — как РАСПОЗНАНО WhisperX,
   учитывай повторы слов (частая ошибка — первое вхождение не то). `start` планов строго растут.
   Две музыки — первая в `music` (`once: true`), вторая в `extraSfx` со сдвигом и `crossfadeMusic: 6` — плавное
   сведение: вторая входит, первая уходит за 6 с, без «каши» из двух треков (как ch03).
   `CREDITS_DSG_CHNN` — все источники.
6. **Регистрация** в `video/src/Root.tsx` одной sed-вставкой (импорт после последнего `deepSeaGiantsCh…`, элемент
   в конец массива `CHAPTERS`), проверь, что не задвоилось. `cd video && npm run -s typecheck`.
7. **Кадры**: `scripts/stills.sh DeepSeaGiants-chNN <15–18 кадров>` → лист → Read. Исправь пустые/застывшие кадры,
   наложения, вылезающий текст.
8. **Рендер**: `scripts/render.sh DeepSeaGiants-chNN deep-sea-giants-chNN` (в фоне), громкость ≈ −14 LUFS,
   `out/deep-sea-giants-chNN.qc.json`: реальные «застывшие» места (pace) исправь; «длинные планы» на тёмных
   анимациях подряд — ложные, можно оставить.
9. **Git** (общий каталог!): `git add <свои пути> && git commit -m "…" -- <свои пути> [video/src/Root.tsx]`, затем
   `git push origin claude/jolly-edison-y3zkrd` (при отказе: `sleep 10`, повтор до 4 раз; НЕ pull/rebase/force).
   В конце сообщения: `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>` и
   `Claude-Session: https://claude.ai/code/session_016gVn2Lqp1NTYbVUd7cNMpf`. Коммить после текста, сцен,
   раскадровки. `credits/deep-sea-giants.md` НЕ трогай — источники сведёт основной агент. MP4 в git НЕ класть.
10. **Отчёт** (кратко, по-русски): путь к MP4, длительность, доля стоков, взятые/невзятые стоки и почему,
    правки текста по фактам (с источниками), скрытые/добавленные подписи, замечания QC, громкость.
