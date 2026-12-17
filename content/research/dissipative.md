---
title: "Dissipative dynamics"
date: 2026-06-30
---

## Classical simulation of dissipative dynamics {work="tensor"}

{{< reference-list 1 >}}

{{< plot src="GOLDEN" width=760 alt="Alternating optimization of the locally purified density operator and its auxiliary gauge." >}}

{{% research-description %}}

Classically assessing dissipative quantum algorithms in large systems requires simulating dynamics of mixed quantum states. ***Locally purified density operators*** (LPDOs) keep the simulated quantum state physical by construction, but their accuracy is limited by how the purification is compressed. We introduce ***GOLDEN***, which jointly optimizes the purification and its auxiliary gauge. It outperforms existing LPDO compression methods and direct matrix-product-operator evolution for noisy circuits and dissipative cooling, and lets us explicitly simulate system-bath Gibbs state preparation in a nonintegrable chain, providing classical benchmarks for experiments.

{{% /research-description %}}

## Dissipative cooling in a realistic setting {work="algorithm"}

{{< reference-list 2 >}}

{{< plot src="dissipative_phase" width=760 alt="Comparison of phase identification from equilibrium calculations and short-time dissipative dynamics." >}}

{{% research-description %}}

Dissipative dynamics offers a promising route to preparing thermal and ground states of quantum many-body systems, but many proposed algorithms target the fault-tolerant regime, beyond the reach of near-term devices. We ask what quasi-local, short-time dissipative cooling protocols<sup>[3,4]</sup> can achieve instead. Although they do not prepare the exact ground state, they rapidly reach a low-energy manifold that still carries signatures of quantum phases, including BKT transitions with exponentially small spectral gaps and topological phase transitions in Chern insulators.

{{% /research-description %}}

### References

- [3] *Z. Ding, C.-F. Chen and L. Lin*, [Phys. Rev. Research **6**, 033147 (2024)](https://journals.aps.org/prresearch/abstract/10.1103/PhysRevResearch.6.033147)
- [4] *Y. Zhan, et al.*, [Phys. Rev. **X** 16, 011004](https://journals.aps.org/prx/abstract/10.1103/wzb3-dbg9)
