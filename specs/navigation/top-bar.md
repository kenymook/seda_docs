# Top Bar / Navbar

D55: [реальный API, условные defaults и исполняемый контракт](../../docs/library/TOP-BAR-REVIEW.md). Регистрация контракта не заменяет fresh Figma/visual/platform review.

> **Category** · Navigation
> **Version** · 1.0
> **Status** · experimental / needs-review
> **Owner** · Kenymook
> **Last reviewed** · 2026-10-25 (runtime; fresh Figma review pending)
> **Figma** · [Top Bar](https://www.figma.com/design/Su1jWqKc9TkD1R8f7wHOQU/SEDA-AI--v0.2.0?node-id=7061-410)

---

## 1. Key Principles

### Что это

Top Bar / Navbar — верхняя навигационная зона приложения или раздела. В SEDA AI компонент описывается как часть AI-ready design system framework: спецификация фиксирует назначение, варианты, состояния, token mapping, accessibility, handoff и правила безопасного использования AI-assisted product development.

AI может ускорять черновики структуры навигации, handoff notes и acceptance criteria, но не заменяет дизайнера и разработчика. Финальное решение по информационной архитектуре, приоритетам действий и доступности остаётся за человеком.

### Когда использовать

- Нужна постоянная верхняя зона с brand area, navigation, search, user menu или системными actions.
- Разделу нужен устойчивый page header с title и контекстными actions.
- Нужно показать изменение состояния при scroll или elevated surface.
- Верхняя панель должна связывать текущий экран с глобальной или разделовой навигацией.

### Когда не использовать

- Как hero header или декоративную промо-зону.
- Для длинной вторичной навигации — используйте Sidebar или Tabs.
- Для временного контекстного действия — используйте Drawer, Popover или Toolbar.
- Для перегруженного набора actions, который невозможно отсканировать.

### Принципы

- **Navigation before decoration** — Top Bar должен помогать ориентироваться, а не занимать место ради визуального веса.
- **Priority is explicit** — brand, title, primary navigation, search и user controls имеют понятный порядок.
- **Tokens before visuals** — surface, border, links, items, icons и focus ring берутся из component tokens.
- **Responsive behavior is designed** — collapse, overflow и mobile navigation описываются в handoff.
- **AI assists, system governs** — AI может предложить структуру, но не добавляет новые variants, tokens или arbitrary actions.

---

## 2. Anatomy

| Часть | Обязательность | Назначение |
| --- | --- | --- |
| `root` | да | Контейнер верхней панели и точка применения `variant`, `state`, `size`. |
| `brand` | условно | Логотип или имя продукта/раздела. |
| `title` | условно | Название текущего раздела или страницы. |
| `nav` | условно | Основные ссылки или пункты верхней навигации. |
| `search` | опционально | Поиск по текущему продукту или разделу. |
| `actions` | опционально | Контекстные actions страницы или раздела. |
| `userMenu` | опционально | Профиль, настройки, account actions. |
| `mobileTrigger` | условно | Кнопка открытия mobile navigation или Drawer. |

### Правила anatomy

- В одной панели не смешивайте слишком много равноправных зон: если всё важно, нужна IA-review.
- `brand` не заменяет `title`, если экрану нужен явный page context.
- `actions` должны быть ограничены критичными действиями текущего контекста.
- Search должен иметь понятный scope: глобальный, разделовый или локальный.

---

## 3. Types / Variants

Figma component set: `Top Bar`. Node id: `7061:410`.

| Property | Default | Options | Назначение |
| --- | --- | --- | --- |
| `variant` | `app-bar` | `app-bar`, `application`, `page-header`, `transparent` | Роль панели в layout. |
| `state` | `default` | `default`, `scrolled` | Визуальное состояние поверхности. |
| `size` | `xl` | `s`, `m`, `l`, `xl` | Высота, плотность и масштаб элементов. |

### Variant rules

| Variant | Когда использовать | Ограничения |
| --- | --- | --- |
| `app-bar` | Компактная глобальная панель с brand и системными actions. | Не содержит primary nav; не перегружайте page-specific actions. |
| `application` | App shell с продуктовой навигацией и account actions. | Содержит primary nav; не дублируйте Sidebar без IA-review. |
| `page-header` | Верхняя зона конкретной страницы или раздела, обычно с Breadcrumbs и page controls. | Не должна конкурировать с global nav. |
| `transparent` | Экран, где Top Bar должен лечь поверх контента до scroll. | Требует проверки contrast и `scrolled` state. |

---

## 4. Sizes

| Size | Когда использовать | Handoff rule |
| --- | --- | --- |
| `s` | Плотные интерфейсы, internal tools, компактные dashboards. | Проверьте touch/focus target. |
| `m` | Стандартная верхняя панель для рабочих интерфейсов. | Используйте как базовый размер, если нет особого layout. |
| `l` | Страницы с большим title или несколькими зонами. | Проверьте, что actions не ломают перенос. |
| `xl` | Крупный header или продуктовый app shell. | Не используйте как hero без navigation purpose. |

Размер влияет на плотность, но не меняет роль панели и порядок приоритетов.

---

## 5. States

| State | Значение | Правило |
| --- | --- | --- |
| `default` | Базовое состояние без scroll elevation. | Surface должен быть читаемым на текущем фоне. |
| `scrolled` | Панель получила elevated/разделяющее состояние. | Используйте, когда контент прокручивается под Top Bar. |
| `selected` | Активный navigation item. | Должен отражать текущий route или раздел. |
| `hover` | Наведение на item/action. | Не должен выглядеть как selected. |
| `active` | Нажатие на item/action. | Краткое interaction state. |
| `disabled` | Действие недоступно. | Причина должна быть понятна из контекста. |
| `loading` | Search/actions загружаются. | Loading относится к вложенным controls, а не ко всей панели. |

---

## 6. Behavior

- Top Bar может быть sticky, fixed или static только если это явно описано в layout handoff.
- При scroll `state` меняется на `scrolled`, если требуется отделить панель от контента.
- Keyboard order идёт слева направо: brand/title, nav, search, actions, user menu.
- На mobile лишние navigation items уходят в menu/Drawer, а не исчезают без доступа.
- Если есть search, Enter, Escape, clear и focus behavior описываются по spec Search.
- User menu и overflow menu должны использовать системные Dropdown Menu/Popover.

---

## 7. Accessibility

Компонент следует [foundation/accessibility.md](../../foundation/accessibility.md).

| Требование | Правило |
| --- | --- |
| Landmark | Верхняя глобальная панель может быть `header`; navigation zone — `nav` с `aria-label`. |
| Active route | Текущий item помечается через `aria-current="page"` или эквивалент. |
| Keyboard | Все links/actions доступны по Tab в логичном порядке. |
| Focus | Focus ring видим на links, buttons, menu triggers и search. |
| Contrast | `transparent` state проверяется на контраст поверх реального контента. |
| Responsive | Mobile trigger имеет понятное accessible name. |

### Accessibility checklist

- [ ] Навигационная зона имеет accessible name.
- [ ] Active route программно отмечен.
- [ ] Focus order совпадает с визуальной структурой.
- [ ] Transparent/scrolled states сохраняют контраст.
- [ ] Icon-only actions имеют `aria-label`.
- [ ] Mobile overflow сохраняет доступ ко всем важным navigation items.

---

## 8. Design Tokens

Перед изменением Design Tokens сверяйте реальные component tokens в `tokens.json`.

| Token | Роль | Semantic mapping |
| --- | --- | --- |
| `$collections/components/$modes/Mode 1/top-bar/surface/default` | Фон панели | `surface/panel` |
| `$collections/components/$modes/Mode 1/top-bar/surface/elevated` | Фон при elevation/scroll | `surface/raised` |
| `$collections/components/$modes/Mode 1/top-bar/border/default` | Разделитель панели | `border/outline` |
| `$collections/components/$modes/Mode 1/top-bar/link/foreground/default` | Link default | `content/secondary` |
| `$collections/components/$modes/Mode 1/top-bar/link/foreground/hover` | Link hover | `content/primary` |
| `$collections/components/$modes/Mode 1/top-bar/link/foreground/active` | Link active | `content/primary` |
| `$collections/components/$modes/Mode 1/top-bar/logo/foreground` | Logo foreground | `content/primary` |
| `$collections/components/$modes/Mode 1/top-bar/focus/ring` | Focus indicator | `focus/ring` |
| `$collections/components/$modes/Mode 1/top-bar/title/foreground` | Title foreground | `content/primary` |
| `$collections/components/$modes/Mode 1/top-bar/item/surface/default` | Item surface default | `color/transparent` |
| `$collections/components/$modes/Mode 1/top-bar/item/surface/hover` | Item surface hover | `action/quiet/fill/hover` |
| `$collections/components/$modes/Mode 1/top-bar/item/surface/active` | Item surface active | `action/quiet/fill/pressed` |
| `$collections/components/$modes/Mode 1/top-bar/item/surface/selected` | Item surface selected | `selection/neutral/fill/rest` |
| `$collections/components/$modes/Mode 1/top-bar/item/foreground/default` | Item text default | `content/secondary` |
| `$collections/components/$modes/Mode 1/top-bar/item/foreground/hover` | Item text hover | `content/primary` |
| `$collections/components/$modes/Mode 1/top-bar/item/foreground/selected` | Item text selected | `content/primary` |
| `$collections/components/$modes/Mode 1/top-bar/item/foreground/disabled` | Item text disabled | `disabled/content` |
| `$collections/components/$modes/Mode 1/top-bar/item/icon/default` | Item icon default | `content/icon` |
| `$collections/components/$modes/Mode 1/top-bar/item/icon/hover` | Item icon hover | `content/primary` |
| `$collections/components/$modes/Mode 1/top-bar/item/icon/selected` | Item icon selected | `content/primary` |
| `$collections/components/$modes/Mode 1/top-bar/item/icon/disabled` | Item icon disabled | `disabled/content` |

### Token gaps

- Если нужен отдельный token для shadow или blur в `transparent` mode, фиксируйте `Token gap`.
- Не используйте raw colors для transparent/scrolled contrast.
- Component tokens являются source of truth для Figma, code и handoff.

---

## 9. Code mapping

| Design concept | Suggested prop / API | Правило |
| --- | --- | --- |
| Variant | `variant` | Только `app-bar`, `application`, `page-header`, `transparent`. |
| State | `state` или derived `scrolled` | `scrolled` вычисляется из scroll state. |
| Size | `size` | Только `s`, `m`, `l`, `xl`. |
| Navigation | `items` | Массив с `href`, `label`, optional `icon`, `selected`, `disabled`. |
| Actions | `actions` | Только действия текущего контекста. |
| Search | `searchProps` | Следует Search spec. |
| User menu | `userMenu` | Следует Dropdown Menu/Popover contract. |

### Contract rules

- Code API должен явно маппить Figma `variant`, `state`, `size`.
- Unsupported layout zones помечаются как `Needs system review`.
- Top Bar не должен принимать arbitrary color props вместо tokens.

---

## 10. Handoff notes

| Что передать | Почему важно |
| --- | --- |
| Figma component и node id: `7061:410` | Позволяет сверить design/code mapping. |
| `variant`, `state`, `size` | Определяет роль и вид панели. |
| IA: brand, title, nav, search, actions, user menu | Убирает спор о приоритетах. |
| Active route и disabled rules | Нужны для навигации и accessibility. |
| Sticky/fixed/static behavior | Влияет на layout и scroll. |
| Mobile overflow/collapse | Предотвращает потерю navigation items. |
| Token mapping и token gaps | Сохраняет связь с Design Tokens. |

### Acceptance criteria

- Top Bar использует только documented variants.
- Active route видим и программно доступен.
- Transparent/scrolled states сохраняют контраст.
- Keyboard order логичен и покрывает все actions.
- Mobile behavior не скрывает важную навигацию.
- AI-generated handoff не добавляет новые zones, variants или token names без review.

---

## 11. AI usage rules

- AI может предложить структуру навигации, labels, action priority и handoff notes.
- AI должен сверять `tokens.json` перед изменением раздела Design Tokens.
- AI не должен использовать Top Bar как hero, Toolbar, Sidebar или Drawer.
- AI не должен придумывать новые `variant`, `state`, `size`, colors или arbitrary props.
- AI обязан помечать unclear IA, missing active route, mobile overflow gap и contrast risk как `Needs system review`.
- AI может подготовить acceptance criteria, но человек утверждает финальную IA.

---

## 12. Examples

### Корректно

| Сценарий | Почему |
| --- | --- |
| `app-bar`, `m` с brand, primary nav, search и user menu. | Есть устойчивая верхняя навигация приложения. |
| `page-header`, `l` с title и двумя actions страницы. | Действия привязаны к текущему экрану. |
| `transparent` с переходом в `scrolled`. | Surface меняется при прокрутке и сохраняет читаемость. |

### Требует review

| Сценарий | Риск |
| --- | --- |
| Top Bar с 12 actions. | Нужен action prioritization или overflow pattern. |
| Transparent поверх непредсказуемого контента. | Высокий риск недостаточного контраста. |
| Top Bar как единственный контейнер вторичной навигации. | Нужны Tabs или Sidebar. |

---

## 13. Anti-patterns

- Использовать Top Bar как декоративный hero.
- Скрывать active route только цветом без semantic state.
- Перегружать панель actions разных уровней.
- Убирать navigation items на mobile без доступного overflow.
- Добавлять custom background, blur, shadow или item colors без system review.

## React runtime — experimental, 25.10.2026

Public `TopBar`, `TopBarProps`, `TopBarItem` from installed `@seda-ai/ui`. Actual consumers: Files page-header (wide gutter), Building page-header and Chat app-bar. Existing action handlers, content and save/request ownership stay with each application. No new token or compiler registry entry; the eleven executable instance contracts remain separate from this foundation-backed runtime.

API: required accessible `label`; `as=header|div` (header default); variants app-bar (default), application, page-header, transparent; state default/scrolled. Size inherits SedaProvider (M outside provider), or explicit S/M/L/XL. This inheritance intentionally differs from the historical Figma XL default. Named slots: brand, title, leading, breadcrumbs, search, actions, userMenu. String title uses public Text; `titleAs=span|h1|h2|h3`; rich title owns its heading semantics. Empty context is rejected. Search is a slot for a real owned TextField, not an unimplemented Search export.

Additive `gutter=compact|regular|wide` uses foundation12/16/24 px, default regular: Files needs alignment with its24 px content, while document/chat use16 px. Root X adds the common extra inline padding. Base min-height S/M/L/XL is44/52/60/68 px (page-header40/48/56/64), base Y6/8/10/12 px (page-header5.5/7.5/9.5/11.5). Root Y adds common extra block padding. The half-pixel optical inset preserves the existing48 px document header with32 px controls and a1 px border. These fallback surface dimensions are experimental, not a new certified profile. Controls retain their own provider contracts. No nested arbitrary color/radius override API.

Application requires nonempty `items` and `navigationLabel`; transparent optionally accepts them. App-bar/page-header exclude primary items. Each item requires unique id, visible label and real href; optional original Icon, selected, disabled, target `_self|_blank` and native anchor onClick. One current route, never disabled. Link uses an approved TopBar token view; standalone Link remains unchanged. Modified clicks/native destination behavior survive; application owns SPA interception/business guards.

Inline navigation scrolls locally and reveals keyboard focus in LTR/RTL, including density and direction changes. Explicit `navigationPresentation=dialog` requires opening/closing labels and uses real Button + Modal. Initial focus is current/first available item; Escape and closing restore focus. Normal selection closes; modified click preserves native behavior. Switching dialog→inline closes and repairs removed focus, without stealing focus from outside the component. Owner chooses responsive presentation; actions are never silently hidden/cloned into a menu. Long dialog labels wrap. Slots wrap at constrained widths.

State `scrolled` is supplied by the owner of the actual scrolling region; no window listener. Files binds its own main scroll and sticky header. Surface/border/title/navigation/focus/icon roles come from existing Top Bar tokens; transparent default retains the real backdrop and scrolled uses the elevated surface role. No invented shadow/blur. Forced colors receive visible borders/current-route outlines. Focus/contrast and browser tests supplement, but do not replace screen-reader/native desktop review.

Figma context7061:410 was requested on25.10.2026; service rejected it due Starter quota. No fresh Figma pixel/variant acceptance is claimed. Installed React18/19 consumer and actual-workspace evidence are recorded in reports/2026-10-25-top-bar.md, including selected matrix bounds and remaining limitations.


## Owner Design defaults — D104

`root` задаёт отступы, gap, minHeight, радиус и толщину существующей границы. `context`, `navigation`, `leading`, `actions`, `user` управляют только своей компоновкой. `brand` и `title` меняют типографику лишь Text, который TopBar создаёт из строки; переданные React-компоненты сохраняют свои recipes. Navigation отсутствует у app-bar/page-header; route, scrolling, dialog и вложенные controls остаются отдельными владельцами.
