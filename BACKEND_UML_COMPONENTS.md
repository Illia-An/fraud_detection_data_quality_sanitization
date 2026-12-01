# Backend: диаграмма компонентов

Диаграмма показывает логические компоненты, а не отдельные серверы или микросервисы. Стрелка означает зависимость или вызов.

```mermaid
classDiagram
direction LR

class Client {
  <<external>>
  React UI или другой API-клиент
}

class FastAPI {
  <<component>>
  Проверка запросов
  Middleware
  Регистрация маршрутов
}

class SanitizationAPI {
  <<component>>
  sample
  process
}

class PlanAPI {
  <<component>>
  plans
  plan-versions
  simulation
}

class TtsAPI {
  <<component>>
  TTS KPI
  TTS Kitchen
}

class ReportAPI {
  <<component>>
  Excel report
}

class SanitizationService {
  <<component>>
  Выбор источника
  Запуск pipeline
  Формирование результата
}

class SanitizationRules {
  <<component>>
  Правила очистки
  Агрегация store-month
}

class Planner {
  <<component>>
  Расчёт планов
  Cumulative-slope simulation
}

class PlanStore {
  <<component>>
  Сохранение и чтение версий
}

class TtsLogic {
  <<component>>
  Загрузка KPI
  Kitchen before-after
}

class DataAccess {
  <<component>>
  Query A и Query B
  Выбор источника
}

class ReportBuilder {
  <<component>>
  Создание Excel
}

class SurveySource {
  <<database>>
  Q10012 snapshot или SQL view
}

class TtsSource {
  <<external>>
  Snapshot, SQL или внешний API
}

class KitchenSource {
  <<database>>
  Kitchen SQL view
}

class PlanDatabase {
  <<database>>
  SQLite: версии планов
}

Client --> FastAPI : HTTP
FastAPI --> SanitizationAPI
FastAPI --> PlanAPI
FastAPI --> TtsAPI
FastAPI --> ReportAPI

SanitizationAPI --> SanitizationService
SanitizationService --> DataAccess
SanitizationService --> SanitizationRules
DataAccess --> SurveySource : чтение

PlanAPI --> Planner
PlanAPI --> PlanStore
PlanStore --> PlanDatabase : чтение и запись

TtsAPI --> TtsLogic
TtsLogic --> TtsSource : чтение KPI
TtsLogic --> KitchenSource : чтение Kitchen

ReportAPI --> ReportBuilder
```

Источники: [точка входа FastAPI](backend/main.py), [регистрация маршрутов](backend/routers/__init__.py), [сервис санитизации](backend/service.py), [хранилище планов](src/planner/plan_store.py).
