---
title: Learning
seo_title: 实验室学习指南 · 从团队论文入门工业人工智能
description: 从 MetaIndux 团队论文学习设备寿命预测、工业大模型、多模态时序、物理约束生成、控制智能体与工业具身智能。每个主题附阅读问题、练习与论文来源。
nav:
  order: 1.5
  tooltip: 实验室学习指南 · 论文与练习
---

<div class="content-page learning-page">
<div class="page-heading">
  <h1>实验室学习指南 <span lang="en">Learning from our papers</span></h1>
  <p>第一次读工业人工智能论文，可以先读轴承寿命预测，看看怎样用一段振动信号估计设备还能工作多久。想了解实验室的整体研究思路，可以先读工业大模型架构，再按兴趣选读下面的专题。</p>
</div>

<ul class="learning-index" aria-label="学习主题">
  <li><a href="#bearing-life">设备寿命预测</a></li>
  <li><a href="#foundation-models">工业大模型架构</a></li>
  <li><a href="#multimodal">多模态时序分析</a></li>
  <li><a href="#physics">物理约束数据生成</a></li>
  <li><a href="#control">控制智能体</a></li>
  <li><a href="#embodied">工业具身智能</a></li>
</ul>

<div class="learning-topics" markdown="1">

## 从振动信号预测轴承寿命
{: #bearing-life}

如果一个轴承在第 100 小时失效，那么运行到第 80 小时时，它的剩余使用寿命（RUL）就是 20 小时。带着这个例子看论文的方法图，追踪作者如何从振动信号提取频谱能量特征，再用卷积神经网络估计剩余寿命。

**读图练习**　选论文中的一条寿命预测曲线，标出预测偏高和偏低的区间。假设维修人员用这条曲线安排换件，哪一段可能让他们错过更换时机？

[阅读论文 · Prediction of Bearing Remaining Useful Life With Deep Convolution Neural Network](https://doi.org/10.1109/ACCESS.2018.2804930)

## 工业大模型怎样适配不同工厂
{: #foundation-models}

先读《Industrial Foundation Model》的 IFMsys 架构图，分别找出模型训练、适配和应用三个环节。再读流程工业论文，思考连续生产中的工艺知识在哪个环节进入模型，以及哪些输出需要工程人员验证。

**画图练习**　以预测产品质量为例，把历史温度记录、设备工艺说明和抽检结果放进一张流程图。标出哪些信息在作出预测时就能取得，哪些要等抽检结束后才能用来评分。

[Industrial Foundation Model · 中文导读与原文]({{ '/research/industrial-foundation-model/' | relative_url }}) · [Foundation Models for the Process Industry · 中文导读与原文]({{ '/research/foundation-models-process-industry/' | relative_url }})

## 联合分析时序、频谱与工艺文本
{: #multimodal}

TS-MLLM 把传感器序列切成片段，用时序特征从频谱图和领域文本中选取与预测相关的信息。接着读 VLT，找到负责处理不同时序特征的专家模块。多种模态给出不一致的训练信号时，模型怎样调整它们的权重？

**对照练习**　从论文中选择同一数据集、同一指标的消融实验，抄下完整模型和分别去掉不同模态后的数值，并注明指标是越高越好还是越低越好。根据这组数字，哪类信息对这项任务帮助最大？

[TS-MLLM · 开放稿](https://arxiv.org/abs/2603.07572) · [TS-MLLM · 期刊版](https://doi.org/10.1109/TBDATA.2026.3695338) · [VLT · 中文导读与原文]({{ '/research/vlt/' | relative_url }})

## 用物理规律检验合成曲线
{: #physics}

PhysDGM 在逆向扩散的每一步加入物理约束。读方法图时，追踪一条带噪序列如何逐步变成合成轨迹。再看实验部分，分别找出作者用什么证据判断轨迹符合物理规律，以及合成数据能否帮助预测真实设备的状态。

**评估练习**　设计一张两行的对照表。一行只用真实数据训练，另一行加入合成数据。用同一批留出的真实设备比较两组的寿命预测误差。为合成序列另列一项指标，记录它偏离已知物理关系的程度。

[PhysDGM · 中文导读与原文]({{ '/research/physdgm/' | relative_url }})

## 让控制智能体把需求变成可检验的指标
{: #control}

AI Control Scientist 将任务建模、控制器设计和参数调优分给三个智能体。选一轮闭环仿真，从最初的文字要求找到对应的验收条件。仿真测量了什么，哪个结果会触发再次调参？

**设计练习**　把“温度尽快稳定在 60 ℃”改写成两个能从仿真曲线上读出的指标，分别规定最高允许温度和进入目标温度范围所需的时间。在一张手绘响应曲线上标出两者，并说明你会如何判定这次设计是否合格。

[AI Control Scientist · 中文导读与原文]({{ '/research/ai-control-scientist/' | relative_url }})

## 为工业具身智能构造训练场景
{: #embodied}

当零件的尺寸或工位布局发生变化，训练场景怎样覆盖这些差异？《数字族谱》从一个设计出发生成多种产品变体，也通过改变设备和环境配置来构造不同的生产场景。可先读文中的零件定制设计案例，再回看两种族谱的关系。

**场景练习**　选一个零件，画出两种尺寸和两种工位布局组成的四种场景。圈出一对只有尺寸不同的场景，再圈出一对只有布局不同的场景。用这两组分别检验模型对零件变化和布局变化的适应能力。

[阅读论文 · 数字族谱：驱动工业具身智能世界模型](https://doi.org/10.1360/SSI-2025-0093)

[浏览团队全部研究论文]({{ '/research/' | relative_url }})

</div>
</div>
