# Компоненты

В [SEDA Lab](https://sedalab.kenymook.ru/assets/seda-lab/tokens.html?area=components) откройте «Компоненты» и выберите нужную часть, например Select → Surface. В таблицах ниже название ведёт к спецификации. Столбец «Части» помогает найти настройки в Design defaults. Указаны примеры, доступность отдельных свойств зависит от варианта.

## Как читать таблицы

- В столбце **«Цвет»** указано количество назначений в общей теме. В 52 ветках находятся 1 167 цветовых токенов с привязками в Light и Dark. Для 10 компонентов, которые наследуют цвета или используют вложенные элементы, указан источник настройки.
- В столбце **«Размер»** S–XL обозначают ключи `s`, `m`, `l`, `xl`. Для однострочных кнопок и полей это 24, 32, 40 и 48 px при корневом шрифте 16 px. Размер окна, аватара или блока текста имеет собственный смысл. Профиль в Lab не всегда соответствует отдельному свойству `size` у React-компонента.
- В столбце **«Части»** перечислены имена из Design defaults. У Button параметр `gap` находится в `root`, у Accordion — в `trigger`. Чтобы изменить текст раскрывающей кнопки, выберите `title`. Для фона этой кнопки откройте в дереве «Кнопка открытия» → «Поверхность».

Цветовые пути в спецификациях отсчитываются от коллекции `components`, режима `Mode 1`. Последний столбец таблицы назначений указывает ссылку из исходной темы. Пример, как переопределить фон ошибки или связать отступ с токеном, есть в [руководстве по токенам](tokens.md).

## Как проверить часть в Lab

В дереве раскройте компонент и выберите часть. Пример кратко подсветит область изменения. Если часть видна только в специальном состоянии, Lab может временно показать его на холсте. Сохранённые свойства примера при этом остаются прежними.

| Что меняете | Где увидеть результат |
|---|---|
| Цвет ссылки в ячейке Table | В столбце со ссылкой. Браузер ограничивает чтение цвета посещённых ссылок |
| Индикатор загрузки Table | При первой загрузке и при обновлении строк |
| Подпись вложения ChatBubble | В сообщении с файлом. Входящие и исходящие сообщения настраиваются отдельно |
| Завершение и ошибка FileUpload | В строке статуса загружаемого файла |
| Загрузка DatePicker и TextArea | У обоих полей меняются фон и граница. У DatePicker отдельно настраивается индикатор |

Наведение, нажатие и выбор обозначают разные состояния. Нажатие действует, пока пользователь удерживает кнопку. Выбор сохраняется после отпускания. Фокус клавиатуры проверяйте клавишей Tab. Для полей проверяйте текст ошибки, границу и заливку независимо. Отключённое поле сохраняет оформление недоступного элемента даже при наличии ошибки.

У 62 компонентов есть 388 частей в настройках размеров, интервалов и текста. В 12 редакторах состояний доступны 49 частей с отдельными правилами по состояниям. У MultiSelect семь частей для настройки цветов. Технические имена в таблицах соответствуют ключам в файлах настроек.

## Размеры и типографика

Для всего экрана задайте `density` на `SedaProvider`. Компактный режим выбирает S, обычный — M, свободный — L. Параметр `controlSize` меняет размер контролов отдельно от плотности. Локальный размер имеет приоритет. Проверьте [матрицу размеров](https://sedalab.kenymook.ru/?page=size-matrix) и [соответствие значениям React](spacing-sizing.md).

| Профиль в Lab | Размеры | Что меняется |
|---|---|---|
| S–XL | `s`, `m`, `l`, `xl` | Геометрия и метрики контрола или размер собственной поверхности |
| Контекст | `s`, `m`, `l`, `xl` | Размер, унаследованный от провайдера, определяет применимое правило |
| Секция | `compact`, `medium`, `large` | Отступы Accordion, Card или DescriptionList |
| Строки | `compact`, `medium`, `comfortable` | Плотность ячеек Table |
| Аватар | `xxs`, `xs`, `s`, `m`, `l`, `xl` | Диаметр 16, 20, 24, 32, 40 или 48 px |
| Метка | `s`, `m`, `l` | Размер Tag и вложенного счётчика |

Параметры текста в Lab зависят от части. Например, у DropdownMenu подпись пункта и заголовок группы настраиваются раздельно. [Типографика](typography.md) описывает базовые роли и масштабирование через `rem`. Когда у части нет настроек типографики, проверьте вложенный компонент. Например, у ButtonGroup подписью управляет Button.

## Действия

| Компонент | Назначение | Цвет | Размер | Части |
|---|---|---|---|---|
| [Button](../specs/actions/button.md) | Команда с видимой подписью | 86 | S–XL | `root`, `label` |
| [IconButton](../specs/actions/icon-button.md) | Действие с доступным именем и одной иконкой | 58 | S–XL | `root`, `icon`, `spinner` |
| [ButtonGroup](../specs/actions/button-group.md) | Группа связанных команд одного размера | 19 | S–XL | `root` |
| [CommandBar](../specs/actions/command-bar.md) | Панель команд с переносом в меню | Кнопки и меню | S–XL | `root`, `actions` |
| [Link](../specs/actions/link.md) | Переход к документу или странице | 16 | S–XL | `root`, `label` |

## Ввод и формы

| Компонент | Назначение | Цвет | Размер | Части |
|---|---|---|---|---|
| [TextField](../specs/inputs/text-field.md) | Однострочный ввод с префиксом или суффиксом | 40 | S–XL | `control`, `label`, `helper` |
| [NumberField](../specs/inputs/number-field.md) | Число с границами и шагом | TextField | S–XL | `control`, `prefix`, `suffix` |
| [TextArea](../specs/inputs/text-area.md) | Многострочный ввод со счётчиком | 37 | S–XL | `control`, `input`, `counter` |
| [Select](../specs/inputs/select.md) | Выбор из нативного списка | 51 | S–XL | `control`, `arrow`, `helper` |
| [MultiSelect](../specs/inputs/multi-select.md) | Несколько значений с поиском внутри списка | Select и свои назначения | S–XL | `control`, `option`, `optionIcon` |
| [Checkbox](../specs/inputs/checkbox.md) | Независимый флажок, в том числе с частичным выбором | 21 | S–XL | `row`, `control`, `label` |
| [Radio](../specs/inputs/radio.md) | Один вариант из группы | 19 | S–XL | `row`, `control`, `label` |
| [Toggle](../specs/inputs/toggle.md) | Включение и отключение настройки | 17 | S–XL | `track`, `thumb`, `label` |
| [SegmentedControl](../specs/inputs/segmented-control.md) | Один режим из нескольких | 17 | S–XL | `root`, `item`, `icon` |
| [Slider](../specs/inputs/slider.md) | Значение или диапазон на шкале | 15 | S–XL | `track`, `thumb`, `value` |
| [FileUpload](../specs/inputs/file-upload.md) | Выбор и добавление файлов | 26 | S–XL | `root`, `action`, `message` |
| [VerificationCode](../specs/inputs/verification-code.md) | Ввод числового кода по ячейкам | 18 | S–XL | `cells`, `cell`, `helper` |
| [DatePicker](../specs/inputs/date-picker.md) | Дата в поле или календаре | 63 | S–XL | `control`, `weekday`, `day` |
| [TimePicker](../specs/inputs/time-picker.md) | Нативный ввод времени | 31 | S–XL | `control`, `label`, `helper` |
| [ColorPicker](../specs/inputs/color-picker.md) | Цвет, прозрачность и каналы | 40 | S–XL | `control`, `swatch`, `panel` |
| [EditableText](../specs/inputs/editable-text.md) | Редактирование текста по месту | Контекст и семантика | S–XL | `root` |
| [ChatComposer](../specs/inputs/chat-composer.md) | Поле сообщения с действиями и вложениями | Семантика и вложенные кнопки | S–XL | `surface`, `input`, `note` |

## Навигация

| Компонент | Назначение | Цвет | Размер | Части |
|---|---|---|---|---|
| [Breadcrumbs](../specs/navigation/breadcrumbs.md) | Путь к текущей странице | 19 | S–XL | `list`, `item`, `separator` |
| [Tabs](../specs/navigation/tabs.md) | Переключение панелей содержимого | 45 | S–XL | `list`, `item`, `indicator` |
| [Pagination](../specs/navigation/pagination.md) | Переход между страницами | 17 | S–XL | `root`, `item`, `icon` |
| [Sidebar](../specs/navigation/sidebar.md) | Боковая навигация по разделам | 21 | S–XL | `item`, `sectionTitle`, `disclosure` |
| [TopBar](../specs/navigation/top-bar.md) | Верхняя панель приложения или страницы | 18 | S–XL | `root`, `title`, `actions` |
| [Stepper](../specs/navigation/stepper.md) | Текущий шаг и состояние процесса | 20 | S–XL | `step`, `label`, `indicator` |
| [Drawer](../specs/navigation/drawer.md) | Выдвижная панель с собственным размером | 10 | S–XL | `root`, `title`, `bodyText` |
| [Tree](../specs/navigation/tree.md) | Иерархия узлов с выбором и раскрытием | 11 | S–XL | `indent`, `row`, `disclosure` |

## Отображение данных

| Компонент | Назначение | Цвет | Размер | Части |
|---|---|---|---|---|
| [Text](../specs/data-display/text.md) | Текст с одной из 23 ролей типографики | Цвет контекста | Контекст | `root` |
| [Icon](iconography.md) | Символ в собственном слоте или рядом с подписью | Цвет слота | Контекст | `root` |
| [Avatar](../specs/data-display/avatar.md) | Представление пользователя или объекта | 17 | Аватар | `root`, `icon`, `status` |
| [Badge](../specs/data-display/badge.md) | Счётчик, метка или точка | 32 | S–XL | `root` |
| [Tag](../specs/data-display/tag.md) | Категория, фильтр или удаляемая метка | 37 | Метка | `root`, `label`, `counter` |
| [Chip](../specs/data-display/chip.md) | Значение с дополнительным действием | 34 | S–XL | `root`, `label`, `control` |
| [Table](../specs/data-display/table.md) | Данные в строках и столбцах | 49 | Строки | `headerCell`, `bodyCell`, `footer` |
| [Card](../specs/data-display/card.md) | Группа связанных данных и действий | 12 | Секция | `root`, `title`, `body` |
| [DescriptionList](../specs/data-display/description-list.md) | Пары «название — значение» | 8 | Секция | `row`, `term`, `value` |
| [PropertyList](../specs/data-display/property-list.md) | Секции свойств с действиями | DescriptionList | Контекст | `section`, `title`, `empty` |
| [Divider](../specs/data-display/divider.md) | Разделитель строк или секций | 5 | S–XL | `line`, `label` |
| [Accordion](../specs/data-display/accordion.md) | Раскрываемые секции | 25 | Секция | `trigger`, `title`, `panel` |
| [Timeline](../specs/data-display/timeline.md) | Последовательность событий | 13 | S–XL | `title`, `description`, `timestamp` |
| [StatMetric](../specs/data-display/stat-metric.md) | Значение показателя, единица и тренд | 11 | S–XL | `label`, `value`, `trendText` |
| [ChatBubble](../specs/data-display/chat-bubble.md) | Сообщение с автором и временем отправки | 10 | S–XL | `surface`, `text`, `timestamp` |

## Обратная связь

| Компонент | Назначение | Цвет | Размер | Части |
|---|---|---|---|---|
| [Alert](../specs/feedback/alert.md) | Встроенное сообщение о состоянии | 32 | S–XL | `root`, `title`, `description` |
| [Toast](../specs/feedback/toast.md) | Уведомление поверх контента | 25 | S–XL | `root`, `title`, `action` |
| [Modal](../specs/feedback/modal.md) | Диалог, требующий решения | 10 | S–XL | `root`, `title`, `bodyText` |
| [Tooltip](../specs/feedback/tooltip.md) | Короткая подсказка при фокусе или наведении | 5 | Контекст | `content`, `text` |
| [Popover](../specs/feedback/popover.md) | Всплывающая панель рядом с элементом | 10 | S–XL | `root`, `title`, `bodyText` |
| [Spinner](../specs/feedback/spinner.md) | Ожидание без известной доли выполнения | 6 | S–XL | `root` |
| [ProgressBar](../specs/feedback/progress-bar.md) | Доля выполненной работы | 10 | S–XL | `label`, `value`, `track` |
| [Skeleton](../specs/feedback/skeleton.md) | Форма будущего содержимого во время загрузки | 3 | Контекст | `root` |
| [EmptyState](../specs/feedback/empty-state.md) | Объяснение пустого состояния и следующее действие | 3 | S–XL | `title`, `description`, `actions` |

## Панели и компоновка

| Компонент | Назначение | Цвет | Размер | Части |
|---|---|---|---|---|
| [DropdownMenu](../specs/overlays-layout/dropdown-menu.md) | Меню действий и отмечаемых пунктов | 18 | S–XL | `surface`, `item`, `groupTitle` |
| [Search](../specs/overlays-layout/search.md) | Поле поиска с результатами | 30 | S–XL | `queryControl`, `result`, `title` |
| [InlineToolbar](../specs/overlays-layout/inline-toolbar.md) | Действия над выделением | Семантика и вложенные кнопки | S–XL | `root` |
| [Container](../specs/overlays-layout/container.md) | Ограничение ширины и оформление поверхности | 9 | Контекст | `root` |
| [Grid](../specs/overlays-layout/grid.md) | Раскладка по колонкам | 2 | Контекст | `root`, `item` |
| [SplitView](../specs/overlays-layout/split-view.md) | Разделяемые области с изменением ширины | Семантика | Контекст | `root`, `panel` |
| [Form](../specs/overlays-layout/form.md) | Группы полей и сводка ошибок | 4 | Контекст | `group`, `legend`, `summary` |
| [NotificationCenter](../specs/overlays-layout/notification-center.md) | История уведомлений и действия с ними | 12 | S–XL | `header`, `item`, `message` |

## Проверка изменений

1. Откройте затронутый вариант и размер. Сравните обычное состояние с наведением, фокусом, ошибкой или отключением, если они поддерживаются.
2. Для составного элемента проверьте вложенные компоненты. Например, после изменения Select сравните то же состояние MultiSelect с наследованием и собственным цветом.
3. Сравните Light и Dark при обычном и увеличенном размере текста. Проверьте длинную подпись, перенос и доступность панели с клавиатуры.
4. Проверьте [контраст](accessibility.md) и [сохраните тему](tokens.md). Для проверки опубликованного результата откройте Lab без входа и повторите тот же сценарий.
