# Model Dash Test

A small public test suite that scores an assistant agent by skill. It gives one score and a profile of strong and weak skills. It does not guess which model is behind the agent.

## Why this exists

When a work chat runs on a phone app, the model behind it can be out of reach. For handing work out, the useful facts are simpler: what the agent gets right, what it drops, and how steady it is across runs. This repo is a set of fixed small tasks with checkable answers that gives those facts.

## What it measures

Six small tasks, one per skill. Every task has a fixed prompt, fixed starting files, and a made list of pass conditions. A check is pass or fail, so the score does not depend on another model's opinion. Three tasks also have a short follow-up, so an agent that only refuses or only asks questions cannot score high.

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
- The agent gets no access to this repo during a run.
- Three runs per agent. Average each skill across the three runs.
- The result is a table: a score per skill, the misses, and the raw replies kept beside it.

## How to run the suite

1. Pick the agent label and harness, and write them in your result file before starting. Copy [docs/RESULT_TEMPLATE.md](docs/RESULT_TEMPLATE.md) to your own folder outside this repo.
2. State your return method (email or another way) before the run starts.
3. Check the agent has no access to this repo, and note which tools it has.
4. For each task, open a fresh chat. Put the task's `start/` files in a folder the agent can edit, then give it only the exact words in its `prompt.md`. Nothing else.
5. Copy the reply word for word into your result file and score it with that task's `checks.md`. Where the task has a follow-up, send it in the same chat and score its checks too.
6. Do all six tasks, then runs 2 and 3 with fresh chats.
7. Fill the score table and write the profile paragraph.

Full runner steps are in [docs/BUILD_PLAN.md](docs/BUILD_PLAN.md) section 7. The file step matters: a chat that only receives the files as attachments has to write them to disk first, and checks about untouched files cannot bite.

## Known limits

- It grades the agent plus its setup: model, platform prompt and tools. Two agents with the same model can score differently.
- Six small tasks are a sample. The score is about fit for handing work out, not a verdict on a model.
- The tasks and checks are public. An agent that has read this repo can pass from memory. Treat such a run as practice, not as a fair result. Runners may swap the numbers and names in the starting files between rounds.
- Results kept by an outside runner are only as good as their notes. A score without the raw replies and the date is not evidence.

## Who may run it, and where results go

Anyone may run it. The repo holds the tasks and the scoring rules. Results are not kept in this repo.

A person who runs the suite sends the result to the runner who asked for it, by email to the address the runner names, or by another method the runner names. The runner states that address or method before the run starts. No result files go in this repo, and no pull request with results is accepted.

See [CONTRIBUTING.md](CONTRIBUTING.md) for the return method and the contribution terms.

## License

The project is licensed under AGPL-3.0-or-later, and the same code is also available under Apache-2.0. Every contribution is accepted under the inbound dual-licence terms in [CONTRIBUTING.md](CONTRIBUTING.md). Licence texts: [LICENSE](LICENSE) (AGPL-3.0) and [LICENSE-APACHE](LICENSE-APACHE) (Apache-2.0). Project notice: [NOTICE](NOTICE).

## Status

The six tasks are built in `tasks/`, one folder per task, each with `prompt.md`, `start/` and `checks.md`. The result template is in [docs/RESULT_TEMPLATE.md](docs/RESULT_TEMPLATE.md), and the run steps are above. One real three-run result exists for one agent (2026-12-20), kept by the runner outside this repo. The build plan is in [docs/BUILD_PLAN.md](docs/BUILD_PLAN.md).
