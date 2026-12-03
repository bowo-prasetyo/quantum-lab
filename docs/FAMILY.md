# Sister apps: Physica, Quantum Mechanics and Glass Qubit

> Status: **agreed** (December 2026), merged by the product owner in all three repositories: [physics-lab#122](https://github.com/bowo-prasetyo/physics-lab/pull/122), [quantum-mechanics#1](https://github.com/bowo-prasetyo/quantum-mechanics/pull/1) and [quantum-lab#33](https://github.com/bowo-prasetyo/quantum-lab/pull/33). It replaces the two-app version. The same text is kept in all three repositories: [`physics-lab/docs/product/FAMILY.md`](https://github.com/bowo-prasetyo/physics-lab/blob/main/docs/product/FAMILY.md), [`quantum-mechanics/docs/product/FAMILY.md`](https://github.com/bowo-prasetyo/quantum-mechanics/blob/main/docs/product/FAMILY.md) and [`quantum-lab/docs/FAMILY.md`](https://github.com/bowo-prasetyo/quantum-lab/blob/main/docs/FAMILY.md). Change all three together, in pull requests that link to each other.

## Three apps, one family

| | **Physica** | **Quantum Mechanics** (working name) | **Glass Qubit** |
|---|---|---|---|
| Subject | Space, time and motion: from where things are to relativity and the expanding universe | The foundations of quantum physics: why classical predictions fail, states and probabilities, measurement, spin | How a quantum computer works: one, two and three qubits |
| Its question | How do space, time and motion behave? | How does nature behave at the quantum level, and how does the theory describe it? | How do we compute with quantum states? |
| Live | <https://bowo-prasetyo.github.io/physics-lab/> | Not yet released (planned: <https://bowo-prasetyo.github.io/quantum-mechanics/>) | <https://bowo-prasetyo.github.io/quantum-lab/> |
| Vision | [Product vision](https://github.com/bowo-prasetyo/physics-lab/blob/main/docs/product/PRODUCT_VISION.md) | [Product vision](https://github.com/bowo-prasetyo/quantum-mechanics/blob/main/docs/product/PRODUCT_VISION.md) | [Product vision](VISION.md) |

They are sister apps: the same values, method, audience and languages, applied to different subjects. They are **not** to be merged. Each follows one thread. Physica's vision lists quantum physics as a possible later thread of its own; with this document, quantum physics is taught in its own product instead, so Physica's thread stays single, as Glass Qubit's existence already keeps quantum computing out of it.

Each product's own vision and roadmap decide what it builds. This document only records what the three share, where they differ on purpose, and how they connect.

## Shared principles

All three apps keep all of these. A change that breaks one of them in any app needs the product owner's sign-off and a change to this document first.

1. **Free and install-free.** Static files in the browser. No accounts, no payment, no back end.
2. **Private.** No tracking or analytics, and nothing about a learner is ever sent anywhere.
   - A learner's **progress** (what they have explored, or their prediction tally) is **session-only by default**.
   - The learner may opt in to remembering it in this browser on this device. Whenever remembering is on, the app shows a visible **Forget progress on this device** control and a note that on a shared or school device the next person will see the progress.
   - Settings (language, theme) and the learner's own work in a lab (a circuit, a saved setup) are not progress, and may be kept in the browser.
3. **Predict, then evidence.** The learner commits to a prediction before running the experiment or lesson that tests it, and the explanation comes after the evidence.
4. **Correct and tested.** The physics lives in a framework-free engine with automated tests. Every claim the app makes about physics, or about itself, matches what the code does, and is checked where it can be.
5. **Claim nothing unmeasured.** Documents describe what exists and what it is designed to do, never that it improves learning, until learners have been observed using it.
6. **The same languages.** English, Bahasa Indonesia and Japanese, with every word a learner reads or hears translated, including accessible labels.
7. **Accessible.** Keyboard use, screen-reader text for visual results, WCAG AA contrast, and never colour alone to carry meaning.
8. **The same audience.** Curious beginners: high-school and first-year university learners, self-learners, and the teachers who work with them.

## Different on purpose

| | Physica | Quantum Mechanics | Glass Qubit | Why they differ |
|---|---|---|---|---|
| Depth | Beginner, Intermediate and Advanced levels add mathematics to the same experiment; no topic is hidden at a lower level | As Physica. Phase at Beginner is shown by what it does and as an arrow, without complex arithmetic | Advanced views (density matrix, unitary, noise…) appear once the learner reaches Part 3 of the lessons, or with one switch | Physica's and Quantum Mechanics' topics can be reasoned about qualitatively at every level; a beginner opening a density matrix on Glass Qubit's first page meets something they cannot yet read |
| Evidence | Mostly deterministic runs, compared with published measurements | Mostly statistical: single events building distributions. A prediction is tested only once a run has resolved it, and runs are seeded and reproducible | Each lesson's result is checked automatically against the simulator | Quantum outcomes are random; a prediction about them is decided by statistics, not by one run |
| Interpretation | *Meaning* separates evidence, theory and interpretation | *Meaning* marks four kinds of statement: observation, prediction, postulate, interpretation | Interpretation is outside the subject | In quantum mechanics, well-tested predictions and debated interpretations sit side by side and are easily confused |
| Practice | Concept, graph, synthesis and numerical practice; unscored chapter reviews | As Physica, once experiments exist (its roadmap, P4) | A prediction in every lesson, and the tally | Glass Qubit's lessons are short and each is checked automatically against the simulator |
| Teachers | Teacher guide and an anonymous assessment pilot | Later (its roadmap, P4) | None yet | Each adds them only when its roadmap ranks them |
| Tooling | Vue, TypeScript and Vite, with a build step | As Physica: its skeleton is copied once from Physica, then independent | Plain ES modules and Vue from a CDN, no build step | Each fits its size; sharing code would cost more than it saves. The apps share principles and design, not code |
| Releases | Changelog under *Unreleased* | Decided at its first release | Semantic versions | Each product's own choice |

## Where the subjects meet

Quantum Mechanics and Glass Qubit share foundations: spin-½ systems, superposition, complex amplitudes, measurement and entanglement are central to both. The boundary is the question asked, not the mathematics used.

| Idea | Quantum Mechanics asks | Glass Qubit asks |
|---|---|---|
| Spin-½ | What happens when a spin is measured along different axes in a Stern–Gerlach apparatus? | How does a gate move a qubit's state on the Bloch sphere? |
| Phase | Why does shifting one path move the interference fringes? | How do the phases of a circuit's amplitudes change its measurement results? |
| Entanglement | Can correlations be explained by properties fixed in advance? What does a Bell test rule out? | How does a circuit build a Bell pair, and what do its measurements show? |
| Density matrices | (Later) How does a state describe an ensemble? | How do noise and partial measurement change a qubit's state? |
| Wave functions, the Schrödinger equation, tunnelling, the photoelectric effect | Central | Not taught |
| Gates, circuits, algorithms | Not taught | Central |

Quantum Mechanics narrows its own composite-systems module to the Bell test and leaves the general formalism of composite systems to Glass Qubit, linking to it instead of repeating it.

Physica and Quantum Mechanics meet at classical prerequisites (momentum, energy, waves) and at atomic clocks. Quantum Mechanics states a classical prerequisite and may link to Physica; it does not teach classical mechanics.

## How they connect

- **Plain links.** Each app links to the others from one quiet place: Physica from its footer, Glass Qubit from its Help page, Quantum Mechanics from its footer. The links carry no tracking parameters.
- **Content bridges.** Where an idea genuinely continues in another app, a page may point to it once, in its *Meaning* or explanation, saying what carries over. The first is Physica's *Comparing clocks*: an atomic clock's atoms are two-level systems read by interference, as a qubit is in Glass Qubit's lesson *Phase you can see: interference*. Planned bridges from Quantum Mechanics: its Stern–Gerlach experiment to Glass Qubit's Bloch-sphere lesson, and its Bell test to Glass Qubit's Bell-pair and correlation lessons.
- **A link is not coverage.** No app counts another's content towards its own outcomes or coverage, and none teaches another's subject.

## Brand family

Each app keeps its own name, logo and palette. One trait is shared on purpose: **a single amber point marks the thing to watch**. In Physica's symbol it is the event on a worldline (Event amber `#FFC857`); in Glass Qubit's it is the qubit's state on the Bloch sphere (Qubit amber `#FFC24B`). In Quantum Mechanics it is proposed to be a single detection event on a screen, on a deep indigo foundation with a restrained violet secondary palette; its exact amber and palette are set with its logo. All three keep amber rare, so it keeps that meaning.

## How this version was agreed

The product owner merged the same text in all three repositories, in linked pull requests:

- **Quantum Mechanics:** as `docs/product/FAMILY.md`, with its first documents ([quantum-mechanics#1](https://github.com/bowo-prasetyo/quantum-mechanics/pull/1)).
- **Physica:** as `docs/product/FAMILY.md`, with its product vision and roadmap no longer listing quantum physics as a possible later thread of Physica's own ([physics-lab#122](https://github.com/bowo-prasetyo/physics-lab/pull/122)).
- **Glass Qubit:** as `docs/FAMILY.md` ([quantum-lab#33](https://github.com/bowo-prasetyo/quantum-lab/pull/33)).
