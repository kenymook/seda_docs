# Chat Bubble

### Оптические размеры · 0.13.0

Обычная текстовая реплика M без вложений, переноса и потока до 80 символов включительно получает текст 14/22, поля 10 × 12 px и радиус 20 px при базовых настройках. Длинные сообщения и ответы AI сохраняют основную типографику 16/24. Правило не зависит от ширины окна и не требует измерений DOM.


**D103 · Owner defaults (experimental).** Owner scopes адресуются appearance bubble/neutral/plain; sender и delivery/streaming остаются props. Доступны message flow/surface spacing, собственные author/source/text/timestamp/status/code/file Typography и actions/reactions spacing. Radius/border скрыты для plain. Вложенные Avatar/Button/Link/медиа сохраняют свои recipes и lifecycle. Сохранение использует отдельный CAS-документ component-design. Полная visual/platform/AT приёмка не заявляется.

Настройка `text` применяется к plain text и body-тексту rich content: SEDA Text с ролью `body/*`, обычным абзацам и спискам. Heading, code/file slots и вложенные SEDA-компоненты сохраняют собственные правила. Вложенный Provider ограничивает область owner-настроек. Классы `seda-*` зарезервированы для анатомии библиотеки; consumer использует собственное пространство имён.

> **Category** · Data Display
> **Version** · 1.1
> **Status** · needs-review (runtime experimental)
> **Owner** · Kenymook
> **Last reviewed** · 2026-10-25
> **Figma** · [Chat Bubble](https://www.figma.com/design/Su1jWqKc9TkD1R8f7wHOQU/SEDA-AI--v0.2.0?node-id=7063-1570)
> **Foundation** · `accessibility.md`, `content.md`, `iconography.md`, `motion.md`, `tokens.md`

---

## 1. Key Principles / Принципы использования

### Что это

Chat Bubble — компонент отображения одного сообщения внутри conversational UI. Он показывает содержимое сообщения, автора или направление, время, статус доставки и дополнительные действия вроде copy, retry, reaction или feedback.

В SEDA AI Chat Bubble является message contract, а не спецификацией всего чата. Он не описывает thread layout, input composer, moderation workflow или AI safety policy целиком. AI может помогать структурировать сообщение и handoff, но правила авторства, доступности, токенов и AI-label остаются системными.

### Когда использовать

Используйте Chat Bubble, когда нужно показать:

- одно сообщение пользователя, оператора, AI-ассистента или системного actor;
- ответ поддержки внутри chat thread;
- AI-generated response с явной маркировкой;
- сообщение с вложением, ссылкой, кодом или rich content;
- отправляемое, доставленное, прочитанное или ошибочное исходящее сообщение;
- последовательность grouped messages от одного автора.

### Не используйте

Не используйте Chat Bubble, когда:

- нужно описать весь chat screen или thread — используйте отдельный page/pattern spec;
- нужен input composer — используйте Text Area, Button и composer pattern;
- сообщение является toast/alert feedback — используйте Toast или Alert;
- нужно показать audit log, историю статусов или события — используйте Timeline или Table;
- содержимое не является conversational message;
- AI response нельзя отличить от human message, если это важно для доверия и проверки.

### Основные принципы

- **One bubble, one message** — один Chat Bubble описывает одно сообщение.
- **Authorship is explicit** — incoming, outgoing, AI и system messages не должны определяться только выравниванием.
- **Status is readable** — delivery/error/read state должен иметь текст или accessible label.
- **AI output is labelled** — AI-generated content обозначается, если пользователь должен понимать источник.
- **Grouped messages reduce noise** — avatar, author и timestamp можно группировать, но смысл не должен теряться.
- **Nested actions own interaction** — copy, retry, reaction и attachment actions используют свои component contracts.
- **Tokens before visuals** — surface, foreground, timestamp и action icons берутся из `chat-bubble` tokens.
- **AI assists, system governs** — AI не придумывает sender variants, status tokens или raw colors.

### Связанные спецификации

- [Avatar](avatar.md) — автор сообщения.
- [Button](../actions/button.md) — retry, submit, feedback actions.
- [Icon Button](../actions/icon-button.md) — copy, react, more actions.
- [Link](../actions/link.md) — ссылки внутри сообщения.
- [Text Area](../inputs/text-area.md) — composer input.
- [Toast](../feedback/toast.md) — transient feedback вместо message bubble.

---

## 2. Anatomy / Анатомия

| Часть | Обязательность | Назначение |
|---|---:|---|
| `root` | Да | Контейнер одного сообщения в списке. |
| `bubble` | Да | Визуальная поверхность сообщения. |
| `content` | Да | Текст, изображение, файл или audio content в текущем Figma contract; code/rich описаны как roadmap content model. |
| `avatar` | Условно | Автор incoming, AI или multi-author message. |
| `author` | Условно | Имя автора, если оно не очевидно из thread context. |
| `timestamp` | Нет | Время отправки, изменения или доставки. |
| `deliveryStatus` | Условно | Figma variants: `sent`, `delivered`, `read`, `error`; `sending`, `edited`, `streaming` остаются product/code states до отдельного variant pass. |
| `actions` | Нет | Copy, retry, react, download, open, feedback. |
| `reactions` | Нет | Сводка реакций на сообщение. |

### Правила анатомии

- `content` обязателен для каждого сообщения.
- `author` обязателен, если в thread есть несколько авторов кроме current user.
- `timestamp` можно группировать, но он должен быть доступен по pattern rule.
- `deliveryStatus` должен иметь readable text или accessible label.
- `actions` не должны быть доступны только при hover; нужен keyboard path.
- Bubble tail не является обязательным и не должен быть единственным сигналом направления.

---

## 3. Types / Variants / Варианты

### Sender variants

| Variant | Назначение | Правило |
|---|---|---|
| `incoming` | Сообщение от другого пользователя или оператора. | Требует author/avatar, если thread не дает контекст. |
| `outgoing` | Сообщение текущего пользователя. | Обычно показывает delivery status. |
| `ai` | AI-generated message или ответ AI-agent. | Требует AI label, если источник важен для trust/review. |
| `system` | Системное сообщение внутри thread. | Использовать нейтральный pattern; отдельные system tokens пока не выделены. |

### Content variants

| Content type | Назначение | Правило |
|---|---|---|
| `text` | Plain или formatted text. | Default. |
| `image` | Изображение внутри сообщения. | Нужен alt text или decorative decision. |
| `file` | Вложенный файл. | Нужны имя, тип/размер и action. |
| `audio` | Голосовое сообщение. | Нужны controls и transcript policy. |
| `code` | Код или технический output. | Roadmap: пока не является Figma variant; нужен отдельный code block/content contract. |
| `rich` | Смешанный контент. | Roadmap: пока не является Figma variant; нужна явная content model. |

### Group position

| Position | Назначение | Правило |
|---|---|---|
| `single` | Отдельное сообщение. | Показывать metadata по необходимости. |
| `first` | Первое сообщение в группе автора. | Может показывать avatar/author. |
| `middle` | Среднее сообщение группы. | Уменьшить повтор metadata. |
| `last` | Последнее сообщение группы. | Может показывать timestamp/status. |

---

## 4. Sizes / Размеры

Size описывает плотность и максимальную ширину сообщения, а не только font size.

| Size | Плотность | Применение |
|---|---|---|
| `s` | Меньше spacing и metadata. | Support panel, side panel, dense logs. |
| `m` | Default spacing. | Основной chat UI. |
| `l` | Больше воздуха и ширины. | Detail view, rich AI response, file/audio content. |
| `xl` | Максимальная ширина и читаемость. | Expanded chat, review mode, long AI responses. |

### Правила размеров

- `m` используется по умолчанию.
- Bubble width ограничивается для читаемости.
- Длинный текст переносится и не растягивает сообщение на всю ширину viewport.
- Rich content может быть шире обычного текста.
- Size не должен кодировать delivery status или author type.

---

## 5. States / Состояния

| State | Когда возникает | Правило |
|---|---|---|
| `sent` | Сообщение покинуло клиент. | Если есть icon, нужен accessible label. |
| `delivered` | Сообщение доставлено. | Не полагаться только на цвет/icon. |
| `read` | Сообщение прочитано. | Нужен readable или accessible status. |
| `error` | Отправка или загрузка content failed. | Нужны error text и recovery action. |
| `sending` | Сообщение отправляется. | Roadmap/code state: нужен текст или accessible status до добавления Figma variant. |
| `edited` | Сообщение изменено. | Добавить edited label или timestamp note. |
| `streaming` | AI или system response генерируется постепенно. | Нужен controlled announcement policy. |

### State ownership

- Hover/focus/active принадлежат вложенным actions, links, reactions, file buttons и copy controls.
- Chat Bubble может показывать actions при hover, только если они доступны с клавиатуры.
- Delivery status tokens пока не выделены; нельзя придумывать `chat-bubble/status/...`.
- Streaming state не должен объявлять каждое изменение текста screen reader без явного live policy.

---

## 6. Behavior / Поведение

### Layout behavior

- DOM order сообщений остается хронологическим, даже если incoming/outgoing визуально выравниваются по разным сторонам.
- Grouped messages уменьшают повтор avatar/author/timestamp, но не скрывают автора полностью.
- Bubble max width зависит от viewport и content type.
- Empty message не рендерится как пустая bubble.
- Error bubble должна оставаться рядом с исходным сообщением, чтобы recovery был понятен.

### Metadata behavior

- Timestamp может быть всегда видимым, grouped или раскрываемым по interaction rule.
- Delivery status обычно применяется к outgoing messages.
- AI message должен сохранять AI label при copy, quote или handoff, если это важно для контекста.
- Edited messages должны быть обозначены, если продуктовая политика требует прозрачности.

### Content behavior

- Text сохраняет intentional line breaks, где это важно.
- Links внутри сообщения используют Link contract.
- Attachments имеют имя, тип/размер и понятное действие.
- Code block сохраняет форматирование и имеет copy action.
- Unsafe, uncertain или generated content policy описывается на уровне AI workflow, но bubble должна поддерживать явную маркировку.

### Responsive behavior

- На узких экранах metadata может переноситься под bubble.
- Avatar может скрываться в grouped messages, но author context должен сохраняться.
- Actions должны оставаться доступны touch и keyboard пользователям.

---

## 7. Accessibility

| Требование | Правило |
|---|---|
| Reading order | DOM order следует хронологии сообщений. |
| Sender | Author или direction доступны программно, когда это нужно. |
| Timestamp | Время доступно, если оно влияет на понимание conversation. |
| Delivery status | Status имеет readable text или accessible label. |
| Error | Failed message включает error text и recovery action. |
| Attachments | File/media actions имеют accessible names. |
| AI message | AI output обозначен, если пользователю нужно отличать generated content. |
| Streaming | Live updates объявляются контролируемо и не создают шум. |

### Accessibility checklist

- [ ] Message content читается в хронологическом порядке.
- [ ] Sender/direction понятны без опоры только на layout.
- [ ] Delivery status имеет text или accessible label.
- [ ] Error state содержит recovery path.
- [ ] Hover-revealed actions доступны с клавиатуры.
- [ ] Attachments имеют названия и действия.
- [ ] AI-generated message обозначено, если это важно.
- [ ] Streaming state имеет live region policy или явно выключенные announcements.

---

## 8. Design Tokens

Перед изменением этого раздела нужно сверять реальные component tokens в `tokens.json`. Для Chat Bubble доступны component tokens в namespace `chat-bubble`.

| Role | Component token | Semantic token |
|---|---|---|
| Outgoing surface default | `chat-bubble/outgoing/surface/default` | `action/primary/fill/rest` |
| Outgoing foreground default | `chat-bubble/outgoing/foreground/default` | `action/primary/content` |
| Incoming surface default | `chat-bubble/incoming/surface/default` | `surface/subtle` |
| Incoming foreground default | `chat-bubble/incoming/foreground/default` | `content/primary` |
| Timestamp foreground | `chat-bubble/timestamp/foreground` | `content/secondary` |
| AI surface | `chat-bubble/ai/surface` | `highlight/fill` |
| AI foreground | `chat-bubble/ai/foreground` | `highlight/content` |
| AI border | `chat-bubble/ai/border` | `highlight/indicator` |

### Дополнительные цветовые назначения

На насыщенной исходящей плашке и на спокойном фоне входящего сообщения используются разные цвета текста.

| Токены компонента | Исходное значение |
|---|---|
| `chat-bubble/outgoing/foreground/secondary` | `action/primary/content` |
| `chat-bubble/incoming/foreground/secondary` | `content/secondary` |

### Token gaps

- AI tokens, incoming/outgoing hover и secondary foreground, action icons существуют в importer. Ранее перечисленные `chat-bubble/status/read` и `chat-bubble/status/error` отсутствуют и не используются runtime.
- Открыты system-specific palette, delivery status colors, radius, tail, spacing, max width, attachment/reaction surface и streaming indicator. До отдельного token review geometry использует foundation spacing, control radius и Text roles; readable status не требует выдуманного цветового token.
- Для вложенных действий используйте Button, Icon Button, Link и attachment component tokens.
- Не добавляйте новые Chat Bubble token names без token architecture review.

---

## 9. Code mapping

| Design concept | Prop / API | Правило |
|---|---|---|
| Sender | `sender` | Figma variants: `incoming`, `outgoing`, `ai`, `system`. |
| Content type | `contentType` | Figma variants: `text`, `image`, `file`, `audio`; `code` и `rich` пока roadmap/code-level content models. |
| Content | `content` | Обязательный payload сообщения. |
| Author | `author` | Обязателен, если автор не очевиден. |
| Avatar | `avatar` | Опционально, через Avatar contract. |
| Timestamp | `timestamp` | Видимое значение времени. |
| Datetime | `dateTime` | Machine-readable timestamp. |
| Delivery status | `deliveryStatus` | Figma variants: `sent`, `delivered`, `read`, `error`; `sending`, `edited`, `streaming` пока code/product states. |
| Streaming | `streaming` | Boolean для частичной генерации ответа. |
| Group position | `groupPosition` | `single`, `first`, `middle`, `last`. |
| Actions | `actions` | Copy, retry, react, download, open. |
| Reactions | `reactions` | Reaction summary. |
| AI label | `aiLabel` | Обязателен для `sender="ai"`, если source нужно различать. |

### Contract rules

- `content` обязателен.
- `sender` и `contentType` используют только documented values.
- `deliveryStatus` требует accessible text.
- `sender="ai"` не должен подразумевать human authorship.
- `streaming=true` требует live update policy.
- Raw colors, custom status colors и invented token paths запрещены.
- Вложения и actions используют вложенные component APIs.

---

## 10. Handoff notes

Public React API и реальные content/state models описаны в [runtime contract](#react-runtime). Runtime experimental; исторический Figma status не является приёмкой пакета. D51 регистрирует отдельный исполняемый контракт ChatBubble; актуальное покрытие и границы приёмки — в [каталоге](../../docs/library/COMPONENT-CATALOG.md). Ранние результаты сохранены в `reports/2026-10-25-chat-bubble.md` и не заменяют текущую проверку.

Handoff для Chat Bubble должен фиксировать:

- sender variant и author rules;
- content type и content model;
- grouped message rules;
- timestamp visibility и formatting;
- delivery status behavior и accessible labels;
- streaming behavior и live region policy;
- error и retry behavior;
- AI message labelling rules;
- attachment, copy, reaction и feedback action contracts;
- responsive max-width и metadata layout rules;
- token mapping для incoming, outgoing, AI, timestamp и action icons;
- token gaps для status, radius, spacing, attachments и reactions.

---

## 11. Acceptance criteria

- [ ] Chat Bubble представляет одно сообщение.
- [ ] Message order остается хронологическим в DOM.
- [ ] Sender/direction понятны без опоры только на alignment.
- [ ] Delivery и error statuses имеют accessible text.
- [ ] AI-generated messages обозначены, если это нужно для доверия или review.
- [ ] Streaming state не создает чрезмерных screen reader announcements.
- [ ] Nested actions используют Button, Icon Button, Link или attachment specs.
- [ ] Bubble colors используют documented component tokens.
- [ ] Unsupported delivery/status token needs помечены как token gaps.

---

## 12. AI usage rules

AI может:

- предложить структуру одного message bubble;
- подготовить metadata, status labels и handoff notes;
- проверить, не нужен ли thread pattern вместо Chat Bubble;
- предложить AI label, copy/feedback actions и streaming policy;
- сверить token mapping с `tokens.json`;
- подготовить acceptance criteria.

AI не должен:

- использовать Chat Bubble для описания всего chat screen;
- придумывать sender variants, content types, delivery status tokens или raw colors;
- скрывать AI authorship, если оно влияет на доверие и проверку;
- показывать delivery/error status только цветом или иконкой;
- делать hover actions недоступными для клавиатуры;
- пропускать attachment names, retry behavior или accessible status.

Если сообщение содержит AI output, sensitive content, unsafe suggestion, unsupported attachment behavior или unclear authorship, AI должен пометить сценарий как `Needs system review`.

---

## 13. Examples / Примеры

### Корректно

| Scenario | Usage |
|---|---|
| Ответ оператора поддержки | `sender="incoming"`, author visible, timestamp available. |
| Сообщение текущего пользователя | `sender="outgoing"`, `deliveryStatus="read"` с accessible label. |
| Ответ AI-ассистента | `sender="ai"`, AI label, copy/feedback nested actions. |
| Ошибка отправки | `deliveryStatus="error"`, error text и retry action. |
| Последовательные сообщения | `first` показывает author/avatar, `middle` сокращает metadata, `last` показывает status. |

### Требует review

| Scenario | Причина |
|---|---|
| Status показан только синими checkmarks. | Color/icon-only status. |
| AI response выглядит как human message. | Authorship и trust risk. |
| Весь chat screen описан как Chat Bubble. | Граница компонента слишком широкая. |
| File attachment без имени и действия. | Неполный content contract. |
| Streaming AI response объявляет каждое слово screen reader. | Accessibility noise. |

---

## 14. Anti-patterns

- Использовать Chat Bubble для всего chat interface.
- Определять отправителя только через left/right alignment.
- Показывать delivery status только иконкой или цветом.
- Скрывать retry action для failed outgoing message.
- Смешивать AI и human messages без явной маркировки.
- Создавать custom bubble colors вне component tokens.
- Делать hover-revealed actions недоступными с клавиатуры.
- Рендерить empty bubble без содержимого.

---

<a id="react-runtime"></a>

## 13. ChatBubble — React runtime

25.10.2026 · experimental / needs-review. Типы `packages/seda-ui/src/components/ChatBubble/ChatBubble.types.ts`.

Public export: `ChatBubble`, `ChatBubbleProps`, `ChatBubbleContent`, `ChatBubbleAction`. Компонент представляет одно сообщение. Запросы, scroll, chronological order, thread, clipboard и право применить ответ принадлежат приложению.

## Identity и layout

Native `as="article|li|div"`, default article. `author` всегда обязателен. `authorVisibility="accessible"` сохраняет имя в DOM. Group position single/first/middle/last: middle/last убирают повтор avatar/author, но не AI/source label. Optional avatar — Avatar identity без собственного имени/размера; имя берётся из author, размер наследует Provider.

`appearance="bubble"` использует incoming/outgoing/AI tokens. `neutral` и `plain` — code-level расширение: Chat reference1:3917 имеет neutral outgoing,1:3921 — plain assistant. View не подменяет sender. System пока использует incoming palette. `sourceLabel` отделяет архивное происхождение от author. `aiLabel` обязателен для AI; владелец сохраняет маркировку при copy/quote/export. Локальный fixture не обозначается реальным AI.

Size s/m/l/xl наследует SedaProvider. Foundation padding X×Y:12×6,16×10,20×12,24×16; общие дополнительные X/Y прибавляются к surface. Plain не получает искусственный padding. Max width480/640/704/768; plain rich response занимает доступную ширину. Radius наследует control radius, body — Text body/large. Это явный foundation fallback, не новые geometry tokens. Explicit size меняет геометрию самого сообщения; вложенные Avatar/Button/Link отдельно наследуют Provider.

## Content

- text: `content` — непустая строка, intentional line breaks сохраняются.
- rich: ReactNode, без HTML/Markdown parser. Известные пустые fragments/arrays отклоняются. Opaque application components и их семантика принадлежат владельцу.
- code: `{code,languageLabel,copyLabel,onCopy}`. Native pre с локальной прокруткой и настоящий Button. Copy не подменяется фиктивным успехом.
- file: `{name,description,action:{label,href}}` либо action с onClick вместо href. Ровно одно настоящее действие через Link/Button.
- image: `{src,alt,width,height,caption?,loadingLabel,errorLabel,retryLabel}`. Positive geometry резервирует frame. Пустой alt требует meaningful caption. Native loading/error; retry реально перезапускает ресурс. Keyed source и committed DOM ref не дают старому событию управлять новым ресурсом. Retry сохраняется loading-кнопкой. Успех переводит фокус на media только если фокус принадлежал retry.
- audio: `{src,name,transcript,errorLabel,retryLabel}`. Native controls без autoplay. Transcript — `{text,label}` либо `{unavailableLabel}` с явной политикой продукта. OS player не выдан за нарисованный Figma control; ASR не имитируется. Recovery реально повторяет native загрузку.

Code/rich остаются code-level моделями до отдельного Figma variant review.

## State и slots

Delivery status sending/sent/delivered/read/edited/error требует readable statusLabel. Error дополнительно требует `recovery:{label,onClick,disabled?,loading?}`. Состояние запросов/кнопки владелец передаёт сам. Статус расположен вне busy body.

`streaming=true` требует явных announcementPolicy off/status-only и statusLabel; deliveryStatus несовместим со streaming. Body всегда aria-live=off. Persistent status node объявляет смену статуса, а не каждый фрагмент. Status-only можно сохранять для финального статуса. Error без policy использует status/polite; явный off сохраняет ошибку и recovery видимыми, но выключает live announcement. Это политика DOM, а не screen-reader signoff.

Timestamp — видимый текст; dateTime требует валидной даты и timestamp. Actions/reactions/attachments — owner slots с настоящими вложенными SEDA actions. Known empty slots не оставляют пустые rows. Actions всегда доступны с клавиатуры и не зависят от hover.

## Tokens и review

Tokens.json меняет только два alias leaves: AI foreground → text.on-brand.primary, AI icon → icon.on-brand.primary. Прежний Light status.ai.text на status.ai.surface не давал читаемого контраста. Importer и semantic namespace сохранены. Отсутствующие status/read/error tokens не изобретены; system-specific palette и geometry tokens остаются gaps.

Проверки: installed consumer `packages/seda-ui/scripts/verify-chat-bubble.mjs`, реальный `references/chat.tsx`, новый workspace verifier и существующие ChatRunner сценарии. Результаты — `reports/2026-10-25-chat-bubble.md`.

Figma library7063:1570 ограничена Starter quota; два reference context не доказывают full library fidelity. Open: fresh Figma acceptance, Firefox/WebKit, целевые screen readers/native shell, rich content accessibility, полная i18n и performance. Chat shell сохраняет существующий minimum viewport960px; narrow-shell redesign остаётся отдельным gap. Geometry остаётся experimental.

## D51: исполняемая конфигурация одного сообщения

`validateInstance('ChatBubble', props)` проверяет настоящий discriminated API и обязательные content/state правила. `compileComposition('ChatBubble', props, {theme})` возвращает разрешённые цветовые значения с цепочками происхождения, semantic adapters и `state.message`. Общая control height к сообщению не применяется. Известно пустой rich content отклоняется; opaque React slots и эффекты callbacks не объявляются проверенными. Для сериализуемых callbacks используется `$handler`, а не исполнение функции внутри компилятора.

Переданный `aria-labelledby` сохраняется и имеет приоритет над `aria-label`; без обоих сообщение именуется автором. Разрешение внешних ID проверяется в браузере. File href остаётся настоящим Link: внутри outgoing/AI bubble ссылка наследует foreground сообщения и подчёркивание; neutral/plain сохраняют собственные роли Link.

У ChatBubble десять цветовых назначений. Входящие и исходящие сообщения имеют отдельные цвета фона, текста и подписи вложения. Для ответа ИИ предусмотрены фон, текст и граница. Время сообщения использует общий цвет. Вложенные кнопки и аватар настраиваются отдельно.

Текущая область проверки и оставшиеся ограничения — [CHAT-BUBBLE-REVIEW](../../docs/library/CHAT-BUBBLE-REVIEW.md). Статическая регистрация не закрывает visual/platform acceptance, транспорт, clipboard, storage или порядок сообщений в приложении.

## Проверка размеров и состояний в Lab

Вложенное изображение учитывает исходную ширину и пропорции. Ширину ограничивает сообщение. Аудиоплеер занимает до 18,75 rem и сужается вместе с пузырём. Проверьте оба вида вложений в узкой колонке.
