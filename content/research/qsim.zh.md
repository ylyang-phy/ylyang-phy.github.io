---
title: "幺正动力学"
date: 2024-05-28

--- 

## 无需辅助比特的复量子振幅测量 {work="algorithm"}

{{% container image="right" %}}

{{% reference-list %}}

- [1] **Phase-Sensitive Quantum Measurement without Controlled Operations**
<br /> <span style="color: salmon">***Y. Yang***</span>, *A. Christianen, M. C. Bañuls, D. S. Wild, and J. I. Cirac*,  [Phys. Rev. Lett. **132**, 220601 (2024)](https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.132.220601)

{{% /reference-list %}}

{{% columns float=right %}}
{{< figure src="/img/research_PSQM.svg" >}}

{{% /columns %}}

{{% research-description %}}

Loschmidt 振幅 \( \langle \psi' | e^{-iHt} |\psi \rangle \) 出现在许多量子算法以及量子混沌的研究中。它的复相位比绝对值更难提取：标准的 Hadamard 测试依赖全局受控幺正操作，开销很大。我们提出一种基于复分析的算法来避开这些操作，它**不需要**辅助量子比特，也**不需要**受控操作，只需要时间演化。

{{% /research-description %}}

{{% /container %}}

## 热化过程的误差缓解数字量子模拟 {work="algorithm"}

{{% container image="left" %}}

{{% reference-list %}}

- [2] **Simulating Prethermalization Using Near-Term Quantum Computers**
<br />
<span style="color: salmon">***Y. Yang***</span>, *A. Christianen, S. Coll-Vinent, V. Smelyanskiy, M. C. Bañuls, T. E. O&prime;Brien, D. S. Wild, and J. I. Cirac*, [PRX Quantum **4**, 030320 (2023)](https://journals.aps.org/prxquantum/abstract/10.1103/PRXQuantum.4.030320)

{{% /reference-list %}}

{{% columns float=left %}}
{{< figure src="/img/research_PEVP.svg" >}}

{{% /columns %}}

{{% research-description %}}

退相干与噪声使现有设备难以实现经典计算无法处理的数字量子模拟。基于**预热化**现象和一种新的**误差缓解**方案，我们提出了一个实用方案，用于在近期数字量子计算机上探测动力学与平衡性质。

{{% /research-description %}}

{{% /container %}}
