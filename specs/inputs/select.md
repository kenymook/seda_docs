# Select

> **Category** · Inputs
> **Version** · 1.0
> **Status** · ready
> **Owner** · Kenymook
> **Last reviewed** · 2026-05-29
> **Figma** · [Select](https://www.figma.com/design/Su1jWqKc9TkD1R8f7wHOQU/SEDA-AI--v0.2.0?node-id=4080-170)

---

## 1. Key Principles

React Select требует содержательный `label`, `aria-label` или `aria-labelledby`: явно пустые значения без альтернативы отклоняются. Для программного имени приоритет имеют непустой `aria-labelledby`, затем непустой `aria-label`, затем `label`; пробельные ARIA-атрибуты не перекрывают подпись. Вызывающая сторона отвечает за существование и содержимое элементов `aria-labelledby`, а также за содержимое непрозрачных React-элементов и компонентов в `label`. Instance compiler отдельно проверяет содержимое `label` и не считает внешние ARIA-альтернативы заменой; текст непрозрачных слотов требует проверки DOM.

Исполняемые readOnly/loading сохраняют DOM, фокус и значение формы, но блокируют пользовательское изменение: [API, форма, клавиатура, picker и границы](../../packages/seda-contracts/SELECT-AVAILABILITY.md). Блокировка отправки всей формы при асинхронной загрузке остаётся у приложения.

Исполняемая валидация `warningText` / `successText` дополнена к существующему `errorText`: [API, приоритеты, токены, проверки и границы](../../packages/seda-contracts/SELECT-VALIDATION.md). Внутренний error задаёт aria-invalid; warning/success сами не ставят его и не блокируют выбор. Явный disabled подавляет validation tone.

Переданный приложением `aria-invalid` сохраняется вне props lock; `errorText` имеет приоритет. Явные disabled/readOnly/loading подавляют признак ошибки вместе с validation tone. Отключённый родительский `fieldset` также скрывает сообщение валидации и `aria-invalid`, сохраняя `helperText`. Приложение отвечает за описание внешней ошибки; true/"true"/grammar/spelling подавляют success confirmation.

### Что это

Select — контрол выбора одного или нескольких значений из раскрывающегося списка. Он используется, когда варианты заранее известны, но их больше, чем удобно показывать через Radio или Checkbox.

[D34](../../packages/seda-contracts/FIELD-ANATOMY.md) связывает label/helper с эффективной типографикой контрола и Regular; два интервала группы — отдельные роли по 4 px. Источник проверен read-only по Select M/XL и текстовым слоям XL. Это общее правило полей TextField/Select/NumberField; полная приёмка вариантов и popup остаётся открытой, нативный список продолжает принадлежать браузеру/ОС.

React implementation: CSS custom properties из native `style` наследуются всему составу Select — label/control/arrow/helper. Как и у TextField, обычные CSS properties сохраняют назначение самого native select. Поэтому локальные geometry/color bindings меняют рамку и связанные слоты вместе с текстом, а `size` продолжает задавать собственный preset поля.

При настройке `arrow.iconSize` поле резервирует место между текстом и стрелкой и при необходимости увеличивает минимальную высоту, учитывая рамку и вертикальный отступ. Если стрелка отсутствует, её размер не увеличивает поле. Это правило не меняет размеры других компонентов и Select без настройки стрелки. Локальная проверка Chromium охватывает обе темы, RTL, увеличение масштаба, loading и комбинацию с рамкой и отступом; приёмка других браузеров остаётся отдельной задачей.

В Lab у части Arrow для каждого размера S/M/L/XL отдельно задаются размер и отступ стрелки от конечного края поля. По умолчанию размер наследуется от иконки контрола, отступ — от его горизонтального отступа. Инспектор показывает источник и базовое значение. Локальный отступ сдвигает стрелку и резервирует для неё место со стороны конца строки. При RTL это левый край. В момент загрузки эту же позицию занимает индикатор.

В браузерах с `appearance: base-select` SEDA оформляет нативный picker: dropdown получает **непрозрачный** `select/dropdown/surface`, а option — собственные hover/selected/disabled роли. Фон trigger остаётся `field/fill/rest` и может быть полупрозрачным поверх панели. Смешивать его с фоном popup нельзя: через top layer просвечивает содержимое инспектора. В браузерах без `base-select` popup остаётся платформенным; `color-scheme` темы передаётся через Provider. Это не утверждение о пиксельном паритете popup на всех ОС.

В SEDA AI Select описан как часть AI-ready design system framework: spec фиксирует trigger, dropdown, option states, props contract, token mapping, accessibility, handoff и AI usage rules. AI может помогать проверять состав options, состояния, empty/error/loading сценарии и handoff, но не должен придумывать новые variants, props или tokens.

### Когда использовать

- Нужно выбрать одно значение из списка.
- Нужно выбрать несколько значений из списка с понятным selected state.
- Вариантов больше, чем удобно показывать всегда видимыми controls.
- Нужны `open`, `filled`, `error`, `disabled` states.
- Значения имеют label/value contract и могут быть переданы в Form.

### Когда не использовать

- Для короткого видимого выбора используйте Radio или Checkbox.
- Для команд и actions используйте Dropdown Menu.
- Для поиска по данным с results panel используйте Search.
- Для свободного ввода используйте Text Field.
- Не используйте Select, если options неизвестны и генерируются без product rules.

### Ключевые принципы

- **Options are data** — каждый option имеет stable `value`, видимый `label` и optional metadata.
- **Selection is explicit** — selected state виден и программно доступен.
- Native Select связывает доступное имя только с видимым label через `aria-labelledby`. Options и helper/error входят в значение и описание, а не в имя поля. Явные `aria-label` / `aria-labelledby` потребителя сохраняют приоритет; индикатор required скрыт от имени.
- **Open state has ownership** — trigger, dropdown и parent Form не должны конфликтовать за `open`.
- **Tokens before visuals** — trigger, arrow, list и option оформляются через component tokens.
- **AI assists, system governs** — AI может предложить структуру options, но не утверждает data model и business rules.

---

## 2. Anatomy

| Часть | Обязательность | Назначение |
| --- | --- | --- |
| `root` | да | Контейнер Select и связь trigger/dropdown. |
| `label` | условно | Видимое имя поля, если Select используется в форме. |
| `trigger` | да | Интерактивный control, который показывает текущее значение и раскрывает список. |
| `value` | да | Label выбранного значения или summary для multi select. |
| `placeholder` | опционально | Текст до выбора, не заменяет label. |
| `arrow` | да | Индикатор раскрытия; не должен быть единственным признаком open state. |
| `dropdown` | да | Список options, связанный с trigger. |
| `option` | да | Элемент выбора с label, value и state. |
| `helperText` | опционально | Подсказка или ограничение выбора. |
| `errorText` | условно | Текст ошибки для `state=error`. |

Подкомпоненты в Figma:

| Component | Назначение |
| --- | --- |
| `Select` | Trigger/control с `selection`, `size`, `state`. |
| `select-dropdown` | Контейнер списка options. |
| `select-option` | Элемент списка; должен иметь `selected`, `hover`, `disabled` и text contract. |

---

## 3. Types / Variants

Figma component set: `Select`. Variants: 56.

| Property | Default | Options |
| --- | --- | --- |
| `selection` | `single` | `single`, `multi` |
| `size` | `s` | `s`, `m`, `l`, `xl` |
| `state` | `default` | `default`, `hover`, `focus`, `open`, `filled`, `error`, `disabled` |

### Selection rules

| Selection | Когда использовать | Правило |
| --- | --- | --- |
| `single` | Пользователь выбирает одно значение. | `value` хранит один option id. |
| `multi` | Пользователь выбирает несколько значений. | `value` хранит массив option ids; trigger показывает summary. |

### State rules

- `open` означает, что dropdown видим и связан с trigger.
- `filled` означает, что выбран хотя бы один option.
- `error` требует текст ошибки и связь с Form validation.
- `disabled` блокирует trigger и не открывает dropdown.
- `hover` и `focus` не заменяют selected state option.

Если нужен searchable select, async loading, grouping, creatable options или virtualized list, пометьте сценарий как `Needs system review`, пока это не зафиксировано в component set и handoff.

---

## 4. Sizes

| Size | Контекст | Правило |
| --- | --- | --- |
| `s` | Плотные формы, фильтры, таблицы. | Используйте только при коротких labels. |
| `m` | Базовые формы и настройки. | Рекомендуемый default. |
| `l` | Простые формы и onboarding. | Хорош для touch/mouse mixed сценариев. |
| `xl` | Touch-first интерфейсы. | Trigger и options должны сохранять touch target. |

Dropdown должен соответствовать ширине trigger или иметь явно описанное правило ширины. На мобильных узких экранах long labels переносятся или truncation описывается в handoff.

---

## 5. States

В Lab в `Design defaults` части `Label` и `Input` позволяют отдельно настроить подпись и отображаемое значение или плейсхолдер. Типографика задаётся по размеру S–XL и состоянию, включая `loading`. Настройки пункта выпадающего списка остаются у самого списка.

| State | Trigger | Dropdown / option |
| --- | --- | --- |
| `default` | Нет выбранного значения или есть placeholder. | Dropdown закрыт. |
| `hover` | Pointer над trigger. | Option hover не должен менять selection. |
| `focus` | Фокус на поле или активной опции при навигации. | Применяйте [правило видимого фокуса](../../foundation/accessibility.md#индикатор-фокуса). Выделение выбранной опции сохраняется и при нажатии указателем. |
| `open` | `aria-expanded="true"`. | Dropdown видим, active option управляется клавиатурой. |
| `filled` | Trigger показывает выбранный label или summary. | Selected options имеют selected state. |
| `error` | Trigger показывает error styling. | Error text находится рядом с field, не внутри option list. |
| `disabled` | Trigger недоступен. | Dropdown не открывается. |

Multi select:

- selected options должны быть видимы в dropdown;
- trigger показывает summary: один label, несколько chips или счетчик;
- clear all должен быть отдельной action, если она есть в UI;
- max selected count и disabled options передаются в handoff.

---

## 6. Behavior

### Opening and closing

- `Enter`, `Space` или click по trigger открывает dropdown.
- `Esc` закрывает dropdown и возвращает фокус на trigger.
- Click outside закрывает dropdown без изменения selection, если option не выбран.
- После выбора в `single` dropdown обычно закрывается.
- После выбора в `multi` dropdown может оставаться open; правило фиксируется в handoff.

### Selection

- Option selection меняет только value, а не label вручную.
- Disabled option видим только если он нужен для объяснения недоступного выбора.
- Если options загружаются async, loading и error state должны быть описаны как parent pattern.
- Empty options state не должен выглядеть как disabled Select; нужен explicit empty message.

### Keyboard

| Key | Поведение |
| --- | --- |
| `Tab` | Переходит к trigger или следующему focusable control. |
| `Enter` / `Space` | Открывает dropdown или выбирает active option. |
| `ArrowDown` / `ArrowUp` | Перемещает active option. |
| `Home` / `End` | Переходит к первому/последнему option, если поддержано. |
| `Esc` | Закрывает dropdown. |
| Typeahead | Допустим, если options локальные и правило описано в handoff. |

---

## 7. Accessibility

Компонент следует [foundation/accessibility.md](../../foundation/accessibility.md).

| Требование | Правило |
| --- | --- |
| Label | Select имеет видимый label или программное имя. |
| Expanded state | Trigger передает `aria-expanded`. |
| Relationship | Trigger связан с dropdown через `aria-controls` или framework equivalent. |
| Options | Каждый option имеет текстовый label и selected/disabled state программно. |
| Error | `state=error` использует `aria-invalid` и error text. |
| Keyboard | Dropdown полностью управляется клавиатурой. |
| Focus | Фокус не теряется при open/close и выборе option. |
| Multi select | Количество выбранных значений понятно screen reader пользователю. |

Accessibility checklist:

- [ ] Trigger имеет accessible name.
- [ ] `open` state программно доступен.
- [ ] Selected option не обозначен только цветом.
- [ ] Error text связан с field.
- [ ] Disabled options имеют понятную причину или не показываются.
- [ ] Long option labels читаются и не ломают dropdown.

---

## 8. Design Tokens

При `prefers-contrast: more` библиотека усиливает рамку. Для `default`, `read-only` и `loading` используется `border/control/rest`, для `hover` и `active` — `border/control/hover`. Фокус, статусы проверки значения и недоступность сохраняют свои роли. [Правила границ](../../foundation/radius-border.md).

Перед изменением Design Tokens сверяйте реальные component tokens в `tokens.json`. Для Select используются component tokens из namespace `select`.

| Token | Роль | Semantic mapping |
| --- | --- | --- |
| `select/surface/default` | Фон trigger. | `field/fill/rest` |
| `select/surface/hover` | Фон hover. | `field/fill/hover` |
| `select/surface/focus` | Фон focus. | `field/fill/rest` |
| `select/surface/disabled` | Фон disabled. | `disabled/fill` |
| `select/surface/error` | Фон error. | `field/fill/invalid` |
| `select/border/default` | Граница trigger. | `field/border/rest` |
| `select/border/hover` | Граница hover. | `field/border/hover` |
| `select/border/active` | Граница active. | `field/border/hover` |
| `select/border/focus` | Граница focus. | `field/border/focus` |
| `select/border/error` | Граница error. | `feedback/error/indicator` |
| `select/border/disabled` | Граница disabled. | `disabled/border` |
| `select/foreground/default` | Текст выбранного значения. | `content/primary` |
| `select/foreground/placeholder` | Placeholder. | `field/placeholder` |
| `select/foreground/disabled` | Текст disabled. | `disabled/content` |
| `select/arrow/default` | Arrow icon. | `content/icon` |
| `select/arrow/active` | Arrow в open/active. | `content/primary` |
| `select/arrow/disabled` | Arrow disabled. | `disabled/content` |
| `select/arrow/error` | Arrow error. | `feedback/error/content` |
| `select/focus/ring` | Focus ring. | `focus/ring` |
| `select/dropdown/surface` | Фон dropdown. | `surface/raised` |
| `select/dropdown/border` | Граница dropdown. | `border/outline` |
| `select/dropdown/shadow` | Тень dropdown. | `effect/shadow` |
| `select/option/foreground/default` | Текст option. | `content/primary` |
| `select/option/foreground/selected` | Текст выбранного option. | `content/primary` |
| `select/option/foreground/disabled` | Текст disabled option. | `disabled/content` |
| `select/option/surface/hover` | Фон hover option. | `action/quiet/fill/hover` |
| `select/option/surface/selected` | Фон selected option. | `selection/tinted/fill/rest` |

### Дополнительные цветовые назначения

Фон поля, стрелка и сообщение об ошибке меняются независимо. Оформление списка зависит от поддержки нативного меню в браузере.

| Токены компонента | Исходное значение |
|---|---|
| `select/surface/active`, `select/surface/loading` | `field/fill/rest` |
| `select/surface/read-only` | `field/fill/read-only` |
| `select/surface/warning` | `feedback/warning/fill` |
| `select/surface/success` | `feedback/success/fill` |
| `select/border/read-only`, `select/border/loading` | `field/border/rest` |
| `select/border/warning` | `feedback/warning/indicator` |
| `select/border/success` | `feedback/success/indicator` |
| `select/foreground/read-only`, `select/label/default` | `content/secondary` |
| `select/label/read-only`, `select/helper/default` | `content/secondary` |
| `select/arrow/warning`, `select/helper/warning` | `feedback/warning/content` |
| `select/arrow/success`, `select/helper/success` | `feedback/success/content` |
| `select/option/surface/default`, `select/option/surface/disabled` | `color/transparent` |
| `select/option/surface/active` | `action/quiet/fill/pressed` |
| `select/option/checkmark/selected`, `select/icon/loading` | `selection/indicator` |
| `select/label/disabled` | `disabled/content` |
| `select/helper/error` | `feedback/error/content` |

### Ошибка выбора

- Для отдельного оформления ошибки откройте «Поверхность» → «Проверка значения» → «Ошибка». Токен `select/surface/error` управляет фоном, `select/border/error` — рамкой, `select/helper/error` — текстом сообщения. В MultiSelect проверьте, какие назначения унаследованы от Select.
- Не добавляйте локальные colors для dropdown или selected option.
- Searchable/async Select может потребовать дополнительных tokens для loading и empty state; это `Needs system review`.

---

## 9. Code mapping

| Design concept | Suggested prop / API | Правило |
| --- | --- | --- |
| Selection | `selection` / `multiple` | `single` или `multi`. |
| Size | `size` | `s`, `m`, `l`, `xl`. |
| Value | `value` / `defaultValue` | Single: один id; multi: массив ids. |
| Options | `options` | Массив `{ value, label, disabled?, description? }`. |
| Open | `open`, `defaultOpen`, `onOpenChange` | Controlled и uncontrolled modes не смешиваются. |
| Change | `onChange` | Возвращает value, а не label. |
| Error | `error`, `errorText` | Error state плюс текст. |
| Placeholder | `placeholder` | Только до выбора. |
| Disabled | `disabled` | Блокирует trigger. |
| Option disabled | `option.disabled` | Блокирует выбор конкретного option. |
| Empty | `emptyText` | Показывается, если options пустые. |

Contract rules:

- `label` нужен для отображения, `value` нужен для данных; не храните только label.
- Multi select должен явно описывать порядок selected values.
- Async options должны иметь loading/error/empty owner вне Select, если Figma state это не покрывает.
- Creatable options не поддержаны без system review.

---

## 10. Handoff notes

Handoff для Select должен включать:

- Figma component и node id: `4080:170`;
- `selection`, `size`, `state`;
- single или multi value model;
- schema options: `value`, `label`, `disabled`, `description`, grouping;
- selected summary в trigger;
- open/close behavior и owner `open`;
- keyboard flow и focus return;
- empty/loading/error states для options source;
- token mapping и token gaps;
- mobile behavior: dropdown, sheet или native select.

### Acceptance criteria

- Select использует только documented `selection`, `size`, `state`.
- Trigger имеет accessible name и программный `open` state.
- Option labels и values разделены в data contract.
- Selected state видим и доступен программно.
- Multi select описывает summary и порядок selected values.
- Error state сопровождается error text.
- Dropdown закрывается и возвращает focus предсказуемо.
- AI-generated output не добавляет searchable/async/creatable behavior без `Needs system review`.

---

## 11. AI usage rules

- AI может предложить структуру options и selected summary, но должен явно отделять label от value.
- AI должен сверять `tokens.json` до изменения Design Tokens.
- AI не должен превращать Select в Search, Dropdown Menu или free text input.
- AI должен помечать async loading, grouping, virtualization, creatable options и searchable behavior как `Needs system review`, если они не описаны в spec.
- AI может подготовить keyboard и accessibility checklist, но человек проверяет product data model.

---

## 12. Примеры

### Корректно

| Сценарий | Почему |
| --- | --- |
| Select страны из длинного списка с `value=countryCode`. | Есть stable value и понятный label. |
| Multi select ролей с summary "3 выбрано". | Trigger не перегружается длинными labels. |
| Disabled option с объяснением в helper или description. | Пользователь понимает ограничение. |

### Требует review

| Сценарий | Риск |
| --- | --- |
| Select должен искать по удаленному API. | Нужен async/search pattern. |
| Пользователь может создать новый option. | Creatable behavior не покрыт текущими variants. |
| Dropdown должен быть bottom sheet на mobile. | Нужен platform handoff. |

---

## 13. Anti-patterns

- Использовать Select для команд вместо Dropdown Menu.
- Хранить только label без stable value.
- Показывать selected state только цветом.
- Закрывать multi select после каждого выбора без описанного правила.
- Прятать error только в Toast.
- Добавлять searchable или async behavior без system review.
- Использовать raw colors для dropdown, option hover или selected state.


## Исполняемый контракт web

Контракт реализован в `packages/seda-contracts/contracts/Select.json`. Общий compiler и runtime-проверки описаны в [D25](../../packages/seda-contracts/WORKSPACE-CONTRACTS.md). Источник исполнения — настоящий компонент `packages/seda-ui`, а не HTML-макет. Браузерное покрытие и ограничения платформ зафиксированы в [отчёте Lab](../../portal/component-lab/pilots/settings-parametric/LAB2-INTEGRATION-REPORT.md).

## Проверка размеров и состояний в Lab

При проверке длинных подписей и сообщений уменьшите ширину контейнера. Сверьте цвет поля при наведении, фокусе, ошибке и отключении. Отдельно проверьте работу системного меню на целевой платформе.
