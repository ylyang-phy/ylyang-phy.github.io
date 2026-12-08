---
title: "耗散动力学"
date: 2026-06-30
---

## 现实条件下的耗散冷却
---
{{% reference-list %}}

- [1] **Dissipative phase decision without ground-state preparation**
  <br> *H.-E. Li**, <span style="color: salmon"> ***Y. Yang****</span>, *L. Lin*, [arXiv:2606.28750 [quant-ph]](https://arxiv.org/abs/2606.28750)

{{% /reference-list %}}

<center>{{< figure src="/img/research_dissipative_phase.svg" width="700" >}} </center>

{{% research-description %}}

耗散动力学为制备量子多体系统的热态与基态提供了一条颇具前景的途径，但许多已有算法面向容错量子计算，超出了近期量子设备的能力。我们研究准局域、短时间的耗散冷却方案<sup>[3,4]</sup>能做到什么。这类方案虽然不能制备精确的基态，却能迅速到达一个低能流形，其中仍保留着量子相的特征，包括谱隙指数小的 BKT 相变，以及陈绝缘体中的拓扑相变。

{{% /research-description %}}

<br>
<p class="clearboth">
	&nbsp;
</p>


## 耗散动力学的经典模拟
---
{{% reference-list %}}

- [2] **Gauged optimization of locally purified density operators**
  <br> <span style="color: salmon"> ***Y. Yang***</span>, *R. Chi*, *H.-E. Li*, *L. Lin*, [arXiv:2612.01220 [quant-ph]](https://arxiv.org/abs/2612.01220) · [GitHub 代码](https://github.com/ylyang-phy/GOLDEN)

{{% /reference-list %}}

<center>{{< figure src="/img/research_GOLDEN.svg" width="800" >}} </center>

{{% research-description %}}

要在大系统中用经典方法评估耗散量子算法，需要模拟混态的动力学。**局域纯化密度算符**（LPDO）从构造上保证所模拟的量子态是物理的，但其精度受限于纯化的压缩方式。我们提出 **GOLDEN** 方法，对纯化及其辅助规范进行联合优化。在含噪量子线路和耗散冷却问题上，它优于已有的 LPDO 压缩方法和直接的矩阵乘积算符演化；借助它，我们在一条不可积链中显式模拟了系统–热库的吉布斯态制备，为实验提供了经典基准。

{{% /research-description %}}

<br>
<p class="clearboth">
	&nbsp;
</p>


### 参考文献
---

- [3] *Z. Ding, C.-F. Chen and L. Lin*, [Phys. Rev. Research **6**, 033147 (2024)](https://journals.aps.org/prresearch/abstract/10.1103/PhysRevResearch.6.033147)
- [4] *Y. Zhan, et al.*, [Phys. Rev. **X** 16, 011004](https://journals.aps.org/prx/abstract/10.1103/wzb3-dbg9)

<br>
<p class="clearboth">
	&nbsp;
</p>
