---
title: "Unitary dynamics"
date: 2024-05-28
---

## Ancilla-free measurement of complex quantum amplitudes {work="algorithm"}

{{% container image="right" %}}

{{< reference-list 1 >}}

{{% columns float=right %}}
{{< plot src="PSQM" alt="Time evolution circuits and phase reconstruction for the Loschmidt amplitude." >}}

{{% /columns %}}

{{% research-description %}}

The Loschmidt amplitude \( \langle \psi' | e^{-iHt} |\psi \rangle \) appears in many quantum algorithms and in the study of quantum chaos. Its complex phase is harder to extract than its absolute value: the standard Hadamard test incurs large overheads from global controlled-unitary operations. We introduce an algorithm based on complex analysis that avoids them, requiring ***no*** ancillary qubits and ***no*** controlled operations, only time evolution.

{{% /research-description %}}

{{% /container %}}

## Error-mitigated digital quantum simulation of thermalization {work="algorithm"}

{{% container image="left" %}}

{{< reference-list 2 >}}

{{% columns float=left %}}
{{< plot src="PEVP" alt="The overlap between the prethermal regime and experimentally accessible Trotter steps and evolution times." >}}

{{% /columns %}}

{{% research-description %}}

Decoherence and noise make it challenging for current devices to reach digital quantum simulations that are classically intractable. We propose a practical protocol for probing dynamics and equilibrium properties on near-term digital quantum computers, based on the ***prethermalization*** phenomenon and a new ***error mitigation*** scheme.

{{% /research-description %}}

{{% /container %}}
