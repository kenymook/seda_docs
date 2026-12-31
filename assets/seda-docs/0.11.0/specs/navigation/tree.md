# Tree

> Category · Navigation · Version 0.1 · Status needs-review · Owner Kenymook
> Last reviewed 2026-10-23 · Figma: Needs design review

## Назначение и принципы

Иерархия слоёв, документов или объектов рабочего приложения. Выбор, раскрытие и keyboard focus независимы. Нельзя заменять деревом обычный плоский список, Tabs или menu команд. Компонент не реализует canvas, inspector или document model: их связи принадлежат приложению.

## Анатомия

Root с role=tree и accessible label; вложенные treeitem и group; строка с disclosure, optional icon и текстовой label. Branch имеет aria-expanded; leaf его не имеет. Disabled узел делает недоступным поддерево. У каждого узла явные aria-level, aria-posinset, aria-setsize. Selected задаётся отдельно от focus; aria-checked не используется.

## API и варианты

Публичные Tree/TreeProps/TreeNode экспортируются из @seda-ai/ui. Новая API нужна для иерархии, которую Tabs/Menu не представляют. Визуальных variants нет.

| Prop | Default | Смысл |
|---|---|---|
| label / items | required | Accessible имя и immutable readonly TreeNode[] |
| size | inherited, m outside provider | s/m/l/xl |
| selectionMode | single | single/multiple; фокус сам по себе не выбирает |
| selectedIds / defaultSelectedIds | [] | Controlled или initial selection |
| expandedIds / defaultExpandedIds | [] | Controlled или initial раскрытие |
| onSelectionChange / onExpandedChange | optional for uncontrolled | Canonical preorder ids; controlled требует соответствующий handler |
| onActivate | optional | Enter или двойной щелчок по конечному узлу |
| onRename | optional | `(id, label) => void или boolean`. Включает редактирование имени. Приложение обновляет `items` по стабильному `id` и может вернуть `false`, если имя недопустимо. |
| onMove | optional | Включает перемещение; получает координаты и immutable предложенные items. Приложение решает, менять ли данные |
| canMove | optional | Дополнительная проверка допустимости места назначения со стороны приложения |
| disabled | false | Все действия запрещены; root остаётся доступен для чтения |
| emptyText | Нет элементов | Текст пустого дерева |

TreeNode: уникальный непустой id, непустая string label, optional decorative ReactNode icon, boolean disabled, children массив. Глубина максимум 128; дубликаты/cycles/неправильная форма отклоняются. Controlled и default одного состояния несовместимы. Single принимает максимум один authored selected id. Устаревшие id, disabled selection и раскрытие leaf отфильтровываются без callback loop. Selection может оставаться на скрытом потомке. При смене multiple→single сохраняется первый выбранный в preorder; остальные не восстанавливаются автоматически.

## Размеры и tokens

Если подпись содержит служебный статус, например «Heading · hidden», передайте исходное имя в `TreeNode.renameLabel`. Редактор откроет «Heading», а приложение сохранит только введённое имя. В образце Tree в Lab свойство «Переименование в строке» включает F2 и двойной щелчок. Сохранение пресета запоминает это свойство вместе с именами узлов. Пока имя редактируется, поле занимает ширину строки. После подтверждения или отмены дерево восстанавливает отступ вложенности и иконки.

Цвета — реальные components/Mode 1/tree: row/surface/{default,hover,selected,disabled}, foreground/{default,selected,disabled}, icon/{default,selected,disabled}, focus/ring. Они ссылаются на существующие semantic/foundation роли; новых semantic цветов нет. Light/Dark разрешаются общим token resolver с provenance.

Высота строки, кегль, радиус, отступы и размер иконки зависят от общего профиля S–XL. Базовый шаг вложенности равен сумме ширины иконки и промежутка. В Lab его можно изменить в части `indent`. Для клавиатурного фокуса применяются `tree/focus/ring` и `stroke/focus`. В компактном режиме отдельно проверьте область нажатия на сенсорном экране.

### Карта цветовых назначений

Сначала проверьте выделение строки, затем отдельно фокус клавиатуры и недоступные состояния.

| Токены компонента | Исходное значение |
|---|---|
| `tree/row/surface/default`, `tree/row/surface/disabled` | `color/transparent` |
| `tree/row/surface/hover` | `action/quiet/fill/hover` |
| `tree/row/surface/selected` | `selection/tinted/fill/rest` |
| `tree/foreground/default`, `tree/foreground/selected`, `tree/icon/selected` | `content/primary` |
| `tree/foreground/disabled`, `tree/icon/disabled` | `disabled/content` |
| `tree/icon/default` | `content/icon` |
| `tree/focus/ring` | `focus/ring` |

## Состояния и поведение

Default/hover/focus/selected/expanded/disabled/empty. Один Tab stop; disabled узлы пропускаются. Up/Down/Home/End перемещают focus по видимым enabled узлам без wrap. Right раскрывает ветку, затем переходит к первому ребёнку; Left сворачивает или идёт к родителю; направления зеркальны в RTL. Space выбирает; multiple Space переключает выбор. Enter выбирает и вызывает onActivate без keyboard repeat. Двойной щелчок по ветке раскрывает её, по конечному узлу активирует его. При подключённом `onRename` двойной щелчок прямо по названию открывает редактирование. Pointer disclosure меняет только раскрытие.

В редактируемом дереве F2 открывает имя сфокусированного слоя и выделяет весь текст. Enter или уход из поля передают приложению новое имя с обрезанными пробелами по краям. Escape отменяет ввод. Подтверждение пустого или отклонённого имени оставляет поле открытым; уход из такого поля возвращает сохранённую подпись. После Enter и Escape фокус возвращается к строке. Выбор, раскрытие и порядок узлов сохраняются. В редакторе «Слои макета» переименование меняет имя в дереве и инспекторе. Текст на холсте редактируется отдельно. Кнопка «Сохранить макет» сохраняет оба значения и порядок дочерних слоёв. В локальном примере Framer раздел Layers использует тот же Tree для имён слоёв на трёх адаптивных холстах.

Multiple: plain click заменяет selection, Ctrl/Meta click переключает, Shift click и Shift navigation выбирают range от anchor, Ctrl/Meta+Shift добавляют range. Ctrl/Meta+A выбирает видимые enabled узлы, сохраняя скрытый выбор. `*` раскрывает соседние enabled ветки. Typeahead имеет окно 500 ms, Unicode/diacritic normalization и cycling повторённой буквы; composition/modifier input не перехватывается.

Удаление, disabled и сворачивание восстанавливают наш focus на доступном предке/первом узле. Изменения темы, данных или selection не забирают focus у inspector. Root key capture preventDefault позволяет host запретить действие. Поля или кнопки внутрь label/icon не помещать: отдельные команды требуют отдельного спроектированного взаимодействия.

Tree останавливает всплытие только обработанных им клавиш навигации, выбора и typeahead. Остальные события, включая Escape, F2 и Ctrl/Meta+Z, доходят до приложения: оно может использовать их для закрытия панели, переименования или отмены изменений. Собственный capture-обработчик приложения по-прежнему может отменить действие Tree через `preventDefault`.

При `onMove` дополнительно доступны перетаскивание строки до, после или внутрь целевого элемента и Ctrl+Shift+стрелки: вверх/вниз перемещают среди соседей, вправо вкладывает в предыдущий соседний элемент, влево выносит после родителя; горизонтальные направления зеркальны в RTL. Панель после дерева позволяет выбрать текущий элемент, затем цель и нажать «Перед», «Внутрь» или «После» — этот путь доступен мышью и касанием без перетаскивания. Enter или Space в режиме выбора цели выбирает сфокусированный элемент; Escape отменяет операцию. Подсказка и status сообщают о *запрошенном*, а не подтверждённом перемещении: только владелец обновляет `items`. При перемещении внутрь узел добавляется в конец его детей; раскрытием назначения управляет владелец. Запрещены перемещения disabled-узлов и в их поддеревья, в себя, в потомков, за предел 128 уровней и действия, не меняющие порядок; `canMove` может запретить дополнительные места. Выбор, раскрытие и focus по id остаются независимыми.

При начале, подтверждении и отмене операции кнопками focus возвращается к исходному доступному узлу, чтобы не остаться на удалённой кнопке. Если владелец переносит узел в закрытую ветку, обычное восстановление focus переводит его на доступного предка; пользовательский обработчик может явно перенести focus за пределы дерева. Скрытый или недоступный узел не предлагается как текущий источник.

## Исполняемый контракт и handoff

D29: packages/seda-contracts/contracts/Tree.json подключён к общему registry/compiler. Проверяет authored items, ownership и states; выдаёт geometry, required token leaves и web bindings. Статус browser checks остаётся not-checked до фактического browser proof; compile сам не доказывает keyboard/AT.

Acceptance: installed tarball, React 18/19, SSR/Strict hydration; DOM parity с compiler; disclosure/selection независимы; disabled skip/range/RTL/typeahead/control rejection; focus repair; Light/Dark×4 sizes; editor selection→inspector→preview, undo/redo и explicit save/reload. Полные девять reference screens остаются отдельной приёмкой.

Пример: `<Tree label="Слои" items={[{id:"frame",label:"Frame",children:[{id:"title",label:"Заголовок"}]}]} defaultExpandedIds={["frame"]}/>`.

Не поддержаны: virtualization/lazy loading/checkbox tree/context menu, внешние источники drag и перенос сразу нескольких узлов. Их нельзя имитировать произвольными props. Для длинных деревьев нужны отдельные scale fixtures и performance evidence. [APG Tree View](https://www.w3.org/WAI/ARIA/apg/patterns/treeview/) задаёт ориентир семантики и клавиатуры, но ссылка не доказывает соответствие реализации.

AI может применять только этот документированный API, состояния и реальные tokens. Missing states/token mappings и accessibility gaps должны быть помечены Needs system review. Нельзя выдавать текущий experimental API за утверждённый Figma component или production-ready библиотеку. Человеческий design/accessibility review остаётся необходимым для приёмки.


## Проверка поверхности 2026-10-25

Root Tree — scope для размера/темы, он не рисует собственную surface. `tree/row/surface/default` уже ссылается на `color/transparent`; внутренний SedaProvider раньше добавлял непрозрачную base-подложку вопреки этому поведению. Исправление принадлежит общему Tree, не локальному override приложения. Hover/selected/disabled и foreground продолжают использовать исходные component tokens. На root нет новых props/variants/tokens. Проверяется вложение на neutral host в Light/Dark × 4 sizes × 2 widths, помимо прежних keyboard/selection/compiler checks. Полная Figma/AT приёмка Tree по-прежнему открыта.
