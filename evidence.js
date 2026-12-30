const corpus = {
  "count": 6305,
  "items": [
    {
      "family": "RH",
      "path": "lean/OAI/NumberTheory/ExtendedRiemannHypothesis/Clock/Upgrade/Finish.lean",
      "repo": "openai/math",
      "sha": "0364b3e06d1c3b91010358658966a9ae79491f15",
      "start": 130,
      "end": 137,
      "decl": 130,
      "label": "walls",
      "url": "https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/lean/OAI/NumberTheory/ExtendedRiemannHypothesis/Clock/Upgrade/Finish.lean#L130-L137",
      "code": "lemma walls {E : Type} {bank : SeedBank K n E} {V : View Plane E} {o : Sig n E (𝓞 K)}\n    {q m : ℕ} {Z : ℝ}\n    (h : bank.ValidAt q m C Z V o) (P : Plane) :\n    ∃ t : Finset bank.X, t.card ≤ 2 ∧ ∀ a ∉ t, Z * ‖P‖ ≤ (bank.Ux a).support P := by\n  classical\n  refine ⟨Finset.univ.filter (fun a => (bank.Ix a).interior P), ?_, ?_⟩\n  · simpa only [Nat.card_eq_fintype_card, Fintype.card_subtype] using h.overlap P\n  · exact fun a ha => h.x_wall a P (by simpa using ha)",
      "digest": "4e41d1b103e8cf965609535b56b1816cb83d83fa564b5826d61739285e2a9aac",
      "keys": [
        "Finset.univ.filter",
        "simpa"
      ],
      "hits": 4,
      "samples": [
        "https://github.com/leanprover-community/mathlib4/blob/v4.19.0/Mathlib/Data/Finset/BooleanAlgebra.lean#L219",
        "https://github.com/leanprover-community/mathlib4/blob/v4.19.0/Mathlib/GroupTheory/CosetCover.lean#L245",
        "https://github.com/leanprover-community/mathlib4/blob/v4.19.0/Mathlib/NumberTheory/ClassNumber/AdmissibleAbsoluteValue.lean#L95"
      ]
    },
    {
      "family": "BSD",
      "path": "lean/OAI/NumberTheory/BirchSwinnertonDyer/BSD/P5/Direct.lean",
      "repo": "openai/math",
      "sha": "0364b3e06d1c3b91010358658966a9ae79491f15",
      "start": 33,
      "end": 46,
      "decl": 40,
      "label": "via_loop",
      "url": "https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/lean/OAI/NumberTheory/BirchSwinnertonDyer/BSD/P5/Direct.lean#L33-L46",
      "code": "theorem key_loop (hs : Guarded S) (hz : B.pool.stamp A.toGS = 0)\n    {x} (he : Key.entry x = B.pool.stamp A.G) :\n    Key.entry (P := B.R.sat) (x - A.rank • Rose.displacement B S) = 0 := by\n  rw [map_sub, map_nsmul, (Rose.calibrated B hs).key, he, B.pool.stamp_bloch, hz,\n    zero_add, sub_self]\n\n\ntheorem via_loop (hs : Guarded S) (ha : Entry S A.toGS.primary)\n    (hz : B.pool.stamp A.toGS = 0) : AbsoluteMarked B A S := by\n  refine absolute_mk B A hs ha fun x he => ?_\n  have h := sum_key_zero B (key_loop B A hs hz he)\n  have k : HasSum (A.rank • Rose.displacement B S) 0 := by\n    simpa only [smul_zero] using! (via_euler_circle B hs).sum.const_smul A.rank\n  simpa using h.add k",
      "digest": "2e7f5a61f39b5426dbca315d7708e1a33dd196ae7ad21d98acc34250825c49eb",
      "keys": [
        "map_sub",
        "HasSum"
      ],
      "hits": 0,
      "samples": []
    },
    {
      "family": "Shtukas",
      "path": "Motives/AbelianVarieties/Shtukas/Shtuka/HorizontalShift.lean",
      "repo": "constantterm/gln",
      "sha": "9924a353b78b2920c20fdf585ae0e302d6206451",
      "start": 180,
      "end": 193,
      "decl": 162,
      "label": "shifts",
      "url": "https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Motives/AbelianVarieties/Shtukas/Shtuka/HorizontalShift.lean#L180-L193",
      "code": "    generalize ⌊c * I.U i⌋₊ = N at un fl\n    let T := {x ∈ Finset.range (N + 1) ×ˢ Finset.range (N + 1) | x.1 ≤ N ∧ x.2 ≤ x.1}\n    have card : (T.card : ℝ) ≤ ((c + 1) * I.U i) ^ 2 :=\n      calc _ ≤ ((N + 1 : ℝ)) ^ 2 := by exact_mod_cast (Finset.card_filter_le _ _).trans_eq (by simp [sq])\n        _ ≤ _ := by gcongr; linarith\n    calc _ ≤ W.above (p i) (⋃ x ∈ T, {ω | ¬ P i x ω}) := measure_mono fun ω h => by\n          obtain ⟨x, a, b⟩ := not_forall₂.1 h\n          exact Set.mem_biUnion (x := x) (by simp [T]; omega) b\n      _ ≤ T.card • ENNReal.ofReal (I.U i ^ 3)⁻¹ :=\n          (measure_biUnion_finset_le _ _).trans (Finset.sum_le_card_nsmul _ _ _ fun x h => un x (Finset.mem_filter.1 h).2)\n      _ ≤ _ := by\n          rw [← ENNReal.ofReal_nsmul, nsmul_eq_mul]\n          exact ENNReal.ofReal_le_ofReal ((mul_le_mul_of_nonneg_right card (by positivity)).trans_eq (by field_simp))\n  filter_upwards [eventually_countable_forall.2 key, nearly_char_eq W p] with ω h hc deg",
      "digest": "22525a77202a2ea6f0928cbc9725d3213fbeed6586b52720f4b6e8e97a3d8e3b",
      "keys": [
        "measure_biUnion_finset_le",
        "Finset.sum_le_card_nsmul"
      ],
      "hits": 0,
      "samples": []
    },
    {
      "family": "RH",
      "path": "lean/OAI/NumberTheory/ExtendedRiemannHypothesis/Comparison/CriticalLine.lean",
      "repo": "openai/math",
      "sha": "0364b3e06d1c3b91010358658966a9ae79491f15",
      "start": 29,
      "end": 37,
      "decl": 22,
      "label": "critical_line_of_comparison",
      "url": "https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/lean/OAI/NumberTheory/ExtendedRiemannHypothesis/Comparison/CriticalLine.lean#L29-L37",
      "code": "  obtain ⟨g, params, often⟩ := freq Q.q Q.prime_q\n  obtain ⟨H, J, bound⟩ := upper K cheb Q\n  obtain ⟨C, build⟩ := lower K Q large.le params H J\n  obtain ⟨B, cap⟩ := bound params g C\n  obtain ⟨R, hR⟩ := exists_gt B\n  apply often\n  filter_upwards [build R, cap] with s exampleData bounded hExcess\n  obtain ⟨E, _, _, ι, _, n, _, V, lows, y, adm, le_gain⟩ := exampleData\n  exact hR.not_ge (le_gain.trans (bounded hExcess adm))",
      "digest": "77724450f7bd4de13e81e3258996828e0c8967abdbe434e40406e011ea2b36c2",
      "keys": [
        "exists_gt",
        "filter_upwards"
      ],
      "hits": 7,
      "samples": [
        "https://github.com/leanprover-community/mathlib4/blob/v4.19.0/Mathlib/Analysis/Asymptotics/TVS.lean#L227",
        "https://github.com/leanprover-community/mathlib4/blob/v4.19.0/Mathlib/Dynamics/Ergodic/Conservative.lean#L147",
        "https://github.com/leanprover-community/mathlib4/blob/v4.19.0/Mathlib/MeasureTheory/Integral/DominatedConvergence.lean#L527"
      ]
    },
    {
      "family": "BSD",
      "path": "lean/OAI/NumberTheory/BirchSwinnertonDyer/BSD/P6/Interpolation/Circle/RoseCalibration.lean",
      "repo": "openai/math",
      "sha": "0364b3e06d1c3b91010358658966a9ae79491f15",
      "start": 41,
      "end": 48,
      "decl": 31,
      "label": "calibrate_rose",
      "url": "https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/lean/OAI/NumberTheory/BirchSwinnertonDyer/BSD/P6/Interpolation/Circle/RoseCalibration.lean#L41-L48",
      "code": "  have h2 := (ht.log (V_pos S).ne').const_mul 2\n  suffices 2 * (log (V S) + B.degree (GS.Gm ℚ)) = 2 * log (V S) by linarith\n  refine tendsto_nhds_unique_of_eventuallyEq (Rose.calibrated B hs).limit h2 ?_\n  filter_upwards [h.filter_mono (ap_le_ae 0), ht.eventually_ne (V_pos S).ne'] with z hz hn\n  rw [L, norm_mul] at hn ⊢\n  rw [log_mul (left_ne_zero_of_mul hn) (right_ne_zero_of_mul hn)]\n  rw [restore, ds] at hz\n  linarith",
      "digest": "8ad86fe5638f1cbdf9090d93c213ef6507a9328d03fdb0788b7229b3e4f48fd9",
      "keys": [
        "tendsto_nhds_unique_of_eventuallyEq",
        "filter_upwards"
      ],
      "hits": 2,
      "samples": [
        "https://github.com/leanprover-community/mathlib4/blob/v4.19.0/Mathlib/Analysis/Analytic/Order.lean#L108",
        "https://github.com/leanprover-community/mathlib4/blob/v4.19.0/Mathlib/MeasureTheory/Measure/Hausdorff.lean#L306"
      ]
    },
    {
      "family": "Shtukas",
      "path": "Motives/AbelianVarieties/Model/Main.lean",
      "repo": "constantterm/gln",
      "sha": "9924a353b78b2920c20fdf585ae0e302d6206451",
      "start": 14,
      "end": 21,
      "decl": 14,
      "label": "Base.exists_placeSystem_scaling_counts",
      "url": "https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Motives/AbelianVarieties/Model/Main.lean#L14-L21",
      "code": "theorem Base.exists_placeSystem_scaling_counts (B : Base) {P : GaussianFoundations.Integers.PrimePlace B.L → Prop} (h : ∀ᵐ ω ∂allPlaces B.zones.D, P ω) :\n    ∃ (S : Sites B.zones.D) (𝒲 : HeightedPlaceSystem) (_ : 𝒲.In S), (∀ ω ∈ S.good, P ω) ∧ 𝒲.HasScaling ∧ Scaling.TheoremC 𝒲 ∧ Theta.HasCounts 𝒲 := by\n  obtain ⟨Q, q, st⟩ := B.tied.hasTables.hasStages\n  obtain ⟨S, s⟩ := exists_sites B.zones.D ((ae_allPlaces _).1 (h.and q))\n  obtain ⟨T, ⟨J⟩⟩ := B.exists_system\n  obtain ⟨𝒲, ⟨I⟩⟩ := J.exists_embedded_placeSystem S\n  have := st S (fun ω m => (s ω m).2) 𝒲 I\n  exact ⟨S, 𝒲, I, fun ω m => (s ω m).1, this.hasScaling, this.theoremC, Theta.hasCounts I B.mx⟩",
      "digest": "7049bee0c9f6a56c6f7d57418eadafc1b3700631020a0bdef613dd0feeccc4cd",
      "keys": [
        "∀ᵐ",
        ".and"
      ],
      "hits": 14,
      "samples": [
        "https://github.com/leanprover-community/mathlib4/blob/v4.19.0/Mathlib/Analysis/Calculus/ParametricIntegral.lean#L86",
        "https://github.com/leanprover-community/mathlib4/blob/v4.19.0/Mathlib/Analysis/Convex/Integral.lean#L54",
        "https://github.com/leanprover-community/mathlib4/blob/v4.19.0/Mathlib/Analysis/SpecialFunctions/NonIntegrable.lean#L77"
      ]
    },
    {
      "family": "RH",
      "path": "lean/OAI/NumberTheory/ExtendedRiemannHypothesis/DigitSum/UnboundedGain.lean",
      "repo": "openai/math",
      "sha": "0364b3e06d1c3b91010358658966a9ae79491f15",
      "start": 30,
      "end": 41,
      "decl": 22,
      "label": "unboundedGain_of_digitCircuits",
      "url": "https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/lean/OAI/NumberTheory/ExtendedRiemannHypothesis/DigitSum/UnboundedGain.lean#L30-L41",
      "code": "  -- Common lane count; there are finitely many digits.\n  obtain ⟨n, hn, h⟩ := ((eventually_gt_atTop 0).and\n    (eventually_all.mpr fun d => hs d _ hr.aperture_profile)).exists\n  refine ⟨n, ⟨hn.ne'⟩, ?_⟩\n  suffices ∀ j, s.m ≤ j → j ≤ s.N → Attainable Q s H J D r n j from this _ s.m_le_N le_rfl\n  intro j hlo\n  induction j, hlo using Nat.le_induction with\n  | base => exact fun _ => attainable_initial fit hr\n  | succ j hlo ih =>\n    intro hj\n    obtain ⟨_, _, _, _, _, _, _, _, _, digit⟩ := h ⟨j, hlo, hj⟩\n    exact (ih (Nat.le_of_lt hj)).step fit hr digit",
      "digest": "18801a42870c0d7e565f62065f0ca2135c8c02d714cb31e4034fb1ed299d2805",
      "keys": [
        "eventually_all",
        "Nat.le_induction"
      ],
      "hits": 0,
      "samples": []
    },
    {
      "family": "BSD",
      "path": "lean/OAI/NumberTheory/BirchSwinnertonDyer/BSD/P7/SignChoice.lean",
      "repo": "openai/math",
      "sha": "0364b3e06d1c3b91010358658966a9ae79491f15",
      "start": 26,
      "end": 33,
      "decl": 26,
      "label": "av_zeroFree",
      "url": "https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/lean/OAI/NumberTheory/BirchSwinnertonDyer/BSD/P7/SignChoice.lean#L26-L33",
      "code": "theorem av_zeroFree {K : Type} [Field K] [NumberField K] [Places K]\n    (A : AV K) : P5.ZeroFree A.euler.L := by\n  obtain ⟨_,hf⟩ := av_log (A.res ℚ)\n  obtain ⟨F,h,hn,he⟩ := hf.exists_extension\n  refine ⟨F,h,hn,fun z hz => (he z hz).trans ?_⟩\n  change 1/2 < z.re at hz\n  have hs : 3/2 < (z+1).re := by simp; linarith\n  simpa only [AV.L, add_sub_cancel_right] using A.res_L ℚ hs",
      "digest": "21141f9862cc7d2c5de1e6f8bba50a82322483fd13ae3a9d33e0217f92f85d61",
      "keys": [
        "add_sub_cancel_right",
        "linarith"
      ],
      "hits": 6,
      "samples": [
        "https://github.com/leanprover-community/mathlib4/blob/v4.19.0/Mathlib/Analysis/Convex/SpecificFunctions/Basic.lean#L190",
        "https://github.com/leanprover-community/mathlib4/blob/v4.19.0/Mathlib/Analysis/SpecialFunctions/Complex/Arg.lean#L100",
        "https://github.com/leanprover-community/mathlib4/blob/v4.19.0/Mathlib/Analysis/SpecialFunctions/Gamma/Basic.lean#L162"
      ]
    },
    {
      "family": "Shtukas",
      "path": "Motives/AbelianVarieties/Shtukas/Shtuka/RepresentationHasShtuka.lean",
      "repo": "constantterm/gln",
      "sha": "9924a353b78b2920c20fdf585ae0e302d6206451",
      "start": 24,
      "end": 42,
      "decl": 17,
      "label": "exists_rep",
      "url": "https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Motives/AbelianVarieties/Shtukas/Shtuka/RepresentationHasShtuka.lean#L24-L42",
      "code": "  have r : f.range = Spanned ρ := by\n    refine le_antisymm ?_ (Algebra.adjoin_le (by rintro _ ⟨g, rfl⟩; exact ⟨_, D.ι_rep g⟩))\n    rintro _ ⟨x, rfl⟩\n    have : Submodule.span ℤ_[ℓ] (.range D.rep) ≤ (Subalgebra.toSubmodule (Spanned ρ)).comap f.toLinearMap :=\n      Submodule.span_le.2 (by rintro _ ⟨g, rfl⟩; exact Algebra.subset_adjoin ⟨g, (D.ι_rep g).symm⟩)\n    exact this (D.span.ge (Submodule.mem_top (x := x)))\n  let e : D.O ≃ₐ[ℤ_[ℓ]] Spanned ρ := (AlgEquiv.ofInjective f D.injective).trans (Subalgebra.equivOfEq _ _ r)\n  let E : Galois.Order ℓ ρ :=\n    { O := Spanned ρ\n      free := .of_equiv e.toLinearEquiv\n      finite := .equiv e.toLinearEquiv\n      ι := (Spanned ρ).val\n      injective := Subtype.val_injective\n      ι_smul c x := (algebraMap_smul ℚ_[ℓ] c x.1).symm\n      rep := e.toMonoidHom.comp D.rep\n      ι_rep := D.ι_rep\n      span := by\n        have := congrArg (Submodule.map e.toLinearEquiv.toLinearMap) D.span\n        rwa [Submodule.map_span, ← Set.range_comp, Submodule.map_top, LinearEquiv.range] at this",
      "digest": "a142a34eba4b6875b8c17de780a84750c91ac052a50181dbba1973e0aa1866b5",
      "keys": [
        "AlgEquiv.ofInjective",
        "Submodule.map_span"
      ],
      "hits": 0,
      "samples": []
    }
  ]
};
