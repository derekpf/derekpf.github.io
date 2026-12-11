---
layout: page
title: Fast Uncertainty-Aware Model-Based Reinforcement Learning
date: 2026-04-15
highlight: true
img: assets/img/publication_preview/fast-uncertainty-aware-model-based-reinforcement-learning.png
keywords:
  - model-based reinforcement learning
  - uncertainty quantification
  - evidential deep learning
  - world models
  - model predictive control
tagline: Evidential deep learning enables single-forward-pass uncertainty quantification. This is useful for uncertainty-aware model predictive control of world models, where typical ensembling methods may be too expensive to run in real time.
---

Autonomous systems must make reliable decisions even when their learned models are uncertain. This project aimed to improve the safety and performance of model-based reinforcement learning (MBRL) by enabling agents to quantify uncertainty without the computational overhead of multiple world models.

I led the development of Posterior Evidential Model-Based Reinforcement Learning (PEMBRL), an uncertainty-aware framework built upon TD-MPC2. I designed and implemented a posterior evidential dynamics model that estimates both aleatoric and epistemic uncertainty in a single forward pass. I also redesigned the latent-state representation to enable calibrated uncertainty predictions and incorporated uncertainty penalties into model-predictive control.

<div class="row mt-3">
  <div class="col-sm mt-3 mt-md-0">
    {% include figure.liquid loading="lazy" path="assets/img/projects/fast-uncertainty-quantification/pembrl-pipeline.png" class="img-fluid rounded z-depth-1" zoomable=true alt="The PEMBRL planning pipeline" %}
  </div>
</div>
<div class="caption">
  The PEMBRL planning pipeline. Observations are encoded once into simplicial latent states, which an additive log-ratio (ALR) transform maps to real space for the evidential dynamics; imagined states pass back through the inverse ALR to the reward and Q-function heads.
</div>

<div class="row mt-3 figures-same-height">
  <div class="col-sm mt-3 mt-md-0" style="--aspect: 2.020">
    {% include figure.liquid loading="lazy" path="assets/img/projects/fast-uncertainty-quantification/normal-vs-simplex.png" class="img-fluid rounded z-depth-1" zoomable=true alt="A 2D Gaussian next to a 2D simplex" %}
  </div>
  <div class="col-sm mt-3 mt-md-0" style="--aspect: 1.983">
    {% include figure.liquid loading="lazy" path="assets/img/projects/fast-uncertainty-quantification/evidential-loss-simplicial-vs-pembrl.png" class="img-fluid rounded z-depth-1" zoomable=true alt="Evidential loss with simplicial states and with PEMBRL's representation" %}
  </div>
  <div class="col-sm mt-3 mt-md-0" style="--aspect: 1.885">
    {% include figure.liquid loading="lazy" path="assets/img/projects/fast-uncertainty-quantification/variance-vs-pitch-simplicial.png" class="img-fluid rounded z-depth-1" zoomable=true alt="Predicted variance across pitch angles with simplicial states" %}
  </div>
</div>
<div class="caption">
  Left: a 2D Gaussian next to a 2D simplex; simplicial latent states live on a lower-dimensional manifold that Gaussian evidential regression cannot model. Middle: the evidential loss stays stuck with simplicial states, while with PEMBRL's hybrid real and simplicial representation it responds as the agent explores new states. Right: with simplicial states, predicted variances across HalfCheetah pitch angles are flat and uncalibrated.
</div>

Across visual continuous-control benchmarks, uncertainty-aware planning improved average task performance by **47% on cup-catch and 5% on reacher-hard** compared with the same policy without uncertainty penalties. Additional experiments demonstrated that the model learned physically meaningful uncertainty estimates.

<div class="row mt-3">
  <div class="col-sm mt-3 mt-md-0">
    {% include figure.liquid loading="lazy" path="assets/img/projects/fast-uncertainty-quantification/cup-catch-reward-vs-penalty.png" class="img-fluid rounded z-depth-1" zoomable=true alt="Cup-catch episode reward against the uncertainty penalty scale" %}
  </div>
  <div class="col-sm mt-3 mt-md-0">
    {% include figure.liquid loading="lazy" path="assets/img/projects/fast-uncertainty-quantification/cup-catch-uncertainty-landscape.png" class="img-fluid rounded z-depth-1" zoomable=true alt="Cup-catch uncertainty landscape over ball positions" %}
  </div>
  <div class="col-sm mt-3 mt-md-0">
    {% include figure.liquid loading="lazy" path="assets/img/projects/fast-uncertainty-quantification/reacher-hard-reward-vs-penalty.png" class="img-fluid rounded z-depth-1" zoomable=true alt="Reacher-hard episode reward against the uncertainty penalty scale" %}
  </div>
  <div class="col-sm mt-3 mt-md-0">
    {% include figure.liquid loading="lazy" path="assets/img/projects/fast-uncertainty-quantification/reacher-hard-uncertainty-landscape.png" class="img-fluid rounded z-depth-1" zoomable=true alt="Reacher-hard uncertainty landscape over joint angles" %}
  </div>
</div>
<div class="caption">
  Cup-catch (first two) and reacher-hard (last two). For each task, the first plot shows episode reward against the uncertainty penalty's scale (mean and 95% confidence interval over 100 episodes): for cup-catch, a scale near 10 improves mean reward by 47% over the unpenalized policy (scale 0), and for reacher-hard, a scale near 0.1 improves it by about 5%, with every scale up to 0.4 beating the unpenalized policy. The second shows the dynamics model's predicted uncertainty, over ball positions with the cup fixed at the origin (cup-catch) and over the arm's two joint angles with the target fixed (reacher-hard).
</div>

<div class="row mt-3 figures-same-height">
  <div class="col-sm mt-3 mt-md-0" style="--aspect: 1.850">
    {% include figure.liquid loading="lazy" path="assets/img/projects/fast-uncertainty-quantification/density-vs-pitch.png" class="img-fluid rounded z-depth-1" zoomable=true alt="Learned density across HalfCheetah pitch angles" %}
  </div>
  <div class="col-sm mt-3 mt-md-0" style="--aspect: 1.836">
    {% include figure.liquid loading="lazy" path="assets/img/projects/fast-uncertainty-quantification/variance-vs-pitch.png" class="img-fluid rounded z-depth-1" zoomable=true alt="Predicted variance across HalfCheetah pitch angles" %}
  </div>
  <div class="col-sm mt-3 mt-md-0" style="--aspect: 1.840">
    {% include figure.liquid loading="lazy" path="assets/img/projects/fast-uncertainty-quantification/variance-vs-pitch-with-noise.png" class="img-fluid rounded z-depth-1" zoomable=true alt="Predicted variance across pitch angles with added process noise" %}
  </div>
</div>
<div class="caption">
  Uncertainty across HalfCheetah pitch angles on a front-flip task. Left: the learned density peaks around level pitch and dips at the tipping points. Middle: predicted variances rise where density is low (epistemic uncertainty) and vary within the familiar range (aleatoric uncertainty). Right: retrained with added process noise, the variances inflate to match the noisier environment.
</div>

These results demonstrate the potential of efficient uncertainty-aware planning for more reliable autonomous decision-making, although further benchmarking is needed to establish broader safety and computational benefits.
