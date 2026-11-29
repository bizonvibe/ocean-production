# Задача: смонтировать одну главу фильма «Загадка косаток» (проект `orcas`)

Ты — субагент. Делаешь ОДНУ главу NN (номер дан в задании). Параллельно в ТОМ ЖЕ рабочем каталоге другие агенты
делают другие главы — трогай только свои файлы.

## Где что
- Монтаж: `/home/user/ocean-production` (Remotion в `video/`). Прочитай `AGENTS.md` и `docs/03-montage-rules.md`.
- Образцы готовых глав — ТОЧНО по этому образцу и делай: `video/src/chapters/orcas/ch02/` и `ch03/`
  (`paths.ts`, `scenes.tsx`, `chNN.config.tsx`). Изучи их целиком перед началом.
- Текст диктора уже написан и озвучка уже запущена: `voiceover/orcas/NN/voice.txt`. Озвучку НЕ перезапускай,
  пока не убедишься, что она упала (см. ниже).
- ТЗ анимаций: `/home/user/ocean-animations/projects/orcas/NN_*/README.md` + слои SVG.

## Шаги
1. Статус пиши в `video/out/status/orcas-chNN.md` (одна строка «этап: …, время») после каждого этапа:
   `материалы` → `сцены` → `озвучка готова` → `раскадровка` → `кадры проверены` → `рендер` → `готово` (или `ошибка: …`).
2. Материалы: `cd video && python3 scripts/collect.py orcas NN` (кладёт в `public/projects/orcas/chNN/`: stock, anim, music).
   Удали исходные `.webm/.ogv` после перекодирования. Прочитай `stock/LICENSES.txt` и `music/Подбор и лицензия.txt`.
   Громкость трека: `ffmpeg -i music/<трек>.mp3 -af ebur128 -f null - 2>&1 | grep ' I:'` → `musicVolumeFor(<LUFS>)`.
3. Посмотри картинки: превью сцен (`anim/scene-*/preview.svg`, рендер в PNG через Playwright) и стоки (контакт-листы ffmpeg).
4. Сцены: `video/src/chapters/orcas/chNN/scenes.tsx` — по ТЗ (покадровый план, якоря ⚓, времена в секундах ТЗ),
   на `SvgScene`. Правила:
   - Элемент с атрибутом `transform` (часто дочерние `<g transform=…>`) НЕ трансформировать через style.transform —
     только opacity/clipPath/draw; двигать можно группу с id (у неё transform нет).
   - Подписи, которые дословно повторяют слова диктора, СКРЫВАТЬ (`opacity 0`): субтитров нет. Цифры, единицы,
     названия на сравнениях — оставлять. Заголовки сцен — можно оставить.
   - В каждой сцене постоянное движение (камера `scale` 1.02→1.06, покачивание), без застывших кадров.
   - Звуки `SCENE_SFX` — из `video/public/sfx/` (список файлов там), тихо (0.2–0.5). НИКАКОГО дыхания акваланга
     и гула (`drone`) в начале главы — пользователь просил в начале только музыку.
5. Озвучка: жди, пока в ветке `voice` появится `voice/orcas/NN/voice.captions.json`:
   `git fetch -q origin voice && git cat-file -e origin/voice:voice/orcas/NN/voice.captions.json`.
   Проверяй раз в минуту (Monitor с until-циклом или фоновая команда; не больше 40 минут). Если за 40 минут нет —
   проверь запуски workflow `tts.yml` (GitHub MCP `actions_list`, репозиторий bizonvibe/ocean-production);
   если запуск для главы NN упал — перезапусти `actions_run_trigger` (workflow `tts.yml`, ref `claude/jolly-edison-y3zkrd`,
   inputs `{mode: chapter, project: orcas, chapter: "NN", voice: Orus}`) и жди снова.
   Когда готово: `git show origin/voice:voice/orcas/NN/voice.wav > video/public/projects/orcas/chNN/voice.wav`,
   а `voice.json`, `voice.captions.json`, `voice.silences.json` → `video/src/chapters/orcas/chNN/`.
   Выведи слова с временами — WhisperX иногда пишет слова с ошибками («касатка», «окул», «косадка»): якоря `at('…')`
   пишутся ТАК, КАК РАСПОЗНАНО, с номером вхождения для повторов `at('он', 2)`.
6. Раскадровка `chNN.config.tsx` (`buildChapter`, как в ch02/ch03):
   - **60 % анимации / 40 % стоков** (`stockTarget: 0.4`). Стоки — видео, фото, ИИ-картинки из `stock/`.
   - Стоки с лицензией CC BY-SA «без переработки» НЕ брать. Видео с логотипами/титрами — не брать (или пропустить титры
     `startFromSeconds`). Фото крупным планом человеческого лица — НЕ брать (пользователь просил убрать такое).
   - ИИ-картинки: подпись `'AI-generated reconstruction (OpenAI ImageGen)'`. Остальные: «Автор / Источник, лицензия».
   - Паузы `gaps` — только где в `voice.silences.json` есть тишина сразу после слова; музыкальные паузы ТЗ — 3–5 с.
   - Ни один план не длиннее ~8–9 с — длинную сцену режь стоком или вторым вхождением той же сцены.
   - `leadS: 1.0`, музыка `once: true`, `boostInPauses: true`, `boostVolume: MUSIC * 1.6`, `accents: []`.
   - Массив `CREDITS_ORCAS_CHNN` — все источники главы (как в ch02).
   - Порядок `start` планов должен строго возрастать, иначе ошибка «durationInFrames must be positive».
7. Регистрация: в `video/src/Root.tsx` добавь импорт и элемент в `CHAPTERS` ОДНОЙ командой sed (другие агенты тоже
   правят файл): `sed -i "/import {orcasCh04}/a import {orcasChNN} from './chapters/orcas/chNN/chNN.config';"` —
   если строки `orcasCh04` нет, вставь после последнего `import {orcasCh…}`; в массив — заменой `orcasCh03` на
   `orcasCh03, orcasChNN` в строке `const CHAPTERS`. Проверь, что не задвоилось. `cd video && npm run -s typecheck`
   (если ошибки — только в ЧУЖИХ файлах, игнорируй их и сообщи).
8. Контрольные кадры: `scripts/stills.sh Orcas-chNN <15–18 кадров по всей длине>` → собери лист и ПОСМОТРИ его (Read).
   Исправь пустые кадры, наложения, вылезающий текст.
9. Рендер: `scripts/render.sh Orcas-chNN orcas-chNN` (10–25 мин; запускай в фоне и жди). Затем громкость
   `ffmpeg -i out/orcas-chNN.mp4 -af ebur128 -f null - 2>&1 | grep ' I:'` (≈ −14 LUFS) и `out/orcas-chNN.qc.json`.
10. Git: коммить ТОЛЬКО свои пути и только так (общий каталог!):
    `git add video/src/chapters/orcas/chNN && git commit -m "Косатки, глава NN: …" -- video/src/chapters/orcas/chNN video/src/Root.tsx`
    (без `git add` новые файлы в коммит не попадут!)
    (если `index.lock` — подожди 5 с и повтори), затем `git push origin claude/jolly-edison-y3zkrd` (при отказе —
    `sleep 10` и повтор до 4 раз; НЕ делай pull/rebase/force). В конце сообщения коммита строки:
    `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>` и
    `Claude-Session: https://claude.ai/code/session_016gVn2Lqp1NTYbVUd7cNMpf`.
    Коммить после сцен и после раскадровки. `credits/orcas.md` НЕ трогай — источники сведёт основной агент.
11. Итоговый отчёт (коротко, по-русски): путь к MP4, длительность, доля стоков, какие стоки взяты/не взяты и почему,
    какие подписи скрыты, что изменено относительно ТЗ, замечания QC, громкость.

Не отправляй файлы пользователю и не задавай ему вопросов — отчитайся основному агенту.
