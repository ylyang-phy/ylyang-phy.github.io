---
title: "谱性质"
date: 2025-10-08
---

## 用谱滤波器探测热化 {work="tensor"}

{{< reference-list 1 2 >}}

{{< plot src="filtering" width=700 alt="滤波后，两种态的能量分布都集中在目标能量 E 附近。" caption="对纯态（左）和最大混合态（右）进行高斯滤波。" >}}

{{< plot src="filter_thermalization" width=660 alt="不同初态下局域观测量随能量的变化。" caption="不可积伊辛链（左）和 PXP 链（右）中的热化。" >}}

{{% research-description %}}

根据本征态热化假设（ETH），单个能量本征态在局域上与热态相似。直积态等易于制备的态往往具有较宽的能量分布，可能掩盖这一性质。我们用高斯**谱滤波器**对最大混合态进行滤波，估算窄能量窗口内的**微正则平均值**，从而探测热化与量子相变。在一维系统中，我们可以用张量网络高效实现谱滤波，也可以借助高效的量子算法<sup>[5]</sup>。

{{% /research-description %}}

## 用谱滤波器测量简并度 {work="algorithm"}

{{< reference-list 3 >}}

{{< plot src="QFAMES" width=680 alt="经典算法利用广义 Hadamard 测试得到的数据估计本征值的简并度。" >}}

{{% research-description %}}

扫描滤波器的中心，可以重构初态的局域态密度，进而得到能量本征值<sup>[6]</sup>。借助多个初态，同样的方法还能估计本征值的**简并度**，这是传统的量子相位估计所无法给出的。

{{% /research-description %}}

## 滤波态有多“热”？ {work="theory"}

{{< reference-list 4 >}}

{{< plot src="filter_thermality" width=760 alt="迹距离随滤波宽度减小而减小，虚线表示滤波宽度的平方根标度。" >}}

{{% research-description %}}

对纯态进行滤波时，滤波宽度 \(\delta\) 要多小，才能在局域测量中观察到热平衡的特征？利用谱滤波器与 Floquet 动力学之间的联系，我们证明，在 Floquet ETH 假设下，局域可观测量的期望值与热平衡值的偏差至多为 \(\mathcal{O}(\sqrt{\delta})\)。借助 Floquet 滤波态与哈密顿量滤波态之间的映射，我们将这一上界推广到哈密顿系统。

{{% /research-description %}}

### 参考文献

- [5] *S. Lu, M. C. Bañuls, and J. I. Cirac*, [PRX Quantum **2**, 020321 (2021)](https://journals.aps.org/prxquantum/abstract/10.1103/PRXQuantum.2.020321)
- [6] *Z. Ding, et al.*, [Quantum 8, 1487 (2024)](https://quantum-journal.org/papers/q-2024-10-02-1487/)
