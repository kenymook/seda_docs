# Тематизация

> Figma: https://www.figma.com/design/h8wSwPpnlt91IQH7h4Kvj0/SEDA-UI-kit?node-id=2556-1805

Фирменный цвет, дополнительное выделение и нейтральная основа продукта меняются независимо. Переключение Light и Dark оставляет назначение компонента прежним. Например, основная кнопка ссылается на `action/primary/fill/rest` в обоих режимах.

Полная [карта 65 цветовых ролей](color-semantics.md) показывает все исходные ступени и правила сочетания состояний. В `color.md` описано построение шкал, в `tokens.md` — порядок применения правок.

## Как выбрать уровень настройки

| Цель | Что менять |
|---|---|
| Оформить продукт | Исходные цвета Brand, Accent и при необходимости Neutral |
| Изменить фон ошибочного ввода во всех полях в Dark | Ступень и непрозрачность `field/fill/invalid` в Dark |
| Изменить только фон ошибки Select | Ссылку `select/surface/error` на подходящую семантическую роль |
| Изменить фон уведомления об ошибке | Роль `feedback/error/fill`, связанную в том числе с `alert/surface/danger` |
| Изменить один оттенок во всех местах применения | Ступень палитры после проверки связанных ролей в обоих режимах |

## Как создать тему продукта

1. Откройте [Палитру](https://sedalab.kenymook.ru/assets/seda-lab/tokens.html?area=foundation). Задайте Brand для основных действий и Accent для дополнительного выделения. Смена исходного цвета пересчитывает выбранную шкалу. Если меняете Neutral, проверьте контраст на новых поверхностях.
2. Для сравнения отдельного профиля с текущей темой откройте [Темы с ИИ](https://sedalab.kenymook.ru/assets/seda-lab/tokens.html?area=theme-agent). Введите два цвета в HEX и выберите «Подобрать по цветам». Для локального подбора ключ не требуется.
3. В предпросмотре сравните «До» и «После» при обоих режимах. Проверьте кнопки, метки и поля в сценариях «Файлы», «Чат» и Workflow. Под предложением указаны число проверок и минимальный контраст текста и графики.
4. При необходимости задайте название профиля и выберите «Сохранить и применить». Переключатель профилей позволяет вернуться к SEDA. «Экспорт токенов» сохраняет полную тему в `seda-theme.tokens.json`.

### Роль каждой шкалы

- **Brand** управляет фоном главного действия, цветом обычной ссылки, цветным выбором, фокусом поля и клавиатурной обводкой. Например, `tabs/indicator/selected` и `sidebar/item/accent/selected` ссылаются на `selection/indicator`.
- **Accent** управляет только дополнительным выделением. В частности, `badge/surface/brand` и `tag/surface/brand` используют `highlight/fill`. Цвет текста Badge задаёт `highlight/content`, границу — `highlight/indicator`.
- **Neutral** даёт поверхности, обычный текст, второстепенные действия и содержимое насыщенных кнопок.
- **Blue**, **Green**, **Yellow** и **Red** обозначают информацию, успех, предупреждение и ошибку. Цвет посещённой ссылки зависит от Purple. Исходные цвета Brand и Accent не перезаписывают эти шкалы.

## Пример с синим Brand и оранжевым Accent

Для чистой базы задайте Brand `#006BE6` и Accent `#FF8300`. В режиме Light основная кнопка получает белый текст на синем фоне, в Dark — тёмную надпись на более светлом синем. В обоих режимах заливка метки и её содержимое зависят от оранжевой шкалы.

| Назначение | Роль | Light | Dark |
|---|---|---|---|
| Главная кнопка | `action/primary/fill/rest` | `color/brand/50` | `color/brand/40` |
| При наведении | `action/primary/fill/hover` | `color/brand/60` | `color/brand/30` |
| При нажатии | `action/primary/fill/pressed` | `color/brand/70` | `color/brand/25` |
| Содержимое кнопки | `action/primary/content` | `color/neutral/0` | `color/neutral/95` |
| Фон акцентной метки | `highlight/fill` | `color/accent/10` | `color/accent/85` |
| Надпись метки | `highlight/content` | `color/accent/70` | `color/accent/25` |
| Посещённая ссылка | `link/visited` | `color/purple/60` | `color/purple/30` |

Цвет содержимого остаётся одинаковым во всех трёх состояниях действия в пределах одного режима. У светло-жёлтого Brand `#FFC400` текст будет тёмным в обоих режимах.

## Соответствие состояний и токенов

| Состояние компонента | Примеры ролей и правил |
|---|---|
| `default` | Обычная заливка поля `field/fill/rest`, значимая граница `border/control/rest`, основной текст `content/primary` |
| `hover` | `field/fill/hover`, `border/control/hover` |
| `active` или `pressed` | Удержание кнопки использует `action/primary/fill/pressed` |
| `focus` | `focus/ring` и `field/border/focus`. Если значение неверно, сохраняется граница ошибки |
| `selected` | В Sidebar действует `selection/neutral/fill/rest`. Опция Select использует `selection/tinted/fill/rest` и `selection/indicator` |
| `checked` | Для флажка с насыщенной заливкой предусмотрена пара `selection/solid/fill` и `selection/solid/content` |
| `error` | Фон поля `field/fill/invalid`, рамка `feedback/error/indicator`, пояснение `feedback/error/content` |
| `warning` | Для поля Select используются `feedback/warning/fill` и `feedback/warning/indicator` |
| `success` | Для поля Select используются `feedback/success/fill` и `feedback/success/indicator` |
| `disabled` | `disabled/fill`, `disabled/border` и `disabled/content` |
| `read-only` | Доступное для чтения значение сохраняет контраст на `field/fill/read-only` |
| `loading` | Главная кнопка сохраняет заливку покоя и показывает индикатор операции |

Значения состояний и правила их сочетания приведены в `state-vocabulary.md`. После ручной настройки проверьте контраст на реальном фоне, различимость состояний и фокус при управлении с клавиатуры.
