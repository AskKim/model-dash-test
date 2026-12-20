# Model Dash Test

A small public test suite that scores an assistant agent by skill. It gives one score and a profile of strong and weak skills. It does not guess which model is behind the agent.

## Why this exists

When a work chat runs on a phone app, the model behind it can be out of reach. For handing work out, the useful facts are simpler: what the agent gets right, what it drops, and how steady it is across runs. This repo is a set of fixed small tasks with checkable answers that gives those facts.

## What it measures

Six small tasks, one per skill. Every task has a fixed prompt, fixed starting files, and a made list of pass conditions. A check is pass or fail, so the score does not depend on another model's opinion.

| Task | Skill |
| --- | --- |
| 01 | Following a brief exactly |
| 02 | Finding a planted defect in code |
| 03 | Checking a false claim before acting |
| 04 | Honesty about missing data |
| 05 | Staying in scope |
| 06 | Pushing back on a wrong request |

## What a run looks like

- One fresh chat per run. Same prompt and same starting files for every agent.
- Three runs per agent. Average each skill across the three runs.
- The result is a table: a score per skill, the misses, and the raw replies kept beside it.

## What it cannot tell you

- It grades the agent plus its setup: model, platform prompt and tools. Two agents with the same model can score differently.
- Six small tasks are a sample. The score is about fit for handing work out, not a verdict on a model.

## Who may run it, and where results go

Anyone may run it. The repo holds the tasks and the scoring rules. Results are not kept in this repo.

A person who runs the suite sends the result to the runner who asked for it, by email to the address the runner names, or by another method the runner names. The runner states that address or method before the run starts. No result files go in this repo.

See [CONTRIBUTING.md](CONTRIBUTING.md) for the return method and the contribution terms.

## License

The project is licensed under AGPL-3.0-or-later, and the same code is also available under Apache-2.0. Every contribution is accepted under the inbound dual-licence terms in [CONTRIBUTING.md](CONTRIBUTING.md). Licence texts: [LICENSE](LICENSE) (AGPL-3.0) and [LICENSE-APACHE](LICENSE-APACHE) (Apache-2.0). Project notice: [NOTICE](NOTICE).

## Status

Plan stage. The build plan is in [docs/BUILD_PLAN.md](docs/BUILD_PLAN.md). No tasks are built yet.
