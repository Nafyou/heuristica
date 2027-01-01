# Heuristica

[Explore the live collection](https://nafyou.github.io/heuristica/) · [Try the BSD correction](https://nafyou.github.io/heuristica/#loop) · [Play the RH ceiling game](https://nafyou.github.io/heuristica/#cap)

How do you recognize a useful move before someone tells you the trick? Explore nine passages from three Lean developments. Each has an interactive example, a worked solution, a link to the exact source and a question about prior art.

## A 60-second experiment

Open [Cancel a defect without changing the sum](https://nafyou.github.io/heuristica/#loop). You have (3, −5, 2). You need the first coordinate to vanish without changing the total. Choose how many copies of (1, −1, 0) to subtract.

At three copies you get (0, −2, 2). The trick is finding something one measurement sees and another ignores. In [key_loop and via_loop](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/lean/OAI/NumberTheory/BirchSwinnertonDyer/BSD/P5/Direct.lean#L33-L46), the correction is rank times a calibrated displacement. One identity cancels its key, another makes its sum zero. Can you find a correction that changes the first coordinate without changing the weighted sum x + 2y + 3z?

<details><summary>One transfer answer</summary>

Use (1, 1, −1). Its weighted sum is zero. Subtracting three copies from the original gives (0, −8, 5), preserving the weighted sum of −1.

</details>

## The Heilmeier Catechism

[Eight questions from DARPA](https://www.darpa.mil/about-us/heilmeier-catechism). The estimates and proposed trials below are planning assumptions.

### 1. What are we trying to do?

Help a reader learn a clever move from a difficult proof and recognize when to use it in a problem they have never seen.

### 2. How is it done today, and where does it fall short?

Readers study solutions, ask experts and search by theorem name. A polished proof often leaves out the false starts. A reader who understands each step can still miss the cue that made the strategy useful.

### 3. What is new about this approach, and why might it work?

Pair each passage with a small experiment where the reader can change one condition and observe the consequence. Compare the same move across contexts and test it later without a hint. The hypothesis is that manipulating the crucial condition improves recognition. This remains untested.

### 4. Who cares, and what difference would success make?

Students could practice picking a strategy, instructors could teach one technique across subjects, and researchers could follow unusual combinations back to named lemmas. Success means solving more unfamiliar problems unaided.

### 5. What are the risks?

A rare spelling can disguise an old idea. A toy problem can leave out the hard part. A finished proof cannot establish its author's thought process. Require exact source links, expert review, familiar comparison cases and a search of earlier literature before making priority claims.

### 6. How much will it cost?

The static demo requires no model calls or paid backend. A proposed pilot budgets 120 hours at $60 per hour, 16 expert hours at $100, 40 participant stipends of $25 and $200 for compute, totaling $10,000. No spending is authorized or incurred by this plan.

### 7. How long will it take?

The nine-example edition is available now. Allow six weeks for a pilot. Spend two weeks collecting 30 examples, two reviewing and revising them, then two running a small study with a one-week delayed test.

### 8. What are the midterm and final exams?

At midpoint, two reviewers independently check each of 30 entries. Require agreement on source fidelity for at least 27, with corrections before release. At the end, randomly assign 40 learners to equal-time worked solutions or interactive practice. Test unlabeled transfer problems after one week. Target a 15 percentage point advantage, report uncertainty and treat the pilot as exploratory. No learning results have been measured.

## Evidence

| Development | Source entry point | Strategies |
| --- | --- | --- |
| Riemann hypothesis via extended RH | [Main.lean](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/lean/OAI/NumberTheory/ExtendedRiemannHypothesis/Main.lean#L16-L25) | Moving exceptions, order of bounds, common lane count |
| Birch and Swinnerton-Dyer | [Strong.lean](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/lean/OAI/NumberTheory/BirchSwinnertonDyer/BSD/P7/Strong.lean) | Calibrated correction, comparison of limits, zero-free extension |
| Absolute shtukas | [AbelianMotives.shtukas](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Motives/AbelianVarieties/ClassicalResults/Assembly/MainTheorems/Shtukas.lean#L7-L14) | Uniform shifts, shared sites, transport to the image |

The last label describes the shtuka construction in constantterm/gln. It does not assert a unique interpretation of “absolute shtuka.” Entries include supporting lemmas. No proof replay, complete dependency analysis or independent certification is claimed.

The editor chose the intervals, search strings and interpretations. [extract.py](extract.py) fetches pinned files, checks declarations, extracts line ranges, records file digests and searches [Mathlib v4.19.0](https://github.com/leanprover-community/mathlib4/tree/v4.19.0/Mathlib). Each file counts once if both literal strings occur within a window of 20 lines, in either order, including comments. Up to three matching examples are linked. Source excerpts and editorial notes are separate.

**Initial result** — Four of nine selected pairs had zero matches in 6,305 files. One is the union bound in the horizontal shift argument. This control shows why the score cannot establish mathematical originality. The pairs were manually selected after reading the source. They are sensitive to notation and API drift. Priority remains open for all nine entries.

## Run locally

Open index.html directly or run the following from the repository root.

```sh
python3 -m http.server 8000 --directory .
```

Rebuild the evidence with Python 3.10+ and network access. No third-party packages are needed for extraction.

```sh
python3 extract.py
# Alternatively supply an existing baseline
python3 extract.py --mathlib /path/to/mathlib4-4.19.0/Mathlib
```

For UI checks install Playwright with pip, run `python -m playwright install chromium`, then `python test.py`. Add entries in matching order in extract.py and notes.js, with a demo in app.js. Preserve the scope of the original lemma and document a failure condition.

Lean excerpts are selected from [OpenAI math](https://github.com/openai/math/tree/0364b3e06d1c3b91010358658966a9ae79491f15/lean) and [constantterm/gln](https://github.com/constantterm/gln/tree/9924a353b78b2920c20fdf585ae0e302d6206451), both under [Apache 2.0](Apache-2.0.txt). The excerpts omit surrounding lines and are serialized for display. All explanatory labels and examples are editorial.

## Try a reliability budget

Open `index.html#shifts`. Imagine checking U² generated answers. At U = 10,
a per-answer error bound of 1/U³ gives a 10% ceiling on any failure. Set
the dropdown to 1/U² and double U: why does the ceiling stay at 100%?
These are assumed bounds, not measured error rates. Percentages round up
to preserve the guarantee, even when the checks are correlated.
