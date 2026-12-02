# Sister apps: Physica and Glass Qubit

> Status: **proposed** (December 2026); it becomes agreed when the product owner merges it in both repositories. The same document is kept in both repositories: [`physics-lab/docs/product/FAMILY.md`](https://github.com/bowo-prasetyo/physics-lab/blob/main/docs/product/FAMILY.md) and [`quantum-lab/docs/FAMILY.md`](https://github.com/bowo-prasetyo/quantum-lab/blob/main/docs/FAMILY.md). Change both together, in pull requests that link to each other.

## Two apps, one family

| | **Physica** | **Glass Qubit** |
|---|---|---|
| Subject | Space, time and motion: from where things are to relativity and the expanding universe | How a quantum computer works: one, two and three qubits |
| Live | <https://bowo-prasetyo.github.io/physics-lab/> | <https://bowo-prasetyo.github.io/quantum-lab/> |
| Vision | [Product vision](https://github.com/bowo-prasetyo/physics-lab/blob/main/docs/product/PRODUCT_VISION.md) | [Product vision](https://github.com/bowo-prasetyo/quantum-lab/blob/main/docs/VISION.md) |

They are sister apps: the same values, method, audience and languages, applied to different subjects. They are **not** to be merged. Physica follows one thread, space, time and motion, and its vision allows quantum physics only as a later, separate thread. Keeping quantum computing in its own product keeps Physica's thread single and lets Glass Qubit stay small and focused.

Each product's own vision and roadmap decide what it builds. This document only records what the two share, where they differ on purpose, and how they connect.

## Shared principles

Both apps keep all of these. A change that breaks one of them in either app needs the product owner's sign-off and a change to this document first.

1. **Free and install-free.** Static files in the browser. No accounts, no payment, no back end.
2. **Private.** No tracking or analytics, and nothing about a learner is ever sent anywhere.
   - A learner's **progress** (what they have explored, or their prediction tally) is **session-only by default**.
   - The learner may opt in to remembering it in this browser on this device. Whenever remembering is on, the app shows a visible **Forget progress on this device** control and a note that on a shared or school device the next person will see the progress.
   - Settings (language, theme) and the learner's own work in the lab (a circuit, a saved lab state) are not progress, and may be kept in the browser.
3. **Predict, then evidence.** The learner commits to a prediction before running the experiment or lesson that tests it, and the explanation comes after the evidence.
4. **Correct and tested.** The physics lives in a framework-free engine with automated tests. Every claim the app makes about physics, or about itself, matches what the code does, and is checked where it can be.
5. **Claim nothing unmeasured.** Documents describe what exists and what it is designed to do, never that it improves learning, until learners have been observed using it.
6. **The same languages.** English, Bahasa Indonesia and Japanese, with every word a learner reads or hears translated, including accessible labels.
7. **Accessible.** Keyboard use, screen-reader text for visual results, WCAG AA contrast, and never colour alone to carry meaning.
8. **The same audience.** Curious beginners: high-school and first-year university learners, self-learners, and the teachers who work with them.

## Different on purpose

| | Physica | Glass Qubit | Why they differ |
|---|---|---|---|
| Depth | Beginner, Intermediate and Advanced levels add mathematics to the same experiment; no topic is hidden at a lower level | Advanced views (density matrix, unitary, noise…) appear once the learner reaches Part 3 of the lessons, or with one switch | Physica's topics are reachable with qualitative reasoning at every level; a beginner opening a density matrix on the first page meets something they cannot yet read |
| Practice | Concept, graph, synthesis and numerical practice; unscored chapter reviews | A prediction in every lesson, and the tally | Glass Qubit's lessons are short and each is checked automatically against the simulator |
| Teachers | Teacher guide and an anonymous assessment pilot | None yet | Physica is further along; Glass Qubit adds them only when its roadmap ranks them |
| Tooling | Vue, TypeScript and Vite, with a build step | Plain ES modules and Vue from a CDN, no build step | Each fits its size; sharing code would cost more than it saves. The apps share principles and design, not code |
| Releases | Changelog under *Unreleased* | Semantic versions | Each product's own choice |

## How they connect

- **Plain links.** Each app links to the other from one quiet place: Physica from its footer, Glass Qubit from its Help page. The links carry no tracking parameters.
- **Content bridges.** Where an idea genuinely continues in the other app, a page may point to it once, in its *Meaning* or explanation, saying what carries over. The first is Physica's *Comparing clocks*: an atomic clock's atoms are two-level systems read by interference, as a qubit is in Glass Qubit's lesson *Phase you can see: interference*.
- **A link is not coverage.** Neither app counts the other's content towards its own outcomes or coverage, and neither teaches the other's subject.

## Brand family

Each app keeps its own name, logo and palette. One trait is shared on purpose: **a single amber point marks the thing to watch**. In Physica's symbol it is the event on a worldline (Event amber `#FFC857`); in Glass Qubit's it is the qubit's state on the Bloch sphere (Qubit amber `#FFC24B`). Both apps keep amber rare, so it keeps that meaning.
