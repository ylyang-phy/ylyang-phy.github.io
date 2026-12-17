---
title: "Spectral properties"
date: 2025-10-08
---

## Probing thermalization with spectral filters {work="tensor"}

{{< reference-list 1 2 >}}

{{< plot src="filtering" width=700 alt="The filter narrows each energy distribution around the target energy E." caption="Gaussian filtering of a pure state **(left)** and the maximally mixed state **(right)**." >}}

{{< plot src="filter_thermalization" width=660 alt="Local observables plotted against energy for different initial states." caption="Thermalization in the nonintegrable Ising chain **(left)** and the PXP chain **(right)**." >}}

{{% research-description %}}

The eigenstate thermalization hypothesis (ETH) predicts that individual energy eigenstates are locally thermal. Easily prepared states, such as product states, often have broad energy distributions that can mask this behavior. We apply Gaussian ***spectral filters*** to the maximally mixed state to estimate ***microcanonical*** averages within a narrow energy window. These averages let us probe thermalization and quantum phase transitions. The filters can be implemented efficiently with tensor networks in one dimension or with a quantum algorithm<sup>[5]</sup>.

{{% /research-description %}}

## Measuring degeneracies with spectral filters {work="algorithm"}

{{< reference-list 3 >}}

{{< plot src="QFAMES" width=680 alt="A generalized Hadamard test supplies the data for a classical algorithm that estimates eigenvalue multiplicities." >}}

{{% research-description %}}

Scanning the filter center reconstructs the local density of states of an initial state, and thereby the energy eigenvalues<sup>[6]</sup>. With several initial states, the same approach also estimates eigenvalue ***degeneracies***, which conventional quantum phase estimation does not provide.

{{% /research-description %}}

## How thermal is a filtered state? {work="theory"}

{{< reference-list 4 >}}

{{< plot src="filter_thermality" width=760 alt="Trace distance decreases as the filter narrows. A dashed line shows the square-root scaling for comparison." >}}

{{% research-description %}}

When we filter a pure state, how small must the filter width \(\delta\) be to observe thermal behavior in local measurements? By connecting spectral filters to Floquet dynamics, we show that under Floquet ETH, local observables deviate from their thermal values by at most \(\mathcal{O}(\sqrt{\delta})\). We extend this bound to Hamiltonian systems by establishing a mapping between Floquet- and Hamiltonian-filtered states.

{{% /research-description %}}

### References

- [5] *S. Lu, M. C. Bañuls, and J. I. Cirac*, [PRX Quantum **2**, 020321 (2021)](https://journals.aps.org/prxquantum/abstract/10.1103/PRXQuantum.2.020321)
- [6] *Z. Ding, et al.*, [Quantum 8, 1487 (2024)](https://quantum-journal.org/papers/q-2024-10-02-1487/)
