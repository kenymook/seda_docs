# Date Picker

## Недоступные даты в 0.11.0

Для запрета отдельных дат передайте `disabledDates` и `picker="calendar"`. Если `picker` пропущен, сам список включает календарь SEDA. Оставляйте пустой массив на время загрузки, чтобы режим поля не менялся при приходе расписания. Явный `picker="native"` со списком отклоняется в типах, при проверке параметров и в исполнении. Нативное поле без списка сохраняет прежнее поведение.

Для управляемого поля с календарём обязателен `onValueChange`. Заведомо занятый день нельзя выбрать в сетке. При ручном вводе он делает поле невалидным и блокирует обычную отправку формы. Перед сохранением проверьте доступность ещё раз на сервере.

## Браузеры без нативного ввода даты

В некоторых сборках WebKit поле `type="date"` работает как текстовое. В этом случае SEDA проверяет формат `YYYY-MM-DD`, существование даты, диапазон и шаг через механизм валидации формы. Для режима `picker="calendar"` неполная дата при наборе остаётся в поле до исправления. Внешний обработчик `onValueChange` получает целую дату или пустую строку. Для доступной во всех браузерах панели выбора дня укажите `picker="calendar"`.

## D86 — opt-in календарь SEDA

`picker="calendar"` добавляет собственный Gregorian single-date календарь с существующими SEDA colors, inherited density, Popover, системными иконками и доступным grid. Без списка недоступных дат режим по умолчанию остаётся нативным. Новый режим нужен, потому что браузерный calendar popup не принимает component tokens; CSS overrides поля не закрывают этот пробел.

Value — строка `YYYY-MM-DD` либо пустая строка. Для controlled calendar обязателен `onValueChange(value, {reason: 'input' | 'calendar'})`: он получает ручной ввод и выбор дня. `onChange` остаётся настоящим React input event для ручного ввода; календарь не подделывает DOM event. Uncontrolled работает с `defaultValue` и form reset. Controlled owner может отклонить выбор.

`locale` (default `ru-RU`) определяет подписи Gregorian дат; `firstDayOfWeek` 0–6 (default 1), `min`, `max`, положительный `step`/`any`, `disabledDates` задают ограничения. Необязательный `today` позволяет приложению владеть датой своего timezone/clock; без него текущая локальная дата определяется при открытии, без SSR clock drift. Calendar buttons не выбирают unavailable dates. Ручной черновик вне bounds сохраняется для исправления и отражается в native validity; `disabledDates` также ставит native custom validity. Пустое необязательное поле разрешено; даты не округляются молча.

Заголовок календаря берётся из текстовой подписи поля. В диапазоне это «Начало» или «Окончание». Явное значение `calendarLabels.open` имеет приоритет. У кнопки открытия остаётся доступное имя с действием и датой.

`calendarLabels` локализует open, close, previousMonth, nextMonth, unavailable и keyboardHelp. Calendar использует один roving tab stop. Arrows двигают день/неделю (horizontal учитывает RTL); Home/End — границы недели, PageUp/PageDown — месяц, с Shift — год с clamp дня. Enter/Space выбирают; Escape закрывает и возвращает focus trigger. Alt+ArrowDown/F4 открывают из input. Здесь применяется существующий **nonmodal Popover**: Tab уходит наружу без ловушки, outside/focus-out закрывают calendar. [APG date-picker keyboard/grid reference](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/datepicker-dialog/) использован как технический ориентир; это не заявление полной APG/AT conformance.

В Lab: Properties → picker = calendar → Calendar. Незавершённые locale/bounds/disabledDates drafts применяются через Apply calendar после проверки. Настройки сохраняются в общем именованном пресете. Старые документы без новых полей продолжают работать в native mode и не переписываются при чтении.

Подключены 30 существующих calendar/day/icon leaves, без изменения `tokens.json`. Today обозначается text/border, selected — собственной заливкой; ambiguous `day/surface/today` и `day/foreground/secondary` не назначаются искусственно. Range/month/year, global owner defaults и независимая visual/AT/platform/performance приёмка остаются открытыми требованиями.

> **Category** · Inputs
> **Version** · 1.0
> **Status** · ready
> **Owner** · Kenymook
> **Last reviewed** · 2026-05-29
> **Figma** · [DatePicker](https://www.figma.com/design/Su1jWqKc9TkD1R8f7wHOQU/SEDA-AI--v0.2.0?node-id=4101-4117)

## Исторический runtime D35 — 2026-10-30 (режим native)

В режиме native `DatePicker` использует SEDA TextField и HTML `input type="date"`. Значение — календарная дата `YYYY-MM-DD`, без преобразования часового пояса; `min`, `max`, `required`, `disabled` и событие изменения принадлежат браузеру. Контракт проверяет фактическую дату с четырёхзначным годом, границы и принадлежность изменения; вне диапазона пользователь может иметь черновик, native validity проверяется отдельно. Цвета поля используют ветку `date-picker`. Нативный календарь принадлежит браузеру и не применяет calendar/day/range colors. Opt-in календарь SEDA добавлен в D86 выше; диапазон и полная независимая приёмка остаются открытыми. Исторический статус ready относится к документу.

---

## 1. Key Principles

### Что это

Date Picker — контрол выбора даты, диапазона дат, месяца или года через input и calendar panel. Он нужен там, где значение даты должно быть не только введено, но и проверено относительно формата, границ, недоступных дат и бизнес-правил.

В SEDA AI Date Picker описан как часть AI-ready design system framework: spec связывает Figma variants, calendar behavior, validation, tokens, accessibility и handoff. AI может подготовить черновик validation matrix, helper/error text и acceptance criteria, но не утверждает правила календаря, timezone и business constraints.

### Когда использовать

- Пользователь выбирает дату из календаря.
- Нужно выбрать диапазон дат.
- Нужны ограничения `minDate`, `maxDate`, disabled dates или unavailable periods.
- Значение должно быть валидировано и передано в Form.
- Месяц или год выбираются как отдельный бизнес-параметр.

### Когда не использовать

- Для свободного текстового ввода используйте [Text Field](text-field.md).
- Для выбора времени используйте [Time Picker](time-picker.md).
- Для сложного расписания, бронирования ресурсов или календарной сетки нужен отдельный calendar/scheduling pattern.
- Не используйте Date Picker, если формат даты не определен в handoff.
- Не добавляйте local calendar states без system review.

### Ключевые принципы

- **Date value is data** — display format и storage format описываются отдельно.
- **Calendar rules are explicit** — min/max, disabled dates, first day of week и locale фиксируются в handoff.
- **Range has two ends** — start и end имеют отдельные states и validation.
- **Manual input is validated** — typed value проходит parser и не применяется молча при ошибке.
- **AI assists, system governs** — AI помогает найти gaps, но не придумывает calendar rules.

---

## 2. Anatomy

| Часть | Обязательность | Назначение |
| --- | --- | --- |
| `root` | да | Контейнер поля и panel. |
| `label` | условно | Видимое имя поля, если Date Picker используется в Form. |
| `trigger/input` | да | Поле с текущим значением и affordance открытия calendar panel. |
| `calendar-icon` | опционально | Иконка открытия; не заменяет label. |
| `calendar-panel` | да | Overlay с календарной навигацией. |
| `header` | да | Текущий месяц/год и navigation controls. |
| `weekday-row` | да | Дни недели с учетом locale. |
| `day-cell` | условно | День месяца со states: today, selected, disabled, outside, range. |
| `month-cell` | условно | Выбор месяца для `Type=month`. |
| `year-cell` | условно | Выбор года для `Type=year`. |
| `helper/error` | условно | Подсказка или ошибка формата/диапазона. |

Правила anatomy:

- Calendar panel не открывается из `disabled`.
- Outside days показываются только если сценарий поддерживает переход между месяцами.
- Range selection должен визуально различать start, end и in-range.
- Helper/error text находится рядом с field, а не только внутри panel.

---

## 3. Types / Variants

Figma component set: `DatePicker`. Variants: 112.

| Property | Default | Options |
| --- | --- | --- |
| `selection` | `single` | `single`, `range`, `month`, `year` |
| `size` | `s` | `s`, `m`, `l`, `xl` |
| `state` | `default` | `default`, `hover`, `focus`, `open`, `filled`, `error`, `disabled` |

### Selection rules

| Selection | Value model | Правило |
| --- | --- | --- |
| `single` | Один date value. | Подходит для даты рождения, дедлайна, даты начала. |
| `range` | `startDate` и `endDate`. | Нужны правила open-ended range, min/max и порядок выбора. |
| `month` | Month value. | Не используйте для выбора произвольного дня. |
| `year` | Year value. | Нужен годовой диапазон и правила disabled years. |

### State rules

- `open` означает, что panel видима и управляется keyboard/focus contract.
- `filled` означает, что value валиден и не пуст.
- `error` требует error text.
- `disabled` блокирует input и calendar panel.
- Если нужен `loading`, `read-only`, `warning` или `success`, помечайте как `Needs system review`.

---

## 4. Sizes

| Size | Контекст | Правило |
| --- | --- | --- |
| `s` | Плотные фильтры и таблицы. | Используйте только с коротким display format. |
| `m` | Базовые формы. | Рекомендуемый default. |
| `l` | Простые формы и настройки. | Подходит для более заметного date field. |
| `xl` | Touch-first сценарии. | Day cells и navigation controls должны сохранять touch target. |

Panel size не обязан равняться trigger size, но плотность day cells и navigation должна быть описана в handoff.

---

## 5. States

| State | Trigger | Calendar panel |
| --- | --- | --- |
| `default` | Нет взаимодействия. | Panel закрыта. |
| `hover` | Pointer над trigger. | Не влияет на выбранную дату. |
| `focus` | Trigger или active cell в фокусе. | Focus ring видим на active element. |
| `open` | `aria-expanded="true"`. | Panel открыта, фокус управляется внутри календаря. |
| `filled` | Value валиден. | Selected day/month/year выделен. |
| `error` | Значение невалидно. | Ошибка объясняется текстом рядом с field. |
| `disabled` | Поле недоступно. | Panel не открывается. |

Calendar cell states:

- `today` показывает текущий день, но не означает selected.
- `selected` показывает выбранный день.
- `range-start` и `range-end` различают границы диапазона.
- `in-range` показывает промежуточные даты.
- `disabled` не выбирается и имеет программное состояние.
- `outside` относится к соседнему месяцу и выбирается только при явном правиле.

---

## 6. Behavior

### Input and parsing

- Display format фиксируется в handoff: например `DD.MM.YYYY`.
- Storage format фиксируется отдельно: например ISO date string без времени.
- Typed value проходит parser на blur или submit.
- Невалидный typed value не заменяется автоматически ближайшей датой.
- Locale, timezone и first day of week должны быть явными.

### Calendar selection

- В `single` выбор даты обычно закрывает panel.
- В `range` первый выбор задает start, второй end; если end раньше start, поведение фиксируется в handoff.
- В `month` и `year` выбор закрывает panel только если это подтверждено в сценарии.
- Disabled dates не выбираются мышью или клавиатурой.
- Min/max rules применяются одинаково к typed input и calendar selection.

### Keyboard

| Key | Поведение |
| --- | --- |
| `Enter` / `Space` | Открывает panel или выбирает active date. |
| `Esc` | Закрывает panel и возвращает фокус на trigger. |
| `Arrow keys` | Перемещают active date внутри grid. |
| `PageUp` / `PageDown` | Переключают месяц, если поддержано. |
| `Home` / `End` | Переход к началу/концу недели, если поддержано. |
| `Tab` | Переходит по focusable controls без ловушки. |

---

## 7. Accessibility

Компонент следует [foundation/accessibility.md](../../foundation/accessibility.md).

| Требование | Правило |
| --- | --- |
| Label | Trigger/input имеет visible label или программное имя. |
| Expanded state | Trigger передает `aria-expanded`. |
| Relationship | Trigger связан с panel через `aria-controls` или framework equivalent. |
| Grid semantics | Calendar grid, weekday headers и day cells имеют корректные roles/labels. |
| Selected date | Selected/today/disabled states не передаются только цветом. |
| Error | Error text связан с input через `aria-describedby`. |
| Keyboard | Все calendar actions доступны с клавиатуры. |
| Locale | Screen reader label даты соответствует locale и display format. |

Accessibility checklist:

- [ ] Trigger имеет accessible name.
- [ ] Error state использует `aria-invalid`.
- [ ] Disabled dates программно недоступны.
- [ ] Today и selected различимы текстово/семантически.
- [ ] Range start/end понятны screen reader пользователю.
- [ ] Focus возвращается на trigger после закрытия panel.

---

## 8. Design Tokens

Перед изменением Design Tokens сверяйте реальные component tokens в `tokens.json`. Для Date Picker используются component tokens из namespace `date-picker`.

| Token | Роль | Semantic mapping |
| --- | --- | --- |
| `date-picker/border/default` | Trigger border. | `field/border/rest` |
| `date-picker/border/focus` | Trigger focus border. | `field/border/focus` |
| `date-picker/border/hover` | Trigger hover border. | `field/border/hover` |
| `date-picker/border/error` | Trigger error border. | `feedback/error/indicator` |
| `date-picker/border/disabled` | Trigger disabled border. | `disabled/border` |
| `date-picker/calendar/surface` | Calendar panel surface. | `surface/raised` |
| `date-picker/calendar/border` | Calendar panel border. | `border/outline` |
| `date-picker/calendar/shadow` | Calendar panel shadow. | `effect/shadow` |
| `date-picker/calendar/header/foreground` | Header text. | `content/primary` |
| `date-picker/calendar/weekday/foreground` | Weekday text. | `content/secondary` |
| `date-picker/calendar/nav/surface/default` | Calendar nav default. | `color/transparent` |
| `date-picker/calendar/nav/surface/hover` | Calendar nav hover. | `action/quiet/fill/hover` |
| `date-picker/calendar/nav/surface/active` | Calendar nav active. | `action/quiet/fill/pressed` |
| `date-picker/calendar/nav/icon/default` | Calendar nav icon. | `content/icon` |
| `date-picker/day/surface/default` | Day default surface. | `color/transparent` |
| `date-picker/day/surface/hover` | Day hover surface. | `action/quiet/fill/hover` |
| `date-picker/day/surface/active` | Day active surface. | `action/quiet/fill/pressed` |
| `date-picker/day/surface/selected` | Selected day surface. | `selection/solid/fill` |
| `date-picker/day/surface/today` | Today indicator. | `selection/tinted/fill/rest` |
| `date-picker/day/surface/disabled` | Disabled day surface. | `color/transparent` |
| `date-picker/day/surface/outside` | Outside day surface. | `color/transparent` |

### Дополнительные цветовые назначения

Поле и календарь настраиваются отдельно. Ветка range описывает палитру диапазона. Календарь React поддерживает выбор одной даты.

| Токены компонента | Исходное значение |
|---|---|
| `date-picker/border/active` | `field/border/hover` |
| `date-picker/border/read-only` | `field/border/rest` |
| `date-picker/border/loading` | `field/border/rest` |
| `date-picker/border/warning` | `feedback/warning/indicator` |
| `date-picker/border/success` | `feedback/success/indicator` |
| `date-picker/calendar/nav/icon/hover`, `date-picker/day/foreground/default`, `date-picker/day/foreground/today` | `content/primary` |
| `date-picker/foreground/default`, `date-picker/icon/active` | `content/primary` |
| `date-picker/calendar/nav/icon/disabled`, `date-picker/day/foreground/disabled`, `date-picker/foreground/disabled` | `disabled/content` |
| `date-picker/label/disabled`, `date-picker/icon/disabled` | `disabled/content` |
| `date-picker/day/foreground/selected` | `selection/solid/content` |
| `date-picker/day/foreground/outside`, `date-picker/foreground/read-only` | `content/secondary` |
| `date-picker/label/default`, `date-picker/label/read-only`, `date-picker/helper/default` | `content/secondary` |
| `date-picker/day/border/today`, `date-picker/icon/loading` | `selection/indicator` |
| `date-picker/day/border/focus`, `date-picker/focus/ring` | `focus/ring` |
| `date-picker/surface/default`, `date-picker/surface/active`, `date-picker/surface/focus` | `field/fill/rest` |
| `date-picker/surface/loading` | `field/fill/rest` |
| `date-picker/surface/hover` | `field/fill/hover` |
| `date-picker/surface/disabled` | `disabled/fill` |
| `date-picker/surface/read-only` | `field/fill/read-only` |
| `date-picker/surface/error` | `field/fill/invalid` |
| `date-picker/surface/warning` | `feedback/warning/fill` |
| `date-picker/surface/success` | `feedback/success/fill` |
| `date-picker/helper/error`, `date-picker/icon/error` | `feedback/error/content` |
| `date-picker/helper/warning`, `date-picker/icon/warning` | `feedback/warning/content` |
| `date-picker/helper/success`, `date-picker/icon/success` | `feedback/success/content` |
| `date-picker/icon/default` | `content/icon` |

Token gaps:

- Для диапазона предусмотрены отдельные цвета начала, середины и конца. Наличие этих токенов не включает выбор диапазона в React.
- Если нужны month/year cell tokens, но их нет в namespace, пометьте как `Token gap`.
- Не используйте raw colors для selected, today или disabled dates.

---

## 9. Code mapping

| Design concept | Suggested prop / API | Правило |
| --- | --- | --- |
| Selection | `selection` | `single`, `range`, `month`, `year`. |
| Size | `size` | `s`, `m`, `l`, `xl`. |
| Value | `value` / `defaultValue` | Date, range object, month или year. |
| Open | `open`, `onOpenChange` | Controlled и uncontrolled modes не смешиваются. |
| Format | `displayFormat`, `parse`, `format` | Display и storage format разделены. |
| Boundaries | `minDate`, `maxDate` | Применяются к input и panel. |
| Disabled dates | `isDateDisabled` / `disabledDates` | Единый источник правил. |
| Locale | `locale`, `firstDayOfWeek` | Явно передается в handoff. |
| Error | `error`, `errorText` | Error state плюс текст. |
| Disabled | `disabled` | Блокирует input и panel. |

Contract rules:

- Date value не должен храниться как локализованная display string.
- Range value должен иметь явные `startDate` и `endDate`.
- Parser не должен молча менять невалидную дату.
- Timezone rules должны быть согласованы с backend/data model.

---

## 10. Handoff notes

Handoff для Date Picker должен включать:

- Figma component и node id: `4101:4117`;
- `selection`, `size`, `state`;
- display format, storage format, locale, timezone;
- min/max, disabled dates, unavailable periods;
- range behavior: start/end, open-ended, invalid order;
- keyboard behavior и focus return;
- mobile behavior: dropdown, dialog или native picker;
- validation triggers и error messages;
- token mapping и token gaps.

### Acceptance criteria

- Date Picker использует только documented `selection`, `size`, `state`.
- Typed input и calendar selection проходят одинаковые validation rules.
- Selected, today, disabled и range states доступны не только цветом.
- `error` всегда имеет error text.
- `disabled` не открывает panel.
- Handoff содержит display/storage format и timezone.
- AI-generated output не добавляет calendar behavior без `Needs system review`.

---

## 11. AI usage rules

- AI может подготовить validation matrix для min/max, disabled dates и format rules.
- AI должен сверять `tokens.json` перед изменением Design Tokens.
- AI не должен придумывать timezone, locale, first day of week или business date rules.
- AI должен помечать range edge cases как `Needs system review`, если они не описаны.
- AI должен отличать Date Picker от Time Picker, Text Field и scheduling calendar.
- AI может предложить error text, но человек подтверждает product/legal смысл.

---

## 12. Примеры

### Корректно

| Сценарий | Почему |
| --- | --- |
| Дата рождения с `single`, min/max и storage ISO date. | Понятный value contract и validation. |
| Диапазон отпуска с `range`, disabled past dates и error для end before start. | Range edge cases описаны. |
| Month picker для периода отчета. | Тип значения соответствует бизнес-задаче. |

### Требует review

| Сценарий | Риск |
| --- | --- |
| Нужен выбор времени внутри Date Picker. | Это пересечение с Time Picker. |
| Нужны цены/доступность по дням в календаре. | Это scheduling pattern, а не базовый Date Picker. |
| Нужен timezone conversion. | Требуется data/backend contract. |

---

## 13. Anti-patterns

- Хранить дату только в локализованной display string.
- Использовать disabled dates без объяснения в helper/error.
- Делать today визуально похожим на selected.
- Применять невалидный typed value без ошибки.
- Добавлять range behavior без start/end rules.
- Использовать raw colors для calendar cells.
- Генерировать handoff без locale, timezone и format rules.

## Owner Design defaults

Owner defaults адресуют native size `s/m/l/xl` и реальные режимы `picker=native/calendar`. Обе формы поля поддерживают `control` typography/padding/height/minWidth/radius/borderWidth, а также label/helper typography. Calendar дополнительно предоставляет собственные trigger/glyph, panel/header/title/body, navigation/monthHeading/navButton/navIcon, weekday/day. Отсутствующие в native режиме calendar parts скрыты. Размер panel публикуется через реальный Popover.size и совпадает с DatePicker.size; day geometry согласована с calendar grid. Portal наследует baseline реального Provider и owner rules; per-instance date color aliases сохраняются отдельно от геометрии поля. Календарь браузера остаётся native UI и не получает вымышленные owner parts. Границы дат, native validation, controlled callbacks и focus/keyboard semantics сохраняются.


В штатной теме вторичная Button, ButtonGroup со стыком, MultiSelect, DatePicker, оба поля DateRangePicker и TimePicker используют мягкие роли field/border/rest и field/border/hover. Для повышенного контраста предусмотрены border/control/rest и border/control/hover. Сохраняйте собственные роли фокуса, ошибок и отключённого состояния.
