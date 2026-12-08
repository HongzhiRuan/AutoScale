# Closed Loop Dynamic Driving Data Mixture for Real-Synthetic Co-Training

NeurIPS 2026 Spotlight

- [Hongzhi Ruan](https://hongzhiruan.github.io/Hongzhi.github.io/) · [Pei Liu](https://scholar.google.com/citations?hl=zh-CN&user=9V9TxjYAAAAJ&view_op=list_works&sortby=pubdate) · [Weiliang Ma](https://openreview.net/profile?id=%7EWeiliang_Ma1) · [Zhengning Li](https://openreview.net/profile?id=~Zhengning_Li1) · [Xueyang Zhang](https://scholar.google.com/citations?user=aEgZy10AAAAJ&hl=zh-CN) · [Kun Zhan](https://zhankunliauto.github.io/) · [Jun Ma](https://scholar.google.com/citations?user=8VepsVAAAAAJ&hl=zh-CN) · [Dan Xu](https://www.danxurgb.net/)
- Li Auto · HKUST · HKUST(GZ)

- Paper · [arXiv](https://arxiv.org/abs/2605.21372)
- Code · [GitHub](https://github.com/HongzhiRuan/AutoScale)
- Models and Data · [Hugging Face](https://huggingface.co/HongzhiRuan/AutoScale)

## Abstract

Data scaling is fundamental to modern deep learning, and grows increasingly critical as autonomous driving shifts to end-to-end learning. Real-world driving data is expensive to annotate and scene-biased, making real-synthetic co-training with near-infinite synthetic data a promising direction. However, naively incorporating all available synthetic data is inefficient and leads to distribution shifts, and optimizing data mixture under practical training budgets remains a critical yet under-explored problem. In this sense, we claim that the mixture of training data requires clear guidance in terms of scene types and quantities. Particularly in this work, we conceptualize the data mixture approximately as a dynamic optimization process that iteratively adjusts the training data mixture to maximize model performance, guided by closed-loop evaluation feedback, and propose AutoScale, a fully automated closed-loop data engine unifying scene representation, data mixture optimization and retrieval, as well as model training and evaluation. Specifically, we propose Graph Regularized AutoEncoder (Graph-RAE) for driving scene representations, introduce Cluster-aware Gradient Ascent (Cluster-GA) for cluster-wise importance estimation and reweighting, and perform cluster-guided vector retrieval to select high-value samples. Experiments on NavSim demonstrate that AutoScale outperforms vanilla co-training and cross-domain baselines, achieving better performance with fewer synthetic samples under constrained budgets.

## Motivation

**Fig / Tab** · Fig. 1 · `figs/fig1.pdf`

- Naively incorporating all available driving data is inefficient and leads to distribution shifts.
- Data mixture for real-synthetic co-training requires clear guidance in terms of scene types and quantities.
- We formulate the data mixture as a dynamic optimization process towards better evaluation.
- AutoScale unifies data-training-evaluation in a closed loop for recursive improvement of the data mixture.

## Problem Formulation

**Real-synthetic Co-training Task**

- Mix the fixed real training set with selected synthetic data under a fixed budget for better policy performance.
- A held-out calibration split is adopted to evaluate the driving policy and provide feedback for the data mixture.

**Major Challenges**

- Diverse driving scenes are structurally complex and difficult to analyze and localize at scale.
- Difficult to quantify the impact of the types and proportions of different driving scenes.
- Challenging to use model failure cases from evaluation for targeted improvements to the training distribution.

## Methodology

**Fig / Tab** · Fig. 2 · `figs/fig2.pdf`

- **Graph-RAE.** Encode driving scenes as vectors to group and retrieve similar scenes.
- **Cluster-GA.** Cluster-aware Gradient Ascent iteratively estimates cluster-wise importance weights.
- **Retrieval.** Retrieve high-value synthetic samples that compensate for model weaknesses.

## Quantitative Results

**Evaluation on NAVSIMv2 navtest** · `tables/tab2.tex`

**Evaluation on NAVSIMv2 navhard** · `tables/tab1.tex`

## Qualitative Results

**Data Cluster Valuation**

**Fig / Tab** · Fig. 3 · `figs/fig3.pdf`

**Data Retrieval**

**Fig / Tab** · Fig. 4 · `figs/fig4.pdf`

## BibTeX

```bibtex
@inproceedings{ruan2026autoscale,
  title     = {Closed Loop Dynamic Driving Data Mixture for Real-Synthetic Co-Training},
  author    = {Ruan, Hongzhi and Liu, Pei and Ma, Weiliang and Li, Zhengning
               and Zhang, Xueyang and Zhan, Kun and Ma, Jun and Xu, Dan},
  booktitle = {Advances in Neural Information Processing Systems},
  year      = {2026},
  url       = {https://arxiv.org/abs/2605.21372}
}
```
