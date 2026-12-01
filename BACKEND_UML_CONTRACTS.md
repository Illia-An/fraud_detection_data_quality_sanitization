# Backend: UML-классы основного API-контракта

Диаграмма показывает сокращённую форму данных API, а не таблицы базы.

```mermaid
classDiagram
    class ProcessRequest {
        +source: inline | db
        +rows: SurveyAnswerRow[]
        +config: PipelineConfig
        +from_date: date?
        +to_date: date?
    }

    class SurveyAnswerRow {
        +Question_ID: int
        +Answer_Value: int?
        +PrintStore: number?
        +AnswerTime: datetime?
    }

    class PipelineConfig {
        +tier1_blacklist_enabled: bool
        +tier2_freq_enabled: bool
        +tier3_always_five_enabled: bool
        +tier4_enabled: bool
        +thresholds
    }

    class SanitizationResponse {
        +baseline_top_box_pct: float
        +final_top_box_pct: float
        +network_delta_pp: float
        +steps: StepMetric[]
        +high_store_months: list
        +store_impact_series: list
        +echo_config: PipelineConfig
        +meta: dictionary
    }

    class StepMetric {
        +step_name: actual | tier1 | tier2 | tier3 | tier4
        +rows_in: int
        +rows_out: int
        +rows_dropped: int
        +top_box_pct: float
    }

    ProcessRequest "1" --> "0..*" SurveyAnswerRow
    ProcessRequest "1" --> "1" PipelineConfig
    SanitizationResponse "1" --> "1" PipelineConfig : echo_config
    SanitizationResponse "1" --> "0..*" StepMetric
```

Полные поля и ограничения определены в [backend/schemas.py](backend/schemas.py) и [src/schemas/pipeline.py](src/schemas/pipeline.py).
