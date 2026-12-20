# Accordion

> **Category** · Data Display
> **Version** · 1.0
> **Status** · experimental / needs-review
> **Owner** · Kenymook
> **Last reviewed** · 2026-10-25 (React runtime; fresh Figma review pending)
> **Figma** · [Accordion](https://www.figma.com/design/Su1jWqKc9TkD1R8f7wHOQU/SEDA-AI--v0.2.0?node-id=6668-44)
> **Foundation** · `accessibility.md`, `content.md`, `motion.md`, `tokens.md`

---

## 1. Key Principles / Принципы использования

### Что это

Accordion — набор сворачиваемых секций, где каждая секция имеет trigger и panel. Он помогает показывать вторичный или редко используемый контент без перегрузки страницы.

В SEDA AI Accordion используется как disclosure pattern. Он не должен скрывать критичную информацию, которую пользователь обязан увидеть для завершения задачи.

### Когда использовать

Используйте Accordion, когда:

- контент можно разделить на независимые секции;
- пользователю не нужно видеть все секции одновременно;
- нужно сократить длину FAQ, настроек, справки или фильтров;
- секции имеют понятные заголовки и предсказуемый порядок;
- раскрытие не меняет основной workflow неожиданно.

### Не используйте

Не используйте Accordion, когда:

- весь контент критичен и должен быть видим сразу;
- нужен переход между равнозначными views — используйте [Tabs](../../specs/navigation/tabs.md);
- секция содержит длинный workflow или сложную форму;
- пользователь должен сравнивать содержимое нескольких секций одновременно;
- заголовки секций не объясняют скрытое содержимое.

### Основные принципы

- **Disclosure, not navigation** — Accordion раскрывает контент, но не заменяет navigation.
- **Clear trigger text** — заголовок должен объяснять, что находится внутри.
- **State is explicit** — expanded/collapsed отражается визуально и через `aria-expanded`.
- **Single or multiple by intent** — режим открытия задается продуктовым сценарием.
- **Motion is supportive** — анимация помогает понять раскрытие, но имеет reduced-motion fallback.
- **AI drafts, human validates** — AI может предложить структуру секций, но человек проверяет важность скрытого контента.

### Связанные спецификации

- [Tabs](../../specs/navigation/tabs.md) — переключение между равнозначными views.
- [Sidebar](../../specs/navigation/sidebar.md) — навигационные группы.
- [Form](../../specs/overlays-layout/form.md) — группировка полей в формах.
- [Divider](../../specs/data-display/divider.md) — визуальное разделение без скрытия контента.

---

## 2. Anatomy / Анатомия

| Часть | Обязательность | Назначение |
|---|---:|---|
| `root` | Да | Контейнер набора секций. |
| `item` | Да | Одна раскрываемая секция. |
| `trigger` | Да | Заголовок, который раскрывает или скрывает panel. |
| `icon` | Да | Chevron или другой индикатор expanded/collapsed. |
| `panel` | Да | Контент секции. |
| `description` | Нет | Secondary text в trigger, если нужен контекст. |
| `badge` | Нет | Count/status рядом с trigger. |

### Правила анатомии

- Вся строка trigger должна быть кликабельной.
- `panel` связан с trigger через `aria-controls`.
- `icon` не должен быть единственной интерактивной областью.
- `description` не заменяет понятный trigger title.
- Не размещайте внутри trigger сложные interactive controls без отдельного review.

---

## 3. Types / Variants / Варианты

### Interaction type

| Type | Когда использовать | Правило |
|---|---|---|
| `single` | Пользователь работает с одной секцией за раз. | Открытие новой секции закрывает предыдущую. |
| `multiple` | Пользователь может сравнивать или держать открытыми несколько секций. | Секции открываются независимо. |

### Visual variant

| Variant | Когда использовать | Правило |
|---|---|---|
| `default` | Простое раскрытие с разделителями. | Default для списков и FAQ. |
| `bordered` | Нужна явная рамка вокруг каждого item. | Не использовать как Card replacement. |
| `elevated` | Секции на сложной поверхности. | Использовать осторожно, чтобы не получить nested cards. |
| `compact` | Плотные настройки или filters. | Сохранять keyboard и touch доступность. |

---

## 4. Sizes / Размеры

| Size | Trigger height | Контекст |
|---|---:|---|
| `compact` | 32-40px | Фильтры, плотные настройки, side panels. |
| `medium` | 44-52px | Default для форм, FAQ и рабочих интерфейсов. |
| `large` | 56-64px | Разделы с description, badge или крупным контентом. |

### Правила размеров

- Trigger должен иметь достаточную hit area.
- Padding panel зависит от size, но сохраняет визуальную связь с trigger.
- Icon alignment не должен прыгать между collapsed и expanded.
- Если trigger title переносится больше чем на 2 строки, нужно пересмотреть content model.

---

## 5. States / Состояния

| Состояние | Где применяется | Правило |
|---|---|---|
| `collapsed` | Item. | Panel скрыт, `aria-expanded="false"`. |
| `expanded` | Item. | Panel видим, `aria-expanded="true"`. |
| `hover` | Trigger. | Показывает интерактивность. |
| `focus` | Trigger. | Используется focus ring. |
| `active` | Trigger. | Краткий feedback при нажатии. |
| `disabled` | Item/trigger. | Trigger не раскрывает panel. |
| `loading` | Panel. | Контент panel загружается после раскрытия. |
| `error` | Panel. | Ошибка загрузки panel не скрывается молча. |

---

## 6. Behavior / Поведение

### Open / close

- `Enter` и `Space` переключают состояние текущего trigger.
- В `single` режиме открытие нового item закрывает предыдущий, если это не запрещено настройкой.
- В `multiple` режиме каждый item управляется независимо.
- Disabled item не раскрывается и не участвует в roving focus.

### Keyboard interaction

| Клавиша | Действие |
|---|---|
| `Tab` | Переход к следующему focusable элементу. |
| `Enter` / `Space` | Открыть или закрыть текущий item. |
| `ArrowDown` | Перейти к следующему trigger, если включен roving focus. |
| `ArrowUp` | Перейти к предыдущему trigger, если включен roving focus. |
| `Home` | Перейти к первому trigger. |
| `End` | Перейти к последнему trigger. |

### Motion

- Раскрытие и закрытие используют короткую height/opacity animation.
- При `prefers-reduced-motion: reduce` panel открывается без transition.
- Motion не должен задерживать доступность panel для screen reader.

---

## 7. Accessibility

| Элемент | Атрибут | Правило |
|---|---|---|
| Trigger | Нативный `<button>` | Предпочтительно вместо `role="button"`. |
| Trigger | `aria-expanded` | Синхронизирован с expanded state. |
| Trigger | `aria-controls` | Указывает на panel id. |
| Panel | `id` | Связан с trigger. |
| Panel | `role="region"` | Использовать, если panel имеет значимый heading/контент. |
| Icon | `aria-hidden="true"` | Если только визуальный индикатор. |

### Accessibility checklist

- [ ] Trigger является нативной кнопкой или имеет равноценную семантику.
- [ ] `aria-expanded` корректно меняется.
- [ ] Trigger и panel связаны через `aria-controls` и `id`.
- [ ] Keyboard interaction работает без мыши.
- [ ] Скрытый panel не попадает в tab order.
- [ ] Disabled item не раскрывается.
- [ ] Reduced-motion fallback описан.

---

## 8. Design Tokens

Перед изменением этого раздела нужно сверять реальные component tokens в `tokens.json`. Для Accordion доступны component tokens в namespace `accordion`.

### Trigger и panel

| Component token | Роль | Semantic token |
|---|---|---|
| `accordion/trigger/surface/default` | Фон trigger по умолчанию. | `color/transparent` |
| `accordion/trigger/surface/hover` | Фон trigger hover. | `action/quiet/fill/hover` |
| `accordion/trigger/surface/active` | Фон trigger active. | `action/quiet/fill/pressed` |
| `accordion/trigger/surface/disabled` | Фон disabled trigger. | `color/transparent` |
| `accordion/trigger/surface/expanded` | Фон expanded trigger. | `color/transparent` |
| `accordion/trigger/foreground/default` | Текст trigger. | `content/primary` |
| `accordion/trigger/foreground/hover` | Текст trigger hover. | `content/primary` |
| `accordion/trigger/foreground/disabled` | Текст disabled trigger. | `disabled/content` |
| `accordion/trigger/foreground/expanded` | Текст expanded trigger. | `content/primary` |
| `accordion/trigger/icon/default` | Иконка trigger. | `content/icon` |
| `accordion/trigger/icon/hover` | Иконка hover. | `content/icon` |
| `accordion/trigger/icon/expanded` | Иконка expanded. | `content/primary` |
| `accordion/trigger/icon/disabled` | Иконка disabled. | `disabled/content` |
| `accordion/trigger/border/default` | Border trigger по умолчанию. | `border/divider` |
| `accordion/trigger/border/hover` | Border trigger при hover. | `border/outline` |
| `accordion/panel/surface/default` | Фон panel. | `surface/panel` |
| `accordion/panel/surface/raised` | Raised panel surface. | `surface/raised` |
| `accordion/panel/surface/elevated` | Elevated panel surface. | `surface/raised` |
| `accordion/panel/border/default` | Panel border. | `border/divider` |
| `accordion/panel/border/bordered` | Bordered panel border. | `border/outline` |
| `accordion/panel/foreground/default` | Текст panel. | `content/secondary` |

### Container states

| Component token | Роль | Semantic token |
|---|---|---|
| `accordion/border/default` | Разделитель default. | `border/outline` |
| `accordion/border/hover` | Разделитель hover. | `border/control/hover` |
| `accordion/border/bordered` | Border для bordered variant. | `border/outline` |
| `accordion/border/elevated` | Border для elevated variant. | `border/divider` |
| `accordion/border/disabled` | Disabled border. | `disabled/border` |
| `accordion/focus/ring` | Focus ring. | `focus/ring` |
| `accordion/disabled/foreground` | Disabled foreground. | `disabled/content` |
| `accordion/surface/default` | Container surface default. | `color/transparent` |
| `accordion/surface/bordered` | Container surface bordered. | `surface/panel` |
| `accordion/surface/elevated` | Container surface elevated. | `surface/raised` |
| `accordion/surface/disabled` | Container surface disabled. | `color/transparent` |

Token gap: отдельные component tokens для trigger height, padding, gap, radius, chevron rotation и animation duration пока не выделены. До появления таких tokens используйте foundation spacing/motion rules.

### Цвет внешней границы по состоянию (D65, 2026-11-05)

`accordion/border/hover` управляет существующей внешней границей item только при наведении на его собственный enabled trigger, включая момент нажатия. Наведение на panel или на trigger вложенного Accordion не меняет внешнюю границу родительского item. `accordion/border/disabled` управляет границей item при `items[].disabled` и общем `disabled`; disabled не получает hover-цвет. Правило действует для `default`, `compact`, `bordered` и `elevated`: ширина и геометрия существующей границы не меняются, в покое сохраняется token соответствующего варианта.

Раньше оба значения редактор сохранял, но runtime не применял. Сохранённые назначения semantic role теперь влияют на эти состояния; автоматической миграции и изменения пользовательских данных нет. Оба существующих листа обязательны в исполняемом контракте. В forced-colors сохраняется системный `CanvasText`. Trigger, panel, disclosure, keyboard/focus и mounted content продолжают работать по прежним правилам. Новых токенов, props и вариантов не добавлено.

---

## 9. Code mapping

| Concept | Prop / API | Правило |
|---|---|---|
| Type | `type` | `single` или `multiple`. |
| Value | `value` | Controlled open item id(s). |
| Default value | `defaultValue` | Uncontrolled initial state. |
| Change | `onValueChange` | Вызывается при open/close. |
| Collapsible | `collapsible` | Разрешает закрыть последнюю открытую секцию в `single` mode. |
| Variant | `variant` | `default`, `bordered`, `elevated`, `compact`. |
| Size | `size` | `compact`, `medium`, `large`. |
| Disabled | `disabled` | Отключает весь Accordion или item. |
| Item disabled | `items[].disabled` | Отключает конкретную секцию. |
| Roving focus | `rovingFocus` | Включает arrow-key navigation между triggers. |
| Force mount | `forceMount` | Оставляет panel в DOM для сложного контента, если это нужно implementation. |

### Contract rules

- `type` должен быть задан явно: `single` или `multiple`.
- В `single` mode поведение последней открытой секции задается через `collapsible`.
- `value` и `defaultValue` не используются одновременно.
- `items[].id` должны быть стабильными и совпадать с `aria-controls` / panel `id`.
- `forceMount` не должен оставлять скрытый panel доступным в tab order.
- Custom spacing, borders, animation duration и chevron styles нельзя задавать raw values без token gap.

---

## 10. Handoff notes

Handoff для Accordion должен фиксировать:

- `single` или `multiple` mode;
- `collapsible` behavior для `single` mode;
- default opened sections;
- список item ids, trigger titles и panel content;
- disabled items;
- keyboard behavior и roving focus policy;
- mounted/unmounted policy для panel content;
- motion и reduced-motion fallback;
- loading/error behavior для async panel content;
- token mapping и token gaps.

---

## 11. Acceptance criteria

- [ ] Trigger text ясно описывает содержимое panel.
- [ ] `aria-expanded` и `aria-controls` работают корректно.
- [ ] `single` и `multiple` behavior соответствует product rule.
- [ ] `collapsible` behavior явно описан для `single` mode.
- [ ] Controlled и uncontrolled state не смешиваются.
- [ ] Keyboard interaction работает для всех triggers.
- [ ] Скрытый panel не содержит доступных tab stops.
- [ ] Если panel остается mounted, скрытый контент недоступен для focus и screen reader.
- [ ] Disabled item не раскрывается.
- [ ] Reduced-motion fallback описан.
- [ ] Token mapping соответствует documented Accordion component tokens из `tokens.json`.

---

## 12. AI usage rules

AI может:

- предложить группировку контента по секциям;
- проверить, не нужен ли Tabs или Sidebar вместо Accordion;
- подготовить item model, states и acceptance criteria;
- найти скрытую критичную информацию.

AI не должен:

- скрывать обязательную информацию в Accordion без причины;
- использовать Accordion как navigation pattern;
- добавлять новые token paths без `Token gap`;
- создавать trigger titles, которые не объясняют panel content;
- пропускать keyboard и reduced-motion rules.
- смешивать controlled и uncontrolled state без явного implementation rule.
- оставлять hidden panel интерактивным для клавиатуры или screen reader.

Если секция содержит сложный workflow, длинную форму или критичное предупреждение, AI должен пометить сценарий как `Needs system review`.

---

## 13. Примеры

### Корректно

| Сценарий | Почему корректно |
|---|---|
| FAQ с независимыми вопросами. | Контент вторичный и хорошо делится на секции. |
| Группа фильтров в side panel. | Пользователь может раскрывать нужные группы. |
| Настройки с несколькими компактными разделами. | Секции имеют ясные titles и короткий content. |

### Требует проверки

| Сценарий | Что проверить |
|---|---|
| Accordion внутри длинной формы. | Не скрываются ли обязательные поля. |
| Несколько секций нужно сравнивать. | Нужен ли `multiple` mode или другой layout. |
| Accordion используется как меню. | Не подходит ли Sidebar или Tabs. |

---

## 14. Anti-patterns

- Использовать Accordion для основной навигации.
- Скрывать критичную ошибку или обязательное действие внутри collapsed panel.
- Делать кликабельной только иконку, а не весь trigger.
- Использовать неописательные titles вроде "Подробнее".
- Создавать вложенные Accordion без review.
- Использовать произвольные colors и borders вместо documented Accordion component tokens.

## React runtime — experimental, 25.10.2026

Public Accordion/AccordionItem/AccordionProps из installed @seda-ai/ui заменяют отдельные details/summary в реальных property inspectors Framer и Webflow и disclosure sections Spline. Форма, validation/drafts, save/request/model ownership сохраняются у приложений. Loading/error/retry показываются внутри content публичными feedback components и owned status; Accordion сам не запускает запросы.

Required label, items и type=single|multiple. Single требует явный collapsible; value/defaultValue — string (пустая строка означает закрыто). Multiple — массив unique ids, collapsible исключён. Controlled value требует onValueChange; одновременный defaultValue запрещён типами и runtime. Uncontrolled defaultValue читается однократно. Удалённые local keys фильтруются; non-collapsible single при отсутствии доступного open item выбирает первый enabled. Controlled значение обязано соответствовать текущим items и required-open политике. Disabled открытая секция остаётся видимой, но не переключается; non-collapsible текущий trigger сохраняет focus и aria-disabled, не закрывая последнюю секцию.

Item: unique id, visible string title, nonempty content; optional description, original icon, static badge string/nonnegative number и disabled. Badge использует public Badge, trigger — public Button/Icon/Text. Trigger не принимает интерактивные title/badge slots. Empty panels/invalid values/undocumented modes отклоняются. Нет произвольных spacing/color/animation props.

Variants default/bordered/elevated/compact, density size compact/medium/large отделена от provider controlSize S/M/L/XL. Additive headingLevel=2–6 (default3) сохраняет outline инспекторов. ForceMount=true по умолчанию: hidden panels остаются mounted, исключены из tab/AT tree и сохраняют черновики. При false содержимое закрытой панели размонтируется и его состояние сбрасывается, но скрытый контейнер остаётся для корректной ссылки aria-controls. Native Enter/Space переключают; Tab следует доступным controls. RovingFocus=false по умолчанию; true включает один trigger tab stop, ArrowUp/Down/Home/End без изменения открытых секций. Все panel id/aria-controls и headings сохраняют связь. При скрытии/removal focused content focus ремонтируется к своему доступному trigger, следующему enabled либо root; внешний focus не перехватывается.

Исполняемый composition contract проверяет модель items, значения и владение состоянием, а также разрешает используемую ветку цветовых токенов. `size` здесь — плотность Accordion, а не размер S/M/L/XL вложенных контролов. Непрозрачное React-содержимое, привязка CSS и поведение клавиатуры требуют отдельной runtime-проверки; успешная компиляция их не подтверждает.

`npm run verify:accordion-contract` в `packages/seda-ui` сравнивает ограниченный набор допустимых и ошибочных моделей с server rendering публичной сборки. Сериализуемый контракт получает `$handler` вместо функции; эта проверка не доказывает эквивалентность для всех React slots или поведение в браузере.

Studio позволяет явно выбрать вариант и плотность предпросмотра; выбор сохраняется при переходе между обычными свойствами. Токен с суффиксом `bordered` или `elevated` переключает предпросмотр на соответствующий вариант. Это настройки примера, а не изменения исходного компонента или сохранённой конфигурации приложения.

`verify-accordion-saved.mjs` проверяет назначение роли поверхности панели elevated через Studio, сохранение через tokenStoreApi в отдельную SQLite-базу и восстановление после повторного открытия базы и браузерного контекста в обеих темах. Проверка не охватывает все токены Accordion или пользовательскую базу.

Geometry: foundation horizontal16px (large24), trigger Y8/12/16 для compact/medium/large; common extra X/Y добавляются, minimum trigger height — shared control height. Panel X совпадает с trigger, bottom16+extraY. Compact panel использует existing accordion/surface/default transparent role для плотного inspector на общей host surface; остальные panel/container variants используют существующие component colors. Разделитель1px; named radius следует provider. Rotation150ms — foundation duration/base, reduced-motion none. Высота panel переключается сразу: это разрешённый foundation статичный переход без задержки доступности/анимации авторского содержимого. Shadow не придуман; surface geometry/animation tokens остаются gap. Нового executable instance contract нет, registry11 не увеличен.

Свежая Figma6668:44 сверка недоступна из-за уже полученной service quota. Archived ready/health score не подтверждает актуальную fidelity/AT/native desktop. Проверки и границы фиксируются в reports/2026-10-25-accordion.md; ни количество DOM samples, ни partial integration не означают готовность всей библиотеки.
Trigger title наследует общие control font/line-height от Button, поэтому размер текста и icon slots согласованы с выбранным control profile. Description использует Text caption role; provider textScale отдельно масштабирует semantic roles, а application bridge связывает общий масштаб текста с geometry controls.


## Owner Design defaults — D104

Scope размера использует существующий `data-density`: compact/medium/large, отдельно от наследуемого `data-size` controlSize. `root`, `item`, `trigger`, `titleBlock`, `panel` управляют собственной геометрией; `title` и `description` имеют отдельную типографику, `icon` и `disclosure` — размер glyph. Design не задаёт typography содержимому panel и не меняет вложенные TextField/Button/Badge recipes. Accordion variant и density остаются существующими props; expanded state и keyboard behavior не сохраняются как owner defaults.
