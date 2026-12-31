# Avatar

> **Category** · Data Display
> **Version** · 1.0
> **Status** · ready
> **Owner** · Kenymook
> **Last reviewed** · 2026-05-28
> **Figma** · [Avatar](https://www.figma.com/design/Su1jWqKc9TkD1R8f7wHOQU/SEDA-AI--v0.2.0?node-id=61-4220), [Avatar group](https://www.figma.com/design/Su1jWqKc9TkD1R8f7wHOQU/SEDA-AI--v0.2.0?node-id=473-8735)
> **Foundation** · `accessibility.md`, `content.md`, `iconography.md`, `tokens.md`

---

## 1. Key Principles / Принципы использования

### Что это

Avatar — визуальное представление пользователя, команды, AI-агента или другой идентифицируемой сущности. Он помогает быстро распознавать участников в списках, карточках, таблицах, чатах и навигации.

В SEDA AI Avatar не является декоративной картинкой. Он должен быть связан с конкретной сущностью, иметь fallback chain, доступное имя и стабильные размеры.

### Когда использовать

Используйте Avatar, когда:

- нужно показать пользователя, участника, автора, команду или AI-агента;
- рядом с именем нужен быстрый визуальный идентификатор;
- несколько участников отображаются в Avatar Group;
- статус присутствия или верификации относится к конкретной сущности;
- изображение может быть недоступно и нужен fallback.

### Не используйте

Не используйте Avatar, когда:

- элемент не представляет конкретную сущность;
- нужна иконка категории, файла или действия — используйте icon component;
- изображение несет самостоятельный контент, который нужно рассмотреть;
- статус можно понять только по цветной точке без text alternative;
- Avatar используется как декоративный паттерн без доступного имени.

### Основные принципы

- **Identity before image** — Avatar представляет сущность, а не просто фото.
- **Fallback is required** — image fallback chain обязателен: image -> initials -> icon.
- **Deterministic color** — initials color должен быть устойчивым для одной сущности.
- **Size is systematic** — используйте documented sizes, не масштабируйте произвольно.
- **Status needs text** — индикатор присутствия или верификации должен иметь доступное описание.
- **AI drafts, human validates** — AI может подготовить fallback и labels, но человек проверяет privacy, naming и accessibility.

### Связанные спецификации

- [Badge](../data-display/badge.md) — статусы и счетчики рядом с Avatar.
- [Card](../data-display/card.md) — карточки пользователей и сущностей.
- [Table](../data-display/table.md) — Avatar в строках таблицы.
- [Chat Bubble](../data-display/chat-bubble.md) — автор сообщения.

---

## 2. Anatomy / Анатомия

| Часть | Обязательность | Назначение |
|---|---:|---|
| `container` | Да | Круглая или заданная форма Avatar. |
| `image` | Условно | Фото или изображение сущности. |
| `initials` | Условно | 1-2 символа fallback. |
| `icon` | Условно | Fallback icon, если нет image и initials. |
| `indicator` | Нет | Online, busy, away, offline или verification status. |
| `label` | Условно | Видимое имя в Avatar Block. |
| `description` | Нет | Role, email, metadata в Avatar Block. |

### Правила анатомии

- Один Avatar показывает один identity source.
- `image`, `initials` и `icon` не отображаются одновременно как основные слоты.
- `indicator` относится к сущности, а не к container.
- Avatar Group использует несколько Avatar и overflow item, а не отдельную картинку.
- Avatar Block состоит из Avatar + label + description, но не меняет правила самого Avatar.

---

## 3. Types / Variants / Варианты

| Variant | Когда использовать | Правило |
|---|---|---|
| `image` | Есть валидное изображение сущности. | Нужен alt или accessible name. |
| `initials` | Изображение отсутствует, но есть имя. | Использовать 1-2 символа. |
| `icon` | Нет изображения и надежных initials. | Использовать fallback icon. |
| `ai` | Сущность является AI-агентом или AI-generated actor. | Использовать AI surface/foreground tokens. |
| `brand` | Сущность связана с brand/team identity. | Не использовать для произвольного декора. |

### Composite variants

| Variant | Когда использовать | Правило |
|---|---|---|
| `Avatar Group` | Несколько участников в компактной области. | Ограничить max visible и показать overflow. |
| `Avatar Block` | Avatar + имя + secondary text. | Label остается текстом, не прячется в Avatar. |
| `Avatar Add Button` | Добавление участника. | Это action, нужен button semantics. |
| `Avatar More Button` | Overflow `+N`. | Нужен accessible label со списком/количеством. |

### Indicators

| Indicator | Назначение | Token mapping |
|---|---|---|
| `online` | Пользователь доступен. | `avatar/status/online` |
| `busy` | Пользователь занят. | `avatar/status/busy` |
| `away` | Пользователь отошел. | `avatar/status/away` |
| `offline` | Пользователь недоступен. | `avatar/status/offline` |
| `verified` | Сущность подтверждена. | Использовать icon + accessible label. |

---

## 4. Sizes / Размеры

Avatar использует named size scale, чтобы public API оставался системным и не протекал numeric implementation detail. Pixel diameter фиксируется в contract table.

| Size | Диаметр | Типичный контекст |
|---|---:|---|
| `xxs` | 16px | Compact metadata, dense table. |
| `xs` | 20px | Inline user mention. |
| `s` | 24px | Table cell, compact list. |
| `m` | 32px | Default list item. |
| `l` | 40px | Card, comment, chat. |
| `xl` | 48px | Profile summary. |

### Правила размеров

- Не используйте произвольный scale transform для Avatar.
- Indicator size и offset зависят от Avatar size.
- В Avatar Group все элементы используют один size.
- В table/list Avatar не должен менять row height непредсказуемо.

---

## 5. States / Состояния

| Состояние | Когда возникает | Правило |
|---|---|---|
| `default` | Avatar отображается без интерактивности. | Использует image, initials или icon. |
| `loading` | Изображение загружается. | Можно показать skeleton или fallback до загрузки. |
| `fallback` | Image недоступен. | Переход к initials, затем icon. |
| `hover` | Avatar кликабелен. | Показывать только если есть action. |
| `focus` | Avatar как button/link получил фокус. | Используется focus ring. |
| `selected` | Avatar выбран в группе/списке. | Selection state не только цветом. |
| `disabled` | Сущность или action недоступны. | Используются disabled tokens. |
| `status-online` | Indicator online. | Нужен text alternative. |
| `status-busy` | Indicator busy. | Нужен text alternative. |
| `status-away` | Indicator away. | Нужен text alternative. |
| `status-offline` | Indicator offline. | Нужен text alternative. |

---

## 6. Behavior / Поведение

### Fallback chain

- Если `image.src` валиден, показывается image.
- Если image не загрузился, используется initials.
- Если initials нельзя построить, используется fallback icon.
- Fallback не должен менять размер Avatar.
- Ошибка загрузки изображения не должна показываться пользователю как broken image.

### Initials

- Initials строятся из display name, а не из email, если display name доступен.
- Используйте 1-2 символа.
- Для одной сущности initials color должен быть детерминированным.
- Не используйте initials как единственный источник identity, если рядом нет имени в сложном контексте.

### Interactive Avatar

- Avatar становится интерактивным только если открывает профиль, меню или selection.
- Интерактивный Avatar должен быть `<button>` или `<a>`.
- Avatar с меню должен передавать `aria-haspopup` и open state на trigger.
- Avatar без действия не получает hover/focus styles.

### Avatar Group

- Показывайте ограниченное количество участников, затем overflow `+N`.
- Overflow item должен раскрывать список или вести в область участников.
- Порядок участников должен быть осмысленным: owner, active users, recent users или product-defined sort.
- Перекрытие Avatar не должно скрывать важные indicators без правила.

---

## 7. Accessibility

| Сценарий | Рекомендация | Правило |
|---|---|---|
| Image Avatar рядом с видимым именем | `alt=""` допустим. | Чтобы не дублировать имя. |
| Image Avatar без видимого имени | `alt` с именем сущности. | Сущность должна быть озвучена. |
| Initials/Icon Avatar | `aria-label` или связанный visible label. | Initials сами по себе недостаточны. |
| Interactive Avatar | `<button>` или `<a>`. | Нужен accessible name. |
| Status indicator | Text alternative. | Не передавать статус только цветом. |
| Avatar Group overflow | Accessible label. | Например: "Еще 5 участников". |

### Accessibility checklist

- [ ] У Avatar есть accessible name, если рядом нет видимого имени.
- [ ] Изображение не дублирует видимый label без необходимости.
- [ ] Fallback initials/icon не ломают доступность.
- [ ] Indicator имеет text alternative.
- [ ] Interactive Avatar доступен с клавиатуры.
- [ ] Focus state видим.
- [ ] Avatar Group overflow доступен screen reader пользователю.

---

## 8. Design Tokens

Перед изменением этого раздела нужно сверять реальные component tokens в `tokens.json`. Для Avatar доступны component tokens в namespace `avatar`.

| Component token | Роль | Semantic token |
|---|---|---|
| `avatar/surface/fallback` | Фон до загрузки изображения, при ошибке, для инициалов и иконки. | `surface/subtle` |
| `avatar/surface/default` | Подложка загруженного изображения. | `surface/subtle` |
| `avatar/surface/brand` | Фон brand Avatar. | `highlight/fill` |
| `avatar/surface/ai` | Фон AI Avatar. | `highlight/fill` |
| `avatar/surface/disabled` | Фон disabled Avatar. | `disabled/fill` |
| `avatar/foreground/fallback` | Текст или icon fallback. | `content/secondary` |
| `avatar/foreground/onBrand` | Текст на brand surface. | `highlight/content` |
| `avatar/foreground/onAi` | Текст на AI surface. | `highlight/content` |
| `avatar/foreground/disabled` | Текст disabled Avatar. | `disabled/content` |
| `avatar/border/default` | Border для Avatar Group. | `surface/panel` |
| `avatar/border/selected` | Border selected Avatar. | `selection/indicator` |
| `avatar/border/focus` | Border focus Avatar. | `focus/ring` |
| `avatar/focus/ring` | Focus ring. | `focus/ring` |
| `avatar/status/online` | Online status icon. | `feedback/success/content` |
| `avatar/status/busy` | Busy status icon. | `feedback/error/content` |
| `avatar/status/away` | Away status icon. | `feedback/warning/content` |
| `avatar/status/offline` | Offline status icon. | `content/icon` |

Token gap: отдельные component tokens для size dimensions, indicator size, group overlap, skeleton surface и shape radius пока не выделены. До появления таких tokens используйте documented size table и foundation rules.

---

## 9. Code mapping

| Concept | Prop / API | Правило |
|---|---|---|
| Source | `src` | URL изображения. |
| Name | `name` | Используется для alt, aria-label и initials. |
| Alt text | `alt` | Явное описание изображения, если рядом нет видимого имени. |
| Initials | `initials` | Override, если нужно вручную задать fallback. |
| Size | `size` | `xxs`, `xs`, `s`, `m`, `l`, `xl`. |
| Variant | `variant` | `image`, `initials`, `icon`, `brand`, `ai`. |
| Shape | `shape` | `circle` по умолчанию; другие формы требуют documented use case. |
| Status | `status` | `online`, `busy`, `away`, `offline`. |
| Status label | `statusLabel` | Доступное описание статуса, если status видим. |
| Selected | `selected` | Для selectable contexts. |
| Disabled | `disabled` | Отключает interactive behavior. |
| Loading | `loading` | Состояние загрузки изображения или identity data. |
| Click | `href` или `onClick` | Только для interactive Avatar. |
| Group max | `maxVisible` | Для Avatar Group overflow. |

### Contract rules

- `name` обязателен, если рядом нет видимого label или если нужно построить initials.
- `src` без fallback не допускается.
- `status` требует `statusLabel`, если статус не описан видимым текстом рядом.
- `href` и `onClick` не используются одновременно.
- Interactive Avatar должен рендериться как `<a>` для navigation или `<button>` для action/menu.
- Avatar Group должен иметь `maxVisible`, overflow label и стабильный порядок участников.
- Не передавайте персональные фото, если продуктовый контекст или privacy rule этого не разрешает.

---

## 10. Handoff notes

Handoff для Avatar должен фиксировать:

- какую сущность представляет Avatar;
- источник изображения и fallback chain;
- `alt` или правило decorative image, если рядом есть видимое имя;
- size и variant;
- правила initials и deterministic color;
- status indicator и accessible text;
- loading behavior для изображения или identity data;
- interactive behavior, если Avatar кликабелен;
- Avatar Group ordering, max visible и overflow behavior;
- privacy constraints для пользовательских фото;
- token mapping и token gaps.

---

## 11. Acceptance criteria

- [ ] Avatar связан с конкретной сущностью.
- [ ] Fallback chain описан и не ломает layout.
- [ ] `alt` или `aria-label` соответствуют видимому имени и не дублируют его без необходимости.
- [ ] Size взят из documented size table.
- [ ] Loading/error image state не показывает broken image.
- [ ] Interactive Avatar доступен с клавиатуры.
- [ ] Status indicator имеет text alternative.
- [ ] Avatar Group имеет max visible и overflow behavior.
- [ ] Avatar Group overflow сообщает количество скрытых участников.
- [ ] Изображение имеет корректный alt или декоративный `alt=""`.
- [ ] Token mapping соответствует documented Avatar component tokens из `tokens.json`.

---

## 12. AI usage rules

AI может:

- предложить fallback chain для Avatar;
- проверить наличие accessible name и status text;
- подготовить Avatar Group overflow rules;
- проверить, есть ли privacy или consent constraints для пользовательских изображений;
- проверить, не дублирует ли `alt` видимое имя без необходимости;
- найти сценарии, где нужна иконка вместо Avatar.

AI не должен:

- использовать Avatar как декоративный элемент без сущности;
- генерировать персональные фото или identity data без источника;
- передавать статус только цветом;
- добавлять новые token paths без `Token gap`;
- делать Avatar интерактивным без описанного действия.
- использовать `src` без fallback chain;
- добавлять status indicator без `statusLabel` или видимого текстового статуса.

Если Avatar связан с privacy, identity verification или AI-agent representation, AI должен пометить сценарий как `Needs system review`.

---

## 13. Примеры

### Корректно

| Сценарий | Почему корректно |
|---|---|
| Avatar + имя автора в комментарии. | Avatar поддерживает идентификацию сущности. |
| Avatar Group в карточке проекта. | Показывает участников и overflow. |
| AI Avatar с отдельным variant. | AI-сущность визуально отличима и описана. |

### Требует проверки

| Сценарий | Что проверить |
|---|---|
| Avatar без имени в таблице. | Есть ли accessible name и не теряется ли identity. |
| Online indicator без текста. | Нужен text alternative. |
| Кликабельный Avatar с внутренним menu. | Описаны ли aria-haspopup и focus behavior. |

---

## 14. Anti-patterns

- Использовать Avatar для категории или действия вместо icon.
- Показывать broken image без fallback.
- Использовать случайный цвет initials, меняющийся между сессиями.
- Передавать online/busy/away только цветом.
- Делать Avatar кликабельным без hover/focus/keyboard rules.
- Масштабировать Avatar произвольно вне documented sizes.


## 15. React runtime — experimental, 25.10.2026

Статус ready в начале относится к сохранённой дизайн-спецификации. Публичные Avatar/AvatarGroup в @seda-ai/ui имеют собственную, пока экспериментальную приёмку. Это не новый executable instance contract общего registry.

Avatar требует name. src загружается браузером; цепочка image → initials → оригинальный SEDA user glyph не показывает broken image и сохраняет диаметр. До загрузки виден fallback. Ключ изображения и проверка текущего committed source защищают от поздних load/error прежнего src. Source guard меняется в layout effect после commit; при приостановленном transition/Suspense render старое, ещё смонтированное изображение сохраняет право завершить загрузку. Повтор того же упавшего URL требует смены src или React key владельцем. Initials вычисляются из первых букв первого/последнего слова Unicode NFC; произвольная emoji-идентичность без букв получает glyph. Это не полная locale/IME-сертификация. Явные initials допускают0–2 буквенно-цифровые группы; пустая строка выбирает glyph. ai без override использует исходный AI glyph.

| API | Текущее правило |
| --- | --- |
| name, src, alt, initials | name обязателен; alt по умолчанию name. alt="" убирает дублирование соседнего имени; status/selected при этом сохраняют текстовую альтернативу. |
| variant | image/initials/icon/brand/ai; по умолчанию image при src, иначе initials. initials/icon не запрашивают src. |
| size | xxs16/xs20/s24/m32/l40/xl48. По умолчанию следует controlSize SedaProvider. |
| shape | Только circle. X/Y, textScale и множитель radius не растягивают identity frame. Изображение, initials и glyph вписываются в именованный диаметр; это identity scale, не font scale подписи. |
| status, statusLabel | online/busy/away/offline требуют явного statusLabel. Индикатор не меняет frame; имя/status доступны через aria-label, status также имеет hover title. |
| selected, selectedLabel | Border + видимый исходный check glyph. Static и link Avatar добавляют `selectedLabel` к доступному имени; по умолчанию это «Выбран» для совместимости. Передайте локализованный непустой `selectedLabel`, если язык приложения другой. Action Avatar с явным selected объявляет состояние через `aria-pressed` без добавления текста к имени; обычный action не объявлен toggle. `selectedLabel` можно передать до выбора; его текст используется только для выбранных static/link Avatar. |
| href / onClick | Взаимоисключающие native link/button; статический Avatar — named image, без tabindex/hover action. |
| disabled, loading | Блокируют собственное действие через aria-disabled и guards, сохраняя фокус. loading показывает fallback. Малые interactive диаметры имеют расширенную pointer area минимум24px; OS/AT приёмка ещё открыта. |
| AvatarGroup | label/items/maxVisible/overflowLabel обязательны; items имеют уникальные id и name. Порядок принадлежит приложению. Size s/m/l/xl сохраняет target overflow≥24px. |
| onOverflow | Обязателен при скрытых участниках; native button +N сообщает полное число и ведёт к настоящему списку/области. Никаких фиктивных кликов. |

Базовые цвета задаёт группа `avatar/*`. Два CSS-алиаса --avatar-foreground-on-brand/on-ai указывают на исходные components.avatar.foreground.onBrand/onAi: importer paths не переименованы. Полная цепочка записана в profiles.json; отсутствие alias leaf останавливает сборку. Метка выбора использует `selection/solid/fill` для фона и `selection/solid/content` для галочки во всех шести размерах. Цвет рамки аватара управляется отдельно. Диаметры, круг, status размеры и group gap4 — documented foundation fallback, не новые tokens. Group не перекрывает status-dot соседним Avatar.

В пилоте реальные Avatar стоят у пространства, проектов и участников; AvatarGroup ведёт к таблице команды и снимает её фильтры. Персональные фото не генерируются, новые пользовательские данные/онлайн-статусы не выдумываются. Публичный gallery AI пример не является настоящим AI provider. Privacy/verification и AI identity требуют отдельной системной приёмки. Fresh Figma, полная локализация, все target OS/AT и Avatar Block/Add Button отдельными exports ещё открыты.

### D66 — подложка загруженного изображения

У `variant="image"` после успешной нативной загрузки изображения подложка читает существующий `avatar/surface/default`. Она видна через прозрачные области изображения. `avatar/surface/fallback` применяется до загрузки, при `loading`, при ошибке и у `initials` / `icon`. У `brand` и `ai` сохраняются собственные поверхности, даже если передан `src`; `disabled` имеет приоритет над подложкой готового изображения. Новые props, variants и токены не добавляются.

Ранее загруженный `image` продолжал использовать `avatar/surface/fallback`, поэтому изменение владельцем `avatar/surface/default` не влияло на реальную подложку. Теперь оба назначения работают независимо. Если владелец настраивал только `avatar/surface/fallback` и ожидает тот же цвет под прозрачной фотографией, он должен явно назначить ту же семантическую роль также `avatar/surface/default`. Непрозрачные изображения визуально не меняются.

Проверка использует установленный пакет, реально декодированное прозрачное SVG и измеренный пиксель PNG. Отдельно проверяются загрузка, ошибка, поздние события прежнего `src`, возврат к тому же URL, незавершённый React transition, состояния `brand` / `ai` / `disabled`, status, собственные действия и forced colors. Это проверка конкретного поведения и привязок; она не означает визуальную или OS/AT приёмку всей библиотеки.

## Owner design defaults — D101
Поддерживаются XXS/XS/S/M/L/XL, независимо от control padding. Font family/size/weight/line-height/letter-spacing, diameter, border, glyph/status/selection size меняются отдельно; круглая форма сохраняется. При custom typography runtime измеряет реальные initials и увеличивает круг до вместимого размера, включая смену fonts. Без owner rules named diameter не меняется.

