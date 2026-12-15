---
title: "基于能量滤波器的谱分析"
date: 2025-10-08
---

根据本征态热化假设（ETH），量子多体系统的每个能量本征态在局域上都与热态相似。而易于制备的态，例如直积态或最大混合态，具有广延的能量方差，掩盖了系统的热学性质。**谱滤波器**能够压低远离目标能量的本征态的权重。我们利用高斯滤波器探测多体系统的谱性质，并将其应用于热化与量子相变的研究。


<center>{{< figure src="/img/research_filtering.svg" width="700" >}} 

**左**：对纯态滤波；**右**：对最大混合态滤波
 </center>
<br />

## 用谱滤波器探测热化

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

40 个格点的链中的热化探测。**左**：不可积伊辛模型；**右**：PXP 模型
 </center>

{{% research-description %}}

有限能量密度下的**微正则系综**在统计物理中占有核心地位：例如，将它与正则系综比较，可以检验系统是否热化。然而，能够计算量子多体系统微正则性质的算法却很少。我们通过对最大混合态进行滤波来得到这些性质。在一维情形下，滤波器可以借助切比雪夫展开或傅里叶展开，用张量网络高效实现；这一方法同时也是一种高效的量子算法<sup>[5]</sup>。

{{% /research-description %}}

<br>
<p class="clearboth">
	&nbsp;
</p>



## 用谱滤波器测量简并度

---


{{% reference-list %}}

- [3] **Quantum Filtering and Analysis of Multiplicities in Eigenvalue Spectra**
  <br />
  *Z. Ding, L. Lin*, <span style="color: salmon">***Y. Yang***</span>, *R. Zhang*, 
  [PRX Quantum **7**, 020318 (2026)](https://journals.aps.org/prxquantum/abstract/10.1103/jch7-734h?__cf_chl_f_tk=sKJFkP7ctrMyXMAHiWL0JBW7sEzwVUovutH5RnDyLIE-1782840710-1.0.1.1-PCGfAPr3GKGzD.V6eOoV.INx8hcBmtzVE3hfLfgSlI4)

{{% /reference-list %}}

<center>{{< figure src="/img/research_QFAMES.svg" width="600" >}} </center>

{{% research-description %}}

扫描滤波器的中心，可以重构初态的局域态密度，进而得到能量本征值<sup>[6]</sup>。借助多个初态，同样的方法还能估计本征值的**简并度**，这是传统的量子相位估计所无法给出的。

{{% /research-description %}}

<br>
<p class="clearboth">
	&nbsp;
</p>



## 滤波态有多“热”？

- - - 

{{% reference-list %}}

- [4] **Thermality of energy-filtered states**
  <br />
  <span style="color: salmon">***Y. Yang***</span>, *J. I. Cirac, and M. C. Bañuls*, 
  [Phys. Rev. B **114**, 324304 (2026)](https://link.aps.org/doi/10.1103/3x61-hcmr)

{{% /reference-list %}}

<center>{{< figure src="/img/research_filter_thermality.svg" width="800" >}} </center>

{{% research-description %}}

宽度 \(\delta\) 随系统尺寸指数减小的滤波器能把纯态变为能量本征态，而在 ETH 下，本征态在局域上是热的。\(\delta\) 能否更大？为回答这一问题，我们将谱滤波器推广到 Floquet 动力学。此时，滤波态的 Rényi-\(\alpha\) 纠缠熵可以解析求得：不同 \(\alpha\) 对应的熵各不相同，且当 \(\alpha > 1\) 时仅随 \(1/\delta\) 对数增长。在 Floquet ETH 的假设下，局域可观测量与其热平衡值的偏差至多为 \(\mathcal{O}(\sqrt{\delta})\)。借助 Floquet 滤波态与哈密顿量滤波态之间的映射，这些结论可以推广到哈密顿动力学的情形。

{{% /research-description %}}

<br>
<p class="clearboth">
	&nbsp;
</p>




### 参考文献
---

- [5] *S. Lu, M. C. Bañuls, and J. I. Cirac*, [PRX Quantum **2**, 020321 (2021)](https://journals.aps.org/prxquantum/abstract/10.1103/PRXQuantum.2.020321)
- [6] *Z. Ding, et al.*, [Quantum 8, 1487 (2024)](https://quantum-journal.org/papers/q-2024-10-02-1487/)

<br>
<p class="clearboth">
	&nbsp;
</p>
