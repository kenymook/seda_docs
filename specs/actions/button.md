# Button

### Оптические размеры · 0.13.0

Для M с одной иконкой 16 px поля по умолчанию составляют 8 px у знака и 10 px у текста, зазор 6 px. При переносе знака на другой край поля меняются местами. Высота 32 px. Основное действие сохраняет вес 600, вторичное и контурное получают 500. Текстовый вариант и отдельная IconButton сохраняют свой ритм.


> **Category** · Actions
> **Version** · 1.0
> **Status** · ready
> **Owner** · Kenymook
> **Last reviewed** · 2026-06-12
> **Figma** · [Button / Button](https://www.figma.com/design/Su1jWqKc9TkD1R8f7wHOQU/SEDA-AI--v0.2.0?node-id=4017-1035)
> **Foundation** · `accessibility.md`, `content.md`, `iconography.md`, `spacing-sizing.md`, `state-vocabulary.md`, `tokens.md`

---

## 1. Key Principles / Принципы использования

### Что это

Button — основной компонент действия. Он запускает операцию внутри продукта: отправку формы, сохранение изменений, подтверждение выбора, повтор запроса, удаление объекта или переход к следующему шагу сценария.

В SEDA AI Button является action contract: он должен явно описывать действие, состояние, приоритет, токены, accessibility и handoff. Button не используется для навигации к URL или ресурсу; для этого нужен Link.

Button является частью [Button System](button-system.md): он остается отдельным компонентом от Icon Button, но делит с ним общий action hierarchy, variant naming, size scale и state vocabulary.

### Когда использовать

Используйте Button, когда пользователь должен:

- отправить форму;
- сохранить, применить или отменить изменения;
- подтвердить операцию;
- запустить async-процесс;
- повторить запрос после ошибки;
- удалить или отозвать объект;
- выполнить действие в Card, Table, Toolbar, Modal или Empty State.

### Не используйте

Не используйте Button, когда:

- элемент ведет на страницу, URL, файл или якорь — используйте [Link](../../specs/actions/link.md);
- нужно выбрать один вариант из группы — используйте [Radio](../../specs/inputs/radio.md) или [Segmented Control](../../specs/inputs/segmented-control.md);
- нужен постоянный режим `selected` — используйте [Button Group](../../specs/actions/button-group.md), Toggle или Segmented Control;
- действие состоит только из иконки — используйте [Icon Button](../../specs/actions/icon-button.md);
- нужно показать статус, label или счетчик — используйте [Tag](../../specs/data-display/tag.md) или [Badge](../../specs/data-display/badge.md).

### Основные принципы

- **One primary per context** — в одном смысловом контексте должен быть один главный Button.
- **Hierarchy communicates priority** — variant задает визуальный вес действия.
- **Label is an action** — label должен быть глаголом или глагольной фразой: `Сохранить`, `Создать проект`, `Повторить`.
- **Native first** — Button реализуется как нативный `<button>` с явным `type`.
- **Danger needs intent** — destructive action должен ясно называть действие и объект.
- **Loading preserves meaning** — loading state блокирует повторную активацию, но не удаляет accessible name.
- **Tokens before visuals** — colors, border, focus и spinner берутся из component tokens.
- **Shared Button System API** — Button и Icon Button используют один публичный набор `variant`: `primary`, `secondary`, `outline`, `ghost`, `text`, `destruction`.
- **AI assists, system governs** — AI может предложить label и handoff, но не должен придумывать variants, props или tokens.

### Связанные спецификации

- [Button System](button-system.md) — shared action model для Button и Icon Button.
- [Icon Button](../../specs/actions/icon-button.md) — icon-only действия.
- [Button Group](../../specs/actions/button-group.md) — связанные действия и grouped controls.
- [Link](../../specs/actions/link.md) — навигация к ресурсу.
- [Form](../../specs/overlays-layout/form.md) — submit/cancel actions.
- [Modal](../../specs/feedback/modal.md) — footer actions и destructive confirmation.

---

## 2. Anatomy / Анатомия

| Часть | Обязательность | Назначение |
|---|---:|---|
| `root` | Да | Нативный `<button>` и визуальный контейнер. |
| `label` | Да | Видимый текст действия. |
| `iconLeft` | Нет | Иконка перед label, усиливает смысл действия. |
| `iconRight` | Нет | Иконка после label: направление, disclosure, продолжение. |
| `spinner` | Условно | Индикатор loading state. |

### Правила анатомии

- Regular Button всегда имеет видимый `label`.
- Если label отсутствует, используйте Icon Button.
- `iconLeft` и `iconRight` не используются как декор без смысловой связи с label.
- Spinner может заменить иконку, но не должен удалять accessible action name.
- Root не должен быть `<div>` с click handler.

---

## 3. Types / Variants / Варианты

| Variant | Назначение | Типичный сценарий |
|---|---|---|
| `primary` | Действие с максимальным приоритетом в локальном контексте. | Save, create, continue, submit. |
| `secondary` | Поддерживающее действие с видимым контейнером. | Cancel, alternative submit, neutral action. |
| `outline` | Нейтральное действие с border и меньшим весом. | Toolbar, modal footer, secondary row action. |
| `ghost` | Низкий визуальный вес без default fill/border. | Dense toolbar, table row, card action. |
| `text` | Inline или очень низкий visual emphasis. | Utility action рядом с текстом. |
| `destruction` | Рискованное или необратимое действие. | Delete, revoke, remove access. |

### Modifiers

| Modifier | Назначение | Ограничения |
|---|---|---|
| `iconLeft` | Добавляет leading icon. | Иконка поддерживает label. |
| `iconRight` | Добавляет trailing icon. | Использовать для направления, disclosure или продолжения. |
| `fullWidth` | Button занимает ширину parent. | Подходит для mobile, forms, narrow panels. |
| `loading` | Async action выполняется. | Блокирует повторное действие и сохраняет ширину. |
| `disabled` | Action недоступен. | Причина должна быть понятна из контекста или helper text. |

### Иерархия действий

| Контекст | Primary | Secondary / outline | Ghost / text |
|---|---|---|---|
| Форма | `Сохранить` | `Отмена` | `Сбросить` |
| Delete dialog | `Удалить проект` as `destruction` | `Отмена` | — |
| Object Card | `Открыть` | `Редактировать` | `Поделиться` |
| Toolbar | — | `Экспорт` | `Фильтр`, `Сортировка` |
| Empty State | `Создать проект` | `Импортировать` | `Подробнее` |

---

## 4. Sizes / Размеры

В React значения `small`, `medium`, `large` и `extraLarge` из таблицы записываются как `s`, `m`, `l` и `xl`. Базовые размеры указаны для корневого шрифта 16 px. См. [плотность и размеры](../../foundation/spacing-sizing.md).

Button следует foundation rules для spacing, sizing, radius и iconography.

| Size | Height | Font / line | Radius | Padding X | Icon | Контекст |
|---|---:|---|---:|---:|---:|---|
| `small` | 24px | 12px / 16px | 6px | 8px | 14px | Dense toolbar, table row action. |
| `medium` | 32px | 14px / 20px | 8px | 12px | 16px | Default product UI. |
| `large` | 40px | 16px / 24px | 10px | 16px | 18px | Forms, panels, prominent action. |
| `extraLarge` | 48px | 18px / 28px | 12px | 20px | 20px | Touch-first или high-emphasis flow. |

### Правила размеров

- `medium` — default для продуктовых экранов.
- `small` может быть визуально ниже 44px, но touch target должен расширяться там, где ожидается touch input.
- Size не меняет смысловой приоритет действия.
- Не создавайте hierarchy через произвольный font size; используйте documented variant и size.
- Если в настройках части `label`, `iconLeft` или `iconRight` заданы размеры больше доступной высоты, Button увеличивает минимальную высоту с учётом отступов и рамки. Размеры незадействованных иконок не увеличивают кнопку. При loading фактический размер фиксируется до завершения операции; после неё пересчитывается с актуальными настройками.

В Lab можно задать форму и интервалы для конкретного размера S–XL, варианта и состояния. В настройках состояния выберите часть «Форма» и укажите скругление, толщину рамки, горизонтальные и вертикальные отступы, расстояние между содержимым или минимальную высоту. Минимальная высота учитывает базовый размер и место для текста и иконок. Для варианта `text` толщина относится к внутренней обводке.

При пересечении состояний каждое свойство применяет наиболее приоритетное правило в порядке `default → hover → focus → active`. Отключённая кнопка использует отдельное правило `disabled`. В `loading` состояние формы берётся из базовой настройки компонента, а измеренные ширина и высота сохраняются на время операции.

В настройках состояния можно отдельно задать размер `iconLeft` и `iconRight`. Правило применяется, когда соответствующая иконка присутствует в кнопке. Для части `spinner` доступен размер в состоянии `loading`. Кнопка заранее резервирует необходимое место под индикатор.

---

## 5. States / Состояния

| State | Когда возникает | Правило |
|---|---|---|
| `default` | Button доступен и не взаимодействует с пользователем. | Используются default surface, border, foreground. |
| `hover` | Pointer над Button. | Используются hover tokens, если они есть в ветке variant. |
| `active` / `pressed` | Pointer или keyboard activation. | Используются pressed tokens. |
| `focus` | Фокус после Tab или Shift+Tab. | Используется `focus/ring` по [общему правилу](../../foundation/accessibility.md#индикатор-фокуса). |
| `loading` | Async action выполняется. | Spinner видим, повторная активация заблокирована. |
| `disabled` | Action недоступен. | Нативный disabled или `aria-disabled` по сценарию. |

### Допустимые сочетания

| Сочетание | Допустимо | Правило |
|---|---:|---|
| `hover` + `focus` | Да | Pointer может быть над focused Button. |
| `active` + `focus` | Да | `Enter` или `Space` активируют focused Button. |
| `loading` + `focus` | Да | Фокус может оставаться на Button во время запроса. |
| `loading` + `disabled` | Условно | Использовать только если implementation явно различает blocking и unavailable. |
| `hover` + `disabled` | Нет | Disabled отменяет interactive states. |
| `active` + `disabled` | Нет | Disabled Button не активируется. |

### State ownership

- Button владеет `hover`, `active`, `focus`, `loading` и `disabled`.
- Parent component может передать state, но не переопределяет visual rules.
- `selected` или persistent `pressed` не относится к regular Button; используйте Button Group, Toggle или Segmented Control.

---

## 6. Behavior / Поведение

### Native behavior

- Используйте нативный `<button>`.
- Всегда задавайте `type`: `button`, `submit` или `reset`.
- Default для обычного действия: `type="button"`.
- Submit action в форме использует `type="submit"`.
- Не используйте `<a>` для действий, которые не выполняют navigation.

### Keyboard interaction

| Клавиша | Действие |
|---|---|
| `Tab` / `Shift+Tab` | Перемещает фокус к Button или от него. |
| `Enter` | Активирует Button. |
| `Space` | Активирует Button. |

### Loading

- Loading blocks repeated activation.
- Width должен оставаться стабильным между default и loading states.
- Spinner может заменять icon, но label остается видимым или доступным.
- Loading должен учитывать reduced motion preferences.
- Если async action завершился ошибкой, Button возвращается в доступное состояние или сопровождается error feedback.

### Responsive behavior

- Label переносится только если контейнер не поддерживает минимальную полезную ширину.
- Action group может складываться вертикально в narrow containers.
- `fullWidth` допустим в forms, mobile layouts и narrow panels.
- Icon-label gap должен оставаться token-driven.

React-адаптер пока сохраняет однострочную исполняемую геометрию. `fullWidth` действительно ограничивает кнопку шириной parent, включая длинную подпись и icon slots: подпись получает ellipsis, иконки сохраняют собственные размеры. Для таких компактных строк приложение передаёт полную подпись в native `title`; accessible name остаётся полным. Нельзя незаметно обрезать критическое действие: предпочтительнее расширить область или сложить action group. Многострочный Button потребует отдельного geometry contract, а не локального изменения height. Loading фиксирует уже ограниченный фактический border box.

---

## 7. Accessibility

Button следует [foundation/accessibility.md](../../foundation/accessibility.md) и должен соответствовать WCAG 2.2 AA для interactive controls.

| Элемент | Семантика | Правило |
|---|---|---|
| Root | `<button type="button">`, `<button type="submit">`, `<button type="reset">` | Использовать native semantics. |
| `iconLeft` / `iconRight` | `aria-hidden="true"` | Если icon дублирует label. |
| `spinner` | `aria-hidden="true"` или status pattern | Зависит от того, остается ли label видимым. |
| Disabled Button | Native `disabled` | Когда action недоступен и должен выйти из tab order. |
| Loading Button | `aria-disabled="true"` + activation guard | Когда фокус должен остаться на Button. |

### Accessibility checklist

- [ ] Root является нативным `<button>`.
- [ ] `type` задан явно.
- [ ] Видимый label описывает действие.
- [ ] Loading сохраняет accessible action name.
- [ ] Disabled reason понятен из контекста или helper text.
- [ ] Focus ring использует `focus/ring` и не обрезается.
- [ ] Text contrast соответствует требованиям.
- [ ] Touch target не меньше 44x44px там, где ожидается touch input.
- [ ] Destructive action не передается только цветом.

---

## 8. Design Tokens

Перед изменением этого раздела нужно сверять реальные component tokens в `tokens.json`. Для Button доступны ветки primary solid, neutral secondary, neutral outline, neutral ghost, neutral text и danger solid.

### Variant branches

| Variant | Token branch | Назначение |
|---|---|---|
| `primary` | `button/primary/solid/surface/default` | Brand filled action. |
| `secondary` | `button/neutral/secondary/surface/default` | Neutral filled/subtle action. |
| `outline` | `button/neutral/outline/border/default` | Neutral bordered action. |
| `ghost` | `button/neutral/ghost/surface/default` | Transparent default action. |
| `text` | `button/neutral/text/foreground/default` | Inline/low-emphasis action. |
| `destruction` | `button/danger/solid/surface/default` | Danger filled action. |

### Token roles

| Role | Example token | Применение |
|---|---|---|
| Surface default | `button/primary/solid/surface/default` | Background по умолчанию. |
| Surface hover | `button/primary/solid/surface/hover` | Background при hover. |
| Surface pressed | `button/primary/solid/surface/pressed` | Background при active. |
| Surface disabled | `button/primary/solid/surface/disabled` | Background disabled state. |
| Surface loading | `button/primary/solid/surface/loading` | Background loading state. |
| Border default | `button/primary/solid/border/default` | Border по умолчанию. |
| Border hover | `button/primary/solid/border/hover` | Border при hover. |
| Border pressed | `button/primary/solid/border/pressed` | Border при active. |
| Border disabled | `button/primary/solid/border/disabled` | Border disabled state. |
| Border loading | `button/primary/solid/border/loading` | Border loading state. |
| Foreground default | `button/primary/solid/foreground/default` | Label и icon. |
| Foreground disabled | `button/primary/solid/foreground/disabled` | Label и icon disabled state. |
| Foreground loading | `button/primary/solid/foreground/loading` | Label и icon loading state. |
| Spinner foreground | `button/primary/solid/spinner/foreground` | Spinner color. |
| Focus ring | `button/primary/solid/focus/ring` | Видимый фокус. |

Для остальных вариантов сверяйтесь с картой ниже. Список доступных состояний зависит от ветки.

### Карта цветовых назначений

Для `primary` тема подбирает один цвет подписи, связанной иконки и индикатора загрузки. В стандартной Dark белый текст остаётся на кнопке, а синий фон темнеет при наведении и ещё раз при нажатии. Внутренний край толщиной 1 px сохраняет цвет покоя, поэтому силуэт кнопки остаётся видимым на тёмной панели. Внешнее кольцо клавиатурного фокуса работает отдельно. Пример расчёта есть в [карте семантики](../../foundation/color-semantics.md).

В варианте `secondary` рамку задают роли `action/secondary/border/rest` для покоя и загрузки и `action/secondary/border/hover` для наведения и нажатия. Изменение роли рамки поля в Lab должно сохранять цвет кнопки. У `outline` остаётся выраженная рамка.

У кнопки с вариантом `text` цвет текста меняется при наведении и нажатии. Собственных состояний hover и pressed для фона у неё нет. Для `destruction` используется ветка `danger`.

| Токены компонента | Исходное значение |
|---|---|
| `button/primary/solid/surface/default`, `button/primary/solid/surface/loading`, `button/primary/solid/border/default` | `action/primary/fill/rest` |
| `button/primary/solid/border/loading` | `action/primary/fill/rest` |
| `button/primary/solid/border/hover`, `button/primary/solid/border/pressed` | `action/primary/fill/rest` |
| `button/primary/solid/surface/hover` | `action/primary/fill/hover` |
| `button/primary/solid/surface/pressed` | `action/primary/fill/pressed` |
| `button/primary/solid/surface/disabled`, `button/neutral/secondary/surface/disabled`, `button/neutral/outline/surface/disabled` | `disabled/fill` |
| `button/danger/solid/surface/disabled` | `disabled/fill` |
| `button/primary/solid/foreground/default`, `button/primary/solid/foreground/loading`, `button/primary/solid/spinner/foreground` | `action/primary/content` |
| `button/primary/solid/foreground/disabled`, `button/neutral/secondary/foreground/disabled`, `button/neutral/ghost/foreground/disabled` | `disabled/content` |
| `button/neutral/text/foreground/disabled`, `button/neutral/outline/foreground/disabled`, `button/danger/solid/foreground/disabled` | `disabled/content` |
| `button/primary/solid/focus/ring`, `button/neutral/secondary/focus/ring`, `button/neutral/ghost/focus/ring` | `focus/ring` |
| `button/neutral/text/focus/ring`, `button/neutral/outline/focus/ring`, `button/danger/solid/focus/ring` | `focus/ring` |
| `button/primary/solid/border/disabled`, `button/neutral/secondary/border/disabled`, `button/neutral/outline/border/disabled` | `disabled/border` |
| `button/danger/solid/border/disabled` | `disabled/border` |
| `button/neutral/secondary/surface/default`, `button/neutral/secondary/surface/loading` | `action/secondary/fill/rest` |
| `button/neutral/secondary/surface/hover` | `action/secondary/fill/hover` |
| `button/neutral/secondary/surface/pressed` | `action/secondary/fill/pressed` |
| `button/neutral/secondary/border/default`, `button/neutral/secondary/border/loading` | `action/secondary/border/rest` |
| `button/neutral/outline/border/default` | `border/control/rest` |
| `button/neutral/outline/border/loading` | `border/control/rest` |
| `button/neutral/secondary/border/hover`, `button/neutral/secondary/border/pressed` | `action/secondary/border/hover` |
| `button/neutral/outline/border/hover` | `border/control/hover` |
| `button/neutral/outline/border/pressed` | `border/control/hover` |
| `button/neutral/secondary/foreground/default`, `button/neutral/secondary/foreground/loading`, `button/neutral/secondary/spinner/foreground` | `action/secondary/content` |
| `button/neutral/ghost/surface/default`, `button/neutral/ghost/surface/disabled`, `button/neutral/ghost/surface/loading` | `color/transparent` |
| `button/neutral/ghost/border/default`, `button/neutral/ghost/border/hover`, `button/neutral/ghost/border/pressed` | `color/transparent` |
| `button/neutral/ghost/border/disabled`, `button/neutral/ghost/border/loading`, `button/neutral/text/surface/default` | `color/transparent` |
| `button/neutral/text/surface/loading`, `button/neutral/text/border/default`, `button/neutral/text/border/loading` | `color/transparent` |
| `button/neutral/outline/surface/default`, `button/neutral/outline/surface/hover`, `button/neutral/outline/surface/pressed` | `color/transparent` |
| `button/neutral/outline/surface/loading` | `color/transparent` |
| `button/neutral/ghost/surface/hover` | `action/quiet/fill/hover` |
| `button/neutral/ghost/surface/pressed` | `action/quiet/fill/pressed` |
| `button/neutral/ghost/foreground/default`, `button/neutral/ghost/foreground/loading`, `button/neutral/ghost/spinner/foreground` | `content/primary` |
| `button/neutral/text/foreground/hover`, `button/neutral/outline/foreground/default`, `button/neutral/outline/foreground/loading` | `content/primary` |
| `button/neutral/outline/spinner/foreground` | `content/primary` |
| `button/neutral/text/foreground/default`, `button/neutral/text/foreground/pressed`, `button/neutral/text/foreground/loading` | `content/secondary` |
| `button/neutral/text/spinner/foreground` | `content/icon` |
| `button/danger/solid/surface/default`, `button/danger/solid/surface/loading`, `button/danger/solid/border/default` | `action/destructive/fill/rest` |
| `button/danger/solid/border/loading` | `action/destructive/fill/rest` |
| `button/danger/solid/surface/hover`, `button/danger/solid/border/hover` | `action/destructive/fill/hover` |
| `button/danger/solid/surface/pressed`, `button/danger/solid/border/pressed` | `action/destructive/fill/pressed` |
| `button/danger/solid/foreground/default`, `button/danger/solid/foreground/loading`, `button/danger/solid/spinner/foreground` | `action/destructive/content` |

### Отступы и типографика

Боковой отступ стандартной кнопки M берётся из `spacing/control/button-inline/m`, расстояние от иконки до подписи — из `spacing/control/gap`. У варианта `text` боковой отступ равен нулю. Для M кегль и строка берутся из `font/body/base/size` и `font/body/base/lineHeight`. В Lab отдельно настраиваются `root`, `label`, `iconLeft`, `iconRight` и `spinner`.

- Нельзя придумывать Button token names в specs, code, Figma или AI-generated handoff.

---

## 9. Code mapping

| Design concept | Prop / API | Правило |
|---|---|---|
| Variant | `variant` | `primary`, `secondary`, `outline`, `ghost`, `text`, `destruction`. |
| Size | `size` | `s`, `m`, `l`, `xl`. При отсутствии значения действует размер из SedaProvider. |
| Label | `children` | Обязательный видимый текст кнопки. |
| Leading icon | `iconLeft` | Decorative, если смысл уже есть в label. |
| Trailing icon | `iconRight` | Direction, disclosure или continuation. |
| Full width | `fullWidth` | Boolean. |
| Loading | `loading` | Boolean; блокирует repeat activation. |
| Disabled | `disabled` | Boolean; unavailable state. |
| Type | `type` | `button`, `submit`, `reset`; default `button`. |
| Click handler | `onClick` | Для non-submit actions. |

### Contract rules

- `variant` должен быть только documented variant.
- `size` должен быть только documented size.
- Public `variant`, `size` и state vocabulary должны оставаться совместимыми с Icon Button по [Button System](button-system.md).
- Regular Button требует видимый текст.
- Icon-only action должен использовать Icon Button.
- Нельзя передавать raw colors, raw spacing или custom border styles через props.
- Нельзя добавлять ad-hoc variants вроде `success`, `warning`, `link` без system review.

---

## 10. Handoff notes

Handoff для Button должен фиксировать:

- variant и size;
- label text;
- icon name и placement, если icon используется;
- state requirements: default, hover, active, focus, loading, disabled;
- action behavior: submit, click handler, retry, async process или navigation exception;
- `type` value;
- `fullWidth`, если используется;
- loading behavior и requirement сохранять width;
- disabled reason, если причина не очевидна;
- destructive confirmation requirement;
- token branch, используемую для visual variant.

---

## 11. Acceptance criteria

- [ ] Button использует documented variant и size.
- [ ] Button использует реальные component token paths для surface, border, foreground, focus и spinner.
- [ ] Button имеет ясный action label.
- [ ] Root использует native `<button>` semantics.
- [ ] `type` задан явно.
- [ ] Loading blocks repeated activation и сохраняет accessible name.
- [ ] Disabled state не является единственным объяснением недоступного действия.
- [ ] Destruction Button ясно называет рискованное действие и объект.
- [ ] Implementation не вводит raw visual values.

---

## 12. AI usage rules

AI может:

- предложить action label на русском;
- выбрать documented variant и size по контексту;
- подготовить handoff notes и acceptance criteria;
- проверить, не нужен ли Link, Icon Button, Button Group, Toggle или Segmented Control вместо Button;
- сверить token mapping с `tokens.json`.

AI не должен:

- использовать variants вне списка `primary`, `secondary`, `outline`, `ghost`, `text`, `destruction`;
- передавать в React значения `size` вне списка `s`, `m`, `l`, `xl`,
- придумывать props, states, token paths или visual overrides;
- рекомендовать Button для navigation к ресурсу;
- рекомендовать regular Button для icon-only action;
- скрывать missing `type`, unclear label, unsupported variant или raw visual values.

Если требование выходит за contract Button, AI должен пометить его как `Needs system review`.

---

## 13. Examples / Примеры

### Корректно

| Scenario | Usage |
|---|---|
| Save form | `variant="primary"`, `type="submit"`, label `Сохранить`. |
| Cancel in modal | `variant="outline"` или `secondary`, `type="button"`, label `Отмена`. |
| Retry request | `variant="secondary"`, label `Повторить`, `loading=true` while request runs. |
| Delete project | `variant="destruction"`, label `Удалить проект`, confirmation required. |
| Dense toolbar action | `variant="ghost"`, `size="s"`, label `Фильтр`. |

### Требует review

| Scenario | Причина |
|---|---|
| Two primary buttons in one modal footer. | Competing hierarchy. |
| Button label `OK` для destructive action. | Action и object неясны. |
| Custom green success button. | Unsupported variant и token branch. |
| Icon-only regular Button. | Нужно использовать Icon Button. |
| Raw CSS color override. | Нарушает token contract. |

---

## 14. Anti-patterns

- Использовать Button для navigation, когда нужен Link.
- Использовать Link для submit, save, delete, retry или другого action.
- Добавлять несколько primary buttons в один локальный контекст.
- Прятать смысл действия за generic labels: `OK`, `Да`, `Готово` без контекста.
- Использовать `destruction` только потому, что действие визуально важное.
- Убирать focus ring.
- Использовать `disabled` без объяснения причины.
- Заменять loading label spinner без accessible name.
- Создавать custom one-off button colors вне component tokens.

### Runtime: loading geometry (Lab 2.0)

В React-реализации leading slot создаётся только при наличии `iconLeft`. Перед показом центрированного spinner замеряется фактический border box; width/height фиксируются на время loading и возвращаются к authored styles после завершения. Label сохраняет accessible name, но визуально скрыт. Loading блокирует пользовательскую активацию самой кнопки, но нативный `form.requestSubmit(button)` обходит её click-handler. `Form` не перехватывает отправку: приложение должно синхронно защищать `onSubmit` от повторного запроса, включая программную отправку. Матрица геометрии: Light/Dark × S/M/L/XL × три длины label × четыре набора icon slots, допуск 1 px.

### Типографика состояний в Lab

Для текста Button можно отдельно задать семейство, размер, высоту строки, насыщенность и межбуквенный интервал для размеров S–XL, вариантов primary, secondary, outline, ghost, text и destruction и состояний default, hover, focus, active и disabled. Заданные значения хранятся в дополнительном документе состояний отдельно от общих настроек компонента. Пустое значение наследует предыдущее применимое правило; при одновременных состояниях применяются правила наведения, фокуса и нажатия, затем отключения. Во время загрузки текст остаётся доступным названием кнопки, но визуально скрыт, поэтому отдельная типографика loading не предлагается.

Две прежние настройки насыщенности `M / primary / label / hover|focus` остаются в существующем документе и в прежнем редакторе. Они не копируются и не удаляются. При одновременном нажатии отдельное правило active имеет приоритет; если оно не задано, по-прежнему действует сохранённое правило hover или focus. Новый редактор для этих двух координат показывает ссылку на прежнюю панель. Семейство шрифта состояния задаётся безопасным текстовым именем или стеком; ссылка на типографический токен доступна в общих настройках, но не в отдельном правиле состояния. Старые сборки не умеют читать новые координаты дополнительного документа; обратный запуск требует проверки совместимости базы.

## Исполняемая геометрия text — D35

Button text использует высоту строки и Regular вместо корпуса обычного действия. Geometry, размер icon slots, gap и внутренний stroke описаны в [контракте inline action](../../packages/seda-contracts/INLINE-ACTION-CONTRACT.md). Пустые boolean/Fragment icon slots не резервируют место; непрозрачные пользовательские React-компоненты сохраняют ответственность за собственное содержимое. Loading сохраняет фактические размеры, имя и запрет повторной активации. Primary/secondary/text входят в проверяемый compiler scope; остальные визуальные варианты требуют собственной приёмки.
