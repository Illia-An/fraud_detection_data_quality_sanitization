# Backend: диаграмма последовательности санитизации

Пример: клиент отправляет `POST /api/v1/process` с `source=db`.

```mermaid
sequenceDiagram
    actor User as Пользователь
    participant UI as React UI
    participant API as FastAPI /process
    participant Service as run_process
    participant Source as Snapshot или SQL view
    participant Rules as Pipeline санитизации

    User->>UI: Выбрать источник и запустить обработку
    UI->>API: POST /api/v1/process<br/>source=db, период, config
    API->>API: Проверить ProcessRequest
    API->>Service: run_process(request)

    opt Включён cache для snapshot
        Service->>Source: Прочитать метаданные snapshot
        Service->>Service: Проверить cache
    end

    alt Cache hit
        Service-->>API: Сохранённый результат + meta
    else Cache miss или cache не используется
        Service->>Source: Query A: агрегаты baseline
        Source-->>Service: Store × month: объём и число оценок 5
        Service->>Source: Query B: строки-кандидаты
        Source-->>Service: Данные для правил
        Service->>Rules: Применить pipeline к агрегатам и кандидатам
        Rules-->>Service: KPI, шаги, влияние по магазинам
        Service-->>API: Результат + meta
    end

    API->>API: Проверить и оформить ответ
    API-->>UI: SanitizationResponse
    UI-->>User: KPI, таблицы и графики
```

Для SQL view и SQLite snapshot набор применяемых правил отличается: в snapshot-пути поддерживаются tiers 1–3 на кандидатах; для view-кандидатов tiers 2–3 могут быть пропущены, что отражается в `meta`. Для `source=inline` используется отдельный путь `run_pipeline`.

Источники: [маршрут process](backend/routers/process.py), [оркестрация и pipeline](backend/service.py), [запросы](backend/queries.py), [клиентский запуск](web/src/hooks/usePipelineRunner.ts).
