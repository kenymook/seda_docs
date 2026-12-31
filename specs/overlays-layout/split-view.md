# SplitView

> **Category** · Overlays & Layout
> **Version** · 0.1 experimental
> **Status** · needs-review
> **Owner** · Kenymook
> **Last reviewed** · 2026-12-31
> **Figma** · Отдельный компонент в библиотеке отсутствует. Требуется проверка соответствия макету.

## 1. Принципы · Key Principles

Используйте SplitView, когда пользователь регулирует границу двух рабочих областей, например списка документов и редактора. Вложите второй SplitView, чтобы добавить инспектор. Для статичной раскладки подойдут Container или Grid, для навигации — Sidebar. Состояние документа, историю и сохранение размеров ведёт приложение.

## 2. Анатомия · Anatomy

| Часть | Назначение |
|---|---|
| `root` | Сетка внутри SedaProvider. Ссылка `ref` указывает на `HTMLDivElement`. |
| `primary` | Область с именем `primaryLabel` и регулируемым размером в CSS-пикселях. |
| `separator` | Разделитель с именем и ссылкой `aria-controls` на первую область. |
| `secondary` | Область с именем `secondaryLabel` занимает оставшееся место с учётом своего минимума. |

Родитель задаёт доступную ширину и определённую высоту, например 520 px. Корень и панели допускают сжатие до нуля и прокручивают содержимое внутри своих границ.

## 3. Варианты и API · Variants

При `orientation="horizontal"` панели стоят рядом и разделитель перемещается по горизонтали. При `orientation="vertical"` они располагаются друг над другом и меняется высота. Сам разделитель перпендикулярен направлению движения.

Пакет `@seda-ai/ui` экспортирует `SplitView`, `SplitViewProps` и `SplitViewResizeReason`. Подключите стили `@seda-ai/ui/styles.css`.

| Prop | Default | Назначение |
|---|---|---|
| primary / secondary | required ReactNode | Постоянные slots содержимого |
| primaryLabel / secondaryLabel | required nonempty string | Accessible names панелей |
| separatorLabel | primaryLabel | Имя primary панели или её resize-команды |
| orientation | horizontal | Раскладка слева/справа или сверху/снизу; ARIA orientation разделителя перпендикулярна |
| primarySize | undefined | Controlled requested extent primary в CSS px |
| defaultPrimarySize | 240 | Начальный uncontrolled requested extent |
| minSize / secondaryMinSize | 160 / 160 | Минимумы панелей в CSS px |
| maxSize | undefined | Дополнительный максимум primary |
| resizeStep / largeResizeStep | 8 / 32 | Keyboard step и Shift+step в CSS px |
| disabled | false | Запрет resize; separator исключён из Tab order |
| onSizeChange(size, reason) | optional | Requested размер после пользовательского действия |
| onResizeEnd(size, reason) | optional | Последний committed rendered размер после действия |

Допустимые значения `reason` — `pointer`, `keyboard` и `cancel`. Для управляемого размера передайте `primarySize` вместе с `onSizeChange`. При этом `defaultPrimarySize` недопустим. Все числовые значения должны быть конечными и неотрицательными, шаги — положительными, `maxSize` — не меньше `minSize`.

## 4. Размеры и ограничения · Sizes

Размеры панелей задаются в CSS-пикселях. У SplitView нет свойства `size`. Плотность вложенных контролов наследуется от SedaProvider. Корень принимает атрибуты `div` и `style`. Сохраняйте внутреннюю сетку, чтобы размеры панелей совпадали с положением разделителя.

Для доступной ширины или высоты `E` и разделителя в 8 px действуют следующие правила.

- `available = max(0, E − 8)`
- `total = max(available, minSize + secondaryMinSize)`
- `upper = max(minSize, min(maxSize ?? total, total − secondaryMinSize))`
- Размер первой панели равен `clamp(requested, minSize, upper)`.

### Состояния · States

При перетаскивании на корне появляется `data-resizing`. В состоянии `disabled` разделитель получает `aria-disabled` и пропускается при переходе по Tab. Если сумма минимальных размеров и ширины разделителя превышает доступное место, `data-overconstrained` отмечает нехватку пространства. Сохраняются оба минимума и включается локальная прокрутка.

Смена темы, ориентации, размера и сворачивание сохраняют содержимое панелей в DOM. Приложение определяет, когда менять раскладку.

### Изменение размера · Behavior

Во время перетаскивания разделитель удерживает указатель за своими границами и учитывает масштаб CSS и направление письма. Отпускание завершает действие. Escape, `pointercancel` или потеря фокуса окна отменяют его и восстанавливают запрошенный до перетаскивания размер. При отключении, смене ориентации или удалении компонента захват освобождается.

`onSizeChange` передаёт предложение изменить размер. Для сохранения используйте `onResizeEnd`, который сообщает фактически применённый размер. После удаления компонента этот обработчик не вызывается. Изменение размеров контейнера само по себе не вызывает обработчиков. При расширении вновь применяется запрошенный размер, если он помещается.

### Композиция редактора: боковой / нижний инспектор

В reference-приложениях Sandbox, Spline, Webflow и Framer используется общий `references/editor-dock.tsx`. Это композиция над установленным SplitView, а не новый public export или Figma variant.

Доступная ширина измеряется у контейнера редактора. Если она меньше суммы читаемого минимума canvas, минимума inspector и divider, тот же SplitView переключается в vertical. Canvas остаётся сверху, inspector получает ширину редактора снизу; разделитель регулируется клавиатурой и указателем. Контролы сохраняют применённые размеры и типографику. В широком контейнере возвращаются две колонки.

Минимум canvas — `max(384px, 18 × применённый font-size + 2 × fieldPaddingX + 32px)`. Это проверяемая вместимость композиции, не новый размер контрола или токен. Минимум инспектора задаёт приложение по своему содержимому. Предпочитаемая пользователем ширина inspector не становится responsive minimum: иначе обычный resize мог бы сам запустить reflow и прервать жест. Если обе области не помещаются по высоте, SplitView сохраняет минимумы и локальную прокрутку.

Дерево React и DOM полей не перестраивается. При изменении ориентации должны сохраняться фокус, каретка, черновик, выделение документа и preview. Requested horizontal width принадлежит приложению; высота нижнего canvas — отдельное состояние вида текущего сеанса. Reflow не вызывает document commit/save и не перезаписывает горизонтальную ширину ограниченным значением. Полная независимая Figma/OS/AT приёмка этой композиции остаётся открытой.

Вертикальный минимум относится к самому viewport, а не сумме viewport и инструментов. Композиция измеряет chrome вокруг canvas, включая toolbars/status и их переносы, и добавляет сохранённый минимум viewport: Framer350px, Sandbox320px, Webflow/Spline240px. Если исходная область уже переполнена, учитывается scrollHeight родителя, чтобы не принять обрезанную высоту за полную. ResizeObserver обновляет этот бюджет после изменения шрифтов, отступов и контейнера. При нехватке общей высоты остаётся локальная прокрутка, а не уменьшение canvas ниже минимума.

## 5. Клавиатура и доступность · Accessibility

- Tab/Shift+Tab — фокус разделителя и обычный порядок потомков.
- ArrowLeft/Right — horizontal layout; RTL учитывает физическое направление.
- ArrowUp/Down — vertical layout.
- Shift — большой шаг; Home/End — границы.
- Enter — minimum/последний развёрнутый размер. При minSize=0 primary полностью скрывается.
- Escape во время drag отменяет его.
- Нулевая панель остаётся mounted, но visibility:hidden и aria-hidden исключают невидимый контент; если её элемент имел focus, он переводится на divider.

`aria-valuenow`, `aria-valuemin` и `aria-valuemax` показывают долю от суммарного размера панелей в процентах, `aria-valuetext` — текущий размер первой панели в CSS-пикселях. При управлении клавиатурой фокус разделителя виден и без наведения.

Ориентир: [W3C APG Window Splitter](https://www.w3.org/WAI/ARIA/apg/patterns/windowsplitter/) (прочитан 2026-10-23). APG отмечает незавершённый review самого pattern. Это ориентир для семантики и клавиатуры, не основание заявлять полную совместимость с assistive technologies. F6 pane cycling не реализован. Screen readers, touch и native desktop требуют отдельных проверок.

## 6. Токены · Tokens

В SplitView разделитель опирается на общие роли. Фон берётся из `surface/panel`, линия — из `border/divider`, выделение при наведении, перетаскивании и фокусе — из `focus/ring`. В Lab доступны отступы `root` и `panel`. Ширина панелей остаётся частью раскладки.

У разделителя область перетаскивания шириной 8 px и видимая линия с толщиной `stroke/hairline`. Для клавиатурного фокуса используется `stroke/focus`. При увеличении шрифта проверяйте обе панели на переполнение. В режиме forced colors сохраняются системные цвета Canvas, CanvasText и Highlight.

## 7. Handoff и проверка

Installed tarball consumer React 18/19 проверяет SSR/hydration/StrictMode, typed API, keyboard/RTL, pointer capture, Escape, controlled rejection, committed callback, clamp/restore requested intent, transform, nested drafts, overconstrained layout и unmount во время gesture. Отрицательные runtime случаи отклоняются. Точные результаты — в packages/seda-ui/verification/split-results.json после завершённого прогона.

В Lab добавлена страница редактора: два вложенных SplitView, связанные реальные SEDA controls и preview, история до 50 изменений, явное browser-local сохранение модели и размеров с reload/error handling. Это демонстрационная композиция; она не подтверждает ни полный Tree, ни canvas editor, ни точное соответствие Figma references.

SplitView зарегистрирован как composition contract общего compiler. Instance-проверка охватывает имена панелей, ориентацию, числовые границы, шаги и связь управляемого размера с обработчиком; compiler разрешает semantic `surface/panel`, `border/divider` и `focus/ring` с происхождением значений. Это временный semantic adapter, а не отдельная component token family. Измеренная геометрия, pointer/keyboard и platform/AT review по-прежнему требуют отдельной проверки runtime.

В Studio разделитель использует общие semantic roles `surface/panel`, `border/divider` и `focus/ring`; собственной component token ветки нет. Переход к каждой роли показывает, что её изменение разделяется с другими потребителями. Локальный сценарий `verify-split-view-studio.mjs` проверяет изменение этих ролей, перезагрузку и управление разделителем клавиатурой в обеих темах на изолированном API. Это не подтверждает полный визуальный, платформенный или AT review.

## 8. AI usage rules

AI использует только описанные props и состояния. Не добавляет undocumented collapse/reorder/close/persistence APIs и не называет компонент ready по количеству browser combinations. Token gaps и непроверенные platforms сохраняются в handoff. Человек проверяет финальное соответствие и пригодность target-приложению.

## 9. Пример

```tsx
<div style={{height:520}}>
  <SplitView primaryLabel="Объекты" secondaryLabel="Редактор"
    primary={<ObjectNavigation />} secondary={<EditorWithInspector />}
    primarySize={navigationWidth} onSizeChange={setNavigationWidth}
    minSize={120} secondaryMinSize={400} />
</div>
```

Не сохраняйте отклонённое controlled предложение как фактический размер. Не размонтируйте draft ради resize. Не называйте обычные кнопки объекта полнофункциональным Tree и не обещайте native desktop proof на основании Chromium.


## Owner Design defaults — D104

Owner Design предоставляет отступы `root` и `panel` по наследуемому controlSize (native `data-size`). Root сам является SedaProvider scope. Grid template, primarySize, bounds, separator hit area, pointer/keyboard resize и overflow остаются у runtime-модели SplitView. Gap и фиксированные размеры панели не предоставляются: они меняли бы трёхтрековую модель resize.
