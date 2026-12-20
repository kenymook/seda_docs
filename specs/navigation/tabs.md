# Tabs

> **Category** · Navigation
> **Version** · 1.0
> **Status** · ready
> **Owner** · Kenymook
> **Last reviewed** · 2026-05-29
> **Figma** · [Tabs](https://www.figma.com/design/Su1jWqKc9TkD1R8f7wHOQU/SEDA-AI--v0.2.0?node-id=6196-25)

---

## 1. Key Principles

### Что это

Tabs — переключение между равноправными разделами внутри одного контекста. В SEDA AI компонент описывается как часть AI-ready design system framework: спецификация фиксирует назначение, варианты, states, token mapping, accessibility, handoff и правила использования AI-assisted product development.

AI может помогать с проверкой структуры вкладок, названиями, handoff notes и acceptance criteria. AI не заменяет дизайнера и разработчика: финальное решение по информационной архитектуре, поведению и доступности остаётся за человеком.

### Когда использовать

- Несколько разделов относятся к одному объекту, странице или задаче.
- Разделы равноправны и пользователь может переключаться между ними без линейного порядка.
- Выбранная вкладка управляет связанным `tabpanel`.
- Нужно уменьшить видимую сложность без смены основного контекста.

### Когда не использовать

- Для последовательного flow — используйте Stepper.
- Для фильтрации или выбора режима отображения — используйте Segmented Control.
- Для навигации между разными страницами продукта — используйте navigation pattern.
- Для скрытия критически важной информации, которую пользователь обязан увидеть.
- Для вложенных Tabs внутри Tabs без system review.

### Принципы

- **One selected tab** — в одном tablist выбран только один tab.
- **Tab controls panel** — каждая вкладка связана с конкретным `tabpanel`.
- **Labels before icons** — icon-only tabs допустимы только при устойчивом и понятном accessible name.
- **Tokens before visuals** — foreground, indicator, pill surface, border и icon используют component tokens.
- **AI assists, system governs** — AI проверяет структуру и handoff, но не добавляет variants, props или token names.

---

## 2. Anatomy

| Часть | Обязательность | Назначение |
| --- | --- | --- |
| `root` | да | Контейнер Tabs и связанного контента. |
| `tablist` | да | Группа вкладок с orientation и keyboard contract. |
| `tab` | да | Интерактивный элемент выбора раздела. |
| `label` | да | Видимое название вкладки. |
| `icon` | опционально | Дополнительный визуальный маркер; не заменяет label без accessible name. |
| `badge` | опционально | Статичный счётчик или короткий статус после label; общая геометрия Badge, собственные state colors Tabs. |
| `indicator` | для `line` | Линия выбранной вкладки. |
| `pillSurface` | для `pill` | Контейнер выбранной или интерактивной вкладки. |
| `tabpanel` | да | Контент выбранной вкладки. |

### Правила anatomy

- `tab` и `tabpanel` должны быть связаны через `aria-controls`/`aria-labelledby` или эквивалентный contract.
- `label` должен быть коротким и стабильным; длинные labels требуют review структуры.
- Icon-only tabs требуют явного `aria-label` и подтверждения узнаваемости.
- Вложенные Tabs допускаются только после system review: часто это признак перегруженной структуры.

---

## 3. Types / Variants

Figma component set: `Tabs`. Node id: `6196:25`.

| Property | Default | Options | Назначение |
| --- | --- | --- | --- |
| `variant` | `line` | `line`, `pill` | Визуальный тип вкладок. |
| `size` | `m` | `s`, `m`, `l`, `xl` | Плотность, высота и масштаб label/icon. |

### Variant rules

| Variant | Когда использовать | Ограничения |
| --- | --- | --- |
| `line` | Стандартная навигация по разделам, страницы настроек, карточки объекта. | Не используйте как segmented control для фильтров. |
| `pill` | Компактные разделы внутри панели, toolbar или локального блока. | Не перегружайте большим количеством вкладок. |

### Size rules

- `s` — компактные панели и плотные интерфейсы.
- `m` — основной размер для большинства сценариев.
- `l` — крупные touch-oriented зоны или верхние разделы страницы.
- `xl` — сценарии с повышенной читаемостью; требует проверки, что Tabs не становятся hero-navigation.

---

## 4. Sizes

| Size | Когда использовать | Handoff rule |
| --- | --- | --- |
| `s` | Плотные панели, компактные toolbar-сценарии. | Label должен оставаться читаемым; icon-only требует accessible name. |
| `m` | Основной размер для разделов страницы или карточки объекта. | Используйте как default. |
| `l` | Крупные touch-oriented вкладки или верхние разделы. | Проверьте, что Tabs не становятся глобальной навигацией. |
| `xl` | Небольшое число вкладок с повышенной читаемостью. | Требует проверки responsive overflow. |

Размер влияет на визуальную плотность tab items, но не меняет tab/panel relationship, selected state и keyboard behavior.

---

## 5. States

| State | Значение | Правило |
| --- | --- | --- |
| `default` | Вкладка доступна, но не выбрана. | Должна быть читаемой и отличаться от disabled. |
| `hover` | Pointer наведён на вкладку. | Не должен выглядеть как selected. |
| `active` | Вкладка нажимается. | Краткое interaction state, не заменяет selected. |
| `selected` | Текущая вкладка. | Должна быть одна в tablist. |
| `focus` | Вкладка в keyboard focus. | Focus ring должен быть видимым. |
| `disabled` | Вкладка недоступна. | Причина должна быть понятна из контекста; disabled tabs не должны скрывать обязательный контент. |
| `loading` | Контент вкладки загружается. | Loading относится к `tabpanel`, а не к самой вкладке, если label не меняется. |
| `empty` | В выбранной вкладке нет данных. | Используйте Empty State в `tabpanel`. |

---

## 6. Behavior

- Выбор вкладки меняет `selectedValue` и отображаемый `tabpanel`.
- `ArrowLeft`/`ArrowRight` перемещают фокус в horizontal tablist; `ArrowUp`/`ArrowDown` используются для vertical orientation, если она будет добавлена.
- `Home` переводит фокус на первую вкладку, `End` — на последнюю.
- `Enter` или `Space` активируют вкладку, если используется manual activation.
- Automatic activation допустима, если загрузка panel быстрая и не приводит к потере данных.
- При overflow используйте scroll, disclosure или адаптацию, но не уменьшайте label до нечитаемого состояния.
- Состояние выбранной вкладки может синхронизироваться с URL/query только если это описано в handoff.

---

## 7. Accessibility

Компонент следует [foundation/accessibility.md](../../foundation/accessibility.md).

| Требование | Правило |
| --- | --- |
| Roles | Используйте `role="tablist"`, `role="tab"` и `role="tabpanel"` или нативный эквивалент. |
| Selected | Выбранная вкладка имеет `aria-selected="true"`. |
| Relationship | `tab` связан с `tabpanel` через `aria-controls`; panel связан с tab через `aria-labelledby`. |
| Keyboard | Arrow keys, Home/End, Enter/Space работают по выбранному activation mode. |
| Focus | Focus indicator видим и не конфликтует с selected indicator. |
| Disabled | Disabled tabs не должны быть активируемыми и должны иметь понятную причину. |

### Accessibility checklist

- [ ] В tablist выбран ровно один tab.
- [ ] Каждый tab связан с panel.
- [ ] Keyboard behavior описан для activation mode.
- [ ] Focus state видим отдельно от selected state.
- [ ] Loading/empty/error states находятся внутри panel и доступны screen reader.
- [ ] Icon-only tabs имеют accessible name.

---

## 8. Design Tokens

Перед изменением Design Tokens сверяйте реальные component tokens в `tokens.json`.

| Token | Роль | Semantic mapping |
| --- | --- | --- |
| `tabs/foreground/default` | Текст вкладки по умолчанию | `content/secondary` |
| `tabs/foreground/hover` | Текст при hover | `content/secondary` |
| `tabs/foreground/active` | Текст при нажатии active | `content/primary` |
| `tabs/item/foreground/selected` | Текст выбранной line-вкладки в покое и при keyboard focus | `content/primary` |
| `tabs/foreground/disabled` | Текст disabled | `disabled/content` |
| `tabs/indicator/default` | Индикатор по умолчанию | `selection/indicator` |
| `tabs/indicator/selected` | Индикатор selected | `selection/indicator` |
| `tabs/indicator/hover` | Индикатор hover | `selection/indicator` |
| `tabs/indicator/disabled` | Индикатор disabled | `disabled/border` |
| `tabs/pill/surface/active` | Pill surface active | `action/quiet/fill/pressed` |
| `tabs/pill/surface/hover` | Pill surface hover | `action/quiet/fill/hover` |
| `tabs/pill/surface/default` | Pill surface default | `color/transparent` |
| `tabs/pill/surface/selected` | Pill surface selected | `selection/neutral/fill/rest` |
| `tabs/pill/surface/disabled` | Pill surface disabled | `color/transparent` |
| `tabs/pill/border/default` | Pill border default | `color/transparent` |
| `tabs/pill/border/hover` | Pill border hover | `border/control/hover` |
| `tabs/pill/border/active` | Pill border active | `border/control/rest` |
| `tabs/pill/border/selected` | Pill border selected | `selection/indicator` |
| `tabs/pill/border/disabled` | Pill border disabled | `color/transparent` |
| `tabs/pill/foreground/default` | Pill text default | `content/secondary` |
| `tabs/pill/foreground/hover` | Pill text hover | `content/secondary` |
| `tabs/pill/foreground/active` | Pill text active | `content/primary` |
| `tabs/pill/foreground/selected` | Pill text selected | `content/primary` |
| `tabs/pill/foreground/disabled` | Pill text disabled | `disabled/content` |
| `tabs/pill/icon/default` | Pill icon default | `content/icon` |
| `tabs/pill/icon/hover` | Pill icon hover | `content/icon` |
| `tabs/pill/icon/active` | Pill icon active | `content/primary` |
| `tabs/pill/icon/selected` | Pill icon selected | `content/primary` |
| `tabs/pill/icon/disabled` | Pill icon disabled | `disabled/content` |

### Дополнительные цветовые назначения

Цвета элемента вкладки, значка и счётчика задаются раздельно. Выбор и клавиатурный фокус могут находиться на разных вкладках.

| Токены компонента | Исходное значение |
|---|---|
| `tabs/focus/ring` | `focus/ring` |
| `tabs/list/surface`, `tabs/item/surface/default`, `tabs/item/surface/selected` | `color/transparent` |
| `tabs/item/surface/disabled` | `color/transparent` |
| `tabs/list/border`, `tabs/list/divider` | `border/divider` |
| `tabs/item/surface/hover` | `action/quiet/fill/hover` |
| `tabs/item/surface/active` | `action/quiet/fill/pressed` |
| `tabs/item/foreground/default`, `tabs/item/foreground/hover`, `tabs/badge/foreground/default` | `content/secondary` |
| `tabs/item/foreground/active`, `tabs/item/icon/active`, `tabs/item/icon/selected` | `content/primary` |
| `tabs/item/foreground/disabled`, `tabs/item/icon/disabled`, `tabs/badge/foreground/disabled` | `disabled/content` |
| `tabs/item/icon/default`, `tabs/item/icon/hover` | `content/icon` |
| `tabs/badge/surface/default` | `surface/inset` |
| `tabs/badge/surface/selected` | `selection/solid/fill` |
| `tabs/badge/foreground/selected` | `selection/solid/content` |

### Token gaps

- В актуальном tokens.json присутствует `tabs/focus/ring`; React использует его. Отдельные geometry tokens Tabs отсутствуют: adapter использует общий system size profile (height, font, field padding, gap, radius), без новой таблицы пресетов.
- Не используйте raw colors для selected indicator, pill surface или disabled state.
- Component tokens являются source of truth для Figma, code и handoff.

---

## 9. Code mapping

| Design concept | Suggested prop / API | Правило |
| --- | --- | --- |
| Variant | `variant` | Маппится на Figma `variant`: `line` или `pill`. |
| Size | `size` | Только `s`, `m`, `l`, `xl`. |
| Items | `items` | Массив с `value`, `label`, optional `icon`, optional `disabled`. |
| Selected tab | `value` / `selectedValue` | Controlled state выбранной вкладки. |
| Change | `onValueChange` | Вызывается при выборе вкладки. |
| Activation | `activationMode` | `automatic` или `manual`, если поддерживается в code. |
| Panel id | `id` / generated ids | Нужен для `aria-controls` и `aria-labelledby`. |
| Disabled | `disabled` per item | Не должен скрывать обязательный контент. |

### Contract rules

- `variant` в code должен явно маппиться на Figma `line`/`pill`.
- Loading, empty и error относятся к `tabpanel`, а не к визуальному состоянию tab.
- Unsupported variants, icon-only mode или vertical orientation помечаются как `Needs system review`, если их нет в component contract.

---

## 10. Handoff notes

| Что передать | Почему важно |
| --- | --- |
| Figma component и node id: `6196:25` | Позволяет сверить design/code mapping. |
| `variant`, `size`, selected tab | Определяет внешний вид и состояние. |
| Список вкладок с `value`, label, optional icon | Нужен для стабильного API. |
| Связь tab и tabpanel | Нужна для accessibility и QA. |
| Activation mode | Определяет keyboard и async behavior. |
| Overflow/responsive behavior | Предотвращает нечитаемые labels на узких экранах. |
| Token mapping и token gaps | Сохраняет связь с Design Tokens. |

### Acceptance criteria

- В tablist выбран ровно один tab.
- Каждая вкладка связана с `tabpanel`.
- `line` и `pill` используют documented component tokens.
- Keyboard navigation работает для arrows, Home/End и Enter/Space.
- Loading/empty/error states отображаются внутри panel.
- AI-generated output не содержит новых variants, props или token names без review.

---

## 11. AI usage rules

- AI может предложить структуру вкладок, labels, panel summaries и handoff notes.
- AI должен сверять `tokens.json` перед изменением раздела Design Tokens.
- AI должен отличать Tabs от Stepper, Segmented Control и основной навигации.
- AI не должен придумывать vertical orientation, nested tabs, raw colors или новые token names без system review.
- AI обязан помечать unclear selected state, missing panel relationship, overflow gap и accessibility gap как `Needs system review`.
- AI может подготовить acceptance criteria, но человек утверждает информационную архитектуру вкладок.

---

## 12. Examples

### Корректно

| Сценарий | Почему |
| --- | --- |
| Tabs `line` для разделов карточки клиента: Overview, Activity, Billing. | Разделы равноправны и относятся к одному объекту. |
| Tabs `pill` внутри панели фильтрации отчёта по типу данных. | Компактный локальный контекст без линейного flow. |
| Tab panel с Empty State при отсутствии данных. | Empty относится к контенту вкладки, а не к navigation item. |

### Требует review

| Сценарий | Риск |
| --- | --- |
| Tabs для шагов регистрации. | Нужен Stepper с transition и validation rules. |
| Вкладки как глобальная навигация между страницами. | Нарушается navigation model. |
| Вложенные Tabs внутри каждой вкладки. | Структура становится трудной для понимания и accessibility. |

---

## 13. Anti-patterns

- Использовать Tabs для linear wizard.
- Прятать обязательные поля или ошибки в невыбранной вкладке без summary.
- Делать selected state только цветом без indicator или semantic state.
- Добавлять icon-only tabs без accessible name.
- Уменьшать labels до нечитаемости вместо responsive overflow/adaptation.

## 14. React implementation — experimental

Публичный `Tabs` поставляется в `@seda-ai/ui`. Design status выше не означает полную готовность кода. Текущий API — горизонтальные `line`/`pill`, размеры из SedaProvider или явного `size`.

```tsx
<Tabs label="Панели документа" activationMode="manual" items={[
  { value: 'properties', label: 'Свойства', content: <PropertiesForm /> },
  { value: 'history', label: 'История', content: <History /> },
]} />
```

- `items` содержит `value`, непустой текстовый `label`, optional `icon`/`disabled` и `content`. Поле content добавлено для единого владения связью tab/panel и сохранения mounted state. Icon-only режим не реализован.
- `value` + `onValueChange` управляют выбором. Без value используется `defaultValue` и внутреннее состояние. value/defaultValue взаимоисключающие; смешанная форма отклоняется в runtime и compiler. Изменение defaultValue после mount не меняет выбор. Callback вызывается при пользовательской активации другой доступной вкладки, не при перестройке items.
- Если выбранный value отсутствует или disabled, отображается первая доступная вкладка. Для uncontrolled состояния fallback сохраняется; controlled значение остаётся ответственностью host. Пустой/полностью disabled список имеет ноль выбранных и доступных для Tab вкладок.
- Панели остаются смонтированными и переключаются через hidden. Локальное состояние полей сохраняется. Скрытые поля остаются частью формы: validation/error summary и сохранение принадлежат host. Lazy/unmount, URL routing и close/reorder не реализованы.
- ArrowLeft/Right, Home/End, wrap и skip disabled; automatic activation — default. В manual режиме Enter/Space активируют сфокусированную вкладку. После выхода и возвращения Tab фокус получает выбранная вкладка. RTL меняет направление стрелок согласно DOM direction.
- После удаления/отключения сфокусированной вкладки фокус восстанавливается в этом списке. Тема/размер не забирают фокус из panel или внешнего элемента. Длинные названия сохраняют размер: tablist прокручивается горизонтально, focus ring расположен внутри tab.
- State colors используют существующие `tabs/*`: foreground, indicator, item surface/icon, pill surface/border/foreground/icon, focus/ring и list/surface. Генератор отклоняет отсутствующие использованные component leaves.
- Consumer runner (в исходниках SEDA, verify-tabs.mjs): установленный tarball React 18/19, SSR/hydration, keyboard/state и Light/Dark × S–XL × line/pill × 900/390. Tabs зарегистрирован в общем instance compiler: checks items/selection, state snapshots, обязательные token roles и browser-safe binding. Вложенные content/icon $slot проходят реальный TypeScript type check. Шесть DOM checks в статическом отчёте остаются not-checked; consumer отдельно сверяет DOM item states с compiler. Не заявлены screen reader аудит, Firefox/WebKit, vertical orientation, native desktop runtime и long-list virtualization.

### React overflow focus (2026-10-24)

Фокусируемая вкладка раскрывается внутри собственного tablist при Arrow/Home/End, программном focus и изменении размеров. Документ и canvas не прокручиваются этим обработчиком. Вкладка шире viewport выравнивается по логическому началу, сохраняя полный label и горизонтальную прокрутку. Новые props/variants не добавлены; изменение проверяется на установленном tarball в LTR/RTL и реальном узком инспекторе. Это не заменяет полноценную AT/OS-приёмку.

### Цветовые состояния line (D61, 2026-11-05)

`tabs/item/surface/selected` задаёт фон выбранной `line`-вкладки в покое и при keyboard focus. `tabs/item/surface/disabled` задаёт фон недоступной `line`-вкладки. Ранее оба существующих значения редактор сохранял, но компонент не применял. Для enabled hover/active сохраняются соответствующие interaction tokens; disabled не получает hover/active. `pill` продолжает использовать собственную ветку `tabs/pill/*`. Оба листа обязательны в исполняемом контракте `line`; новых токенов и props нет.

На момент D64 `tabs/item/foreground/default`, `hover`, `active` и `disabled` были дублирующими листьями: для этих состояний `line` использует `tabs/foreground/*`. `tabs/badge/*` требовал отдельной anatomy/API; `tabs/indicator/default`, `tabs/indicator/disabled`, `tabs/list/border` и `tabs/list/divider` не рисовались. В срезе D64 эти 13 значений не являлись работающими настройками. Изменения после D64 описаны ниже.

### Независимый цвет выбранной line-вкладки (D64, 2026-11-05)

`tabs/item/foreground/selected` задаёт цвет текста выбранной `line`-вкладки в покое и при keyboard focus. Кратковременные `hover` и `active` сохраняют прежний приоритет и используют `tabs/foreground/hover` и `tabs/foreground/active`; `disabled` использует `tabs/foreground/disabled`. `pill` продолжает использовать собственную ветку `tabs/pill/foreground/*`. Индикатор, icon, surface, geometry, выбор панели и keyboard contract не меняются. Существующий selected-лист обязателен для исполняемого контракта `line` и общего набора; `pill` от него не зависит. Новых токенов и props нет.

Это явное исправление экспериментальной привязки цветов, а не скрытая миграция owner-настроек. Раньше `tabs/foreground/active` одновременно красил краткое нажатие и выбранную вкладку, а сохранённый `tabs/item/foreground/selected` игнорировался. Теперь сохранённое назначение selected применяется. Если владелец ранее менял только active ради постоянного цвета выбранной вкладки, тот же semantic role нужно отдельно назначить selected; active продолжит управлять нажатием. Автоматического копирования или изменения пользовательских сохранённых данных нет. В исходных токенах оба цвета ссылаются на `content/primary`, поэтому стандартный вид сохраняется.

### Badge вкладки (D81, 2026-11-07)

`TabsItem.badge?: string | number` задаёт короткий статичный статус или целочисленный счётчик. Строка должна быть непустой; число — неотрицательный safe integer. Числовой `0` скрыт, положительные значения форматируются общим Badge (после 99 — `99+`). Для точного полного статуса можно передать строку. ReactNode, callbacks и вложенные действия в badge не принимаются: активация badge выбирает его вкладку тем же единственным действием.

Badge использует настоящий SEDA Badge с текущими size/textScale/control parameters. `tabs/badge/surface/{default,selected}` и `tabs/badge/foreground/{default,selected,disabled}` управляют цветами независимо от label/icon и работают для line/pill. Selected имеет приоритет над default; disabled foreground — над selected. В исходной модели disabled вкладка не выбирается. Hover/active не вводят несуществующие badge-токены. Геометрия и border Badge остаются у общего примитива.

Badge исключён из accessible name, а его ID включён в `aria-describedby` вкладки: стабильное название панели сохраняется, статус доступен как описание. При badge=0 описания и dangling ID нет. Цвет не заменяет текст статуса, выбор по-прежнему отражён `aria-selected`; keyboard/manual/automatic, disabled skip, RTL и mounted panel draft сохраняются. Реальная AT/другие платформы требуют отдельной приёмки.

В Properties Tabs поле `items.N.badge` меняет настоящий badge. Значение сохраняется в существующем именованном пресете; цветовые назначения сохраняются отдельно как component → semantic role. Структура прежних пресетов не меняется: поле badge уже существовало, пустая строка означает отсутствие badge в адаптере. Новых токенов и миграции рабочих данных нет.

На момент D81 оставались неподключёнными восемь цветовых листьев: item/foreground/{default,hover,active,disabled}, indicator/{default,disabled}, list/{border,divider}. Общая визуальная/platform приёмка не выводится из подключения badge.

### Разделитель списка line

В `line` список вкладок рисует нижний разделитель на всю ширину видимой области. Цвет задаёт существующий компонентный токен `tabs/list/divider` с семантической ролью по умолчанию `border/divider`; изменение назначения роли влияет на разделитель. Выбранный индикатор остаётся поверх разделителя, а при горизонтальном скролле линия сохраняется по ширине видимой области списка. Разделитель не добавляет высоту списку. В `pill` этот разделитель не рисуется.

`tabs/list/border`, `tabs/indicator/{default,disabled}` и `tabs/item/foreground/{default,hover,active,disabled}` остаются неподключёнными. Эта правка не является общей визуальной или platform-приёмкой Tabs.
