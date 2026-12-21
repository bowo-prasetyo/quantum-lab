# Changelog

What changed in each version of Glass Qubit. The newest version is at the top.

Glass Qubit follows [semantic versioning](https://semver.org/). For a learning app that means:

- **Major** (2.0.0): something you rely on stops working as before, such as a lesson address, a saved lab or a link.
- **Minor** (1.1.0): something new, such as a lesson, a view or a language.
- **Patch** (1.0.1): fixes and corrections.

## 1.1.0 (2026-12-21)

### Citation

- **`CITATION.cff` describes the app for citation:** its title, a short abstract, its author, licence, source and live site. GitHub shows it as "Cite this repository", and Zenodo uses it to archive each GitHub Release with a DOI.

### The evidence before the answer

- **A lesson says whether a prediction was right only after the evidence.** Until now, picking an option marked it right or wrong at once and opened *What happened*, before the learner had tried the lesson. That broke the family's shared principle 3, "the explanation comes after the evidence" ([docs/FAMILY.md](docs/FAMILY.md)), which Physica and Quantica follow. Now picking an option locks the prediction in ("Your prediction is locked in. Now try it, then check your result."). The options are marked, the verdict given and *What happened* opened only once **Check my result** passes, whether the learner did the steps or pressed **Show me**. A revisit shows the first prediction, unmarked, until the check passes again. *Try again (practice)* appears after that.
- **Show me and Check my result wait for a prediction** (the product owner's choice, December 2026), with the note "Make your prediction in step 1 first." The lab itself can still be used.
- **The tally records whether a prediction was right only with the evidence,** so the lesson list can't give the answer away either. The option picked is kept as soon as it is picked, and the tally still counts only the first prediction. `progress.js` gains `recordChoice`, tested in `tests/progress.test.js`. The browser tests check that nothing is marked, no verdict is given and *What happened* stays closed before the evidence, in every lesson.
- New and reworded messages in English, Indonesian and Japanese: `lesson.lockedIn`, `lesson.predictFirst`, `lesson.right` and `lesson.wrong`.

### Instruments in the learner's language

- **Help's link to Instruments opens it in the learner's language,** now that the page has an Indonesian and a Japanese version: `…/projects/id/` and `…/projects/ja/`, and `…/projects/` in English (and in the pseudo-locale). It still carries no tracking or query parameters. The [family document](docs/FAMILY.md) says so, with the same text as in Physica and Quantica. `tests/family.test.js` and `tests/browser/sisters.browser.test.js` check the address in every language.

### Languages

- **The family document says how each app gives a language its address** (principle 6, with the same text in Physica and Quantica): Physica and Quantica now give every page an address in each language, such as `…/quantum-mechanics/ja/spin/stern-gerlach/`, and write each as a page when they are built; Glass Qubit keeps `?lang=`, which all three apps read. Glass Qubit's links to them are unchanged: Physica and Quantica turn `?lang=ja#/…` into their new address for that page.
- **Each language's address is listed for search engines** (agreed: the product owner's decision, December 2026; principle 6 of [docs/FAMILY.md](docs/FAMILY.md) gains the rule, with the same text in Physica and Quantica). Glass Qubit already opened in the language of `?lang=en`, `?lang=id` or `?lang=ja`, and translated its title and description; `index.html` now names the three addresses and the default (`hreflang` links), and a new `sitemap.xml` lists them, so a search engine can find the Indonesian and Japanese pages. `tests/language-address.test.js` keeps both in step with the languages. Until now a search engine saw only the English start page.
- **Links to Physica and Quantica carry the learner's language,** now that both read `?lang=` too: the Help page's links and the two lessons' links to Quantica's experiments open in the language the learner is reading.

### Instruments

- **Help links to Instruments,** the page that lists all the product owner's apps: "Instruments, all apps by Bowo Prasetyo", below the sister apps, with a small dial (Instruments' mark) in the text colour, in English, Indonesian and Japanese. The link is plain, with no tracking or language parameters, since the page is in English only. The [family document](docs/FAMILY.md) records it under *How they connect*, with the same text as in Physica and Quantica. `tests/family.test.js` and `tests/browser/sisters.browser.test.js` check the link in every language.

### Translations

- **Indonesian: probability is *probabilitas* everywhere.** Five texts still wrote *peluang*, against the glossary: *Superposition*'s question, *Reading the Bloch sphere*'s note on Quantica's spin experiment, two texts in *Grover's search*, and Help's description of the probability graph. Quantica now writes *probabilitas* and *nilai harapan* too (the product owner's decision, December 2026), so the sister apps use the same terms; [docs/glossary-id.md](docs/glossary-id.md) says so.

### Formulas

- **Concepts: an amplitude's probability is |*a*|², in every language.** *Amplitude* wrote the probability as |amplitude|², a word inside notation, which became |amplitudo|² in Indonesian and |振幅|² in Japanese. It now names the amplitude *a* and writes |*a*|², as the family rule asks. The earlier note that Glass Qubit's notation already followed the rule missed this one. `tests/notation.test.js` now reads every message and every lesson, Concepts and Help text. It fails when a language writes different notation from the English, and when notation holds a word other than a Pauli string (XX, ZᵢZⱼ) or a named function (cos). [docs/I18N.md](docs/I18N.md) says so.

### Privacy

- **The prediction tally is kept for this session only, unless you choose otherwise.** Until now it was always kept in the browser. On the Lessons page, **Remember my predictions on this device** keeps it; while that is on, **Forget progress on this device** deletes it, and a note says that on a shared or school device the next person will see it. A tally saved before this change is kept, and shows the Forget control and the note. This is the same rule as Physica's.

### Sister app

- **Formulas hold symbols, not words** (agreed: the product owner's decision, December 2026). Principle 6 of [docs/FAMILY.md](docs/FAMILY.md), *The same languages*, gains a rule for all three apps: a formula reads the same in every language, so a word in it becomes a symbol defined in translated text beside it. Glass Qubit's quantum notation already follows it, so nothing in the app changes. [docs/I18N.md](docs/I18N.md) points to the rule. Documents only.
- **Two lessons link to Quantica.** Once you have predicted, *Reading the Bloch sphere* links to Quantica's Stern–Gerlach experiment (a qubit can be an atom's spin, with the same cos²(θ/2) rule), and *Correlation is not entanglement* to its Bell test (could answers fixed in advance explain the matching results?). A sentence under *What happened* says what carries over, in English, Indonesian and Japanese. Quantica's Stern–Gerlach and Bell test pages link to *Reading the Bloch sphere*, *Bell pair* and *Correlation is not entanglement*. A lesson's link is its `bridge` in lessons.js; `family.js` keeps the sister apps' addresses and the lessons they link to, and `tests/family.test.js` checks those lessons still exist. [docs/FAMILY.md](docs/FAMILY.md) lists every bridge.
- **The Help page links to Quantica,** beside Physica: "From the same lab: Physica, … and Quantica, experiments on the foundations of quantum physics, from the photoelectric effect to spin and the Bell test." In English, Indonesian and Japanese, with a plain address (no tracking or language parameter). The README and the vision name both sister apps. This lifts the earlier wait for Quantica's release: the product owner decided to link to it now.
- **Quantica's brand is recorded.** The *Brand family* paragraph of [docs/FAMILY.md](docs/FAMILY.md) names Quantica's symbol (a Q drawn as a detector screen), Detection amber `#FFC44D` and palette, which were "proposed" until now, and that inside Quantica's experiments amber marks only the newest detection. [brand/README.md](brand/README.md) names both sisters. Documents only.
- **The third sister app is named Quantica**, replacing its working name *Quantum Mechanics*. [docs/FAMILY.md](docs/FAMILY.md) uses the new name. Documents only.
- **A third sister app: Quantum Mechanics** (agreed: the product owner merged the family document in all three repositories). [docs/FAMILY.md](docs/FAMILY.md) becomes a three-app document: Quantum Mechanics (working name) teaches the foundations of quantum physics, Physica space, time and motion, and Glass Qubit quantum computing. It records where Glass Qubit and Quantum Mechanics meet and what question each asks. Documents only: the Help page gains no link until Quantum Mechanics is released.
- **Physica.** The Help page links to Physica, the sister app about space, time and motion. The two apps share their principles: see [docs/FAMILY.md](docs/FAMILY.md).

### Product direction

- **A roadmap** ([docs/ROADMAP.md](docs/ROADMAP.md)) replaces the finished merge plan as the guide to what comes next: first a session with beginners and a review of the translations, then new lessons.

## 1.0.0 (2026-11-08)

The first release. Glass Qubit is a free browser lab for learning how a quantum computer works: apply gates to 1, 2 or 3 qubits and see every effect at once. It needs no install and no account, and nothing leaves your browser.

**Live:** https://bowo-prasetyo.github.io/quantum-lab/

### The lab

- **One lab for 1, 2 and 3 qubits** (`#/lab/1`, `#/lab/2`, `#/lab/3`), with the same views and words at every size. Each size keeps its own state and circuit.
- **Gates:** I, H, X, Y, Z, S and T on any qubit; CNOT and CZ on any pair of qubits.
- **Measurement:** measure one qubit (M) or all of them. Results are shown as classical bits.
- **Presets:** a Bell pair and a GHZ state.
- **Workbench layout,** so you see a gate's effect where you press it. Each gate has a short description.
- **Undo,** and a **circuit editor** that you can build by tapping, dragging (mouse or touch) or using the keyboard, and run or step through.
- **Animated gates:** single-qubit gates turn the Bloch vector, and a timeline lets you step through a circuit.

### Views

- **Always shown:** the state table (amplitude, probability and phase), probabilities, Shots (repeated measurements), a Bloch sphere per qubit, and Interference.
- **Advanced views,** shown when you ask for them or once you reach Part 3 of the lessons: noise, the density matrix, the unitary matrix, correlations, Pauli expectations, entanglement and a 3D view of the basis states.
- A **Hide global phase** option.

### Noise

- **Noise and mixed states:** dephasing, amplitude damping and depolarizing noise, which can also be added as circuit steps.
- **Noisy runs,** with fidelity shown along the timeline.
- **Readout errors** in Shots, and how to correct for them.

### Lessons

25 lessons in four parts. Each one asks you to **predict** the result first, then lets you set it up, try it, check your result and read why.

| Part | Lessons |
|---|---|
| 1. One qubit | Bit flip · Superposition · Measurement collapse · Reversibility · Phase you can’t see · Phase you can see: interference · Complex phase: S, T and Y · Reading the Bloch sphere |
| 2. Two qubits | Two independent qubits · Controlled NOT · Bell pair · Entanglement on the Bloch spheres · Measuring one qubit of a Bell pair · Correlation is not entanglement |
| 3. Three qubits | GHZ state · Density matrix: probability vs coherence · Decoherence: how noise ends a superposition · Noise builds up with every step · Reading a qubit is noisy too · Reduced states and mixedness · Phase on the 3D cube · Build your own circuit |
| 4. Quantum algorithms | Deutsch–Jozsa: one question instead of three · Grover’s search: finding the marked item · Quantum teleportation |

Concepts and Help pages explain every idea and control.

### Languages

- **English, Bahasa Indonesia and Japanese (日本語).** The language follows your browser, or you can choose it in the top bar or with `?lang=id` / `?lang=ja`.
- **The Indonesian and Japanese translations are previews:** they are complete, but still awaiting review by physics-literate speakers. Corrections are welcome.

### For everyone

- A first-visit welcome. The advanced views stay out of the way until you ask for them or reach Part 3.
- Light and dark themes, which follow your system by default.
- **Accessibility:** screen-reader announcements for every change, every view readable as text, sufficient contrast, keyboard and touch support, and layouts that work at phone width.
- Your work is saved in your browser. Saved work from the three earlier simulators is brought over automatically, and their old addresses redirect here.

### Under the hood

- Static files on GitHub Pages, with no build step and no back end. Vue and Vue Router are pinned and loaded with integrity checks.
- All the physics is in one tested engine. Every pull request runs 238 unit tests and 104 browser tests, including a check that every lesson gives exactly the result it promises.

### Known limitations

- Up to 3 qubits.
- The Indonesian and Japanese translations have not been reviewed yet (see Languages).
- Whether the lab actually teaches has not yet been tested with learners; that is the next milestone in the [product vision](docs/VISION.md).

### Before 1.0

Glass Qubit merges three earlier simulators, [quantum-1qubit](https://github.com/bowo-prasetyo/quantum-1qubit), [quantum-2qubits](https://github.com/bowo-prasetyo/quantum-2qubits) and [quantum-3qubits](https://github.com/bowo-prasetyo/quantum-3qubits), following the [merge plan](docs/MERGE_PLAN.md). Those repositories are archived and their sites redirect here.
