---
title: "Spectral analysis with energy filters"
date: 2025-10-08
---

Under the eigenstate thermalization hypothesis (ETH), each energy eigenstate of a quantum many-body system locally resembles a thermal state. States that are easy to prepare, such as product states or the maximally mixed state, instead have an extensive energy variance that obscures thermal properties. ***Spectral filters*** suppress the weight of eigenstates away from a target energy. We use Gaussian filters to probe spectral properties of many-body systems, with applications to thermalization and quantum phase transitions.


<center>{{< figure src="/img/research_filtering.svg" width="700" >}} 

**Left:** filtering a pure state; **Right:** filtering the maximally mixed state
 </center>
<br />

## Probing thermalization with spectral filters

- - - 

 
{{% reference-list %}}

- [1] **Probing Thermalization through Spectral Analysis with Matrix Product Operators**
  <br />
  <span style="color: salmon">***Y. Yang***</span>, *S. Iblisdir, J. I. Cirac, and M. C. Bañuls*, 
 [Phys. Rev. Lett. **124**, 100602 (2020)](https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.124.100602)

- [2] **Classical algorithms for many-body quantum systems at finite energies**
  <br />
  <span style="color: salmon">***Y. Yang***</span>, *J. I. Cirac, and M. C. Bañuls*, 
  [Phys. Rev. B **106**, 024307 (2022) (**Editor&prime;s suggestion**)](https://journals.aps.org/prb/abstract/10.1103/PhysRevB.106.024307)

{{% /reference-list %}}

<center>{{< figure src="/img/research_filter_thermalization.svg" width="600" >}} 

Thermalization probes in 40-site chains. **Left:** non-integrable Ising model; **Right:** PXP model
 </center>

{{% research-description %}}

The ***microcanonical ensemble*** at finite energy density plays a central role in statistical physics: comparing it with the canonical ensemble, for example, probes whether a system thermalizes. Yet few algorithms existed for computing microcanonical properties in quantum many-body systems. We obtain them by filtering the maximally mixed state. In one dimension, the filter can be implemented efficiently with tensor networks via Chebyshev or Fourier expansions, and the approach also serves as an efficient quantum algorithm<sup>[5]</sup>.

{{% /research-description %}}

<br>
<p class="clearboth">
	&nbsp;
</p>



## Measuring degeneracies with spectral filters

---


{{% reference-list %}}

- [3] **Quantum Filtering and Analysis of Multiplicities in Eigenvalue Spectra**
  <br />
  *Z. Ding, L. Lin*, <span style="color: salmon">***Y. Yang***</span>, *R. Zhang*, 
  [PRX Quantum **7**, 020318 (2026)](https://journals.aps.org/prxquantum/abstract/10.1103/jch7-734h?__cf_chl_f_tk=sKJFkP7ctrMyXMAHiWL0JBW7sEzwVUovutH5RnDyLIE-1782840710-1.0.1.1-PCGfAPr3GKGzD.V6eOoV.INx8hcBmtzVE3hfLfgSlI4)

{{% /reference-list %}}

<center>{{< figure src="/img/research_QFAMES.svg" width="600" >}} </center>

{{% research-description %}}

Scanning the filter center reconstructs the local density of states of an initial state, and thereby the energy eigenvalues<sup>[6]</sup>. With several initial states, the same approach also estimates eigenvalue ***degeneracies***, which conventional quantum phase estimation does not provide.

{{% /research-description %}}

<br>
<p class="clearboth">
	&nbsp;
</p>



## How thermal is a filtered state?

- - - 

{{% reference-list %}}

- [4] **Thermality of energy-filtered states**
  <br />
  <span style="color: salmon">***Y. Yang***</span>, *J. I. Cirac, and M. C. Bañuls*, 
  [Phys. Rev. B **114**, 324304 (2026)](https://link.aps.org/doi/10.1103/3x61-hcmr)

{{% /reference-list %}}

<center>{{< figure src="/img/research_filter_thermality.svg" width="800" >}} </center>

{{% research-description %}}

A filter of width \(\delta\) exponentially small in system size turns a pure state into an energy eigenstate, which is locally thermal under ETH. Can \(\delta\) be larger? We answer this by extending spectral filters to Floquet dynamics, where the Rényi-\(\alpha\) entanglement entropies of filtered states can be computed analytically: they differ for different \(\alpha\) and are only logarithmic in \(1/\delta\) for \(\alpha > 1\). Assuming Floquet ETH, local observables deviate from their thermal values by at most \(\mathcal{O}(\sqrt{\delta})\). A mapping between Floquet- and Hamiltonian-filtered states carries these results over to the Hamiltonian setting.

{{% /research-description %}}

<br>
<p class="clearboth">
	&nbsp;
</p>




### *References*
---

- [5] *S. Lu, M. C. Bañuls, and J. I. Cirac*, [PRX Quantum **2**, 020321 (2021)](https://journals.aps.org/prxquantum/abstract/10.1103/PRXQuantum.2.020321)
- [6] *Z. Ding, et al.*, [Quantum 8, 1487 (2024)](https://quantum-journal.org/papers/q-2024-10-02-1487/)

<br>
<p class="clearboth">
	&nbsp;
</p>
