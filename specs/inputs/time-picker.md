# Time Picker

> **Category** · Inputs
> **Version** · 1.0
> **Status** · ready
> **Owner** · Kenymook
> **Last reviewed** · 2026-05-29
> **Figma** · [TimePicker](https://www.figma.com/design/Su1jWqKc9TkD1R8f7wHOQU/SEDA-AI--v0.2.0?node-id=4103-4312)

> **Runtime, 2026-10-31:** экспериментальный React TimePicker поддерживает только одиночный нативный `<input type="time">` с обычными ограничениями `min`, `max`, `step`. Значение — локальное время без часового пояса; формат ввода и панель выбора определяются браузером. Figma-варианты `scroll` и `combined`, управление timezone и собственный popup не реализованы. Исторический статус документа `ready` не означает приёмку runtime.

---

## 1. Key Principles

### Что это

Time Picker — контрол выбора времени через ввод, список или комбинированный сценарий. В SEDA AI этот компонент описывается как часть AI-ready design system framework: спецификация фиксирует назначение, variants, states, props, token mapping, accessibility, handoff и правила использования AI.

AI может помогать с черновиками сценариев, текстов, acceptance criteria и handoff, но не заменяет дизайнера и разработчика. Финальное решение по поведению, доступности, токенам и соответствию продуктовой задаче остается за человеком.

### Когда использовать

Используйте Time Picker, когда нужно выбрать время в заданном формате и описать ограничения, timezone rules, open, filled, error и disabled states.

### Когда не использовать

Не используйте Time Picker, для даты используйте Date Picker; для таймера или прогресса используйте Progress Bar или Spinner; не смешивайте timezone rules без handoff.

### Ключевые принципы

- **System before generation** — сначала используйте documented variants, states и props, затем формируйте UI.
- **Tokens before visuals** — визуальные решения должны ссылаться на реальные tokens или явные token gaps.
- **Components before custom UI** — не создавайте локальный паттерн, если системный компонент покрывает сценарий.
- **State ownership is explicit** — компонент, родитель и вложенные controls должны владеть только своими состояниями.
- **Documentation is source of truth** — Figma, code и handoff должны совпадать со spec.
- **AI assists, system governs** — AI ускоряет аудит и черновики, но не придумывает новые правила.

---

## 2. Anatomy

| Часть | Обязательность | Назначение |
| --- | --- | --- |
| `root` | да | Корневой контейнер компонента и точка применения layout/ARIA contract. |
| `content` | условно | Основной текст, значение, список, область данных или slot. |
| `control` | условно | Интерактивная часть, если компонент принимает пользовательский ввод. |
| `label` | условно | Видимое имя компонента; не заменяется placeholder или Tooltip. |
| `helper` | опционально | Подсказка, ограничение или дополнительный контекст. |
| `error` | условно | Ошибка или validation message, если сценарий поддерживает error state. |

### Правила anatomy

- Обязательные части должны быть видимыми или программно доступными.
- Вложенные Button, Icon Button, Link, input controls и feedback components следуют собственным specs.
- Если часть компонента скрывается через boolean property, layout и keyboard order не должны ломаться.
- Не добавляйте произвольные decorative slots без system review.

---

## 3. Types / Variants

Figma component set: `TimePicker`. Variants: 84.

| Property | Default | Options |
| --- | --- | --- |
| `variant` | `input` | `input`, `scroll`, `combined` |
| `size` | `s` | `s`, `m`, `l`, `xl` |
| `state` | `default` | `default`, `hover`, `focus`, `open`, `filled`, `error`, `disabled` |

### Boolean / slot properties

| Property | Default | Options |
| --- | --- | --- |
| Нет boolean properties | - | Видимость slots задается props contract. |

### Variant rules

- Используйте только options, перечисленные в Figma metadata.
- Если продуктовый сценарий требует нового variant, пометьте его как `Needs system review`.
- Не смешивайте design-only labels и code API: code mapping должен явно указать соответствие.

---

## 4. Sizes

Если в Figma есть `size`, используйте только documented options. Размер отвечает за плотность, высоту, spacing и масштаб touch target, но не меняет назначение компонента.

| Правило | Требование |
| --- | --- |
| Consistency | Размер должен совпадать с соседними компонентами и layout density. |
| Accessibility | Touch target и focus target должны оставаться доступными. |
| Responsive | На узких экранах размер не должен ломать перенос текста и controls. |
| Handoff | Любое отличие от Figma size options фиксируется как token/layout gap. |

---

## 5. States

Состояния берутся из Figma variants, props contract и родительского сценария.

| State group | Что проверять |
| --- | --- |
| Default | Базовый вид и поведение без пользовательского взаимодействия. |
| Hover / focus / active | Доступность с мыши, клавиатуры и touch, если состояние поддержано. |
| Filled / selected / checked / open | Значение, выбранность или раскрытие должны быть программно доступны. |
| Error | Ошибка должна иметь текстовое объяснение и путь восстановления. |
| Disabled | Disabled state не должен быть единственным способом объяснить ограничение. |
| Loading / empty | Используйте Spinner, Skeleton, Progress Bar или Empty State, если это отдельный feedback pattern. |

---

## 6. Behavior

- Поведение должно быть связано с конкретным user intent и не зависеть только от визуального состояния.
- Keyboard behavior должен быть описан для всех интерактивных сценариев.
- Изменение значения, открытия, выбора, ошибки или submit должно иметь owner: компонент, parent или form flow.
- Данные пользователя не должны теряться при dismiss, navigation, reset или async update без явного правила.
- Responsive behavior должен описывать перенос, collapse, scrolling или mobile adaptation.

---

## 7. Accessibility

Компонент следует [foundation/accessibility.md](../../foundation/accessibility.md).

| Требование | Правило |
| --- | --- |
| Accessible name | Интерактивный компонент имеет видимый label или программное имя. |
| Description | Helper, error и contextual text связываются с control программно, если они важны. |
| Keyboard | Все действия доступны с клавиатуры в ожидаемом порядке. |
| Focus | Focus indicator видим и не теряется при state changes. |
| Error | Error state передается текстом, а не только цветом. |
| Disabled | Причина недоступности понятна из контекста или helper text. |

### Accessibility checklist

- [ ] Есть accessible name.
- [ ] Keyboard path описан и не содержит ловушек.
- [ ] Focus state видим.
- [ ] Error/disabled states объяснены текстом.
- [ ] Важная информация не спрятана только в Tooltip.
- [ ] Mobile и touch behavior не ломают доступность.

---

## 8. Design Tokens

Перед изменением Design Tokens сверяйте реальные component tokens в `tokens.json`.

| Token | Роль | Semantic mapping |
| --- | --- | --- |
| `time-picker/surface/default` | Component token | `field/fill/rest` |
| `time-picker/surface/hover` | Component token | `field/fill/hover` |
| `time-picker/surface/active` | Component token | `field/fill/rest` |
| `time-picker/surface/focus` | Component token | `field/fill/rest` |
| `time-picker/surface/disabled` | Component token | `disabled/fill` |
| `time-picker/surface/read-only` | Component token | `field/fill/read-only` |
| `time-picker/surface/loading` | Component token | `field/fill/rest` |
| `time-picker/surface/error` | Component token | `field/fill/invalid` |
| `time-picker/surface/warning` | Component token | `feedback/warning/fill` |
| `time-picker/surface/success` | Component token | `feedback/success/fill` |
| `time-picker/border/default` | Component token | `border/control/rest` |
| `time-picker/border/hover` | Component token | `border/control/hover` |
| `time-picker/border/active` | Component token | `border/control/hover` |
| `time-picker/border/focus` | Component token | `field/border/focus` |
| `time-picker/border/disabled` | Component token | `disabled/border` |
| `time-picker/border/read-only` | Component token | `border/divider` |
| `time-picker/border/loading` | Component token | `border/control/rest` |
| `time-picker/border/error` | Component token | `feedback/error/indicator` |
| `time-picker/border/warning` | Component token | `feedback/warning/indicator` |
| `time-picker/border/success` | Component token | `feedback/success/indicator` |
| `time-picker/foreground/default` | Component token | `content/primary` |
| `time-picker/foreground/placeholder` | Component token | `field/placeholder` |
| `time-picker/foreground/disabled` | Component token | `disabled/content` |
| `time-picker/foreground/read-only` | Component token | `content/secondary` |
| `time-picker/label/default` | Component token | `content/secondary` |
| `time-picker/label/disabled` | Component token | `disabled/content` |
| `time-picker/label/read-only` | Component token | `content/secondary` |
| `time-picker/helper/default` | Component token | `content/secondary` |

### Дополнительные цветовые назначения

У нативного поля оформление всплывающих частей задаёт браузер. Токены dropdown, column, separator и option описывают палитру и сами по себе не меняют системное окно выбора времени.

| Токены компонента | Исходное значение |
|---|---|
| `time-picker/helper/error`, `time-picker/icon/error` | `feedback/error/content` |
| `time-picker/helper/warning`, `time-picker/icon/warning` | `feedback/warning/content` |
| `time-picker/helper/success`, `time-picker/icon/success` | `feedback/success/content` |
| `time-picker/icon/default`, `time-picker/option/icon/default` | `content/icon` |
| `time-picker/icon/active`, `time-picker/option/foreground/default`, `time-picker/option/foreground/selected` | `content/primary` |
| `time-picker/icon/disabled`, `time-picker/option/foreground/disabled`, `time-picker/option/icon/disabled` | `disabled/content` |
| `time-picker/icon/loading`, `time-picker/option/icon/selected`, `time-picker/option/checkmark/selected` | `selection/indicator` |
| `time-picker/focus/ring` | `focus/ring` |
| `time-picker/dropdown/surface` | `surface/raised` |
| `time-picker/dropdown/border` | `border/outline` |
| `time-picker/dropdown/shadow` | `effect/shadow` |
| `time-picker/column/label`, `time-picker/separator/foreground`, `time-picker/option/foreground/secondary` | `content/secondary` |
| `time-picker/option/surface/default`, `time-picker/option/surface/disabled` | `color/transparent` |
| `time-picker/option/surface/hover` | `action/quiet/fill/hover` |
| `time-picker/option/surface/active` | `action/quiet/fill/pressed` |
| `time-picker/option/surface/selected` | `selection/tinted/fill/rest` |

### Token gaps

- Если нужного component token нет в таблице, используйте semantic token только с явной пометкой `Token gap`.
- Не создавайте локальные color, spacing, radius, shadow или motion values без system review.
- Component tokens являются source of truth для Figma, code и handoff.

---

## 9. Code mapping

| Design concept | Suggested prop / API | Правило |
| --- | --- | --- |
| Variant | `variant` | `input`, `scroll` или `combined`; маппится на Figma `variant`. |
| Size | `size` | Использует `s`, `m`, `l`, `xl`. |
| State | `state` или derived state | Не должен конфликтовать с controlled props. |
| Value | `value` / `checked` / `selected` / `open` | Controlled или uncontrolled contract описывается явно. |
| Label | `label` / `ariaLabel` | Не заменяется placeholder. |
| Error | `error` / `errorText` | Error state сопровождается текстом. |
| Disabled | `disabled` | Не скрывает причину ограничения. |

### Contract rules

- Props должны соответствовать documented variants и states.
- Unsupported requirements помечаются как `Needs system review`.
- Нельзя добавлять arbitrary visual props, если их нет в token/design contract.

---

## 10. Handoff notes

В handoff нужно передать:

- Figma component и node id: `4103:4312`;
- используемые variants и boolean properties;
- state matrix и owner каждого состояния;
- content, labels, helper/error texts и empty/loading behavior;
- token mapping и token gaps;
- keyboard, focus и screen reader behavior;
- responsive/mobile adaptation;
- acceptance criteria для реализации и QA.

### Acceptance criteria

- Компонент использует только documented Figma variants и реальные tokens.
- Все states имеют понятный owner и не конфликтуют с parent flow.
- Accessibility requirements покрыты для keyboard, focus, labels и errors.
- Handoff содержит props contract и token gaps.
- AI-generated output не добавляет неподтвержденные variants, props или token names.

---

## 11. AI usage rules

- AI может использовать только documented variants, states, props и реальные component tokens.
- AI должен сверять `tokens.json` до написания или изменения Design Tokens.
- AI должен проверять, не нужен ли вместо текущего компонента другой системный паттерн.
- AI не должен придумывать token names, visual values, props или Figma variants.
- AI должен помечать missing token, missing state, unclear owner, accessibility gap и unsupported behavior как `Needs system review`.
- AI может подготовить draft copy, code mapping, handoff notes и acceptance criteria, но финальное решение остается за человеком.

---

## 12. Примеры

### Корректно

| Сценарий | Почему |
| --- | --- |
| Сценарий использует documented variant. | Сохраняется связь Figma, spec, code и handoff. |
| Компонент передает ошибку текстом. | Error state доступен не только визуально. |
| Responsive adaptation описана явно. | Разработчик понимает collapse, перенос или mobile behavior. |

### Требует review

| Сценарий | Риск |
| --- | --- |
| Нужен variant, которого нет в Figma. | Требуется system review и обновление component set. |
| Используются raw colors или custom spacing. | Нарушается token contract. |
| AI добавляет новый prop без spec. | Нет согласования design/code/handoff. |

---

## 13. Anti-patterns

- Использовать компонент как generic container без его системного назначения.
- Считать documented state только визуальным слоем.
- Прятать обязательный label, error или instruction в Tooltip.
- Добавлять неподтвержденные variants, props или token paths.
- Передавать handoff без keyboard и accessibility behavior.

## Owner Design defaults

Owner defaults адресуют существующий native size `s/m/l/xl`. `control` управляет typography, padding, height, minWidth, radius и borderWidth; `label` и `helper` — своей typography. Настройки применяются к owning TextField anatomy без нового public API. Нативный input сохраняет `type=time`, min/max/step, local wall-clock value и обычные события. Панель браузера, scroll/combined и timezone не становятся управляемыми через Design defaults.
