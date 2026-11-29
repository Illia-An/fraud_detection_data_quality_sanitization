"""SPEC-M006 — historical vs linear allocation weights + thin-history fallback."""

from __future__ import annotations

import pytest

from planner.five_percent import plan_five_percent
from planner.historical_weights import allocation_weights, mean_abs_mom


def test_mean_abs_mom_requires_three_points():
    assert mean_abs_mom([70.0, 71.0]) is None
    assert mean_abs_mom([70.0, 72.0, 71.0]) == pytest.approx(1.5)


def test_linear_weights_are_equal():
    w = allocation_weights([1, 2, 3], mode="linear")
    assert w == {1: pytest.approx(1 / 3), 2: pytest.approx(1 / 3), 3: pytest.approx(1 / 3)}


def test_historical_weights_prefer_volatile_store():
    history = {
        1: [70.0, 70.0, 70.0],  # flat
        2: [60.0, 65.0, 70.0],  # rising 5pp MoM
    }
    w = allocation_weights([1, 2], mode="historical", history_by_store=history)
    assert w[2] > w[1]
    assert abs(sum(w.values()) - 1.0) < 1e-9


def test_thin_history_falls_back_without_crash():
    history = {
        1: [70.0],  # thin
        2: [60.0, 65.0, 70.0],
    }
    w = allocation_weights([1, 2], mode="historical", history_by_store=history)
    assert abs(sum(w.values()) - 1.0) < 1e-9
    result = plan_five_percent(
        baseline={1: 70.0, 2: 65.0},
        target=75.0,
        n_months=4,
        max_monthly_improve=4.0,
        reference_year=2025,
        reference_month=3,
        allocation_mode="historical",
        store_history=history,
    )
    assert len(result.projections) == 2
    assert result.feasible or result.required_change > 0


def test_historical_vs_linear_changes_store_paths():
    """Historical focuses lift on the dynamic behind store; linear still nudges the flat ahead store."""
    history = {
        10: [80.0, 80.0, 80.0, 80.0],  # flat + ahead of target
        20: [50.0, 55.0, 60.0, 65.0],  # strong MoM + behind
    }
    baseline = {10: 80.0, 20: 65.0}
    common = dict(
        baseline=baseline,
        target=75.0,
        n_months=4,
        max_monthly_improve=3.0,
        reference_year=2025,
        reference_month=3,
        store_history=history,
    )
    linear = plan_five_percent(**common, allocation_mode="linear")
    hist = plan_five_percent(**common, allocation_mode="historical")
    lin_map = {p.store_id: [m.score for m in p.months] for p in linear.projections}
    hist_map = {p.store_id: [m.score for m in p.months] for p in hist.projections}
    assert lin_map[10] != hist_map[10]
    assert lin_map[20] != hist_map[20]
    # Flat ahead store stays put under historical; linear still grows it a little.
    assert hist_map[10][0] == pytest.approx(80.0)
    assert lin_map[10][0] > 80.0


def test_monthly_steps_respect_max_improve_cap():
    """Jump audit: allocator never steps a store more than max_monthly_improve."""
    history = {
        1: [50.0, 55.0, 60.0, 65.0],
        2: [70.0, 70.5, 71.0, 71.5],
    }
    result = plan_five_percent(
        baseline={1: 65.0, 2: 71.5},
        target=80.0,
        n_months=6,
        max_monthly_improve=3.0,
        reference_year=2025,
        reference_month=6,
        allocation_mode="historical",
        store_history=history,
    )
    for proj in result.projections:
        prev = {1: 65.0, 2: 71.5}[proj.store_id]
        for month in proj.months:
            step = month.score - prev
            assert step <= 3.0 + 1e-9
            prev = month.score
