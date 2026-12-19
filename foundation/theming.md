# Тематизация

> Figma: https://www.figma.com/design/h8wSwPpnlt91IQH7h4Kvj0/SEDA-UI-kit?node-id=2556-1805

У каждого продукта может быть свой фирменный цвет и дополнительный акцент. Внутри продукта режимы Light и Dark задают значения для одних и тех же ролей. Например, при переключении режима ссылка остаётся привязана к `link/default`, а её цвет меняется с тёмно-синего на светло-синий в базовой SEDA.

Правила построения шкал описаны в `color.md`, связи токенов и порядок применения правок в `tokens.md`.

## Как выбрать уровень настройки

| Цель | Что менять |
|---|---|
| Оформить продукт | Исходный цвет Brand, при необходимости Accent и нейтральный оттенок |
| Изменить все заливки ошибки в Dark | Назначение и непрозрачность `status/danger/container` в Dark |
| Изменить только фон ошибки Select | Ссылку `select/surface/error` на подходящую семантическую роль |
| Изменить один оттенок во всех местах применения | Ступень палитры после проверки связанных ролей в обоих режимах |

## Базовая тема и тема продукта

В базовой SEDA роль `container/brand/default` ссылается на `color/blue/60`, а `container/accent/default` на `color/purple/50`. При применении цветов продукта генератор выбирает ступени независимых шкал `brand` и `accent` и меняет назначения соответствующих ролей. Новые цвета продукта не требуют правки общей палитры статусов.

- **Brand** задаёт основные заливки и границы, текст и иконки бренда, фокус, обычные ссылки и их состояния.
- **Accent** задаёт дополнительные заливки и границы, цвет посещённых ссылок и назначения для фирменных вариантов Badge и Tag и индикаторов Tabs.
- **Neutral** задаёт нейтральные поверхности и текст. При изменении проверьте фоны и контраст всех компонентов, включая статусы.

**Ограничение Sidebar.** Генератор назначает акцент для `sidebar/item/accent/selected`. В стандартных профилях пакета отсутствует переменная `--sidebar-item-accent-selected`, поэтому изменение этого назначения может быть незаметно на выбранном пункте.

Исходный цвет определяет шкалу. Для заливки по умолчанию генератор ищет ближайший по светлоте оттенок, у которого ещё две соседние ступени в одном направлении подходят для наведения и нажатия. На всех трёх заливках основной текст должен иметь контраст не менее 4,5 к 1. Кандидаты для текста — `color/neutral/0`, `color/neutral/95` и `color/neutral/100`.

Для текста, ссылок и фокуса генератор учитывает `surface/page`, `surface/base`, `surface/subtle` и `surface/raised` отдельно в Light и Dark. Для фона выбора учитывается `text/primary`. После изменения назначений вручную проверьте получившиеся пары на реальных поверхностях.

### Пример с синим Brand и оранжевым Accent

Для чистой базы SEDA возьмём исходные цвета `oklch(50.62282934% 0.15020794 254.98281334)` и `oklch(73.13343369% 0.16343548 58.25251491)`. Без ручных правок получаются следующие назначения.

| Назначение | Brand | Accent |
|---|---|---|
| Обычная заливка | `color/brand/60` | `color/accent/30` |
| При наведении | `color/brand/70` | `color/accent/25` |
| При нажатии | `color/brand/80` | `color/accent/20` |
| Основной текст на заливке | `color/neutral/0` | `color/neutral/95` |
| Фон выбора в Light | `color/brand/10` | `color/accent/10` |
| Фон выбора в Dark | `color/brand/85` | `color/accent/85` |

На синей кнопке текст светлый, при наведении заливка темнеет. На оранжевой текст тёмный, при наведении заливка светлеет. Сохранение читаемости здесь важнее одинакового направления изменения оттенка.

При сборке темы по описанию проверяются 12 пар основного текста и заливки — две роли, три состояния и два режима. Отдельно проверьте ссылки, подписи, статусы, видимость фокуса и фактическое применение настроек в компонентах.

## Токены

Справочник содержит 186 цветовых ролей из коллекции `semantic` файла `tokens.json`. В колонках Light и Dark указаны пути к палитре `foundation` до применения продуктовых и ручных правок. Роли движения и непрозрачности в эти таблицы не входят.

### Поверхности (surface)

Для страницы используйте page, для рабочей панели base, для всплывающего слоя overlay. Роль scrim затемняет содержимое под модальным окном. Роли control и control-hover относятся к полям ввода.

| Токен | Light | Dark |
|---|---|---|
| `surface/page` | `color/neutral/0` | `color/neutral/95` |
| `surface/base` | `color/neutral/0` | `color/neutral/90` |
| `surface/subtle` | `color/neutral/5` | `color/neutral/85` |
| `surface/raised` | `color/neutral/0` | `color/neutral/85` |
| `surface/sunken` | `color/neutral/10` | `color/neutral/95` |
| `surface/overlay` | `color/neutral/0` | `color/neutral/85` |
| `surface/inverse` | `color/neutral/85` | `color/neutral/0` |
| `surface/scrim` | `color/black/60` | `color/black/70` |
| `surface/control` | `color/neutral/0` | `color/white/5` |
| `surface/control-hover` | `color/neutral/5` | `color/white/10` |

### Заливки контейнеров (container)

Путь содержит назначение и состояние. К примеру, `container/neutral/pressed` действует в момент нажатия, а `container/neutral/selected` сохраняет выделение.

| Токен | Light | Dark |
|---|---|---|
| `container/neutral/default` | `color/black/5` | `color/white/10` |
| `container/neutral/hover` | `color/black/10` | `color/white/15` |
| `container/neutral/pressed` | `color/black/15` | `color/white/20` |
| `container/neutral/selected` | `color/black/20` | `color/white/25` |
| `container/neutral/strong/default` | `color/black/50` | `color/white/40` |
| `container/neutral/strong/hover` | `color/black/60` | `color/white/50` |
| `container/neutral/strong/pressed` | `color/black/70` | `color/white/60` |
| `container/subtle/default` | `color/neutral/5` | `color/white/5` |
| `container/subtle/hover` | `color/neutral/10` | `color/white/10` |
| `container/subtle/pressed` | `color/neutral/15` | `color/white/15` |
| `container/subtle/selected` | `color/neutral/20` | `color/white/20` |
| `container/brand/default` | `color/blue/60` | `color/blue/60` |
| `container/brand/hover` | `color/blue/70` | `color/blue/70` |
| `container/brand/pressed` | `color/blue/80` | `color/blue/80` |
| `container/brand/selected` | `color/blue/15` | `color/blue/15` |
| `container/accent/default` | `color/purple/50` | `color/purple/50` |
| `container/accent/hover` | `color/purple/60` | `color/purple/60` |
| `container/accent/pressed` | `color/purple/70` | `color/purple/70` |
| `container/accent/selected` | `color/purple/10` | `color/purple/80` |
| `container/info/default` | `color/blue/50` | `color/blue/60` |
| `container/info/hover` | `color/blue/60` | `color/blue/50` |
| `container/info/pressed` | `color/blue/70` | `color/blue/40` |
| `container/info/selected` | `color/blue/10` | `color/blue/80` |
| `container/success/default` | `color/green/50` | `color/green/60` |
| `container/success/hover` | `color/green/60` | `color/green/50` |
| `container/success/pressed` | `color/green/70` | `color/green/40` |
| `container/success/selected` | `color/green/10` | `color/green/80` |
| `container/warning/default` | `color/yellow/50` | `color/yellow/60` |
| `container/warning/hover` | `color/yellow/60` | `color/yellow/50` |
| `container/warning/pressed` | `color/yellow/70` | `color/yellow/40` |
| `container/warning/selected` | `color/yellow/10` | `color/yellow/80` |
| `container/danger/default` | `color/red/50` | `color/red/60` |
| `container/danger/hover` | `color/red/60` | `color/red/50` |
| `container/danger/pressed` | `color/red/70` | `color/red/40` |
| `container/danger/selected` | `color/red/10` | `color/red/80` |
| `container/ai/default` | `color/purple/50` | `color/purple/60` |
| `container/ai/hover` | `color/purple/60` | `color/purple/50` |
| `container/ai/pressed` | `color/purple/70` | `color/purple/40` |
| `container/ai/selected` | `color/purple/10` | `color/purple/80` |
| `container/inverse/default` | `color/neutral/85` | `color/neutral/5` |
| `container/inverse/hover` | `color/neutral/90` | `color/neutral/10` |
| `container/inverse/pressed` | `color/neutral/95` | `color/neutral/15` |
| `container/inverse/selected` | `color/neutral/80` | `color/neutral/20` |
| `container/disabled` | `color/black/5` | `color/white/10` |

### Границы (border)

Роли control и field позволяют различать границы контролов и полей. Проверяйте реальную привязку компонента. Например, `select/border/default` использует `border/default`.

| Токен | Light | Dark |
|---|---|---|
| `border/subtle` | `color/black/5` | `color/white/5` |
| `border/default` | `color/black/10` | `color/white/10` |
| `border/strong` | `color/black/20` | `color/white/20` |
| `border/hover` | `color/black/15` | `color/white/15` |
| `border/selected` | `color/black/25` | `color/white/25` |
| `border/disabled` | `color/black/15` | `color/white/10` |
| `border/inverse` | `color/white/20` | `color/black/20` |
| `border/focus` | `color/blue/50` | `color/blue/40` |
| `border/brand/default` | `color/blue/50` | `color/blue/50` |
| `border/brand/hover` | `color/blue/60` | `color/blue/60` |
| `border/brand/pressed` | `color/blue/70` | `color/blue/70` |
| `border/brand/subtle` | `color/blue/15` | `color/blue/80` |
| `border/accent/default` | `color/purple/50` | `color/purple/50` |
| `border/accent/hover` | `color/purple/60` | `color/purple/60` |
| `border/accent/pressed` | `color/purple/70` | `color/purple/70` |
| `border/accent/subtle` | `color/purple/15` | `color/purple/80` |
| `border/info/default` | `color/blue/50` | `color/blue/40` |
| `border/info/hover` | `color/blue/60` | `color/blue/20` |
| `border/info/pressed` | `color/blue/50` | `color/blue/60` |
| `border/info/subtle` | `color/blue/10` | `color/blue/80` |
| `border/success/default` | `color/green/50` | `color/green/40` |
| `border/success/hover` | `color/green/60` | `color/green/20` |
| `border/success/pressed` | `color/green/50` | `color/green/60` |
| `border/success/subtle` | `color/green/10` | `color/green/80` |
| `border/warning/default` | `color/yellow/50` | `color/yellow/40` |
| `border/warning/hover` | `color/yellow/80` | `color/yellow/20` |
| `border/warning/pressed` | `color/yellow/50` | `color/yellow/60` |
| `border/warning/subtle` | `color/yellow/10` | `color/yellow/80` |
| `border/danger/default` | `color/red/50` | `color/red/40` |
| `border/danger/hover` | `color/red/60` | `color/red/20` |
| `border/danger/pressed` | `color/red/50` | `color/red/60` |
| `border/danger/subtle` | `color/red/10` | `color/red/80` |
| `border/ai/default` | `color/purple/50` | `color/purple/40` |
| `border/ai/hover` | `color/purple/60` | `color/purple/20` |
| `border/ai/pressed` | `color/purple/50` | `color/purple/60` |
| `border/ai/subtle` | `color/purple/10` | `color/purple/80` |
| `border/control/default` | `color/black/50` | `color/white/40` |
| `border/control/hover` | `color/black/60` | `color/white/50` |
| `border/control/pressed` | `color/black/70` | `color/white/60` |
| `border/field/default` | `color/black/50` | `color/white/25` |
| `border/field/hover` | `color/black/60` | `color/white/30` |
| `border/field/pressed` | `color/black/70` | `color/white/40` |

### Текст (text)

Роли с префиксом on- задают текст на указанной заливке. Используйте `text/on-brand/primary` для надписи на основной фирменной кнопке, `text/brand` для выделения текста на обычной поверхности.

| Токен | Light | Dark |
|---|---|---|
| `text/primary` | `color/neutral/95` | `color/neutral/0` |
| `text/secondary` | `color/black/85` | `color/white/85` |
| `text/tertiary` | `color/black/60` | `color/white/60` |
| `text/muted` | `color/black/40` | `color/white/40` |
| `text/disabled` | `color/black/25` | `color/white/25` |
| `text/inverse` | `color/neutral/0` | `color/neutral/95` |
| `text/brand` | `color/blue/60` | `color/blue/30` |
| `text/accent` | `color/purple/60` | `color/purple/30` |
| `text/info` | `color/blue/60` | `color/blue/20` |
| `text/success` | `color/green/60` | `color/green/20` |
| `text/warning` | `color/yellow/80` | `color/yellow/20` |
| `text/danger` | `color/red/60` | `color/red/20` |
| `text/ai` | `color/purple/60` | `color/purple/20` |
| `text/on-brand/primary` | `color/neutral/0` | `color/neutral/0` |
| `text/on-brand/secondary` | `color/white/85` | `color/white/85` |
| `text/on-brand/tertiary` | `color/white/60` | `color/white/60` |
| `text/on-accent/primary` | `color/neutral/0` | `color/neutral/0` |
| `text/on-accent/secondary` | `color/white/85` | `color/white/85` |
| `text/on-accent/tertiary` | `color/white/60` | `color/white/60` |
| `text/on-info/primary` | `color/neutral/0` | `color/neutral/0` |
| `text/on-info/secondary` | `color/white/85` | `color/white/85` |
| `text/on-info/tertiary` | `color/white/60` | `color/white/60` |
| `text/on-success/primary` | `color/neutral/0` | `color/neutral/0` |
| `text/on-success/secondary` | `color/white/85` | `color/white/85` |
| `text/on-success/tertiary` | `color/white/60` | `color/white/60` |
| `text/on-warning/primary` | `color/neutral/95` | `color/neutral/95` |
| `text/on-warning/secondary` | `color/black/85` | `color/black/85` |
| `text/on-warning/tertiary` | `color/black/60` | `color/black/60` |
| `text/on-danger/primary` | `color/neutral/0` | `color/neutral/0` |
| `text/on-danger/secondary` | `color/white/85` | `color/white/85` |
| `text/on-danger/tertiary` | `color/white/60` | `color/white/60` |
| `text/on-inverse/primary` | `color/neutral/0` | `color/neutral/95` |
| `text/on-inverse/secondary` | `color/white/85` | `color/black/85` |
| `text/on-inverse/tertiary` | `color/white/60` | `color/black/60` |

### Иконки (icon)

Для самостоятельной иконки выбирайте её собственную роль. Иконка в подписи может наследовать цвет текста, если это предусмотрено компонентом.

| Токен | Light | Dark |
|---|---|---|
| `icon/primary` | `color/neutral/95` | `color/neutral/0` |
| `icon/secondary` | `color/black/85` | `color/white/85` |
| `icon/tertiary` | `color/black/60` | `color/white/60` |
| `icon/muted` | `color/black/40` | `color/white/40` |
| `icon/disabled` | `color/black/25` | `color/white/25` |
| `icon/inverse` | `color/neutral/0` | `color/neutral/95` |
| `icon/brand` | `color/blue/60` | `color/blue/30` |
| `icon/accent` | `color/purple/60` | `color/purple/30` |
| `icon/info` | `color/blue/60` | `color/blue/20` |
| `icon/success` | `color/green/60` | `color/green/20` |
| `icon/warning` | `color/yellow/80` | `color/yellow/20` |
| `icon/danger` | `color/red/60` | `color/red/20` |
| `icon/ai` | `color/purple/60` | `color/purple/20` |
| `icon/on-brand/primary` | `color/neutral/0` | `color/neutral/0` |

### Статусы (status)

Каждый статус имеет назначения для насыщенной поверхности, мягкой подложки, текста, границы и иконки. Например, `select/surface/error` указывает на `status/danger/container`.

| Токен | Light | Dark |
|---|---|---|
| `status/info/surface` | `color/blue/50` | `color/blue/60` |
| `status/info/container` | `color/blue/10` | `color/blue/80` |
| `status/info/text` | `color/blue/60` | `color/blue/20` |
| `status/info/border` | `color/blue/50` | `color/blue/40` |
| `status/info/icon` | `color/blue/60` | `color/blue/20` |
| `status/success/surface` | `color/green/50` | `color/green/60` |
| `status/success/container` | `color/green/10` | `color/green/80` |
| `status/success/text` | `color/green/60` | `color/green/20` |
| `status/success/border` | `color/green/50` | `color/green/40` |
| `status/success/icon` | `color/green/60` | `color/green/20` |
| `status/warning/surface` | `color/yellow/50` | `color/yellow/60` |
| `status/warning/container` | `color/yellow/10` | `color/yellow/80` |
| `status/warning/text` | `color/yellow/80` | `color/yellow/20` |
| `status/warning/border` | `color/yellow/50` | `color/yellow/40` |
| `status/warning/icon` | `color/yellow/80` | `color/yellow/20` |
| `status/danger/surface` | `color/red/50` | `color/red/50` |
| `status/danger/container` | `color/red/5` | `color/red/95` |
| `status/danger/text` | `color/red/50` | `color/red/30` |
| `status/danger/border` | `color/red/50` | `color/red/30` |
| `status/danger/icon` | `color/red/50` | `color/red/30` |
| `status/ai/surface` | `color/purple/50` | `color/purple/60` |
| `status/ai/container` | `color/purple/10` | `color/purple/80` |
| `status/ai/text` | `color/purple/60` | `color/purple/20` |
| `status/ai/border` | `color/purple/50` | `color/purple/40` |
| `status/ai/icon` | `color/purple/60` | `color/purple/20` |
| `status/disabled/surface` | `color/neutral/5` | `color/white/5` |
| `status/disabled/container` | `color/black/5` | `color/white/5` |
| `status/disabled/text` | `color/black/25` | `color/white/25` |
| `status/disabled/border` | `color/black/5` | `color/white/5` |
| `status/disabled/icon` | `color/black/25` | `color/white/25` |

### Фокус (focus)

Кольцо клавиатурного фокуса и рамка поля — разные части интерфейса. Проверяйте их на фоне поля и на соседней поверхности.

| Токен | Light | Dark |
|---|---|---|
| `focus/ring` | `color/blue/50` | `color/blue/40` |
| `focus/outline` | `color/blue/50` | `color/blue/40` |
| `focus/ring-strong` | `color/blue/60` | `color/blue/30` |

### Ссылки (link)

Для обычных и посещённых ссылок заданы отдельные состояния наведения и нажатия.

| Токен | Light | Dark |
|---|---|---|
| `link/default` | `color/blue/60` | `color/blue/30` |
| `link/hover` | `color/blue/70` | `color/blue/20` |
| `link/pressed` | `color/blue/80` | `color/blue/10` |
| `link/visited` | `color/purple/60` | `color/purple/30` |
| `link/visited-hover` | `color/purple/70` | `color/purple/20` |
| `link/visited-pressed` | `color/purple/80` | `color/purple/10` |

### Тени (shadow)

Цвет тени задаётся отдельно от смещения и размытия. Рекомендации по глубине слоёв собраны в `elevation.md`.

| Токен | Light | Dark |
|---|---|---|
| `shadow/ambient` | `color/black/5` | `color/black/95` |
| `shadow/key` | `color/black/15` | `color/black/95` |
| `shadow/overlay` | `color/black/25` | `color/black/95` |

## Соответствие состояний и токенов

| Состояние | Примеры ролей и правил |
|---|---|
| `default` | `surface/base`, `container/neutral/default`, `border/default`, `text/primary` |
| `hover` | `surface/control-hover`, `container/neutral/hover`, `border/hover` |
| `active` | `container/neutral/pressed`, `border/strong` |
| `focus` | `focus/ring`, `border/focus` |
| `selected` | `container/neutral/selected` для мягкого выделения. Выбранная опция Select использует `container/brand/default` и `text/on-brand/primary` |
| `checked` | Состояние отмеченного контрола с визуальным признаком отметки |
| `error` | `status/danger/border`, `status/danger/text`, `status/danger/container` |
| `warning` | `status/warning/border`, `status/warning/text`, `status/warning/container` |
| `success` | `status/success/border`, `status/success/text`, `status/success/container` |
| `disabled` | `status/disabled/container`, `status/disabled/border`, `status/disabled/text` |
| `loading` | Базовая семантика компонента с его собственным индикатором загрузки |

Значения состояний и правила их сочетания приведены в `state-vocabulary.md`.
