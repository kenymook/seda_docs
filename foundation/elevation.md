# Elevation

Elevation описывает визуальную глубину интерфейса: какие элементы лежат в потоке страницы, какие приподняты, какие перекрывают контент и какие блокируют взаимодействие. В SEDA elevation строится из поверхности, границы, тени, overlay и z-index.

---

## Цель

Elevation должен:

- показывать, какой слой находится выше;
- отделять floating и overlay-компоненты от базового layout;
- не заменять spacing, border или grouping;
- сохранять читаемость в Light и Dark темах;
- не создавать декоративный шум в плотных B2B и AI-интерфейсах.

Правило: используйте минимальный уровень глубины, который объясняет поведение компонента. Если элемент не перекрывает другой контент, ему часто достаточно border и spacing.

---

## Токены тени

В Lab откройте «Тени» и выберите Light или Dark. У каждого уровня есть вертикальное смещение `offset` и размытие `blur`. Оба числа задаются в пикселях. Горизонтальное смещение и растяжение равны нулю. Две темы используют одинаковую исходную геометрию с разными цветами.

| Уровень | Смещение | Размытие | В библиотеке |
|---|---:|---:|---|
| `elevation/raised` | 4 px | 16 px | InlineToolbar |
| `elevation/floating` | 8 px | 24 px | DropdownMenu, Popover, список Select при поддержке стилизации и календарь DatePicker, Toast |
| `elevation/dialog` | 16 px | 64 px | Modal, Drawer |

Чтобы сделать тени открытых меню мягче только в тёмной теме, выберите Dark и увеличьте `elevation/floating/blur`. Изменение не затронет диалоги и светлую тему. Для обычных карточек и таблиц достаточно поверхности с рамкой.

## Цвет и затемнение

| Токен | Light | Dark | Назначение |
|---|---|---|---|
| `effect/shadow` | `color/black/15` | `color/black/50` | Цвет тени |
| `effect/scrim` | `color/black/50` | `color/black/70` | Затемнение за модальным слоем |

Компонент может иметь отдельное назначение цвета, например `select/dropdown/shadow`. Его смещение и размытие по-прежнему берутся из общего уровня. Цвет и прозрачность редактируются в [семантике цветов](color.md).

```css
.floating-panel {
  box-shadow: 0 var(--seda-elevation-floating-offset)
    var(--seda-elevation-floating-blur) var(--effect-shadow);
}
```

## Surface, Border И Shadow

Elevation не состоит только из тени.

| Часть | Что делает | Когда нужна |
|---|---|---|
| Surface | Даёт слой фона | Всегда для floating/overlay |
| Border | Отделяет слой от соседних цветов | Особенно в Dark theme и low-shadow surfaces |
| Shadow | Показывает глубину | Когда слой перекрывает другой контент |
| Scrim | Блокирует фон и снижает внимание к нему | Modal, Drawer, blocking overlay |
| Z-index | Управляет порядком наложения | Все floating/overlay layers |

Правило: если shadow плохо читается на тёмной теме, усиливайте border или surface contrast, а не делайте тень чрезмерно тёмной.

---

## Z-Index Layers

Имена `z/*` ниже описывают рекомендуемый порядок слоёв приложения. В каталоге токенов SEDA для теней доступны только `offset` и `blur`.

| Layer | Рекомендуемый token | Примеры |
|---|---|---|
| Base | `z/base` | Страница, обычные секции |
| Raised | `z/raised` | Sticky table header, scrolled top bar |
| Sticky | `z/sticky` | Fixed header, sticky sidebar |
| Dropdown | `z/dropdown` | Dropdown Menu, Select list, Date Picker popover |
| Overlay | `z/overlay` | Drawer, command/search overlay |
| Modal | `z/modal` | Modal/Dialog |
| Toast | `z/toast` | Toast/Snackbar, global notifications |
| Tooltip | `z/tooltip` | Tooltip над другими слоями |

Рекомендуемые числовые значения для реализации:

| Token | Value |
|---|---:|
| `z/base` | 0 |
| `z/raised` | 10 |
| `z/sticky` | 100 |
| `z/dropdown` | 1000 |
| `z/overlay` | 1100 |
| `z/modal` | 1200 |
| `z/toast` | 1300 |
| `z/tooltip` | 1400 |

Не используйте произвольные значения вроде `99999`. Если слой конфликтует, исправляйте его место в z-index model.

---

## Overlay И Scrim

Scrim используется, когда фоновый контент должен потерять интерактивный приоритет.

| Сценарий | Scrim | Фокус |
|---|---|---|
| Modal | Обязателен | Focus trap внутри modal |
| Drawer blocking | Обязателен | Focus trap внутри drawer |
| Drawer non-blocking | Опционален | Фокус по сценарию |
| Dropdown / Menu | Не нужен | Фокус на trigger или внутри menu |
| Popover | Обычно не нужен | Возврат фокуса на trigger |
| Toast | Не нужен | Не перехватывает фокус |

Для подложки Modal и Drawer применяйте `effect/scrim` через цветовое назначение компонента. Не умножайте его прозрачность на `opacity/overlay` повторно.

---

## Проверка слоя

1. Откройте меню рядом с краем окна. Тень должна отделить его от соседних элементов, а текст и рамка фокуса должны оставаться видимыми.
2. Измените размытие и переключите тему. Убедитесь, что изменилось только заданное сочетание уровня и темы.
3. Откройте диалог. Фон должен затемняться отдельно от тени. После закрытия фокус возвращается на вызвавший его элемент.
4. В режиме принудительных цветов проверьте, что граница различима без тени.

## Hover Elevation

Hover elevation допустим только для интерактивных элементов, где подъём помогает понять кликабельность.

Использовать:
- clickable Card;
- draggable item;
- floating action surface;
- toolbar panel, если она реально раскрывается.

Не использовать:
- обычные статичные cards;
- каждую строку таблицы;
- disabled элементы;
- элементы, где hover уже передан цветом, border или cursor.

Hover elevation не должен смещать layout. Используйте shadow или transform без изменения занимаемого пространства.

---

## Dark Theme

В dark theme тень часто менее заметна. Поэтому elevation должен опираться на комбинацию:

- surface contrast;
- `border/outline`;
- shadow token;
- scrim для blocking overlays.

Не делайте dark overlays просто светлее без проверки контраста текста и границ.

---

## Доступность

- Elevation не должен быть единственным способом понять выбранность, ошибку или состояние.
- Modal и blocking Drawer должны управлять focus trap и focus return по `accessibility.md`.
- Scrim не заменяет `aria-modal`, `inert` или управление фокусом.
- Floating layers не должны закрывать focused element без понятного сценария.
- Toast не должен перехватывать фокус, если пользователь не инициировал действие внутри него.

---

## Что Делать И Чего Избегать

| Делать | Избегать |
|---|---|
| Использовать border для статичных поверхностей | Добавлять shadow каждой карточке |
| Использовать `effect/shadow` для лёгкого подъёма | Делать hover elevation с layout shift |
| Использовать `effect/shadow` для floating/overlay | Использовать один shadow для всех уровней |
| Добавлять scrim для blocking overlays | Затемнять фон без focus trap |
| Следовать z-index model | Использовать случайные большие z-index |

---

## Чеклист

- [ ] У компонента указан elevation level.
- [ ] Shadow используется только если компонент перекрывает или визуально поднимается над контентом.
- [ ] Border не потерян в Dark theme.
- [ ] Blocking overlay имеет scrim, focus trap и focus return.
- [ ] Z-index соответствует общей модели.
- [ ] Hover elevation не меняет layout.
- [ ] Состояния не передаются только глубиной или тенью.
