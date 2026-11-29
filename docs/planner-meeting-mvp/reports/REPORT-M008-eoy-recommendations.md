# REPORT-M008 - EOY recommendations + status consequences

| Field | Value |
|-------|-------|
| Spec | [SPEC-M008](../SPEC-M008-eoy-recommendations.md) |
| Date | 2026-11-22 |
| Branch | `feat/planner-meeting-mvp` |
| Result | **GREEN** |
| Commit | (this change set) |

## What was done

1. Pure `buildEoyRecommendations` — unreachable, lift-behind, inspect-behind, hold-ahead.
2. `AtRiskRecommendationsPanel` replaces the AI chat stub as the At-risk advice surface.
3. Each card shows consequence copy before Apply; Apply → draft mix / Inspect (never mutates frozen PlanStore rows).
4. i18n EN/HE for recommendation + consequence strings.

## Checks (actually run)

| Check | Command | Result |
|-------|---------|--------|
| Focused | eoyRecommendations + AtRiskRecommendationsPanel | **4 passed** |
| tsc | `npx tsc -b` | exit 0 |

## Acceptance vs SPEC

| Criterion | Met? | Notes |
|-----------|------|-------|
| Behind store gets EOY recommendation when data allows | yes | inspect_behind / unreachable |
| Consequence copy before Apply | yes | |
| Apply does not mutate frozen version | yes | draft / Inspect only |
| Chat stub no longer sole advice surface | yes | recommendations panel |
| Tests | yes | |

## Risks / follow-ups

- Chat component file kept for optional LLM later; not mounted on Survey At-risk.
- Unreachable Apply opens Inspect (full adjust UX) rather than inline `/simulation/adjust`.

## Rollback

Remount `AtRiskAiChatPanel`; hide recommendations panel.
