# Radius И Border

Radius и border задают форму компонентов, силу разделения и визуальную читаемость границ. Этот документ описывает, когда использовать скругления, stroke width, outline, separator и focus border в SEDA UI.

---

## Цель

Radius и border должны:

- поддерживать единую форму компонентов;
- отделять интерактивные контролы от фона;
- помогать читать таблицы, формы, карточки и overlay;
- не конкурировать с `focus/ring`;
- оставаться предсказуемыми в Light и Dark темах.

Правило: radius описывает форму, border описывает границу или разделение. Не используйте тень как замену обязательной границы, если граница нужна для понимания структуры.

---

## Семантические роли

Откройте «Скругления» или «Толщина рамки» в Lab. Примитивы `border/radius/*` и `border/width/*` общие для Light и Dark. Ветки `shape/*` и `stroke/*` позволяют изменить конкретное назначение в выбранном режиме. По умолчанию каждая роль ссылается на ступень исходной шкалы.

| Роль | Источник | Значение | Применение |
|---|---|---:|---|
| `shape/compact` | `{border.radius.s}` | 6 px | Tooltip, компактные действия в Alert и Toast |
| `shape/control` | `{border.radius.m}` | 8 px | Контролы M, в том числе Button, TextField и Select |
| `shape/panel` | `{border.radius.l}` | 10 px | Card, NotificationCenter |
| `shape/overlay` | `{border.radius.xl}` | 12 px | Modal |
| `shape/pill` | `{border.radius.circle}` | 999 px | Badge, Tag, трек ProgressBar |
| `stroke/hairline` | `{border.width.s}` | 0,5 px | Divider, тонкие разделители |
| `stroke/control` | `{border.width.m}` | 1 px | Границы контролов и панелей |
| `stroke/focus` | `{border.width.l}` | 2 px | Внешний контур клавиатурного фокуса |

Например, для менее скруглённых полей и кнопок M в Dark задайте `shape/control` значение 5. Радиусы панелей и светлой темы сохранятся. Сброс значения вернёт ссылку на `border/radius/m`. Явное правило компонента имеет приоритет над общей ролью. Браузер может округлить тонкую границу до одного физического пикселя. Контур фокуса использует минимум 1 CSS px, даже если у `stroke/focus` задан ноль.

## Radius Scale

| Токен | Значение | Использование |
|---|---:|---|
| border/radius/none | 0px | Табличные сетки, sharp dividers, edge-to-edge layout |
| border/radius/2xs | 2px | Микроэлементы, индикаторы, маленькие бейджи |
| border/radius/xs | 4px | Очень компактные controls и внутренние элементы |
| border/radius/s | 6px | `small` controls, tags, compact chips |
| border/radius/m | 8px | Default controls, inputs, cards в плотном UI |
| border/radius/l | 10px | `large` controls, панели с мягкой формой |
| border/radius/xl | 12px | `extraLarge` controls, крупные cards, modal corners |
| border/radius/2xl | 16px | Большие panels, onboarding blocks, media containers |
| border/radius/3xl | 20px | Редкие крупные surface blocks |
| border/radius/4xl | 24px | Hero/media surfaces, не для обычных controls |
| border/radius/circle | 999px | Avatar, pill, круглые icon controls |

---

## Связь С Размером Компонента

| Размер компонента | Рекомендуемый radius | Примеры |
|---|---|---|
| `small` | `border/radius/s` | Button S, компактное поле |
| `medium` | `shape/control` | Button, TextField, Select |
| `large` | border/radius/l | Large Button, крупное поле формы |
| `extraLarge` | border/radius/xl | Touch-first controls, крупные CTA |

Правила:

- Не увеличивайте radius только ради визуальной мягкости, если компонент находится в плотной таблице или toolbar.
- Pill-форма допустима для tags, chips, segmented controls и avatar, но не должна становиться формой всех компонентов.
- Если вложенная кнопка повторяет контур общей поверхности, рассчитывайте её радиус по правилу ниже.

### Скругление вложенных действий

В [ChatComposer](../specs/inputs/chat-composer.md) размер поверхности, ширина рамки и внутренние отступы определяют форму кнопок по краям. Для одинаковых отступов внешняя и внутренняя дуги сохраняют общий центр, пока размер кнопки позволяет это сделать.

`Rвнутри = min(Hкнопки / 2, max(0, Rповерхности − borderWidth − max(paddingInline, paddingBlock)))`

`Hкнопки` — высота контрола выбранного размера. Для поверхности с радиусом 26 px, рамкой 1 px, отступами 8 px и кнопкой высотой 32 px результат равен 16 px. Если радиус поверхности уменьшить до 12 px, радиус кнопки составит 3 px. При радиусе 9 px и меньше он станет нулевым.

Применяйте правило к действиям, которые обрамляют поле. Содержимое всплывающего меню, вложения и самостоятельные компоненты внутри слотов сохраняют свою форму.

---

## Border Width

| Токен | Значение | Использование |
|---|---:|---|
| border/width/s | 0.5px | Hairline separators, retina-only subtle borders |
| border/width/m | 1px | Default borders для inputs, cards, tables, dividers |
| border/width/l | 2px | Selected state, strong emphasis, active indicator |

Правила:

- Для большинства компонентов используйте border/width/m.
- border/width/s не должен быть единственным признаком интерактивной границы, если контраст слабый.
- border/width/l используйте для selected/current state или сильного визуального акцента, но не для обычного hover.

---

## Border Color Roles

| Роль | Токены | Использование |
|---|---|---|
| Secondary rest | `action/secondary/border/rest` | Рамка вторичных Button и IconButton, внешняя граница и стык ButtonGroup, загрузка Button |
| Secondary hover | `action/secondary/border/hover` | Наведение и нажатие вторичных кнопок, наведение в ButtonGroup |
| Field rest | `field/border/rest` | Обычное состояние, чтение и загрузка. Light — `color/neutral/20`, Dark — `color/neutral/80` |
| Field hover | `field/border/hover` | Наведение и нажатие. Light — `color/neutral/30`, Dark — `color/neutral/70` |
| Control rest | `border/control/rest` | Выраженная граница контрола, например Checkbox |
| Control hover | `border/control/hover` | Усиление границы контрола при наведении |
| Selection | `selection/indicator` | Выбранный пункт |
| Focused field | `field/border/focus` | Граница активного поля |
| Status border | `feedback/error/indicator`, `feedback/warning/indicator`, `feedback/success/indicator` | Валидация и статусы |
| Disabled border | `disabled/border` | Отключённые controls |

Не используйте border/danger/* для новых validation specs. Для ошибок используйте `feedback/error/indicator`.

В режиме `prefers-contrast: more` вторичные Button и IconButton, ButtonGroup и поля TextField, Select и TextArea с `appearance="outlined"` используют `border/control/rest` и `border/control/hover`. Фокус, проверка значения и недоступность сохраняют свои семантические роли. Внутри ChatComposer общую рамку рисует поверхность, поле TextArea с `appearance="plain"` остаётся без собственной рамки в обычном состоянии.

---

## Separators И Dividers

Separators отделяют группы, но не создают отдельную поверхность.

| Сценарий | Рекомендация |
|---|---|
| Table row separator | `border/outline`, border/width/m |
| Card section separator | `border/outline`, только если padding недостаточно |
| Modal header/footer separator | `border/outline`, когда контент прокручивается или footer отделён |
| Sidebar section separator | `border/outline` или spacing, если разделение мягкое |
| Dense metadata divider | border/width/s, если контраст остаётся читаемым |

Правила:

- Не ставьте divider между каждым элементом, если spacing уже показывает группировку.
- В таблицах separator помогает сканированию, но не должен быть темнее текста.
- Divider не должен быть интерактивным сам по себе.

---

## Focus Border И Focus Ring

`focus/ring` показывает [видимый фокус](accessibility.md#индикатор-фокуса). Только Tab или Shift+Tab включают кольцо и специальный цвет рамки `focus`. Нажатие указателем скрывает оба признака.

| Сценарий | Правило |
|---|---|
| Клик по полю | Обычная рамка или рамка наведения. При ошибке сохраняется рамка ошибки. |
| Видимый фокус поля | `field/border/focus` и `focus/ring` |
| Button focus | `focus/ring`; border меняется только по variant/state |
| Error + focus | `feedback/error/indicator` сохраняется, `focus/ring` добавляется снаружи |
| Selected + focus | Selected border сохраняется, `focus/ring` показывает текущий фокус |
| Disabled | Нет focus ring, если элемент исключён из tab-order |

Focus ring не должен обрезаться родительским `overflow: hidden`.

---

## Border И Состояния

| Состояние | Border behavior |
|---|---|
| `default` | `field/border/rest` у полей, `action/secondary/border/rest` у вторичных кнопок, в остальных случаях — по спецификации компонента |
| `hover` | `field/border/hover` у полей, `action/secondary/border/hover` у вторичных кнопок, `border/control/hover` у контролов с выраженной рамкой |
| `active` | `field/border/hover` у полей, `action/secondary/border/hover` у вторичных кнопок, в остальных случаях — по спецификации компонента |
| `focus` | `focus/ring`; border меняется только если компонентный spec требует |
| `selected` | `selection/indicator` или border/width/l, если выбранность должна быть видимой |
| `error` | `feedback/error/indicator` + текст ошибки |
| `warning` | `feedback/warning/indicator` + текст предупреждения |
| `success` | `feedback/success/indicator`, если success не создаёт визуальный шум |
| `disabled` | `disabled/border`, взаимодействие отключено |

---

## Применение По Компонентам

| Компонент | Radius | Border |
|---|---|---|
| Button | По `size`, обычно `s`-`xl` | Secondary/destruction outline, focus ring отдельно |
| Text Field / Select | По `size`, обычно `m` | Default, focus, validation borders |
| Checkbox / Radio | Форма компонента | Border должен быть видимым в unchecked state |
| Card | `shape/panel` | Разделение поверхности рамкой |
| Table | Обычно `none` внутри grid | Row/header separators |
| Modal / Popover / Dropdown | `m`-`xl` | Border + elevation для отделения от фона |
| Avatar | `circle` | Border только для group/overlap или contrast |

---

## Доступность

- Граница интерактивного компонента должна иметь контраст минимум `3:1` к соседнему цвету, если она нужна для распознавания control boundary.
- Ошибка, предупреждение и success не должны передаваться только цветом border.
- Focus ring должен оставаться видимым при любом radius.
- Очень тонкие separators не должны быть единственным способом понять структуру критичного контента.

---

## Что Делать И Чего Избегать

| Делать | Избегать |
|---|---|
| Использовать border/radius/* вместо legacy border-radius-* | Добавлять произвольные `7px` или `13px` radius |
| Связывать radius с размером компонента | Делать все компоненты pill-shaped |
| Использовать `feedback/*/indicator` для валидации | Использовать border/danger/* в новых specs |
| Сохранять `focus/ring` отдельно от border | Заменять focus только изменением border |
| Использовать separators для структуры | Делить каждый блок линиями без необходимости |

---

## Чеклист

- [ ] Radius взят из border/radius/*.
- [ ] Border width взят из border/width/*.
- [ ] Цвет границы взят из border/* или `feedback/*/indicator`.
- [ ] Focus ring не заменён border.
- [ ] Error/warning/success имеют текст или иконку, не только border color.
- [ ] Selected/current state видим без зависимости только от цвета.
- [ ] Legacy border-radius-* не используется в новых specs.
