# Text Area

### Доступное имя в React runtime

Поле требует содержательный `label`, `aria-label` или `aria-labelledby`; явно пустые значения без альтернативы отклоняются. Приоритет: непустой `aria-labelledby`, затем непустой `aria-label`, затем `label`. Пробельные ARIA-атрибуты не скрывают существующую подпись. `hideLabel` сохраняет подпись для доступного имени. Владелец отвечает за существование и непустое содержимое элементов, на которые ссылается `aria-labelledby`, и за содержимое непрозрачных React-элементов и компонентов в `label`. Instance compiler пока требует непустой строковый `label`, даже если runtime допускает ARIA-альтернативу.

### Исполнение warning / success — D85

Отключение всей группы полей подавляет валидацию Text Area наравне с собственным `disabled`. Пользователь видит пояснение из `helperText`. После включения группы поле снова показывает актуальное сообщение. Исключение первого `legend` и поведение вложенных групп описаны в [контракте TextArea](../../packages/seda-contracts/TEXTAREA-CONTRACT.md).

Публичный TextArea поддерживает `warningText?: ReactNode` и `successText?: ReactNode`, как TextField. Причина расширения: эти состояния уже описаны веткой `text-area`, но ранее не имели исполняемого API и редактируемых Messages в Lab. Новые токены не добавляются.

Приоритет: disabled → errorText → warningText → successText → helperText. Внешний `aria-invalid` сохраняется и исключает success; warning сам по себе не делает поле invalid. Непустые сообщения определяют состояние, отдельного произвольного `state` у TextArea нет. Для отсутствующего сообщения в instance compiler передаётся undefined. ReadOnly не скрывает уже известную валидацию; редактирование и clear сохраняют свои прежние ограничения.

Для warning/success surface, border, helper и counter используют существующие component tokens. В `appearance="plain"` validation остаётся видимой, как error. Focus ring независим от сообщения. Доступное описание включает только текущий message, counter и уникальные внешние IDs. Изменение validation не меняет размеры control и не сбрасывает draft.

В Studio: TextArea → gear → Messages. Сообщения сохраняются именованным preset; старые документы без двух новых полей продолжают читаться без автоматической записи. Это не глобальные defaults и не подтверждение всей матрицы Figma/AT/platform готовности.

Типографика сообщения настраивается в Lab через TextArea → Design defaults → Helper → Настройки состояний. Для ошибки, предупреждения и успеха можно независимо выбрать размер компонента S–XL, общее правило или вариант `outlined` / `plain`, а затем задать шрифт, насыщенность, размер, высоту строки и межбуквенный интервал. Поля принимают числовое или текстовое значение по типу свойства и совместимую ссылку на Foundation. При включении варианта его значения переопределяют только соответствующие свойства общего правила. Содержимое сообщения задаётся в Messages.

В `Design defaults` ветки `Label` и `Input` дают такой же выбор типографики для подписи и введённого текста или плейсхолдера в каждом поддерживаемом состоянии. Высота строк поля пересчитывается по настройкам части `Input`.

> **Category** · Inputs
> **Version** · 1.0
> **Status** · experimental / web behavior verified
> **Owner** · Kenymook
> **Last reviewed** · 2026-05-29
> **Figma** · [TextArea](https://www.figma.com/design/Su1jWqKc9TkD1R8f7wHOQU/SEDA-AI--v0.2.0?node-id=2187-3331)

---

## 1. Key Principles

### Что это

Text Area — многострочный текстовый ввод. В SEDA AI этот компонент описывается как часть AI-ready design system framework: спецификация фиксирует назначение, variants, states, props, token mapping, accessibility, handoff и правила использования AI.

AI может помогать с черновиками сценариев, текстов, acceptance criteria и handoff, но не заменяет дизайнера и разработчика. Финальное решение по поведению, доступности, токенам и соответствию продуктовой задаче остается за человеком.

### Когда использовать

Используйте Text Area, когда пользователь вводит комментарий, описание или другой многострочный текст, а сценарий требует label, hint, error или clear behavior.

### Когда не использовать

Не используйте Text Area, для короткого однострочного значения используйте Text Field; для formatted rich text нужен отдельный editor pattern.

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

Figma component set: `TextArea`. Variants: 40.

| Property | Default | Options |
| --- | --- | --- |
| `size` | `s` | `l`, `m`, `s`, `xl` |
| `state` | `default` | `default`, `disabled`, `error`, `hover`, `focus` |
| `filled` | `false` | `false`, `true` |

### Boolean / slot properties

| Property | Default | Options |
| --- | --- | --- |
| `label (2173:33)` | `true` | - |
| `hintText (2173:34)` | `true` | - |
| `errorInfo (2173:35)` | `true` | - |
| `clear (2187:0)` | `true` | - |

### Variant rules

- Используйте только options, перечисленные в Figma metadata.
- Если продуктовый сценарий требует нового variant, пометьте его как `Needs system review`.
- Не смешивайте design-only labels и code API: code mapping должен явно указать соответствие.

---

## 4. Sizes

Если в Figma есть `size` или `Size`, используйте только documented options. Размер отвечает за плотность, высоту, spacing и масштаб touch target, но не меняет назначение компонента.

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
| Focus | После нажатия указателем сохраняйте каретку без кольца. При вводе с клавиатуры или голосовой активации без указателя показывайте [индикатор фокуса](../../foundation/accessibility.md#индикатор-фокуса). |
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

Для `appearance="outlined"` при `prefers-contrast: more` библиотека усиливает рамку. Для `default`, `read-only` и `loading` используется `border/control/rest`, для `hover` и `active` — `border/control/hover`. Фокус, статусы проверки значения и недоступность сохраняют свои роли. [Правила границ](../../foundation/radius-border.md).

Перед изменением Design Tokens сверяйте реальные component tokens в `tokens.json`.

| Token | Роль | Semantic mapping |
| --- | --- | --- |
| `text-area/surface/default` | Component token | `field/fill/rest` |
| `text-area/surface/hover` | Component token | `field/fill/hover` |
| `text-area/surface/disabled` | Component token | `disabled/fill` |
| `text-area/surface/error` | Component token | `field/fill/invalid` |
| `text-area/surface/warning` | Component token | `feedback/warning/fill` |
| `text-area/surface/success` | Component token | `feedback/success/fill` |
| `text-area/surface/active` | Component token | `field/fill/rest` |
| `text-area/surface/focus` | Component token | `field/fill/rest` |
| `text-area/surface/read-only` | Component token | `field/fill/read-only` |
| `text-area/surface/loading` | Component token | `field/fill/rest` |
| `text-area/border/default` | Component token | `field/border/rest` |
| `text-area/border/focus` | Component token | `field/border/focus` |
| `text-area/border/error` | Component token | `feedback/error/indicator` |
| `text-area/border/warning` | Component token | `feedback/warning/indicator` |
| `text-area/border/success` | Component token | `feedback/success/indicator` |
| `text-area/border/hover` | Component token | `field/border/hover` |
| `text-area/border/disabled` | Component token | `disabled/border` |
| `text-area/border/active` | Component token | `field/border/hover` |
| `text-area/border/read-only` | Component token | `field/border/rest` |
| `text-area/border/loading` | Component token | `field/border/rest` |
| `text-area/foreground/default` | Component token | `content/primary` |
| `text-area/foreground/placeholder` | Component token | `field/placeholder` |
| `text-area/foreground/disabled` | Component token | `disabled/content` |
| `text-area/foreground/read-only` | Component token | `content/secondary` |
| `text-area/label/default` | Component token | `content/secondary` |
| `text-area/label/disabled` | Component token | `disabled/content` |
| `text-area/label/read-only` | Component token | `content/secondary` |
| `text-area/helper/default` | Component token | `content/secondary` |

### Дополнительные цветовые назначения

Цвет счётчика можно изменить независимо от сообщения под полем. Отображение ручки изменения размера зависит от браузера.

| Токены компонента | Исходное значение |
|---|---|
| `text-area/helper/error`, `text-area/counter/error` | `feedback/error/content` |
| `text-area/helper/warning`, `text-area/counter/warning` | `feedback/warning/content` |
| `text-area/helper/success`, `text-area/counter/success` | `feedback/success/content` |
| `text-area/focus/ring` | `focus/ring` |
| `text-area/counter/disabled` | `disabled/content` |
| `text-area/counter/default` | `content/secondary` |

### Token gaps

- Если нужного component token нет в таблице, используйте semantic token только с явной пометкой `Token gap`.
- Не создавайте локальные color, spacing, radius, shadow или motion values без system review.
- Component tokens являются source of truth для Figma, code и handoff.

---

## 9. Code mapping

| Design concept | Suggested prop / API | Правило |
| --- | --- | --- |
| Variant/type | `type` / `variant` | Маппится на Figma variant property, если он есть. |
| Size | `size` | Использует documented size options. |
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

- Figma component и node id: `2187:3331`;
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

## Runtime implementation — 23 октября 2026

Public `@seda-ai/ui` теперь содержит TextArea; [D30](../../packages/seda-contracts/TEXTAREA-CONTRACT.md) фиксирует API/ownership/layout и границы проверки. Source TypeScript, compiler contract и CSS используют существующую text-area ветку. Runtime additions: native rows; autoResize/maxRows; resize vertical/none; hideLabel; showCount; clearable/onClear. Default rows3, autoResize/hideLabel/showCount/clearable false; resize vertical; size наследуется от SedaProvider, standalone m. Это не подтверждение полного совпадения40 Figma variants. До фактического browser/visual review статус не ready.

Runtime не принимает state/filled: hover/focus/active принадлежат native interaction, disabled/readOnly — native props, error — непустому errorText; filled и counter следуют текущему value. Проверенное web поведение и ограничения описаны в [review](../../docs/library/TEXTAREA-REVIEW.md).

### Plain appearance для составной поверхности (experimental)

`appearance="outlined"` — прежнее поведение по умолчанию. `appearance="plain"` нужен для composer внутри общей поверхности: убирает только собственную заливку и видимую рамку default/hover/active/focus/readOnly. Геометрия, X/Y, autoResize, accessible label и focus ring сохраняются; error и disabled используют прежние component tokens. Forced colors сохраняет видимую границу. Оболочка приложения отвечает за общую поверхность и layout, не меняет внутренние элементы TextArea. Причина нового API: прежний TextArea нельзя было встроить в единую поверхность без произвольных вложенных CSS overrides. Это документированное расширение runtime, не новый Figma variant и не доказательство визуального совпадения всей библиотеки.

## Исполняемая композиция — D35

Header объединяет отдельный label и настоящий SEDA Button text. Очистка не перекрывает ввод и не входит в accessible name поля. clearLabel задаёт видимый локализованный текст; default — «Очистить». При clearable=true действие остаётся в header, а пустое/disabled/readOnly поле делает его недоступным. Controlled значение остаётся у onClear; событие не заменяется выдуманным onChange.

Label/helper/counter используют эффективные размер, строку и Regular поля; header-to-control и control-to-helper — отдельные существующие интервалы 4 px. Native rows=3, ручной resize, autoResize/maxRows, reset, IME и FormData сохраняют прежнее владение. Заданная родителем style.height заполняется обычным полем; autoResize владеет высотой ввода и соблюдает maxRows. Для фиксированной области применяется resize="none". Полный source body padding, остальные Figma состояния и OS/AT остаются отдельной приёмкой. [Решение и источник](../../packages/seda-contracts/INLINE-ACTION-CONTRACT.md).

## Проверка размеров и состояний в Lab

При увеличении текста проверьте длинное сообщение проверки и действия под полем. Сообщение может занять несколько строк и должно оставлять место для следующего элемента.
