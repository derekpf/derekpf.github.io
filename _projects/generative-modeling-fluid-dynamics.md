---
layout: page
title: Generative Modeling for Fluid Dynamics Simulation
date: 2026-04-01
highlight: true
img: assets/img/publication_preview/generative-modeling-fluid-dynamics.png
keywords:
  - flow matching
  - diffusion
  - generative models
  - PyTorch
tagline: Fluid dynamics are expensive to simulate, so we turn to neural surrogates. Image generation methods such as diffusion and flow matching are appealing since fluid states act as 2D images.
---

Fluid simulation is essential to engineering applications such as aerospace design, HVAC systems, and urban planning. However, traditional numerical simulations can be computationally expensive. This project investigated whether modern generative models could provide faster, accurate alternatives for predicting turbulent fluid dynamics.

We implemented and benchmarked two generative modeling approaches—conditional diffusion and conditional flow matching—for autoregressive simulation of Kolmogorov flow. Both methods used the same U-Net architecture to ensure a fair comparison. Their training behavior, prediction accuracy, and computational efficiency were evaluated using DDIM sampling, Euler integration, and fourth-order Runge-Kutta integration.

<div class="row mt-3">
  <div class="col-sm mt-3 mt-md-0">
    {% include figure.liquid loading="lazy" path="assets/img/projects/generative-modeling-fluid-dynamics/loss-vs-training-steps.png" class="img-fluid rounded z-depth-1" zoomable=true alt="Training loss vs. training steps" %}
  </div>
  <div class="col-sm mt-3 mt-md-0">
    {% include figure.liquid loading="lazy" path="assets/img/projects/generative-modeling-fluid-dynamics/one-step-mse-vs-training-steps.png" class="img-fluid rounded z-depth-1" zoomable=true alt="1-step prediction MSE vs. training steps" %}
  </div>
</div>
<div class="caption">
  Left: training loss. Flow matching starts higher, but both models quickly plateau to similar values. Right: 1-step prediction MSE. Both start at similar errors, but diffusion converges to a smaller single-step error.
</div>

Across 10-step autoregressive predictions, conditional flow matching achieved approximately 6× lower mean-squared prediction error than diffusion while requiring fewer function evaluations. Although diffusion performed better on single-step predictions, flow matching demonstrated substantially better long-horizon accuracy and inference efficiency.

<div class="row mt-3 figures-same-height">
  <div class="col-sm mt-3 mt-md-0" style="--aspect: 1.965">
    {% include figure.liquid loading="lazy" path="assets/img/projects/generative-modeling-fluid-dynamics/ten-step-mse-vs-training-steps.png" class="img-fluid rounded z-depth-1" zoomable=true alt="10-step autoregressive MSE vs. training steps" %}
  </div>
  <div class="col-sm mt-3 mt-md-0" style="--aspect: 1.630">
    {% include figure.liquid loading="lazy" path="assets/img/projects/generative-modeling-fluid-dynamics/ten-step-mse-vs-nfe.png" class="img-fluid rounded z-depth-1" zoomable=true alt="10-step autoregressive MSE vs. number of function evaluations" %}
  </div>
</div>
<div class="caption">
  Left: 10-step autoregressive MSE over training. Diffusion starts at a much higher error and is outperformed by flow matching for most of training. Right: 10-step autoregressive MSE against the number of function evaluations (NFE) at test time. Sampling flow matching with Euler or RK4 integration beats any number of DDIM steps.
</div>

These findings identify conditional flow matching as a promising approach for computationally efficient neural fluid simulation, with potential applications in faster engineering analysis and design.
