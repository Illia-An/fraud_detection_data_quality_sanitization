"""Store allocation weights from historical MoM dynamics (SPEC-M006).

Locked formula (REPORT-M006):
- ``linear`` → equal weight ``1/n``.
- ``historical`` → weight ∝ mean |MoM| over cleansed score history;
  stores with fewer than ``MIN_HISTORY_POINTS`` scores fall back to equal
  weight, then all weights are re-normalized to sum to 1.
- Network month path still uses ``trajectory_weights`` (unchanged).
"""

from __future__ import annotations

from collections.abc import Mapping, Sequence
from typing import Literal

AllocationMode = Literal["linear", "historical"]

# Need ≥2 MoM samples → ≥3 chronological scores.
MIN_HISTORY_POINTS = 3


def mean_abs_mom(scores: Sequence[float]) -> float | None:
    """Mean absolute month-over-month change, or None if history is thin."""
    if len(scores) < MIN_HISTORY_POINTS:
        return None
    moms = [float(scores[i]) - float(scores[i - 1]) for i in range(1, len(scores))]
    if not moms:
        return None
    return sum(abs(m) for m in moms) / len(moms)


def allocation_weights(
    store_ids: Sequence[int],
    *,
    mode: AllocationMode = "historical",
    history_by_store: Mapping[int, Sequence[float]] | None = None,
) -> dict[int, float]:
    """Return per-store weights that sum to 1.0."""
    ids = list(store_ids)
    n = len(ids)
    if n == 0:
        return {}
    equal = 1.0 / n
    if mode == "linear" or history_by_store is None:
        return {sid: equal for sid in ids}

    weights: dict[int, float] = {}
    for sid in ids:
        series = history_by_store.get(sid)
        mom = mean_abs_mom(series) if series is not None else None
        if mom is None:
            weights[sid] = equal
        else:
            weights[sid] = max(float(mom), 1e-6)

    total = sum(weights.values())
    if total <= 0:
        return {sid: equal for sid in ids}
    return {sid: weights[sid] / total for sid in ids}
