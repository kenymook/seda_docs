# Table

**D102 · Owner defaults (experimental).** Размер использует настоящую density: compact/medium/comfortable. Редактируются Typography и Spacing ячеек header/body, минимальная высота (height), разделители, spacing selection/expansion/actions, glyph, toolbar/footer и рамка. Вложенные контролы сохраняют свои recipes; данные, ширины колонок, minWidth/maxHeight, сортировка и пагинация принадлежат приложению. Сохранение использует отдельный CAS-документ component-design. Полная visual/platform/AT приёмка не заявляется.

> **Category** · Data Display
> **Version** · 1.0
> **Status** · ready
> **Owner** · Kenymook
> **Last reviewed** · 2026-05-28
> **React runtime** · experimental / needs-review, 2026-10-25. Исторический статус ready выше не подтверждает полную приёмку текущего runtime.
> **Figma** · [Table](https://www.figma.com/design/Su1jWqKc9TkD1R8f7wHOQU/SEDA-AI--v0.2.0?node-id=7318-412)

> **D40 · Исполняемый контракт модели.** Компилятор проверяет согласованность колонок, сортировки, выбора, раскрытия и пагинации. Приложение владеет данными и функциями строк; корректность фактических ключей, меток и рендеринга остаётся непроверенной без выполнения. TypeScript-проверка использует примерный тип строки и не удостоверяет произвольный тип потребителя. Доступность и визуальное соответствие требуют отдельной браузерной проверки.

---

## 1. Key Principles / Принципы использования

### Что это

Table — компонент для отображения структурированных данных в строках и колонках. Он помогает сравнивать записи, сортировать, фильтровать, выбирать строки, раскрывать детали и выполнять действия над объектами.

В SEDA AI Table является data interaction contract: он должен явно описывать column model, row model, sorting, selection, pagination, loading/empty/error states, token mapping, accessibility и handoff. AI может помогать проектировать структуру таблицы, но не должен выдумывать колонки, токены, состояния или интерактивное поведение без правил.

Как часть AI-ready design system framework, Table должен быть пригоден для безопасного AI-assisted product development: AI может предложить черновик columns и states, но каждая колонка, action, permission rule и data transformation должны иметь владельца и проверяемый handoff.

### Когда использовать

Используйте Table, когда:

- нужно сравнить несколько объектов по нескольким атрибутам;
- данные должны сканироваться по колонкам;
- нужны sorting, filtering, pagination, row selection или bulk actions;
- каждая row соответствует одной записи или group row;
- важны numeric alignment, statuses, row actions и плотность данных;
- пользователю нужно принимать решения на основе набора записей.

### Не используйте

Не используйте Table, когда:

- у объекта 1-2 атрибута — используйте List, [Card](card.md), [Description List](description-list.md) или [Property List](property-list.md);
- нужно показать relation или trend — используйте Chart или специализированный data visualization pattern;
- данные лучше читаются как cards на mobile и сравнение по колонкам не нужно;
- таблица превращается в сложную форму с большим количеством inline editing;
- нет empty, loading и error states;
- набор данных не имеет стабильной row/column структуры.

### Основные принципы

- **Columns define meaning** — каждая колонка имеет key, header, type, width, alignment и formatting rule.
- **Rows are objects** — одна row соответствует одной записи, group row или summary row.
- **Density is intentional** — compact mode повышает плотность, но не ломает читаемость и hit areas.
- **Selection is explicit** — row selection делается через checkbox/control, а не только цветом.
- **Data states are designed** — loading, empty и error states не должны ломать layout.
- **Mobile is a contract** — широкий набор колонок требует documented responsive behavior.
- **AI assists, system governs** — AI может предложить column model, но использует только documented props, states и tokens.

### Связанные спецификации

- [Checkbox](../inputs/checkbox.md) — row selection и select all.
- [Search](../overlays-layout/search.md) — поиск в toolbar.
- [Dropdown Menu](../overlays-layout/dropdown-menu.md) — row actions и column actions.
- [Pagination](../navigation/pagination.md) — навигация по страницам данных.
- [Empty State](../feedback/empty-state.md) — отсутствие строк.
- [Skeleton](../feedback/skeleton.md) — loading rows.

---

## 2. Anatomy / Анатомия

| Slot | Обязательность | Описание |
|---|---:|---|
| `toolbar` | Нет | Search, filters, bulk actions, view controls. |
| `table` | Да | Основной контейнер данных. |
| `header` | Да | Названия колонок и controls сортировки. |
| `row` | Да | Одна запись данных. |
| `cell` | Да | Значение в колонке. |
| `selectionControl` | Условно | Checkbox для выбора row или select all. |
| `rowActions` | Нет | Действия над строкой. |
| `expandedContent` | Нет | Дополнительная информация раскрытой строки. |
| `footer` | Нет | Pagination, totals, summary. |
| `emptyState` | Да | Состояние без данных. |
| `loadingState` | Да | Загрузка данных или обновление таблицы. |
| `errorState` | Да | Ошибка загрузки или обновления. |

### Правила анатомии

- Header обязателен, если данные представлены как table.
- Toolbar не заменяет header или row actions.
- Selection column размещается первой и имеет select-all control в header.
- Actions column размещается последней и не участвует в sorting как data column.
- Empty/loading/error state занимает область table body и сохраняет геометрию контейнера.
- Expanded content не должен заменять detail page, если данных слишком много.

---

## 3. Types / Variants / Варианты

### Table variants

| Variant | Когда использовать | Правило |
|---|---|---|
| `default` | Базовая таблица с header и rows. | Default. |
| `compact` | Плотные operational views. | Не уменьшать доступную hit area controls. |
| `striped` | Длинные таблицы с похожими строками. | Не заменяет hover/selected state. |
| `bordered` | Данные требуют сильного разделения колонок. | Использовать осторожно, чтобы не создать visual noise. |
| `fixedHeader` | Много строк и vertical scroll. | Header остается связанным с колонками. |
| `selectable` | Row selection и bulk actions. | Нужны checkbox и selected state. |
| `expandable` | Строки раскрывают дополнительную информацию. | Expanded content связан с trigger через ARIA. |

### Data contract

| Contract | Обязательность | Правило |
|---|---:|---|
| `rowKey` | Да | Стабильный id строки для selection, expansion, updates и analytics. |
| `columns[].key` | Да | Стабильный id колонки, не зависящий от локализованного header. |
| `columns[].header` | Да | Видимое название колонки. |
| `columns[].type` | Да | `text`, `numeric`, `status`, `date`, `link`, `actions` или documented custom type. |
| `columns[].align` | Условно | Особенно важно для numeric/date/status columns. |
| `columns[].format` | Условно | Даты, деньги, проценты и units форматируются по правилу, а не вручную. |
| `columns[].sortable` | Условно | Sort behavior должен иметь owner: client или server. |
| `columns[].responsive` | Условно | Hide, pin, wrap, truncate или transform to card/list. |

### Cell types

| Cell type | Назначение | Правило |
|---|---|---|
| `text` | Обычное текстовое значение. | Нужны truncation и full-value access для длинного текста. |
| `numeric` | Числа, суммы, проценты. | Alignment и formatting задаются column model. |
| `status` | Status text, Tag или Badge. | Статус не передается только цветом. |
| `avatar` | Пользователь, команда или actor. | Нужен text label или accessible name. |
| `link` | Переход к объекту или ресурсу. | Используйте Link semantics. |
| `actions` | Row actions. | Не сортируется и не выбирается как data. |
| `custom` | Специальный контент. | Требует handoff и accessibility review. |

---

## 4. Sizes / Размеры

| Плотность | Базовый минимум строки | Контекст |
|---|---:|---|
| `compact` | 32 px | Большой объём однородных данных |
| `medium` | 40 px | «Обычная», по умолчанию |
| `comfortable` | 48 px | Ячейки с аватаром или второй строкой текста |

Фактическая высота увеличивается, если для шрифта, вложенного контрола или вертикальных отступов требуется больше места.

Без параметра `density` Table наследует плотность SedaProvider. Стандартный профиль `regular` даёт `medium`. Явный выбор плотности таблицы имеет приоритет.

Table сам рисует внешний контур 1 px (`table/divider/default` → `border/divider`) и скругляет четыре угла (`border/radius/m`, 8 px). Шапка и строки остаются внутри контура при прокрутке. Контейнер задаёт только внешний отступ до соседнего содержимого. Дополнительная рамка и обрезка в приложении не нужны.

### Правила размеров

- Row height должен быть стабильным внутри одной таблицы.
- Cell padding задается density pattern, а не локальными отступами.
- Interactive controls внутри cell должны сохранять доступную hit area.
- Если row содержит многострочный контент, column model должен описывать max lines.
- На mobile таблица может переходить в card/list representation, если horizontal scroll ломает сценарий.

---

## 5. States / Состояния

| State | Где применяется | Правило |
|---|---|---|
| `default` | Table, header, row, cell. | Базовая surface и text. |
| `hover` | Header или row. | Показывает интерактивность sorting или row action. |
| `active` | Header или row. | Краткий feedback при нажатии. |
| `sorted` | Header cell. | Direction озвучивается через `aria-sort`. |
| `selected` | Row. | Selection control и row surface синхронизированы. |
| `expanded` | Row. | Expanded content связан с row trigger. |
| `disabled` | Row, header action или cell action. | Disabled controls имеют disabled semantics. |
| `loading` | Table body или row. | Data заменяется Skeleton/Spinner по контексту. |
| `empty` | Table body. | Показывается Empty State с действием, если уместно. |
| `error` | Table body или toolbar. | Ошибка загрузки не маскируется пустым состоянием. |

### State ownership

- Header владеет sorting states.
- Selection column владеет selected state.
- Row actions владеют action states и menus.
- Empty/loading/error states относятся к data source, а не к отдельной cell.
- Status внутри cell должен использовать Tag, Badge или текстовый status pattern.

---

## 6. Behavior / Поведение

### Sorting

- Кнопка сортировки занимает доступную ширину. Название и стрелка выравниваются вместе по краю или центру колонки с интервалом 4 px. При стандартном размере M стрелка занимает 14 px. Наведение меняет цвет текста и стрелки, фон шапки остаётся единым при наведении и нажатии.
- При наведении на край колонки и во время перетаскивания видна только текущая линия изменения ширины. При переходе клавишей Tab линия показывает фокус. Сама область захвата всегда доступна.
- Sort cycle задается продуктом: обычно `none` -> `ascending` -> `descending`.
- `aria-sort` с направлением ставится на заголовок активной колонки. При сбросе сортировки атрибут удаляется.
- Multi-sort допустим только при явном handoff и visual indication.
- Sort state должен быть controlled, если данные приходят с сервера.
- При изменении ширины колонки заголовок резервирует место для ручки, не меняя заданные отступы ячейки. Если иконка помещается между отступами, но ей и ручке недостаточно места на одной линии, заголовок переходит в две строки, а ширина и диапазон resize остаются управляемыми приложением. Если сама иконка не помещается между отступами, она обрезается границами кнопки сортировки, чтобы не перекрывать соседний столбец; компактное предупреждение по запросу объясняет, что нужно увеличить ширину колонки или изменить размеры в дизайне. Например, иконка 96 px и отступы по 12 px не помещаются в колонке 100 px. Автоматическое изменение управляемой ширины не выполняется.
- Если даже одна графема заголовка не помещается между отступами, предупреждение отдельно указывает на текст. Расчёт учитывает фактическую ширину графем и повторяется при изменении текста или шрифта.

### Row selection

- Selectable table использует checkbox в первой колонке.
- Header checkbox поддерживает `checked`, `unchecked` и `indeterminate`.
- Bulk actions появляются только при наличии выбранных rows.
- Selected state не должен передаваться только цветом.
- Selection across pages требует отдельного product rule.

### Row actions and expansion

- Row actions должны иметь accessible names.
- Actions column не должна мешать horizontal scroll и key data columns.
- При горизонтальном переполнении Table показывает мягкую тень у скрытого края и убирает её после прокрутки к этому краю. Это визуальная подсказка, а не замена фокусируемой области с нативной клавиатурной прокруткой.
- При переполнении фокусируемая область получает описание прокрутки через `aria-describedby`. Необязательный `scrollHint` позволяет локализовать этот текст и должен быть непустым; описание удаляется, когда содержимое помещается. Работа с реальным скринридером требует отдельной проверки.
- Локальный `verify-table-overflow-hint.mjs` проверяет эту подсказку в Chromium: Light/Dark, LTR/RTL, клавиатуру, изменение ширины, переключение таблицы/карточек и эмулированный forced colors. Это не приёмка реальных системных тем Windows или других браузеров.
- `verify-table-overflow-studio.mjs` дополнительно проверяет тот же Table в предпросмотре библиотеки при 800 и 1480 px: подсказку, клавиатурную прокрутку и сохранение выбора в обеих темах. Это второй контекст внутри портала, не подтверждение поведения в независимом приложении.
- Expanded row trigger использует `aria-expanded` и `aria-controls`.
- Expanded content должен быть связан с row и закрываться предсказуемо.
- Если action зависит от permissions, disabled/hidden behavior описывается в handoff.

### Keyboard interaction

| Клавиша | Действие |
|---|---|
| `Tab` / `Shift+Tab` | Переход между интерактивными элементами таблицы. |
| `Enter` | Активирует sortable header, row action или row trigger. |
| `Space` | Переключает checkbox или button-like row control. |
| `Enter` на границе | Подгоняет выбранную колонку под доступную ширину, как двойной щелчок по границе. |
| `Escape` | На границе завершает изменение ширины и возвращает фокус в область таблицы. У кнопки сортировки фокус сохраняется. |

Граница столбца принимает стрелки для изменения ширины и Home/End для перехода к пределам. Изменение ширины с клавиатуры завершает текущий жест перетаскивания. При выходе по Escape фокус возвращается в область таблицы. Последнее применённое значение сохраняется. Чтобы продолжить менять ширину мышью, снова захватите границу.

`columnResizeMode="on-release"` позволяет приложению сохранять ширину один раз за жест. Table показывает изменение сразу, обновляя ширину не чаще кадра. Отпускание указателя передаёт последнюю рассчитанную ширину. Escape и уход фокуса сохраняют показанную ширину. Стрелки, Enter и двойной щелчок применяют изменение сразу. По умолчанию `live` передаёт ширину приложению в процессе перетаскивания.

### Data states

- Loading state должен сохранять размеры table.
- Empty state объясняет, почему данных нет, и предлагает следующее действие, если оно есть.
- Error state показывает retry или путь восстановления.
- Pagination не показывается как активная, если данных нет.
- Filtered empty state должен отличаться от true empty state.

### Server/client ownership

| Feature | Client-owned | Server-owned |
|---|---|---|
| Sorting | Малый локальный dataset, stable client data. | Большие списки, pagination, permissions, remote data. |
| Filtering | Простые локальные фильтры. | Фильтры, влияющие на запрос или доступность данных. |
| Pagination | Локальный split известного массива. | Page/pageSize/total приходят из API. |
| Selection | Текущая страница или локальная выборка. | Selection across pages, bulk operations, permissions. |
| Formatting | UI formatting без изменения значения. | Business formatting, currency, timezone, masking rules. |

---

## 7. Accessibility

Table должен следовать [foundation/accessibility.md](../../foundation/accessibility.md). Нативный `<table>` предпочтителен; ARIA grid используется только при сложной интерактивности, которая действительно требует grid navigation.

| Элемент | Семантика | Правило |
|---|---|---|
| Table | Native `<table>` или documented grid. | Не использовать `div`-table без semantics. |
| Header cell | `<th scope="col">`. | Каждая колонка имеет понятный header. |
| Sortable header | Button внутри header или доступный control. | `aria-sort` отражает состояние. |
| Row selection | Checkbox. | Label связывает checkbox со строкой. |
| Expanded row | `aria-expanded`, `aria-controls`. | Trigger и expanded content связаны. |
| Empty/loading/error | Text status. | Screen reader получает понятный результат. |
| Numeric cells | Читаемый формат. | Выравнивание визуальное, смысл текстовый. |

### Accessibility checklist

- [ ] Все колонки имеют понятные headers.
- [ ] Sort state озвучивается через `aria-sort`.
- [ ] Selection доступен с клавиатуры и screen reader.
- [ ] Numeric values имеют понятный формат и alignment.
- [ ] Empty/loading/error states представлены текстом.
- [ ] Row actions имеют accessible names.
- [ ] Horizontal scroll не скрывает key actions без альтернативы.
- [ ] Mobile representation сохраняет связь label/value.

---

## 8. Design Tokens

Перед изменением этого раздела нужно сверять реальные component tokens в `tokens.json`. Для Table доступны component tokens в namespace `table`.

### Header и row

Обычная строка лежит на `surface/panel`. Шапка и заголовки групп получают общий фон через `table/header/surface/default`. Для чередования строк и раскрытых деталей предусмотрены отдельные назначения. Все три используют `surface/subtle`, поэтому в Dark выделенные области светлее обычной строки, а в Light чуть темнее.

Цвет горизонтальных линий задаётся один раз в Table → Строка → Граница. Выбор строки меняет её фон и состояние чекбокса. При переходе с клавиатуры добавляется отдельный контур фокуса. С версии 0.2.11 прежние ключи `table/header/border/bottom` и `table/row/border/selected` в сохранённых темах не влияют на цвет линий.

При наведении на доступную невыбранную строку временно применяется `table/row/surface/hover`. У выбранной строки сохраняется `table/row/surface/selected`. Выбор, фокус и закрепление шапки при прокрутке не меняют [уровень поверхности](../../foundation/elevation.md).

| Component token | Роль | Semantic mapping |
|---|---|---|
| `table/header/surface/default` | Фон шапки и заголовков групп строк. | `surface/subtle` |
| `table/header/surface/hover` | Фон кнопки предупреждения об обрезке заголовка при наведении. | `action/quiet/fill/hover` |
| `table/header/surface/active` | Фон кнопки предупреждения об обрезке заголовка при нажатии. | `action/quiet/fill/pressed` |
| `table/header/foreground/default` | Header text. | `content/secondary` |
| `table/header/foreground/hover` | Header text on hover. | `content/primary` |
| `table/header/foreground/sorted` | Sorted header text. | `content/primary` |
| `table/header/foreground/disabled` | Disabled header text. | `disabled/content` |
| `table/header/icon/disabled` | Disabled header icon. | `disabled/content` |
| `table/row/border/default` | Общий разделитель под шапкой и между строками во всех состояниях, включая выбор. | `border/divider` |
| `table/row/border/focus` | Контур строки при видимом фокусе вложенного элемента. | `focus/ring` |
| `table/row/surface/default` | Row surface. | `surface/panel` |
| `table/row/surface/hover` | Row hover surface. | `action/quiet/fill/hover` |
| `table/row/surface/active` | Row active surface. | `action/quiet/fill/pressed` |
| `table/row/surface/selected` | Selected row surface. | `selection/tinted/fill/rest` |
| `table/row/surface/striped` | Фон чередующихся строк. | `surface/subtle` |
| `table/row/surface/disabled` | Disabled row surface. | `disabled/fill` |
| `table/row/surface/expanded` | Фон раскрытых деталей. | `surface/subtle` |

### Cell, sort и selection

| Component token | Роль | Semantic mapping |
|---|---|---|
| `table/cell/foreground/default` | Main cell text. | `content/primary` |
| `table/cell/foreground/disabled` | Disabled cell text. | `content/secondary` |
| `table/cell/foreground/numeric` | Numeric cell text. | `content/primary` |
| `table/cell/icon/default` | Cell icon. | `content/icon` |
| `table/cell/icon/active` | Active cell icon. | `content/primary` |
| `table/cell/icon/disabled` | Disabled cell icon. | `content/secondary` |
| `table/cell/link/default` | Cell link. | `link/rest` |
| `table/cell/link/hover` | Cell link hover. | `link/hover` |
| `table/cell/link/visited` | Cell link visited. | `link/visited` |
| `table/sort/icon/default` | Sort icon default. | `content/icon` |
| `table/sort/icon/hover` | Sort icon hover. | `content/icon` |
| `table/sort/icon/active` | Sort icon active. | `content/primary` |
| `table/sort/icon/sorted` | Sort icon sorted. | `content/primary` |
| `table/selection/control/surface/default` | Checkbox surface. | `color/transparent` |
| `table/selection/control/surface/hover` | Checkbox hover surface. | `action/quiet/fill/hover` |
| `table/selection/control/surface/checked` | Checkbox checked surface. | `selection/solid/fill` |
| `table/selection/control/border/default` | Checkbox border. | `border/control/rest` |
| `table/selection/control/border/hover` | Checkbox border hover. | `border/control/hover` |
| `table/selection/control/border/checked` | Checkbox checked border. | `selection/indicator` |
| `table/selection/control/icon/checked` | Checkbox checked icon. | `selection/solid/content` |

### Status и data states

| Component token | Роль | Semantic mapping |
|---|---|---|
| `table/surface/default` | Table surface. | `surface/panel` |
| `table/surface/loading` | Loading table surface. | `surface/panel` |
| `table/surface/empty` | Empty table surface. | `surface/panel` |
| `table/border/default` | Table border. | `border/outline` |
| `table/divider/default` | Default divider. | `border/divider` |
| `table/empty/foreground/title` | Empty title. | `content/primary` |
| `table/loading/surface` | Loading surface. | `surface/panel` |
| `table/loading/foreground` | Loading text. | `content/secondary` |
| `table/loading/spinner` | Loading spinner. | `selection/indicator` |
| `table/focus/ring` | Focus ring. | `focus/ring` |

### Геометрия и типографика

- В Lab выберите плотность таблицы. Настройки `headerCell` относятся к заголовкам, `bodyCell` — к обычным ячейкам. После изменения кегля проверьте высоту строки с текстом, значком сортировки и вложенным контролом.
- Базовые горизонтальные отступы задают `spacing/inset/compact`, `spacing/inset/regular` и `spacing/inset/comfortable`. Для узких колонок отдельно проверьте обрезку и доступность полного текста.
- Не придумывайте новые Table token paths без обновления `tokens.json` и Figma bindings.

---

## 9. Code mapping

| Spec concept | Code prop / attribute | Notes |
|---|---|---|
| Columns | `columns` | Описывает key, header, type, width, align, sort и render. |
| Rows | `data` | Массив записей со стабильным `rowKey`. |
| Row key | `rowKey` | Обязателен для selection, expansion и updates. |
| Density | `density` | Values: `compact`, `medium`, `comfortable`. |
| Sorting | `sort`, `onSortChange` | Controlled state для client/server sorting. |
| Filtering | `filters`, `onFiltersChange` | Обычно живет в toolbar. |
| Selection | `selectedRowKeys`, `onSelectionChange` | Controlled state для выбора rows. |
| Pagination | `pagination` | Page, pageSize, total, callbacks. |
| Loading | `loading` | Показывает loading state без потери layout. |
| Empty | `emptyState` | Настраиваемый empty content. |
| Error | `errorState`, `onRetry` | Ошибка загрузки или обновления. |
| Row actions | `rowActions` | Действия строки через menu/buttons. |
| Expandable | `expandedRowKeys`, `onExpandedChange` | Для expandable rows. |
| Responsive | `mobileMode` | Values: `scroll`, `cards`, `list`, `hiddenColumns`. |

### Contract rules

- Каждая column имеет `key`, `header` и `type`.
- Каждая row имеет стабильный `rowKey`.
- `columns[].type` должен задавать formatting, alignment и accessibility expectations.
- Sorting, filtering, selection и pagination должны быть controlled, если данные приходят с сервера.
- `rowActions` требуют permission/disabled rules.
- Raw colors и invented token props запрещены.

### Column model example

| Field | Example | Rule |
|---|---|---|
| `key` | `createdAt` | Stable id, не локализуется. |
| `header` | `Создано` | Видимый текст может локализоваться. |
| `type` | `date` | Определяет formatting и alignment. |
| `sortKey` | `created_at` | Нужен, если API использует другой ключ. |
| `width` | `160` или `minmax` rule | Не задавайте произвольную ширину без responsive rule. |
| `render` | `DateCell` | Custom render требует accessibility review. |

---

## 10. Handoff notes

Handoff для Table должен фиксировать:

- column model: key, header, type, width, alignment, sortability;
- row key и источник данных;
- density и responsive behavior;
- selection mode, select-all behavior и bulk actions;
- sorting, filtering, pagination и loading states;
- empty/error state copy и actions;
- row actions, permissions и disabled behavior;
- expandable rows и focus behavior;
- keyboard behavior;
- mobile representation;
- token mapping и token gaps.

---

## 11. Acceptance criteria

- [ ] Каждая колонка имеет key, header, type и formatting rule.
- [ ] Каждая row имеет стабильный `rowKey`.
- [ ] Sorting state синхронизирован с `aria-sort`.
- [ ] Row selection работает через checkbox и доступен с клавиатуры.
- [ ] Empty/loading/error states описаны и не ломают layout.
- [ ] Numeric cells имеют согласованное alignment и formatting.
- [ ] Row actions имеют accessible names и permission rules.
- [ ] Mobile behavior описан для широких таблиц.
- [ ] Используются реальные Table component tokens из `tokens.json`.
- [ ] Handoff описывает server/client ownership для sorting, filtering и pagination.

### Handoff table

| Design artifact | Code artifact | AI can help with | Human must validate |
|---|---|---|---|
| Column headers | `columns[].header` | Предложить названия и порядок. | Смысл, локализацию и business priority. |
| Data types | `columns[].type` | Выявить numeric/date/status/link columns. | Formatting, timezone, currency и masking. |
| Row actions | `rowActions` | Составить draft action list. | Permissions, disabled behavior и side effects. |
| Selection model | `selectedRowKeys` | Описать select all/indeterminate. | Selection across pages и bulk operation rules. |
| Data states | `loading`, `emptyState`, `errorState` | Подготовить copy и recovery actions. | Реальные API states и retry behavior. |
| Responsive mode | `mobileMode` | Предложить scroll/cards/hiddenColumns. | Потерю смысла при скрытии колонок. |

---

## 12. AI usage rules

AI может:

- предложить column model по структуре данных;
- проверить, нужен ли Table, Card/List, Description List, Property List или Chart;
- подготовить sorting, selection, pagination и data state rules;
- сформировать handoff notes и acceptance criteria;
- найти missing rowKey, missing column type, missing empty/loading/error state и accessibility gaps.

AI не должен:

- создавать columns без data type, formatting и sorting rules;
- скрывать отсутствие empty/loading/error states;
- добавлять новые token paths без `Token gap`;
- заменять доступную row selection цветом;
- использовать Table для данных, которые лучше представить Cards, Description List или Property List;
- придумывать row actions без permission, disabled и accessibility rules.

Если таблица требует virtualization, inline editing, complex grid navigation, permission-based actions или sensitive data masking, AI должен пометить сценарий как `Needs system review`.

---

## 13. Examples / Примеры

### Корректно

| Сценарий | Почему корректно |
|---|---|
| Список пользователей с ролью, статусом, датой и actions. | Есть несколько атрибутов и сравнение по колонкам. |
| Таблица транзакций с numeric alignment и сортировкой по дате. | Данные структурированы и требуют сканирования. |
| Selectable table для bulk actions. | Выбор rows является частью workflow. |

### Требует review

| Сценарий | Что проверить |
|---|---|
| Таблица на mobile с 8 колонками. | Нужна card/list representation или hidden columns strategy. |
| Inline editing в каждой ячейке. | Возможно нужен специализированный grid pattern. |
| Таблица без строк после фильтра. | Нужен filtered empty state и clear filters action. |
| Sensitive data в columns. | Нужны masking, permissions и audit rules. |

---

## 14. Anti-patterns

- Использовать Table для 1-2 атрибутов.
- Скрывать empty state и показывать пустую сетку.
- Делать selection только цветом строки.
- Размещать важные actions только за horizontal scroll.
- Использовать произвольные colors вместо documented Table component tokens.
- Добавлять columns без правил formatting, sorting и responsive behavior.
- Показывать loading как layout shift.


## 15. Исполняемый React-контракт — 25.10.2026 (experimental)

`Table` экспортируется из установленного `@seda-ai/ui`. Источник: `packages/seda-ui/src/components/Table/`. Native `<table>`, header `scope=col`, первая data cell `scope=row`; это не ARIA grid. Существующая спецификация выше шире текущего runtime. Использовать можно только API ниже и типы из пакета.

| API | Исполняемое правило |
| --- | --- |
| `label`, `columns`, `data`, `rowKey` | Обязательны. Row key — уникальная непустая строка. `columns` не пуст; key/header/type/render обязательны. |
| `columns[].render(row, context)` | Приложение форматирует значение, единицы, валюту, timezone и link semantics. `context.disabled/loading` передаются вложенным действиям. |
| `columns[].align/width/sortable` | start/center/end; numeric по умолчанию end. Width — preferred native column width. Actions column последняя и не сортируется. |
| `sort`, `onSortChange` | Controlled: null → ascending → descending → null. Table сообщает запрос, но не переставляет data. Клиент или сервер принадлежит приложению. |
| `selectedRowKeys`, `onSelectionChange`, `rowLabel` | Все три нужны при selection. Header меняет только доступные rows текущего data; off-page и disabled keys сохраняются. Row click сам ничего не выбирает. |
| `isRowDisabled` | Запрещает selection/expansion. Для custom cell/rowActions приложение передаёт context.disabled собственным controls. |
| `expandedRowKeys`, `onExpandedChange`, `renderExpanded`, `rowLabel` | Controlled disclosure, native button с aria-expanded/controls. Expanded content не меняет selection. |
| `density` | compact/medium/comfortable; foundation floors32/40/48 и gutters0/4/8. Реальная row растёт до inherited control height + gutters или до содержимого. |
| `striped`, `bordered`, `fixedHeader` | `striped` чередует фон строк, `bordered` добавляет внутренние разделители колонок, `fixedHeader` закрепляет шапку внутри области прокрутки. |
| `maxHeight`, `minWidth` | Одобренные layout constraints внутреннего viewport/table. Широкие данные доступны через native горизонтальную прокрутку, не прячутся. |
| `loading`, `loadingLabel` | Сохраняет rows при refresh, если приложение оставляет их в data (внутреннего кэша записей нет); aria-busy у table и видимый status. Собственные sort/selection/expansion не изменяют state. Cold loading показывает отдельный status. |
| `emptyState`, `errorState`, `onRetry`, `retryLabel` | Empty и error различаются. Retry реальный callback владельца данных. После loaded сохраняются измеренный minimum body height и column widths (feedback может вырасти по содержимому); первое cold state использует foundation fallback. |
| `toolbar`, `footer`, `rowActions` | Композиционные slots. Search/filter/permissions/request ownership остаются у приложения. |
| `pagination` | Controlled page/pageSize/total/onPageChange. Table не запрашивает данные и не меняет страницу скрыто. При пустой странице после первой доступно явное действие «Назад»; «Далее» недоступно. На первой пустой странице, при error или loading обе кнопки недоступны. |

SedaProvider задаёт controlSize и абсолютный textScale. Typography fallback использует `--seda-type-body-default-*` из общего compiler, минимум12px. В существующем Lab принимаются рассчитанные `--seda-control-*`; X расширяет padding cell, Y увеличивает inherited control/row minimum. Вложенные Checkbox/Button/Tag остаются настоящими компонентами SEDA. Geometry остаётся experimental: отдельного Table executable instance contract в registry пока нет, специальные geometry tokens по-прежнему отсутствуют; fallback не выдан за новые tokens.

Tab/Shift+Tab работают нативно; Enter/Space активируют button/checkbox; sort выражен aria-sort. Loading не убирает сортировку из focus order. Pagination использует aria-disabled с guarded callbacks: фокус остаётся на кнопке при достижении границы страницы; Enter/Space не меняют страницу, если действие недоступно. Selection не передаётся только цветом. Table не реализует cell arrow navigation, virtualization, inline editing, column pin/reorder, multi-sort или auto cards/list mobile mode. Их нельзя включить выдуманными props. Поддерживается только native scroll. Callback владельца обязан защищать remote request ownership/late results; Table не выполняет запросы.

### Управляемая ширина колонок

В Lab выберите **Table → Header → Граница изменения ширины**. Для каждой плотности можно настроить область захвата (12–48 px, исходно 12 px) и толщину видимой линии (1–8 px, исходно 1 px). Плотность выбирается в инспекторе. Обе настройки поддерживают числовое значение, совместимый токен Foundation и возврат к наследованию. Они применяются к таблицам с включённым изменением ширины столбцов.

В **Design defaults** настройки состояния доступны для ячеек строк и заголовков, иконки сортировки и сообщений таблицы. Плотность задаёт область изменения. Для обычных ячеек можно менять типографику, отступы, минимальную высоту и толщину нижней границы. Размер иконки сортировки задаётся отдельно. Видимую типографику можно связать с токеном Foundation. Настройки выбранной или отключённой строки применяются только к ячейкам данных. Высота строки растёт, когда содержимому нужно больше места.

Фокус и перетаскивание не добавляют под таблицей панель и не сдвигают содержимое под ней. Разделитель сообщает ширину через `aria-valuetext`. Если заданный минимум таблицы растягивает колонку, доступны заданная и фактическая ширина.

Для шрифта и отступов заголовков выберите **Table → Header → Настроить ячейки**. Для строк данных выберите Row или Cell. Изменения видны в образце. Кнопка Save defaults сохраняет правило для выбранной плотности. Цвет стрелки сортировки задают роли `table/sort/icon/*`; цвет текста отсортированного заголовка задаёт `table/header/foreground/sorted`.

Для изменения ширины задайте всем колонкам числовой `width` в CSS-пикселях, регулируемым — `resize: {minWidth, maxWidth}`. Передайте `onColumnWidthChange(key, width, widths)`. Первый аргумент указывает выбранную колонку, второй — её новую ширину, третий — рассчитанные ширины всех колонок данных по ключам. Для сохранения раскладки обновите `columns` за один раз. Изменение ширины контейнера само по себе не вызывает обработчик.

Перетаскивайте разделитель в конце заголовка мышью или касанием. В фокусе стрелки меняют ширину на 10 px, с Shift — на 40 px. Home и End выбирают нижний и верхний пределы. В RTL направление стрелок и перетаскивания отражается. Для локализации используйте `resize.label` и `resize.fitDescription`.

Выберите способ распределения места через `columnSizing`. Отдельный параметр `columnResizeMode` определяет момент передачи ширин приложению. В режиме `live` обработчик вызывается во время перетаскивания, в `on-release` — при отпускании указателя. С клавиатуры оба варианта применяют изменения сразу.

**Вписать в область** (`columnSizing="fit"`, по умолчанию). Таблица заполняет контейнер. При изменении ширины панели Table делит место между регулируемыми колонками пропорционально исходным `width`. Колонки без `resize` сохраняют ширину. Для выбора строк и раскрытия резервируется по 40 px, для `rowActions` — 96 px. Рамка и полоса прокрутки не входят в доступное место.

При изменении одной колонки Table распределяет разницу пропорционально между регулируемыми колонками справа, затем слева, если первые достигли ограничений. Для RTL порядок зеркальный. Двойной щелчок или Enter расширяет выбранную колонку до предела, оставляя соседям их минимальную ширину. Сортировка сохраняется.

**Независимые колонки** (`columnSizing="independent"`). Подходит для большого числа колонок. Table использует переданные ширины в пикселях. Например, увеличение колонки на 40 px добавляет 40 px к общей ширине данных. Ширина соседних колонок сохраняется. Если таблица шире контейнера, появляется внутренняя горизонтальная прокрутка. При уменьшении ширины данных рамка может стать уже контейнера. Двойной щелчок или Enter подгоняет колонку под оставшееся место в пределах её `minWidth` и `maxWidth`. Общий `minWidth` задаёт минимум прокручиваемой области без растягивания колонок.

В обоих режимах Table использует фиксированную раскладку при изменении ширины. Если сумма минимумов или заданный `minWidth` таблицы превышает ширину панели, прокрутка остаётся внутри рамки. При масштабировании браузера дробный остаток ширины получает последняя регулируемая колонка в режиме `fit`. Это исключает лишнюю полосу прокрутки из-за округления. При достижении всех максимумов в этом режиме свободное место остаётся внутри контура.

#### Выбор режима в Lab

Для пяти и более колонок данных Lab использует независимые ширины. Служебный столбец выбора строк в этот подсчёт не входит. Сама библиотека сохраняет общий режим `fit` по умолчанию.

| Раздел | Поведение |
| --- | --- |
| Проекты | Пять колонок и выбор строк. При первом открытии около половины свободного места получает название проекта, остальное делят статус, команда и дата. Режим можно изменить через «Настройки таблицы» → «Ширина колонок». В браузере сохраняются режим и ширины. Сохранённый выбор имеет приоритет. Сброс возвращает независимые колонки. |
| Палитра, Семантика | Пять колонок. Путь токена и OKLCH получают свободное место. Ширины меняются независимо и сохраняются при поиске и выборе другого семейства в открытом разделе. |
| Сообщения чата | Для таблиц с пятью и более колонками включается независимое изменение ширины. Короткие таблицы занимают доступное место. |
| Команда, контроль размеров, счёт в виджетах, числовые и типографические токены, панель владельца, состав и история выпуска, подключения | Две или три колонки. Ширина распределяется автоматически по содержимому без ручных разделителей. |
| Пример Table в редакторе компонентов | Начинает с `fit`. Переключатель над примером позволяет сравнить оба режима. В старых пресетах примера без указанного режима используется `fit`. |

Sort icon использует `table/sort/icon/default` или `table/sort/icon/sorted` без pointer interaction; hover и временный active используют существующие одноимённые роли. Native `:disabled` и `aria-disabled=true` имеют приоритет и используют `table/header/icon/disabled`, в том числе при loading/error и наследуемом disabled fieldset. Focus ring, `aria-sort` и guard callbacks сохраняются. Проверка Light/Dark и сохранения остальных состояний описана в [D59](../../docs/library/STATE-COLOR-BINDINGS-REVIEW.md).

Labels pagination/retry/selection сейчас русские по умолчанию; видимые заголовки и state slots задаёт приложение. Полная i18n/RTL и target AT/OS acceptance открыты. Figma MCP 25.10 отклонил свежий context по node7318:412 из-за лимита Starter plan: текущая реализация проверяется по repository spec/tokens, но не объявляется fresh Figma pixel match.

Acceptance для этого runtime: installed-tarball React18/19, SSR/Strict hydration, keyboard sort/selection/disclosure, cross-page/disabled selection, two independent instances, refresh/error/empty geometry, retry, density/theme/textScale, narrow native scroll, contrast и browser review. Итоговые результаты сохраняются отдельно от спецификации; наличие пункта здесь не является заявлением о прошедшей проверке.

При исчезновении сфокусированной строки Table возвращает принадлежащий ей фокус в именованную scroll region; внешние поля и переключения страниц не перехватываются. Reorder по стабильным keys сохраняет фокус. Escape на disclosure trigger закрывает раскрытую строку. Error/empty сбрасывают внутренний scroll наверх и показывают feedback в видимой части viewport, сохраняя последний body budget и измеренные ширины header cells. Наблюдение геометрии включает header cells и refresh с сохранёнными данными. Cold loading объявляется отдельным status вне aria-busy table.

## D105 — высота empty/error/loading state

Содержимое fallback state находится в собственной `.seda-table__state-content` внутри native `td`. Обёртка закрепляется по logical inline-start и ограничена фактическим `clientWidth` scroll region за вычетом padding и border cell; ResizeObserver обновляет размер при изменении viewport, scrollbar gutter и owner padding. Сообщение и Reset/Retry остаются целиком внутри видимой области при обоих краях горизонтальной прокрутки, в том числе RTL. Длинный текст и подпись действия переносятся, не меняя ширины колонок; вокруг действия остаётся место для focus ring. Ограничение области композиции не заменяет независимые Button recipes. Host не должен исправлять это приватным CSS или сжимать colgroup. Эта политика размещения действует для обеих политик высоты и не меняет stored row/column reservation.

`stateHeight?: 'preserve' | 'content'` выбирает высоту fallback body. По умолчанию `preserve`: Table сохраняет последнюю измеренную высоту populated body; до появления строк действует прежний native floor. Существующие вызовы и гарантия сохранения высоты остаются совместимыми.

`content` явно выбирается приложением для таблиц в document flow или ограниченном viewport, где пустое состояние должно занимать только высоту своего содержимого и padding. Это не фиксированная высота и не ограничение текста: длинные сообщения/кнопка Retry увеличивают body естественно. Начальные empty/error/loading-without-rows также используют natural content height. В refresh с retained data отображаемые строки и их размеры сохраняются при обеих политиках.

Почему нужен отдельный prop: D104 в настоящем Team Memory при XL150 сохраняет около 3588 px body после фильтрации 12 строк в empty. `maxHeight` ограничивает scroll viewport, но не снимает inline height собственного state cell. Host CSS не имеет публичного способа изменить эту гарантию; обращение к приватному td через `!important` переносило бы контракт компонента в приложение. Поэтому height policy принадлежит Table API, а приложение выбирает её по своей композиции.

Ширины колонок по-прежнему сохраняются независимо от stateHeight; при новом неизвестном column key прежняя защита от stale width cache остаётся активной. Переключение content ↔ preserve уже в state использует последнюю populated reservation и не очищает данные/selection/sort/pagination. При отсутствии ready history preserve возвращает native floor. Padding/typography owner defaults остаются независимыми и определяют естественный размер содержимого.

Состояние не меняет владельца данных: поздние responses и request sequencing контролирует host; Table сохраняет native header semantics, доступные status/alert/loading объявления, focus fallback и собственные scroll boundaries. Переход в fallback state сбрасывает только его native вертикальную прокрутку согласно прежнему поведению.
