# Roadmap

> Status: **proposed** (December 2026); it becomes agreed when the product owner merges it. It follows [the product vision](VISION.md) and replaces the finished [merge plan](MERGE_PLAN.md) as the document that says what comes next. What has been built is in the [changelog](../CHANGELOG.md). Glass Qubit's sister app, Physica, keeps the same principles: see [the family document](FAMILY.md).

## Where Glass Qubit is

Version 1.0.0 did everything the merge plan set out: one lab for 1, 2 and 3 qubits, one path of 25 lessons, noise and three algorithms, in three languages. The vision's own measure of success has not been tested: no learner has yet been observed finishing the path and explaining superposition, measurement, phase and interference, and entanglement in their own words. Until that happens, nothing here is known to help learners, and the docs must not say it does.

## Now: measure before adding

1. **A first facilitated session.** Ask a handful of beginners to work through Part 1 and Part 2, then to explain the four core ideas and predict three small circuits before running them, as the vision describes. Note where they got stuck. Collect nothing in the app: the facilitator takes notes. The results reorder *Next*.
2. **Review of the translations.** The Indonesian and Japanese translations still need a physics-literate speaker of each language to review them against [the glossaries](glossary-id.md) ([Japanese](glossary-ja.md)). A beginner reading a wrong term learns a wrong idea.

## Next: ranked, without learner evidence yet

| Rank | What | Why here |
|---|---|---|
| 1 | Fixes from the first session | A lesson that confuses beginners matters more than a new one |
| 2 | A Quantum Fourier Transform lesson (3 qubits) | Builds on phase and interference, the ideas Part 1 already teaches; the step to the algorithms that make quantum computers interesting |
| 3 | Grover's search on eight items (3 qubits) | Shows the search needing more than one round, which two qubits cannot |

## Not planned

Everything the vision puts out of scope: more than 3 qubits, error-correcting codes, accounts or analytics, code-based circuit languages, GPU acceleration.

## Decision rules

Before adding a lesson, view or feature, answer:

1. What will a beginner understand afterwards that they could not before?
2. Does it keep one mental model across 1, 2 and 3 qubits?
3. What will the learner predict, and how will the lab show whether they were right?
4. Can its result be checked automatically, like every other lesson?
5. Does it keep the family's shared principles, including privacy (see [the family document](FAMILY.md))?
6. Does it improve the path, or only add to it?
