# File Upload

> **Category** · Inputs
> **Version** · 1.0
> **Status** · review
> **Owner** · Kenymook
> **Last reviewed** · 2026-10-24
> **Figma** · [File Upload](https://www.figma.com/design/Su1jWqKc9TkD1R8f7wHOQU/SEDA-AI--v0.2.0?node-id=6661-46)

---

## 1. Key Principles

### Проверяемая реализация React

Геометрия использует общий скомпилированный preset S/M/L/XL: font, line-height, icon, radius, border и gap. Размер наследуется от SedaProvider; standalone fallback — M. Исторический Figma default S в таблице ниже не является React default. Dropzone и button сохраняют естественную многострочную высоту, не обрезают имя файла и пояснение ради совпадения с однострочным Button.

В Lab масштаб применяется одновременно к тексту и иконке; Y прибавляется к базовому padding-block. X прибавляется к field padding у dropzone, button padding у button и нулевому базовому padding у inline. Это адаптация общей геометрии. Исполняемый instance contract D47 проверяет авторскую конфигурацию отдельно от браузерной геометрии.

`disabled` и `state="disabled"` блокируют native input, callbacks выбора и drop; disabled имеет приоритет над error и drag. Реальное перетаскивание файлов включает drag-over; пустой/text drop не очищает выбранные файлы. `uploading` выставляет aria-busy и progressbar, но не выполняет сетевой запрос и сам по себе не запрещает повторный выбор: политику задаёт родитель.

Accessible name берётся из label; required marker, action и helper не включаются в имя. Явные aria-label/aria-labelledby сохраняются, aria-describedby объединяется с локальным сообщением без повторов. При ошибке используется содержательный errorText; пустые строки не создают ошибку. Progress ограничен 0–100; нечисловой/бесконечный progress при uploading означает indeterminate.

Явный `aria-invalid` приложения сохраняется, если нет ошибки компонента; ошибка компонента имеет приоритет, а disabled не сообщает об ошибке. Сам `aria-invalid` не заменяет текст сообщения или проверку файла.

Имя progressbar задаётся через `progressLabel`; приложение передаёт локализованную строку. Если prop не задан, используется английский fallback `Upload progress`. Значение прогресса доступно через `aria-valuenow` и не дублируется в имени.

`files` — отображаемая родителем коллекция, не управляемый native FileList. Проверка формата/размера, добавление/замена коллекции, отправка, отмена и очистка принадлежат родителю. `value` и `defaultValue` не входят в API. Повторный выбор того же файла подчиняется native input; явный reset выполняется через ref/form reset. Компонент не имитирует загрузку и не сбрасывает native input после каждого выбора.

Цвета состояний исправлены через существующие semantic роли; новая component роль surface/success нужна, чтобы не использовать насыщенный status/success как фон текста. [Точный handoff для Figma](../../docs/library/FILEUPLOAD-VISUAL-HANDOFF.md). Статус review сохраняется до внешней визуальной/AT проверки.

### D47: граница исполняемой проверки

`validateInstance('FileUpload', props)` проверяет фактический TypeScript API, имя, варианты, состояние и сообщение об ошибке. `compileComposition` разрешает существующие цветовые роли с provenance и возвращает `state.fileUpload`: нормализованный progress, состояние input и происхождение сообщения. Высота многострочного FileUpload остаётся естественной; контракт не присваивает ему высоту Button.

Проверка не требует callback для native form submission и не запрещает несколько отображаемых файлов при `multiple=false`: prop `files` не заменяет native FileList. Настоящие `File` и React-содержимое непрозрачны для сериализуемого API; JSON с именем файла не считается проверенным `File`. Если errorText непрозрачен и его наличие меняет состояние, `fileUpload.state` и `tokenState` неизвестны (`null`), `validation` — `unknown`. При authored uploading также неизвестна `activity`. Disabled и явно заданный error остаются определёнными. Обработчики и picker всегда остаются `not-checked` до отдельного браузерного доказательства.

Конечный progress ограничивается 0–100; NaN/Infinity дают indeterminate во время uploading. Ошибка требует содержательного `errorText`; у disabled ошибка подавляется. Видимый progress требует непустого `progressLabel`.

Цвет действия использует отдельный component token `file-upload/action/foreground/default`, исходно связанный с semantic `link/rest`. Это новая роль для уже существующего текста `actionLabel`: общая semantic role не позволяла владельцу отдельно изменить этот текст. Canonical default визуально не меняется. В состояниях drag-over и disabled действие сохраняет общие `file-upload/foreground/drag` и `file-upload/foreground/disabled`; новый default не перекрашивает эти состояния. Дополнительные hover/active-цвета действия и новый API не вводятся. Compiler требует новый leaf с provenance вместо обязательного fallback `semanticAdapters['--text-brand']`.

Источники до добавления роли проецируются в текущий source без перезаписи базы при GET: сохраняются существующие edits, revision и timestamp; первая следующая запись использует CAS и сохраняет оригинал в истории. Поддерживаются только две известные предыдущие версии источника; неизвестные версии блокируются прежней защитой. Ветки `file-upload/status/success` и `file-upload/status/error` не подтверждены как используемые renderer. Полная настройка всех цветовых частей остаётся открытой. [Проверки и ограничения](../../docs/library/FILEUPLOAD-REVIEW.md).

### Что это

File Upload — контрол выбора, перетаскивания и отслеживания загрузки файлов. В SEDA AI этот компонент описывается как часть AI-ready design system framework: спецификация фиксирует назначение, variants, states, props, token mapping, accessibility, handoff и правила использования AI.

AI может помогать с черновиками сценариев, текстов, acceptance criteria и handoff, но не заменяет дизайнера и разработчика. Финальное решение по поведению, доступности, токенам и соответствию продуктовой задаче остается за человеком.

### Когда использовать

Используйте File Upload, когда пользователь добавляет файл через dropzone, кнопку или inline control, а интерфейс показывает ограничения формата и результат загрузки.

### Когда не использовать

Не используйте File Upload, для выбора уже загруженного файла используйте Select или список; progress показывайте через Progress Bar; ошибки формата не прячьте только в Toast.

### Ключевые принципы

- **System before generation** — сначала используйте documented variants, states и props, затем формируйте UI.
- **Tokens before visuals** — визуальные решения должны ссылаться на реальные tokens или явные token gaps.
- **Components before custom UI** — не создавайте локальный паттерн, если системный компонент покрывает сценарий.
- **State ownership is explicit** — компонент, родитель и вложенные controls должны владеть только своими состояниями.
- **Documentation is source of truth** — Figma, code и handoff должны совпадать со spec.
- **AI assists, system governs** — AI ускоряет аудит и черновики, но не придумывает новые правила.

---

## 2. Anatomy

| Часть | Обязательность | Назначение |
| --- | --- | --- |
| `root` | да | Корневой контейнер компонента и точка применения layout/ARIA contract. |
| `content` | условно | Основной текст, значение, список, область данных или slot. |
| `control` | условно | Интерактивная часть, если компонент принимает пользовательский ввод. |
| `label` | условно | Видимое имя компонента; не заменяется placeholder или Tooltip. |
| `helper` | опционально | Подсказка, ограничение или дополнительный контекст. |
| `error` | условно | Ошибка или validation message, если сценарий поддерживает error state. |

### Правила anatomy

- Обязательные части должны быть видимыми или программно доступными.
- Вложенные Button, Icon Button, Link, input controls и feedback components следуют собственным specs.
- Если часть компонента скрывается через boolean property, layout и keyboard order не должны ломаться.
- Не добавляйте произвольные decorative slots без system review.

---

## 3. Types / Variants

Figma component set: `File Upload`. Variants: 44.

| Property | Default | Options |
| --- | --- | --- |
| `variant` | `dropzone` | `dropzone`, `button`, `inline` |
| `state` | `default` | `default`, `hover`, `drag-over`, `uploading`, `success`, `error`, `disabled` |
| `size` | `s` | `m`, `s`, `l`, `xl` |

### Boolean / slot properties

| Property | Default | Options |
| --- | --- | --- |
| Нет boolean properties | - | Видимость slots задается props contract. |

### Variant rules

- Используйте только options, перечисленные в Figma metadata.
- Если продуктовый сценарий требует нового variant, пометьте его как `Needs system review`.
- Не смешивайте design-only labels и code API: code mapping должен явно указать соответствие.

---

## 4. Sizes

Если в Figma есть `size` или `Size`, используйте только documented options. Размер отвечает за плотность, высоту, spacing и масштаб touch target, но не меняет назначение компонента.

| Правило | Требование |
| --- | --- |
| Consistency | Размер должен совпадать с соседними компонентами и layout density. |
| Accessibility | Touch target и focus target должны оставаться доступными. |
| Responsive | На узких экранах размер не должен ломать перенос текста и controls. |
| Handoff | Любое отличие от Figma size options фиксируется как token/layout gap. |

---

## 5. States

Состояния берутся из Figma variants, props contract и родительского сценария.

| State group | Что проверять |
| --- | --- |
| Default | Базовый вид и поведение без пользовательского взаимодействия. |
| Hover / focus / active | Доступность с мыши, клавиатуры и touch, если состояние поддержано. |
| Filled / selected / checked / open | Значение, выбранность или раскрытие должны быть программно доступны. |
| Error | Ошибка должна иметь текстовое объяснение и путь восстановления. |
| Disabled | Disabled state не должен быть единственным способом объяснить ограничение. |
| Loading / empty | Используйте Spinner, Skeleton, Progress Bar или Empty State, если это отдельный feedback pattern. |

---

## 6. Behavior

- Поведение должно быть связано с конкретным user intent и не зависеть только от визуального состояния.
- Keyboard behavior должен быть описан для всех интерактивных сценариев.
- Изменение значения, открытия, выбора, ошибки или submit должно иметь owner: компонент, parent или form flow.
- Данные пользователя не должны теряться при dismiss, navigation, reset или async update без явного правила.
- Responsive behavior должен описывать перенос, collapse, scrolling или mobile adaptation.

---

## 7. Accessibility

Компонент следует [foundation/accessibility.md](../../foundation/accessibility.md).

| Требование | Правило |
| --- | --- |
| Accessible name | Интерактивный компонент имеет видимый label или программное имя. |
| Description | Helper, error и contextual text связываются с control программно, если они важны. |
| Keyboard | Все действия доступны с клавиатуры в ожидаемом порядке. |
| Focus | Focus indicator видим и не теряется при state changes. |
| Error | Error state передается текстом, а не только цветом. |
| Disabled | Причина недоступности понятна из контекста или helper text. |

### Accessibility checklist

- [ ] Есть accessible name.
- [ ] Keyboard path описан и не содержит ловушек.
- [ ] Focus state видим.
- [ ] Error/disabled states объяснены текстом.
- [ ] Важная информация не спрятана только в Tooltip.
- [ ] Mobile и touch behavior не ломают доступность.

---

## 8. Design Tokens

Перед изменением Design Tokens сверяйте реальные component tokens в `tokens.json`.

| Token | Роль | Semantic mapping |
| --- | --- | --- |
| `$collections/components/$modes/Mode 1/file-upload/border/default` | Component token | `border/control/rest` |
| `$collections/components/$modes/Mode 1/file-upload/border/hover` | Component token | `border/control/hover` |
| `$collections/components/$modes/Mode 1/file-upload/border/drag` | Component token | `feedback/info/indicator` |
| `$collections/components/$modes/Mode 1/file-upload/border/error` | Component token | `feedback/error/indicator` |
| `$collections/components/$modes/Mode 1/file-upload/border/disabled` | Component token | `disabled/border` |
| `$collections/components/$modes/Mode 1/file-upload/surface/drag` | Component token | `feedback/info/fill` |
| `$collections/components/$modes/Mode 1/file-upload/surface/default` | Component token | `surface/panel` |
| `$collections/components/$modes/Mode 1/file-upload/surface/hover` | Component token | `action/quiet/fill/hover` |
| `$collections/components/$modes/Mode 1/file-upload/surface/error` | Component token | `field/fill/invalid` |
| `$collections/components/$modes/Mode 1/file-upload/surface/success` | Component token | `feedback/success/fill` |
| `$collections/components/$modes/Mode 1/file-upload/surface/disabled` | Component token | `disabled/fill` |
| `$collections/components/$modes/Mode 1/file-upload/icon/default` | Component token | `content/icon` |
| `$collections/components/$modes/Mode 1/file-upload/icon/drag` | Component token | `feedback/info/content` |
| `$collections/components/$modes/Mode 1/file-upload/icon/error` | Component token | `feedback/error/content` |
| `$collections/components/$modes/Mode 1/file-upload/icon/disabled` | Component token | `disabled/content` |
| `$collections/components/$modes/Mode 1/file-upload/foreground/default` | Component token | `content/secondary` |
| `$collections/components/$modes/Mode 1/file-upload/foreground/title` | Component token | `content/primary` |
| `$collections/components/$modes/Mode 1/file-upload/foreground/error` | Component token | `feedback/error/content` |
| `$collections/components/$modes/Mode 1/file-upload/foreground/disabled` | Component token | `disabled/content` |
| `$collections/components/$modes/Mode 1/file-upload/foreground/drag` | Component token | `feedback/info/content` |
| `$collections/components/$modes/Mode 1/file-upload/progress/fill` | Component token | `action/primary/fill/rest` |
| `$collections/components/$modes/Mode 1/file-upload/progress/track` | Component token | `surface/inset` |
| `$collections/components/$modes/Mode 1/file-upload/status/success` | Component token | `feedback/success/indicator` |
| `$collections/components/$modes/Mode 1/file-upload/status/error` | Component token | `feedback/error/indicator` |
| `$collections/components/$modes/Mode 1/file-upload/focus/ring` | Component token | `focus/ring` |

### Token gaps

- Если нужного component token нет в таблице, используйте semantic token только с явной пометкой `Token gap`.
- Не создавайте локальные color, spacing, radius, shadow или motion values без system review.
- Component tokens являются source of truth для Figma, code и handoff.

---

## 9. Code mapping

| Design concept | Suggested prop / API | Правило |
| --- | --- | --- |
| Variant | `variant` | `dropzone`, `button` или `inline`; маппится на Figma `variant`. |
| Size | `size` | Использует documented size options. |
| State | `state` или derived state | Не должен конфликтовать с controlled props. |
| Value | `value` / `checked` / `selected` / `open` | Controlled или uncontrolled contract описывается явно. |
| Label | `label` / `ariaLabel` | Не заменяется placeholder. |
| Error | `error` / `errorText` | Error state сопровождается текстом. |
| Disabled | `disabled` | Не скрывает причину ограничения. |

### Contract rules

- Props должны соответствовать documented variants и states.
- Unsupported requirements помечаются как `Needs system review`.
- Нельзя добавлять arbitrary visual props, если их нет в token/design contract.

---

## 10. Handoff notes

В handoff нужно передать:

- Figma component и node id: `6661:46`;
- используемые variants и boolean properties;
- state matrix и owner каждого состояния;
- content, labels, helper/error texts и empty/loading behavior;
- token mapping и token gaps;
- keyboard, focus и screen reader behavior;
- responsive/mobile adaptation;
- acceptance criteria для реализации и QA.

### Acceptance criteria

- Компонент использует только documented Figma variants и реальные tokens.
- Все states имеют понятный owner и не конфликтуют с parent flow.
- Accessibility requirements покрыты для keyboard, focus, labels и errors.
- Handoff содержит props contract и token gaps.
- AI-generated output не добавляет неподтвержденные variants, props или token names.

---

## 11. AI usage rules

- AI может использовать только documented variants, states, props и реальные component tokens.
- AI должен сверять `tokens.json` до написания или изменения Design Tokens.
- AI должен проверять, не нужен ли вместо текущего компонента другой системный паттерн.
- AI не должен придумывать token names, visual values, props или Figma variants.
- AI должен помечать missing token, missing state, unclear owner, accessibility gap и unsupported behavior как `Needs system review`.
- AI может подготовить draft copy, code mapping, handoff notes и acceptance criteria, но финальное решение остается за человеком.

---

## 12. Примеры

### Корректно

| Сценарий | Почему |
| --- | --- |
| Сценарий использует documented variant. | Сохраняется связь Figma, spec, code и handoff. |
| Компонент передает ошибку текстом. | Error state доступен не только визуально. |
| Responsive adaptation описана явно. | Разработчик понимает collapse, перенос или mobile behavior. |

### Требует review

| Сценарий | Риск |
| --- | --- |
| Нужен variant, которого нет в Figma. | Требуется system review и обновление component set. |
| Используются raw colors или custom spacing. | Нарушается token contract. |
| AI добавляет новый prop без spec. | Нет согласования design/code/handoff. |

---

## 13. Anti-patterns

- Использовать компонент как generic container без его системного назначения.
- Считать documented state только визуальным слоем.
- Прятать обязательный label, error или instruction в Tooltip.
- Добавлять неподтвержденные variants, props или token paths.
- Передавать handoff без keyboard и accessibility behavior.


## Owner Design defaults — D104

Owner Design использует существующие dropzone/button/inline и `data-size`. `root` управляет отступами, gap, minHeight, радиусом и границей; `content` — внутренними отступами/gap; `label`, `action`, `message` — отдельной типографикой; `icon` — glyph; `progress` — высотой и радиусом track. Скрытый native file input, picker, accept/multiple, имена файлов, determinate width progress и upload state остаются в существующем API. Fixed height/width не предоставляются: многострочное имя и пояснение сохраняют естественную высоту.
