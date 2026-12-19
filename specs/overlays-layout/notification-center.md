# Notification Center

> **Category** · Overlays & Layout
> **Version** · 1.0
> **Status** · experimental / needs-review
> **Owner** · Kenymook
> **Last reviewed** · 2026-10-25 (runtime; fresh Figma review unavailable)
> **Figma** · [Notification Center](https://www.figma.com/design/Su1jWqKc9TkD1R8f7wHOQU/SEDA-AI--v0.2.0?node-id=6977-2860)

---

## 1. Key Principles

### Что это

Notification Center — центр просмотра системных и продуктовых уведомлений. В SEDA AI этот компонент описывается как часть AI-ready design system framework: спецификация фиксирует назначение, variants, states, props, token mapping, accessibility, handoff и правила использования AI.

AI может помогать с черновиками сценариев, текстов, acceptance criteria и handoff, но не заменяет дизайнера и разработчика. Финальное решение по поведению, доступности, токенам и соответствию продуктовой задаче остается за человеком.

### Когда использовать

Используйте Notification Center, когда нужно хранить историю событий, unread states, loading/error и фильтрацию уведомлений.

### Когда не использовать

Не используйте Notification Center, не используйте вместо Toast для мгновенного feedback; не используйте как blocking Modal; не смешивайте с Timeline без правил.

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
| `header` | да | Заголовок, unread count, mark-all-read и settings actions. |
| `tabs` | да | Фильтрация `All`, `Mentions`, `Unread`. |
| `notification-row` | условно | Строка события с actor/source, timestamp, message и unread indicator. |
| `content` | условно | Основной текст, значение, список, область данных или slot. |
| `control` | условно | Интерактивная часть, если компонент принимает пользовательский ввод. |
| `label` | условно | Видимое имя компонента; не заменяется placeholder или Tooltip. |
| `helper` | опционально | Подсказка, ограничение или дополнительный контекст. |
| `error` | условно | Ошибка или validation message, если сценарий поддерживает error state. |

### Правила anatomy

- Обязательные части должны быть видимыми или программно доступными.
- `has-unread` должен показывать реалистичный `unreadCount`, а не placeholder `0`.
- `error` должен иметь понятный recovery action: в Figma это Button instance `Retry loading`, а не plain text label.
- `loading` должен иметь readable status text рядом со Spinner.
- `notification-row` не должен выходить шире `body` container.
- Вложенные Button, Icon Button, Link, input controls и feedback components следуют собственным specs.
- Если часть компонента скрывается через boolean property, layout и keyboard order не должны ломаться.
- Не добавляйте произвольные decorative slots без system review.

---

## 3. Types / Variants

Figma component set: `Notification Center`. Variants: 40.

| Property | Default | Options |
| --- | --- | --- |
| `placement` | `panel` | `panel`, `overlay` |
| `state` | `empty` | `empty`, `has-unread`, `all-read`, `loading`, `error` |
| `size` | `s` | `s`, `m`, `l`, `xl` |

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

### Notification Center state rules

| State | Видимый contract | Owner |
| --- | --- | --- |
| `empty` | Empty State с объяснением `No new notifications`. | Notification Center |
| `has-unread` | Header badge показывает unread count; unread rows имеют видимый indicator. | Notification Center |
| `all-read` | История событий остается доступной, но unread badge скрыт. | Notification Center |
| `loading` | Spinner + readable status `Loading notifications`. | Async data owner + Notification Center |
| `error` | Error text `Unable to load notifications` + Button instance `Retry loading`. | Async data owner + retry action |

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
| `$collections/components/$modes/Mode 1/notification-center/surface/default` | Component token | `surface/raised` |
| `$collections/components/$modes/Mode 1/notification-center/item/surface/unread` | Component token | `surface/panel` |
| `$collections/components/$modes/Mode 1/notification-center/item/surface/read` | Component token | `surface/panel` |
| `$collections/components/$modes/Mode 1/notification-center/item/surface/hover` | Component token | `action/quiet/fill/hover` |
| `$collections/components/$modes/Mode 1/notification-center/item/surface/active` | Component token | `action/quiet/fill/pressed` |
| `$collections/components/$modes/Mode 1/notification-center/item/surface/selected` | Component token | `selection/tinted/fill/rest` |
| `$collections/components/$modes/Mode 1/notification-center/item/border/default` | Component token | `border/divider` |
| `$collections/components/$modes/Mode 1/notification-center/item/foreground/unread` | Component token | `content/primary` |
| `$collections/components/$modes/Mode 1/notification-center/item/foreground/read` | Component token | `content/secondary` |
| `$collections/components/$modes/Mode 1/notification-center/item/foreground/disabled` | Component token | `disabled/content` |
| `$collections/components/$modes/Mode 1/notification-center/item/timestamp/foreground` | Component token | `content/secondary` |
| `$collections/components/$modes/Mode 1/notification-center/item/icon/unread` | Component token | `selection/indicator` |
| `$collections/components/$modes/Mode 1/notification-center/item/icon/read` | Component token | `content/icon` |
| `$collections/components/$modes/Mode 1/notification-center/header/foreground` | Component token | `content/primary` |
| `$collections/components/$modes/Mode 1/notification-center/header/border` | Component token | `border/outline` |
| `$collections/components/$modes/Mode 1/notification-center/empty/foreground` | Component token | `content/secondary` |
| `$collections/components/$modes/Mode 1/notification-center/shadow` | Component token | `effect/shadow` |

### Token gaps

- Если нужного component token нет в таблице, используйте semantic token только с явной пометкой `Token gap`.
- Не создавайте локальные color, spacing, radius, shadow или motion values без system review.
- Component tokens являются source of truth для Figma, code и handoff.

---

## 9. Code mapping

D55 подключает [исполняемый snapshot/filter/read контракт](../../docs/library/NOTIFICATION-CENTER-REVIEW.md). Таблица ниже описывает реальный React API; derived display state и unread count не являются независимыми входными props.

Внутренние Tabs, Button и unread Badge получают эффективный `size` самого NotificationCenter. Поэтому локальный `size="s"` внутри XL SedaProvider сохраняет согласованный размер авторских controls; непрозрачные icons и другой контент приложения остаются ответственностью их владельца. Общие параметры и цветовые bindings продолжают применяться через прежний provider и токены.

| Design concept | Suggested prop / API | Правило |
| --- | --- | --- |
| Placement | `placement` | `panel` или `overlay`, соответствует Figma variant. |
| Size | `size` | `s`, `m`, `l`, `xl`, соответствует Figma variant. |
| State | `state` | Вход: `ready`, `loading`, `error`. `empty`, `has-unread`, `all-read` выводятся из items. |
| Items | `items` | Список notification rows с actor/source, message, timestamp, unread flag. |
| Unread count | `items`, `labels.unreadCount` | Count выводится из unread flags; formatter создаёт локализованную подпись. Отдельного prop unreadCount нет. |
| Active filter | `activeFilter` / `defaultFilter` | Controlled activeFilter требует onActiveFilterChange и исключает defaultFilter. Uncontrolled defaultFilter задаёт initial value. |
| Mark all read | `onMarkAllRead` | Header action; disabled/hidden owner должен быть описан. |
| Settings | `onSettings` | Header action для preferences. |
| Retry | `onRetry` | Обязателен для `state="error"`, если ошибка recoverable; в Figma представлен Button instance `Retry loading`. |

### Contract rules

- Props должны соответствовать documented variants и states.
- Unread count и derived display state должны соответствовать фактическому items snapshot; они не передаются независимыми props.
- `state="error"` требует `errorText` и recovery Button или явную причину, почему retry невозможен.
- `state="loading"` требует readable loading status, а не только spinner.
- Unsupported requirements помечаются как `Needs system review`.
- Нельзя добавлять arbitrary visual props, если их нет в token/design contract.

---

## 10. Handoff notes

### React runtime — 25.10.2026

`@seda-ai/ui` экспортирует `NotificationCenter` и типы `NotificationItem`, `NotificationLabels`, `NotificationFilter`. Это experimental реализация; архивный Figma scan не является приёмкой runtime. Свежая сверка6977:2860 не выполнена: ранее достигнута квота Figma service. Отдельный executable instance contract ещё отсутствует.

State ownership:

- `items` — полный переданный snapshot. Владелец отвечает за источник, порядок, timestamps, права и сохранение. Компонент не загружает данные и не отмечает записи прочитанными сам.
- `state=ready|loading|error` отражает data lifecycle. Для ready компонент выводит `empty|has-unread|all-read` из snapshot, поэтому противоречащие `state` и `unreadCount` не принимаются. Счётчик относится только к переданным items, не к серверной пагинации.
- `activeFilter` требует `onActiveFilterChange`; uncontrolled использует `defaultFilter`. Фильтры all/mentions/unread — общие Tabs. `mention` задаёт владелец, компонент не выводит упоминания из текста.
- `onMarkRead(id)` и `onMarkAllRead(ids)` обязательны. Callback сообщает намерение; серверное подтверждение и rollback принадлежат владельцу. `busy=true` блокирует действия и требует `actionStatus`, чтобы объяснить ожидание.
- Error требует `errorText` и либо `onRetry`, либо `unrecoverableReason`. Кнопка retry — настоящий Button; один callback защищён от повторного вызова в том же цикле. Долгий запрос обязан блокировать владелец через state/busy.
- `labels` содержит локализованный текст: all, mentions, unread, markAllRead, markRead, empty, noResults, loading, retry, settings и функцию unreadCount(n). Нет встроенного перевода или скрытого бизнес-форматирования даты.
- Item: уникальный непустой id, title/message/source, timestamp `{dateTime,label}`, unread, optional mention/icon. React nodes допустимы только для декоративной исходной иконки. Строка не притворяется интерактивной ссылкой: чтение и mark-read различны.
- `placement=panel|overlay` задаёт содержимое поверхности. Для overlay владелец предоставляет non-modal host, anchor, dismiss и focus return; сам компонент не создаёт portal/dialog или focus trap. В Files используется non-blocking panel в маршруте notifications. Overlay host acceptance остаётся отдельным открытым пунктом.

Дополнительные props нужны для разделения реальных product/data owners и статичных Figma states. Arbitrary visual overrides API не добавлены. `size=s|m|l|xl` следует provider; title/message/metadata используют общий Text, actions/Tab/Icon/Badge — собственные правила. Все используемые цвета берутся из существующих notification-center tokens и проходят missing-role build guard. Geometry token gap: foundation12px row Y/16px X, section16px, content gap4px, actions gap4/8px и provider extraX/extraY; radius и icon-size наследуют общий профиль. tokens.json не менялся.

Native region с видимым heading, native list/time и Tabs задают семантику. Unread имеет Badge с доступным count и текстовый marker; цвет не единственный признак. После исчезновения focused mark-read или смены snapshot фокус локально возвращается к активной вкладке, внешний фокус сохраняется. Hidden Tab panels исключены из Tab/AT. Loading имеет readable status и spinner, reduced-motion отключает вращение. CSS не анимирует цвета действий между disabled/ready/theme, чтобы не создавать transient низкий контраст.

Файлы используют реальный локальный журнал успешных операций, до200 записей. Отдельный storage key не смешивается с данными файлов; при ошибке история объясняет, что не сохранено, и даёт retry. Повреждение истории не сбрасывает документы. Это локальный executor, без внешнего сервиса, доставки и реальных упоминаний пользователей. Concurrent multi-tab merge, серверные permissions/delivery/pagination и target OS/AT не заявлены реализованными.

Acceptance: installed package React18/19; SSR/Strict hydration; invalid models; фильтры и точный unread count; mark-read/all-read/retry ownership; disabled/busy; native keyboard/RTL; focus repair; long content без overflow; общие размеры/темы; действительные storage failures/reload с неизменными files. Требуются визуальная проверка, свежая Figma и screen-reader review; численность тестов не заменяет эти проверки.

В handoff нужно передать:

- Figma component и node id: `6977:2860`;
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
- `has-unread` показывает ненулевой unread count и видимые unread indicators.
- `loading` имеет readable status text.
- `error` имеет текст ошибки и recovery Button.
- Notification rows не выходят за ширину body container.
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

Scope variant использует реальный `placement` (panel/overlay через data-placement), а state остаётся runtime-состоянием. Owner Design настраивает root/header/actions/body/list/item/content/status layout; отдельные title/itemTitle/message/metadata/statusText/actionStatus typography; icon/unread/spinner glyph. Селекторы проходят только через собственные Tabs panels и непосредственные content slots. Вложенные Tabs, Badge и Button сохраняют независимые recipes: корневая типографика и общие descendant overrides не используются. Прочитанность, filters, busy, error recovery, transport, объявления и фокус остаются у компонента/host.
