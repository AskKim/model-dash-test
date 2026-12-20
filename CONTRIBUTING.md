# Contributing to Model Dash Test

Thank you for your interest in contributing.

## Contributor Licensing Terms

By submitting a pull request or other contribution to Model Dash Test, you agree to the following:

1. **Original Work:** You represent that your contribution is your own original work (or that you have the legal right to submit it) and that it does not infringe on any third-party copyrights or patents.
2. **Dual-Licensed Inbound (required):** The project is distributed under the **AGPL-3.0-or-later**, and may also be distributed under the **Apache License 2.0**. By submitting a contribution you grant AskKim and the project's maintainers and successors a perpetual, irrevocable, worldwide, non-exclusive, royalty-free, transferable copyright and patent licence to use, reproduce, modify, prepare derivative works of, publicly display, sublicense and distribute your contribution, in source and object form, under **both** the AGPL-3.0-or-later and the Apache License 2.0. The Apache-2.0 side of that grant includes the patent licence in Section 3 of the Apache License 2.0. You keep the copyright in your contribution; this licence is a condition of the contribution being accepted, so do not submit a pull request if you cannot agree to it.
3. **Permissive Dependencies Only:** Any new third-party dependency must use a permissive license (such as MIT, Apache 2.0, BSD, or ISC).
4. **Attribution:** You retain the copyright to your contributions, and attribution is kept in the project's version control history.

The two licence texts are [LICENSE](./LICENSE) (AGPL-3.0) and [LICENSE-APACHE](./LICENSE-APACHE) (Apache License 2.0), and the project notice is [NOTICE](./NOTICE).

### Developer Certificate of Origin (commit sign-off)

Every commit in a pull request must carry a `Signed-off-by:` line whose address matches the commit author. That line certifies the [Developer Certificate of Origin 1.1](./DCO).

```bash
git commit -s -m "your message"
```

## Running the tests and sending in results

Anyone may run the Model Dash Test. The repo holds the tasks and the scoring rules only. Results are not put in this repo.

1. Clone or download the repo and read `docs/BUILD_PLAN.md`.
2. Agree with the runner who sent you the tasks how you will return the result: by email to the address they name, or another method they name. The runner must state that address or method before the run starts. Do not send results to this repo, through issues or in pull requests. A pull request with result files is closed.
3. Keep your result files with you. Only send them to the address or method the runner named.
4. Do not open a pull request to add a result file. Result files belong to the runner, not to the repo.

### Rules for a fair run

- Run each task in a fresh chat, with the exact words from the task's `prompt.md`, and send the follow-up message where the task has one.
- Give the agent the task's `start/` files only, and no access to this repo or its checks during the run. A run where the agent read this repo is practice, not a result.
- Three runs per agent. Keep the raw replies beside the score.
- Do not edit a task, a prompt or a check to suit one agent. If a check is wrong, send that in as a contribution with the round label bumped.
- Results contain only the agent's replies and your scores. Do not add personal information about anyone.
