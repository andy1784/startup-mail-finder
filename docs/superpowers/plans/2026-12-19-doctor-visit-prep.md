# «Рядом» — план реализации

> **Для исполнителей:** выполнять задачи по порядку, отмечая чекбоксы. Реализация должна следовать утверждённому design doc.

**Цель:** создать отдельное адаптивное веб-приложение, которое помогает пользователю собрать собственные жалобы, даты и вопросы к врачу и распечатать краткую сводку без медицинских выводов.

**Архитектура:** клиентское React-приложение на TypeScript и Vite в `doctor-visit-prep/`, не затрагивающее Python-приложение `startup-mail-finder/`. Черновик хранится только в localStorage текущего браузера; UI разделён на пошаговую форму, обзор и печатное представление.

**Технологии:** React, TypeScript, Vite, Vitest, Testing Library, jsdom; браузерные localStorage и print dialog; без backend и внешних API.

**Спецификация:** `docs/superpowers/specs/2026-12-19-doctor-visit-prep-design.md`

## Глобальные ограничения

- Не оценивать вероятность заболевания, не ставить диагнозы, не предлагать лечение и не определять срочность обращения.
- Не интерпретировать, ранжировать или автоматически переписывать введённый пользователем текст.
- Не отправлять записи на сервер; не добавлять аккаунт, облачную синхронизацию, аналитику, AI/API или внешнюю загрузку шрифтов.
- Черновик доступен только на том же устройстве и в том же браузере; явно сообщить об этом и предоставить удаление с подтверждением.
- Итоговая сводка состоит из разделов «Что меня беспокоит», «Когда появилось», «Что хочу спросить» и содержит только пользовательские сведения.
- Печать должна скрывать навигацию и кнопки; интерфейс должен поддерживать клавиатуру, видимый фокус, узкие экраны и `prefers-reduced-motion`.
- Существующий `startup-mail-finder/` не изменять.

## Структура файлов

- `doctor-visit-prep/package.json`, `vite.config.ts`, `tsconfig.json`, `index.html` — независимая конфигурация фронтенда и команды разработки/проверок.
- `doctor-visit-prep/src/main.tsx`, `App.tsx` — React entry point и сборка шагов приложения.
- `doctor-visit-prep/src/domain/draft.ts`, `draftReducer.ts` — типы черновика и детерминированные действия изменения/перехода.
- `doctor-visit-prep/src/storage/draftStorage.ts`, `useDraft.ts` — безопасное чтение, сохранение, удаление и подключение локального черновика к UI.
- `doctor-visit-prep/src/steps/WelcomeStep.tsx`, `ConcernsStep.tsx`, `DatesStep.tsx`, `QuestionsStep.tsx`, `ReviewStep.tsx` — содержимое шагов.
- `doctor-visit-prep/src/components/ProgressPath.tsx`, `ConcernEditor.tsx`, `QuestionEditor.tsx`, `SummaryDocument.tsx` — повторно используемые элементы сценария и печатной сводки.
- `doctor-visit-prep/src/styles/tokens.css`, `app.css`, `print.css` — токены визуального направления, адаптивный интерфейс и печатная версия.
- Тесты рядом с модулями как `*.test.ts`/`*.test.tsx`; общая настройка — `src/test/setup.ts`.

## Review Focus

- Пустые списки жалоб или вопросов не должны блокировать переход или создавать фиктивное содержимое — закрепить тестом в Task 3.
- Неизвестная дата должна сохраняться как отсутствие даты, а не превращаться в сегодняшнюю — закрепить тестом в Task 2 и UI-тестом в Task 3.
- Повреждённые данные localStorage, запрет доступа и переполнение хранилища не должны ломать приложение или сообщать, что черновик сохранён — закрепить тестами в Task 2 и Task 4.
- Длинный текст, переносы строк и Unicode должны сохраняться и отображаться без потери содержания — закрепить тестом в Task 3 и Task 5.
- Печать на узком экране не должна обрезать текст или включать кнопки интерфейса — закрепить проверкой стилей печати в Task 5 и ручной проверкой в Task 6.

---

### Task 1: Инициализировать независимое приложение

**Файлы:**
- Создать: `doctor-visit-prep/package.json`, `vite.config.ts`, `tsconfig.json`, `index.html`
- Создать: `doctor-visit-prep/src/main.tsx`, `src/App.tsx`, `src/styles/tokens.css`, `src/styles/app.css`
- Создать: `doctor-visit-prep/src/test/setup.ts`, `src/App.test.tsx`

**Интерфейсы:**
- Создаёт отдельные команды `npm run dev`, `npm run test`, `npm run build` из каталога `doctor-visit-prep/`.
- `App` показывает приветствие, назначение приложения и кнопку «Начать подготовку».

- [ ] **Шаг 1: Создать минимальный React + TypeScript проект на Vite внутри `doctor-visit-prep/`; настроить `package.json`, Vitest, Testing Library, jsdom и `src/test/setup.ts`.** Это только тестовая/сборочная инфраструктура, без реализации экранов.
- [ ] **Шаг 2: Написать падающий тест `rendersWelcomeAndStartAction`** — проверить, что имя «Рядом», краткое объяснение и кнопка «Начать подготовку» отображаются.
- [ ] **Шаг 3: Запустить `npm run test -- --run src/App.test.tsx` и убедиться, что тест падает из-за отсутствующего/пустого App.**
- [ ] **Шаг 4: Реализовать `src/main.tsx`, `src/App.tsx` и минимальные стили-токены.** Основной текст — сине-зелёный `#193947`, действие — `#267C78`, мягкий фон — `#E9F4EF`; системные запасные шрифты обязательны.
- [ ] **Шаг 5: Повторить `npm run test -- --run src/App.test.tsx`; убедиться, что тест проходит.**
- [ ] **Шаг 6: Запустить `npm run build`; убедиться, что Vite завершает production build без ошибок.**
- [ ] **Шаг 7: Зафиксировать только файлы `doctor-visit-prep/` коммитом `scaffold doctor visit preparation app`.**

### Task 2: Описать черновик, переходы и безопасное хранилище

**Файлы:**
- Создать: `doctor-visit-prep/src/domain/draft.ts`, `src/domain/draft.test.ts`
- Создать: `doctor-visit-prep/src/domain/draftReducer.ts`, `src/domain/draftReducer.test.ts`
- Создать: `doctor-visit-prep/src/storage/draftStorage.ts`, `src/storage/draftStorage.test.ts`

**Интерфейсы:**
- `Concern`: `{ id: string; text: string; onsetDate: string | null }`.
- `Question`: `{ id: string; text: string }`.
- `Step`: `'welcome' | 'concerns' | 'dates' | 'questions' | 'review'`.
- `Draft`: `{ version: 1; concerns: Concern[]; questions: Question[]; currentStep: Step; updatedAt: string }`.
- `createEmptyDraft(): Draft` создаёт пустой черновик без медицинских значений по умолчанию.
- `DraftAction` — объединение `{ type: 'set-step'; step: Step }`, `{ type: 'add-concern'; concern: Concern }`, `{ type: 'update-concern'; id: string; patch: Partial<Pick<Concern, 'text' | 'onsetDate'>> }`, `{ type: 'remove-concern'; id: string }`, `{ type: 'add-question'; question: Question }`, `{ type: 'update-question'; id: string; text: string }`, `{ type: 'remove-question'; id: string }`. ID создаёт UI, чтобы редьюсер был детерминированным.
- `draftReducer(state: Draft, action: DraftAction): Draft` меняет пользовательские поля и текущий шаг.
- `DraftLoadResult` — `{ draft: Draft; status: 'new' | 'restored' | 'invalid' | 'unavailable' }`; `DraftSaveResult` — `'saved' | 'unavailable' | 'failed'`.
- `loadDraft(storage: Storage | null): DraftLoadResult`, `saveDraft(draft: Draft, storage: Storage | null): DraftSaveResult`, `clearDraft(storage: Storage | null): boolean` — изолируют и обрабатывают ошибки browser storage.

- [ ] **Шаг 1: Написать тесты для `createEmptyDraft` и `draftReducer`** — неизвестная дата остаётся `null`; добавление, изменение и удаление жалобы/вопроса затрагивает только выбранную запись; смена шага сохраняет остальное состояние.
- [ ] **Шаг 2: Запустить `npm run test -- --run src/domain`; убедиться, что тесты падают из-за отсутствующих модулей.**
- [ ] **Шаг 3: Реализовать типы и редьюсер с указанными интерфейсами.** Использовать обычные строковые даты `YYYY-MM-DD` или `null`; не заполнять даты автоматически.
- [ ] **Шаг 4: Написать тесты `loadDraftRestoresValidDraft`, `loadDraftReturnsEmptyForMalformedOrUnsupportedData`, `storageUnavailableReturnsExplicitStatus`, `saveDraftReportsQuotaFailure`, `clearDraftRemovesStoredDraft`.** Проверить malformed JSON, неизвестную версию, `null` storage и ошибки `getItem`/`setItem`/`removeItem`.
- [ ] **Шаг 5: Запустить тесты storage и убедиться, что они падают до реализации.**
- [ ] **Шаг 6: Реализовать storage функции; не возвращать статус успешного сохранения после исключения.**
- [ ] **Шаг 7: Запустить `npm run test -- --run src/domain src/storage`; убедиться, что все тесты проходят.**
- [ ] **Шаг 8: Зафиксировать изменения коммитом `model local visit-preparation draft`.**

### Task 3: Собрать пошаговое редактирование жалоб, дат и вопросов

**Файлы:**
- Создать: `doctor-visit-prep/src/steps/WelcomeStep.tsx`, `ConcernsStep.tsx`, `DatesStep.tsx`, `QuestionsStep.tsx`, `ReviewStep.tsx` (на этом этапе — базовый экран-переход)
- Создать: `doctor-visit-prep/src/components/ProgressPath.tsx`, `ConcernEditor.tsx`, `QuestionEditor.tsx`
- Изменить: `doctor-visit-prep/src/App.tsx`
- Создать: тесты шагов и `doctor-visit-prep/src/App.flow.test.tsx`

**Интерфейсы:**
- Каждый шаг получает текущий `Draft` и типизированный обработчик действия; шаги не обращаются к localStorage напрямую.
- `ProgressPath` принимает `currentStep: Step` и `onNavigate(step: Step): void`.
- `ConcernEditor` позволяет добавить, изменить и удалить несколько жалоб; `QuestionEditor` — несколько вопросов.

- [ ] **Шаг 1: Написать тесты `emptyConcernsCanContinue`, `emptyQuestionsCanContinue`, `unknownOnsetDateStaysUnknown`, `longUnicodeConcernTextIsPreserved`, `userCanNavigateBackWithoutLosingEntries`.** Проверить, что пустые списки допустимы, дата необязательна, а многострочный текст с кириллицей сохраняется.
- [ ] **Шаг 2: Запустить `npm run test -- --run src/App.flow.test.tsx`; убедиться, что тесты падают на отсутствующем flow.**
- [ ] **Шаг 3: Реализовать пять шагов и связать их через `draftReducer`; обеспечить `Назад`/`Продолжить` и индикатор текущего шага.** Не вводить обязательность для даты или вопросов.
- [ ] **Шаг 4: Запустить `npm run test -- --run src/App.flow.test.tsx`; убедиться, что переходы и редактирование проходят.**
- [ ] **Шаг 5: Зафиксировать изменения коммитом `add guided visit preparation flow`.**

### Task 4: Подключить автосохранение, восстановление и удаление черновика

**Файлы:**
- Создать: `doctor-visit-prep/src/storage/useDraft.ts`, `src/storage/useDraft.test.tsx`
- Изменить: `doctor-visit-prep/src/App.tsx`, `src/components/ProgressPath.tsx`
- Создать: `doctor-visit-prep/src/components/StorageStatus.tsx`, `ClearDraftButton.tsx`

**Интерфейсы:**
- `useDraft()` возвращает `{ draft, dispatch, storageStatus, clearDraft }`.
- `storageStatus` принимает значения `saved`, `restored`, `unavailable`, `failed`.
- `clearDraft` очищает localStorage и сбрасывает состояние приложения к `createEmptyDraft()` только после подтверждения пользователем.

- [ ] **Шаг 1: Написать тесты `draftRestoresAfterRemount`, `storageFailureShowsNotSavedStatus`, `clearDraftRequiresConfirmation`, `confirmedClearResetsDraft`.** Использовать fake storage, который бросает исключения при чтении/записи.
- [ ] **Шаг 2: Запустить тесты hook и кнопки удаления; убедиться, что они падают до подключения.**
- [ ] **Шаг 3: Реализовать `useDraft`, связывая редьюсер с `loadDraft`/`saveDraft`; защитить получение `window.localStorage`, если браузер запрещает доступ.**
- [ ] **Шаг 4: Добавить видимый статус «Сохранено на этом устройстве» либо ясное сообщение о недоступности/ошибке; добавить «Удалить черновик» с подтверждением и объяснением локального хранения.**
- [ ] **Шаг 5: Повторно запустить тесты storage и flow; убедиться, что восстановление, ошибка сохранения и подтверждённое удаление работают.**
- [ ] **Шаг 6: Зафиксировать изменения коммитом `persist and clear local draft`.**

### Task 5: Сформировать проверяемую сводку и печатный вид

**Файлы:**
- Создать: `doctor-visit-prep/src/components/SummaryDocument.tsx`, `SummaryDocument.test.tsx`
- Создать: `doctor-visit-prep/src/styles/print.css`
- Изменить: `doctor-visit-prep/src/steps/ReviewStep.tsx`, `doctor-visit-prep/src/App.tsx`, `doctor-visit-prep/src/main.tsx`

**Интерфейсы:**
- `SummaryDocument({ draft }: { draft: Draft })` рендерит только разделы жалоб, дат и вопросов.
- `ReviewStep` позволяет вернуться к соответствующему шагу на редактирование и вызывает `window.print()` через кнопку «Распечатать / сохранить в PDF».

- [ ] **Шаг 1: Написать тесты `summaryContainsOnlyUserEnteredContent`, `summaryUsesThreeExpectedSections`, `summaryHandlesEmptySections`, `multilineUnicodeTextRemainsVisible`.** Проверить отсутствие автоматически созданных диагнозов, оценок риска или советов.
- [ ] **Шаг 2: Запустить тесты сводки; убедиться, что они падают до реализации.**
- [ ] **Шаг 3: Реализовать `SummaryDocument` с точными заголовками «Что меня беспокоит», «Когда появилось», «Что хочу спросить»; пропускать пустые записи без подмены их медицинским содержимым.**
- [ ] **Шаг 4: Добавить печатные стили `@media print`: скрыть кнопки/навигацию, сохранить переносы текста, использовать контрастный текст и не обрезать поля.**
- [ ] **Шаг 5: Запустить тесты сводки и `npm run build`; проверить, что вызов печати доступен только по явному действию пользователя.**
- [ ] **Шаг 6: Зафиксировать изменения коммитом `add editable printable visit summary`.**

### Task 6: Завершить визуальную систему и проверить доступность/адаптивность

**Файлы:**
- Изменить: `doctor-visit-prep/src/styles/tokens.css`, `app.css`, `print.css`
- Изменить: `doctor-visit-prep/src/components/ProgressPath.tsx` и компоненты шагов для семантических label, focus и status
- Создать: `doctor-visit-prep/README.md`

- [ ] **Шаг 1: Добавить тесты `allInputsHaveLabels`, `stepNavigationIsKeyboardAccessible`, `savedStatusIsAnnounced`, `reducedMotionIsRespected`.**
- [ ] **Шаг 2: Запустить тесты доступности; исправить их по одному, если оболочки/метки отсутствуют.**
- [ ] **Шаг 3: Применить утверждённые токены:** `#193947`, `#267C78`, `#E9F4EF`, `#FFFFFF`, `#E99076`, `#607681`; заголовки — Fraunces с системным fallback, текст — Manrope/system-ui без внешней загрузки. Использовать мягкую линию-прогресс, крупные поля и спокойный дружелюбный текст.
- [ ] **Шаг 4: Добавить узкоэкранную компоновку, видимый keyboard focus и отключение переходов при `prefers-reduced-motion`; проверить контраст текста и состояния ошибок/сохранения.**
- [ ] **Шаг 5: Написать README с командами установки, разработки, тестов и сборки, а также пояснить локальное хранение и способ удаления черновика.**
- [ ] **Шаг 6: Запустить `npm run test -- --run` и `npm run build`; ожидаются все тесты PASS и успешная production-сборка.**
- [ ] **Шаг 7: Открыть приложение в браузере, проверить мобильную ширину, полный пошаговый сценарий, восстановление после перезагрузки и печать/сохранение в PDF; убедиться, что в документе нет кнопок.**
- [ ] **Шаг 8: Зафиксировать изменения коммитом `polish responsive and accessible experience`.**