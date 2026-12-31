# Container

> **Category** · Overlays & Layout
> **Version** · 1.0
> **Status** · experimental / needs-review
> **Owner** · Kenymook
> **Last reviewed** · 2026-05-29
> **Figma** · [Container](https://www.figma.com/design/Su1jWqKc9TkD1R8f7wHOQU/SEDA-AI--v0.2.0?node-id=1353-6860)

## Runtime review — 2026-10-30

Историческая спецификация ниже одновременно описывает layout-ограничитель и визуальные варианты с интерактивными состояниями. Они не являются уже реализованным React API. Цветовая ветка `container` сама по себе не определяет геометрию или поведение.

Обновление D55: экспериментальный неинтерактивный `Container` с выбором существующих surface и border имеет [исполняемый контракт](../../docs/library/CONTAINER-REVIEW.md). Он не задаёт ширину, отступы, радиус, интерактивность, выбранное состояние, divider или scrim и не реализует историческую матрицу Figma. Полная приёмка остаётся открытой; предложение ниже не добавляет отсутствующие props.

Обычные поверхности наследуют цвет через семантический `content/primary`, инверсная — через `content/inverse`; вложенный обычный Container снова использует `content/primary`. Проверка стандартной инверсной пары выполнена в двух темах; произвольное изменение цветовых токенов требует отдельной проверки контраста.

Локальная Chromium-проверка Studio охватывает шесть поверхностей и три рамки в двух темах, соответствие вычисленных цветов токенам, фокус вложенной кнопки и изменение токена поверхности. Она не заменяет проверку других браузеров, адаптивных композиций и произвольных пользовательских палитр.

### Направление разделения для runtime

Предлагаемая граница: Container отвечает за неинтерактивную область и её раскладку; действия и выбор принадлежат вложенным контролам или отдельной композиции. `Grid` уже решает колонки и span и не должен переопределяться Container. Область не получает `role=button`, `tabIndex` или обработчики клавиш только из-за визуального оформления. Существующие `Card` и контролы следует проверить до введения интерактивного аналога.

Прежде чем объявлять API готовым, нужно связать согласованные варианты с существующими `container/surface/*` и `container/border/*`, определить реальные токены ширины и внутренних отступов, поведение вложенных областей и responsive-сценарии. Соответствие 48 историческим Figma-вариантам, клавиатура интерактивной композиции, обе темы и применение настроек владельца требуют отдельной проверки. Это предложение границы, не реализованный контракт и не визуальная приёмка.

---

## 1. Key Principles

### Что это

Container — layout-обертка для ограничения ширины, padding и responsive behavior. В SEDA AI этот компонент описывается как часть AI-ready design system framework: спецификация фиксирует назначение, variants, states, props, token mapping, accessibility, handoff и правила использования AI.

AI может помогать с черновиками сценариев, текстов, acceptance criteria и handoff, но не заменяет дизайнера и разработчика. Финальное решение по поведению, доступности, токенам и соответствию продуктовой задаче остается за человеком.

### Когда использовать

Используйте Container, когда нужно стабилизировать ширину контента, отступы и responsive composition.

### Когда не использовать

Не используйте Container, не используйте как декоративную карточку; не задавайте one-off spacing без token rule; не вкладывайте контейнеры без причины.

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

Figma component set: `Container`. Variants: 48.

| Property | Default | Options |
| --- | --- | --- |
| `variant` | `outlined` | `clear`, `filled`, `outlined`, `raised` |
| `state` | `container` | `action`, `container`, `selected` |
| `size` | `m` | `m`, `s`, `l`, `xl` |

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

Для страницы выберите `surface="page"`, для рабочей панели — `surface="base"`, для группы внутри неё — `surface="subtle"`. В Dark фон каждой следующей области светлее родительского. В Light вложенная группа чуть темнее белой панели.

Варианты `raised` и `overlay` задают фон плавающего слоя. За наложение, тень и управление фокусом отвечает компонент, который открывает этот слой. Наведение и выбор относятся к вложенным контролам. См. [уровни поверхностей](../../foundation/elevation.md).

| Token | Роль | Semantic mapping |
| --- | --- | --- |
| `container/surface/page` | Component token | `surface/canvas` |
| `container/surface/base` | Component token | `surface/panel` |
| `container/surface/subtle` | Component token | `surface/subtle` |
| `container/surface/raised` | Component token | `surface/raised` |
| `container/surface/overlay` | Component token | `surface/raised` |
| `container/surface/inverse` | Component token | `surface/inverse` |
| `container/border/default` | Component token | `border/outline` |
| `container/border/subtle` | Component token | `border/divider` |
| `container/border/strong` | Component token | `border/control/rest` |

### Исторические назначения

Пути ниже относятся к прежней палитре Light. В текущем `tokens.json` их нет. В макете и коде используйте назначения из таблицы выше.

| Прежний путь | Прежнее назначение | Прежняя ступень |
| --- | --- | --- |
| `$collections/semantic/$modes/Light/container/neutral/default` | Семантическая роль | `color/black/5` |
| `$collections/semantic/$modes/Light/container/neutral/hover` | Семантическая роль | `color/black/10` |
| `$collections/semantic/$modes/Light/container/neutral/pressed` | Семантическая роль | `color/black/15` |
| `$collections/semantic/$modes/Light/container/neutral/selected` | Семантическая роль | `color/black/20` |
| `$collections/semantic/$modes/Light/container/subtle/default` | Семантическая роль | `color/neutral/5` |
| `$collections/semantic/$modes/Light/container/subtle/hover` | Семантическая роль | `color/neutral/10` |
| `$collections/semantic/$modes/Light/container/subtle/pressed` | Семантическая роль | `color/neutral/15` |
| `$collections/semantic/$modes/Light/container/subtle/selected` | Семантическая роль | `color/neutral/20` |
| `$collections/semantic/$modes/Light/container/brand/default` | Семантическая роль | `color/blue/50` |
| `$collections/semantic/$modes/Light/container/brand/hover` | Семантическая роль | `color/blue/60` |
| `$collections/semantic/$modes/Light/container/brand/pressed` | Семантическая роль | `color/blue/70` |
| `$collections/semantic/$modes/Light/container/brand/selected` | Семантическая роль | `color/blue/15` |
| `$collections/semantic/$modes/Light/container/accent/default` | Семантическая роль | `color/purple/50` |
| `$collections/semantic/$modes/Light/container/accent/hover` | Семантическая роль | `color/purple/60` |
| `$collections/semantic/$modes/Light/container/accent/pressed` | Семантическая роль | `color/purple/70` |
| `$collections/semantic/$modes/Light/container/accent/selected` | Семантическая роль | `color/purple/10` |
| `$collections/semantic/$modes/Light/container/info/default` | Семантическая роль | `color/blue/50` |

### Token gaps

- Если нужного component token нет в таблице, используйте semantic token только с явной пометкой `Token gap`.
- Не создавайте локальные color, spacing, radius, shadow или motion values без system review.
- Component tokens являются source of truth для Figma, code и handoff.

---

## 9. Code mapping

| Design concept | Suggested prop / API | Правило |
| --- | --- | --- |
| Variant | `variant` | Маппится на Figma variant property. |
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

- Figma component и node id: `1353:6860`;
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


## Owner Design defaults — D104

Owner Design предоставляет отступы и радиус `root` по наследуемому controlSize; native `data-size` не добавляет public size prop. Surface служит variant scope. Border и вложенная layout-модель остаются существующими props/host styles. Gap и typography отсутствуют в Design: Container не устанавливает display-режим и не владеет вложенными controls. Это отдельный канал owner defaults, а не изменение исторической матрицы Figma.
