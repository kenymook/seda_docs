# Verification Code

> **Category** · Inputs
> **Version** · 1.0
> **Status** · ready
> **Owner** · Kenymook
> **Last reviewed** · 2026-05-29
> **Figma** · [Verification Code](https://www.figma.com/design/Su1jWqKc9TkD1R8f7wHOQU/SEDA-AI--v0.2.0?node-id=6662-247)

## Experimental runtime — 2026-10-30

React `VerificationCode` принимает управляемую строку ASCII-цифр, `digits` 4/6/8, подпись и `onValueChange`; отправка, проверка кода и resend принадлежат приложению. Поддержаны ввод, вставка цифр, перемещение стрелками и удаление; `name` добавляет одно значение в HTML-форму. Первая ячейка имеет `autocomplete="one-time-code"`. Программно доступны подписи каждой ячейки и текст ошибки. Исполняемый контракт проверяет значение, длину и токены, но не подтверждает поведение браузера. Реальное SMS-автозаполнение, assistive technology и варианты платформ ещё не проверены; исторический статус `ready` выше не является приёмкой runtime.

Для локализации имён ячеек приложение может передать `getDigitLabel(index, total, label)`: индекс начинается с 1, результат каждой ячейки должен быть непустой строкой. Например, `(index, total, label) => label + ': digit ' + index + ' of ' + total`. Без этого свойства сохраняется прежняя русская подпись. Контракт проверяет тип или непрозрачную привязку функции, не исполняет её и оставляет результат имён в статусе `not-checked`; проверка имён относится к браузерному слою. В экспериментальном Lab подписи можно задать шаблоном с `{index}`, `{total}` и `{label}` и сохранить в пресет; в основной рабочей копии Lab эта версия ещё не активирована. Реальные screen reader, IME и SMS autofill отдельно не проверены.

`verify-verification-code-narrow.mjs` проверяет восемь ячеек в контейнере 200 px, масштаб 150%, обе темы и размеры S–XL: фокус Tab достигает последней ячейки, горизонтальная прокрутка показывает её, ошибка остаётся связанной с вводом. Отдельно проверено наличие границы и focus outline в Chromium forced colors. Это не полная проверка доступности или реального SMS-автозаполнения.

При контролируемом вводе автоматический перенос фокуса после изменения значения выполняется, когда владелец принимает именно предложенную строку. Несовпадающее внешнее обновление, уход фокуса и новое действие отменяют ожидаемый перенос; асинхронное принятие предложенной строки поддерживается. Повторный ввод уже имеющейся цифры переводит фокус без повторного `onValueChange`. Если владелец отклонил предложение, а затем независимо установил точно такую же строку без промежуточного действия, текущий API не позволяет отличить это обновление от позднего принятия. Поведение проверено в Chromium; нативные SMS autofill, IME и assistive technology остаются непроверенными.

### Локальный размер — D72, 2026-11-05

`size` S–XL переопределяет размер SedaProvider через общий компилятор, включая `controlParameters`. Геометрия ячеек, размер шрифта и радиус используют профиль выбранного размера; отдельная таблица размеров VerificationCode не поддерживается. Исправлен пропуск компонента в общем CSS selector генератора. Токены и числовые профили не менялись.

`verify-verification-code-geometry.mjs` включён в обычную package verification и проверяет установленный пакет без source alias: 80 сочетаний Light/Dark, четырёх размеров родителя, inherit/S/M/L/XL и обычного/параметрического режима. Высота ячейки сопоставляется с числовым контрактом и реальным Button; проверяются также шрифт, радиус, доступность последней ячейки в панели 200 px и forced colors. Это ограниченное доказательство размеров и поведения в Chromium, без общей visual/platform/AT приёмки. Настройки образца в Properties Lab принадлежат текущему сеансу; сохранение дизайн-токенов остаётся отдельным механизмом.

---

## 1. Key Principles

### Что это

Verification Code — контрол ввода одноразового кода подтверждения. В SEDA AI этот компонент описывается как часть AI-ready design system framework: спецификация фиксирует назначение, variants, states, props, token mapping, accessibility, handoff и правила использования AI.

AI может помогать с черновиками сценариев, текстов, acceptance criteria и handoff, но не заменяет дизайнера и разработчика. Финальное решение по поведению, доступности, токенам и соответствию продуктовой задаче остается за человеком.

### Когда использовать

Используйте Verification Code, когда пользователь вводит 4, 6 или 8 символов кода и нужны auto-advance, paste, error и resend flow.

### Когда не использовать

Не используйте Verification Code, для обычного пароля используйте Text Field; не маскируйте код без требования безопасности; не скрывайте retry rules.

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

Figma component set: `Verification Code`. Variants: 60.

| Property | Default | Options |
| --- | --- | --- |
| `digits` | `4` | `4`, `6`, `8` |
| `state` | `default` | `default`, `focus`, `filled`, `error`, `disabled` |
| `size` | `s` | `m`, `s`, `l`, `xl` |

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

Перед изменением Design Tokens сверяйте реальные component tokens в `tokens.json`.

| Token | Роль | Semantic mapping |
| --- | --- | --- |
| `$collections/components/$modes/Mode 1/verification-code/cell/surface/default` | Component token | `field/fill/rest` |
| `$collections/components/$modes/Mode 1/verification-code/cell/surface/hover` | Component token | `field/fill/hover` |
| `$collections/components/$modes/Mode 1/verification-code/cell/surface/active` | Component token | `field/fill/rest` |
| `$collections/components/$modes/Mode 1/verification-code/cell/surface/focus` | Component token | `field/fill/rest` |
| `$collections/components/$modes/Mode 1/verification-code/cell/surface/error` | Component token | `field/fill/invalid` |
| `$collections/components/$modes/Mode 1/verification-code/cell/surface/disabled` | Component token | `disabled/fill` |
| `$collections/components/$modes/Mode 1/verification-code/cell/border/default` | Component token | `border/control/rest` |
| `$collections/components/$modes/Mode 1/verification-code/cell/border/focus` | Component token | `field/border/focus` |
| `$collections/components/$modes/Mode 1/verification-code/cell/border/error` | Component token | `feedback/error/indicator` |
| `$collections/components/$modes/Mode 1/verification-code/cell/border/hover` | Component token | `border/control/hover` |
| `$collections/components/$modes/Mode 1/verification-code/cell/border/active` | Component token | `border/control/hover` |
| `$collections/components/$modes/Mode 1/verification-code/cell/border/disabled` | Component token | `disabled/border` |
| `$collections/components/$modes/Mode 1/verification-code/cell/foreground/default` | Component token | `content/primary` |
| `$collections/components/$modes/Mode 1/verification-code/cell/foreground/placeholder` | Component token | `field/placeholder` |
| `$collections/components/$modes/Mode 1/verification-code/cell/foreground/disabled` | Component token | `disabled/content` |
| `$collections/components/$modes/Mode 1/verification-code/focus/ring` | Component token | `focus/ring` |
| `$collections/components/$modes/Mode 1/verification-code/disabled/surface` | Component token | `disabled/fill` |
| `$collections/components/$modes/Mode 1/verification-code/helper/default` | Component token | `content/secondary` |
| `$collections/components/$modes/Mode 1/verification-code/helper/error` | Component token | `feedback/error/content` |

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

- Figma component и node id: `6662:247`;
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
