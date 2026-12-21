# AI Readiness

## SEDA 0.2.11 для агента

При сборке экрана учитывайте [уровни поверхностей](../foundation/elevation.md). Страница использует `surface/canvas`, рабочая панель — `surface/panel`, вложенная группа — `surface/subtle`, всплывающий слой — `surface/raised`. Для полей и состояний сохраняйте назначения компонентов. В Dark проверьте, что вложенный нейтральный блок светлее родителя или совпадает с ним по тону. В Light проверьте границы белых панелей и всплывающих слоёв.

Начните с [инструкции](https://sedalab.kenymook.ru/assets/seda-kit/0.2.11/llms.txt) и [комплекта 0.2.11](https://sedalab.kenymook.ru/assets/seda-kit/0.2.11/seda-kit-0.2.11.zip). Версия пакета в проекте, типы, токены и каталог должны совпадать. Сверьте [SHA-256 архива](https://sedalab.kenymook.ru/assets/seda-kit/0.2.11/seda-kit-0.2.11.zip.sha256) и распакуйте его целиком. Для установки в проект React 18+ выполните

```sh
npm install https://sedalab.kenymook.ru/assets/seda-kit/0.2.11/seda-ai-ui-0.2.11.tgz
```

Подключите `@seda-ai/ui/styles.css` один раз. Поместите `examples/members.tsx` внутрь `SedaProvider` с параметрами `theme="light"` или `theme="dark"` и `controlSize="m"`. Фон панели берётся из `--surface-panel`, текст из `--content-primary`.

### Проверка выбранного компонента

Из распакованного комплекта запустите команды для Node.js 22 или новее.

```sh
node scripts/agent-tools/seda-agent.mjs list --version 0.2.11
node scripts/agent-tools/seda-agent.mjs describe TextField
echo '{"label":"Name"}' | node scripts/agent-tools/seda-agent.mjs validate TextField --props -
```

В обычном проекте используйте профиль `general`. Поле с одной подписью допустимо. Профиль `settings-form` включает правила пилотной формы. Добавьте `--profile settings-form` к последней команде, и проверка укажет, что для управляемого поля нужны значение и обработчик изменения.

Для MCP укажите команду `node`, абсолютный путь к `scripts/agent-tools/seda-agent.mjs` и аргументы `mcp --version 0.2.11`. Сервер работает локально через stdio. Можно получить список компонентов, описание одного компонента и проверить его свойства. Пример настроек клиента находится в `scripts/agent-tools/README.md`. Для проверки JSX, обработчиков и сложных типов соберите приложение с TypeScript и пройдите сценарий в браузере.

### Результаты выпуска

[Отчёт по 20 экранам](https://sedalab.kenymook.ru/assets/seda-kit/0.2.11/benchmark.json) содержит повторный прогон 20 первых вариантов из выпуска 0.2.0 на библиотеке 0.2.11. Все 20 прошли проверку без ручных правок, выполнено 40 сценариев в Chrome в двух темах. Эти примеры включены в архив в каталоге `examples/screens`. Не обнаружено выдуманных свойств, пропавших переменных, расхождений фона и текста панели с заданными ролями или ошибок в проверенных переходах по Tab. Задания заранее задавали компоненты, роли цвета и маршрут фокуса. Самостоятельный выбор компонентов и качество других моделей в эту оценку не входят.

### Переход с 0.1.16

[Архивный пакет 0.1.16](https://seda-design-system.kenymook.chatgpt.site/releases/0.1.16/seda-ai-ui-0.1.16.tgz) доступен по адресу с номером версии. Обновляйте библиотеку и стили вместе. Уберите у Table свойство `appearance="panel"`, задайте фон внешней секции и замените старые `--surface-base` и `--text-primary` на роли панели и основного текста. Для PageHeader соберите заголовок из header и h1. Вместо StatMetricGroup разместите рядом несколько StatMetric.

### Клавиатура и экранные дикторы

На отдельном экране из компонентов 0.2.1 проверены 36 шагов с клавиатуры в двух темах. Маршрут проходит через поиск, выбор роли, сброс, сортировку, диалог, ошибку обязательного поля и возврат фокуса. Эти результаты относятся к Chrome 159 и пяти компонентам размера M в Light и Dark. Проверка повторена на версиях 0.2.0 и 0.2.1 с одинаковым результатом.

NVDA 2026.3 при явном чтении объектов Chrome сформировала ожидаемый текст в 28 из 28 контрольных точек. Проверялись подписи, роли, значения, обязательность поля и ошибка. Windows не передала контрольному окну системный фокус. Очерёдность реплик при переходах и фактическое звучание требуют ручной проверки. Для VoiceOver нужна macOS.

Перед подтверждением поддержки экранных дикторов специалист по доступности проверяет в NVDA с Chrome и в VoiceOver с Safari названия и назначение полей, выбранную роль, направление сортировки, название диалога и сообщение об ошибке. После закрытия диалога фокус должен вернуться на вызвавшую его кнопку. Для каждого прогона фиксируются версии системы, браузера и диктора, тема, ожидаемая и услышанная фразы. Владелец компонента исправляет расхождения, специалист повторяет проверку. Автоматические объявления при переходах пока не подтверждены.

## Purpose

Раздел `ai-readiness` описывает, как SEDA AI помогает продуктовым командам готовить дизайн-систему к безопасному использованию AI-assisted product development. Это слой правил, моделей, чеклистов, prompts и шаблонов для оценки зрелости, улучшения документации, подготовки Handoff и проверки AI-generated outputs.

## Core Idea

SEDA AI помогает продуктовым командам подготовить дизайн-систему, токены, компоненты, документацию, validation и handoff к безопасному использованию AI-assisted product development.

AI не заменяет дизайнера и разработчика. AI помогает ускорять аудит, генерацию черновиков, документацию, проверку соответствия правилам и подготовку Handoff. Финальное решение остается за человеком.

## Documents

| Document | Purpose | When to use |
| --- | --- | --- |
| `manifesto.md` | Объясняет позицию SEDA AI как AI-ready design system framework | Когда нужно зафиксировать принципы, границы и роль AI |
| `maturity-model.md` | Описывает уровни зрелости от Interface Chaos до AI-assisted Interface Infrastructure | Когда нужно оценить текущий уровень системы и следующий шаг |
| `audit-checklist.md` | Дает детальный чеклист Readiness Audit по слоям системы | Когда нужно провести аудит Foundation, Design Tokens, Components, UX Patterns, Documentation, Handoff, Governance, Validation и AI Readiness |
| `ai-documentation-standard.md` | Задает стандарт component specs для людей и AI-ассистентов | Когда нужно писать или ревьюить документацию компонентов |
| `prompt-library.md` | Собирает prompts для системных задач внутри SEDA AI | Когда нужно ускорить аудит, проверку, draft specs, UX Patterns или Handoff |
| `validation-prompts.md` | Описывает prompts и формат результата для контроля качества | Когда нужно проверить visual consistency, Design Tokens, Components, accessibility, Handoff и AI output |
| `ai-handoff-rules.md` | Фиксирует правила design-to-code Handoff для AI-assisted product development | Когда экран или flow передается в разработку |
| `audit-report-template.md` | Дает структуру отчета SEDA AI Readiness Audit | Когда нужно оформить результаты аудита, Maturity Score, risks, quick wins и roadmap |
| `pilot-offer.md` | Описывает коммерческий пилот SEDA AI Readiness Audit | Когда нужно объяснить scope, deliverables, пакеты и критерии успеха пилота |

## Recommended Reading Order

1. `manifesto.md`
2. `maturity-model.md`
3. `audit-checklist.md`
4. `ai-documentation-standard.md`
5. `ai-handoff-rules.md`
6. `validation-prompts.md`
7. `prompt-library.md`
8. `audit-report-template.md`
9. `pilot-offer.md`

## Commercial Use

Этот раздел является основой для SEDA AI Readiness Audit. Документы можно использовать как рабочий набор для:

- диагностики текущей дизайн-системы;
- расчета Maturity Score;
- подготовки problem map;
- подготовки risk map;
- поиска quick wins;
- формирования roadmap;
- подготовки AI Readiness recommendations.

В коммерческом формате этот слой помогает связать аудит, отчет, рекомендации и пилотную программу в один повторяемый процесс: сначала команда оценивает текущее состояние, затем фиксирует риски и gaps, после этого получает практичный roadmap для перехода к AI-ready design system framework.

## Important Boundary

SEDA AI is a separate personal project. Do not mix it with any external or work-related design system context unless explicitly requested.

## Executable Contract Pilot

[Первый этап пилота формы настроек](pilots/settings-form/README.md) фиксирует исходный API Button, IconButton и TextField, решения по расхождениям и один профиль конфигурации. Reference fixture показывает исходную реализацию.

[Второй этап: исполняемые контракты](pilots/settings-form/phase-2.md) добавляет общую схему, проверку реального TypeScript API, разрешение токенов, модель событий формы и компиляцию профиля. Авторские данные пилота теперь находятся в [packages/seda-contracts](../packages/seda-contracts/README.md). [Третий этап: реальный параметрический пример](pilots/settings-form/phase-3.md) подключает профиль к React-компонентам, исправляет расхождения и проверяет геометрию, цвета, фокус и поведение в браузере. [Запуск примера](../portal/component-lab/pilots/settings-parametric/README.md).

