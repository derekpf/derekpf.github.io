---
layout: page
title: Contact Continuation Trajectory Optimization
date: 2026-04-16
highlight: true
img: assets/img/publication_preview/contact-continuation-trajectory-optimization.mp4
keywords:
  - trajectory optimization
  - model predictive control
  - iLQR
  - differentiable simulation
  - contact modeling
  - locomotion
tagline: Gradient-based trajectory optimization struggles with contact-rich tasks since there are no contact gradients until bodies touch. We differentiate through contact continuation, allowing iLQR to discover more dynamic gaits without any priors.
---

Robots must effectively reason about physical contact to perform complex locomotion and manipulation tasks. However, traditional trajectory optimization struggles with discontinuous contact dynamics and often requires predefined contact sequences. This project aimed to enable efficient, physically realistic motion planning without explicit contact scheduling.

<div class="row mt-3 justify-content-center">
  <div class="col-sm-3 mt-3 mt-md-0">
    {% include video.liquid path="assets/img/projects/contact-continuation-trajectory-optimization/vanilla-ilqr-walker2d.mp4" class="img-fluid rounded z-depth-1" autoplay=true loop=true muted=true title="Standard iLQR on Walker2d" %}
  </div>
  <div class="col-sm-3 mt-3 mt-md-0">
    {% include video.liquid path="assets/img/projects/contact-continuation-trajectory-optimization/vanilla-ilqr-halfcheetah.mp4" class="img-fluid rounded z-depth-1" autoplay=true loop=true muted=true title="Standard iLQR on HalfCheetah" %}
  </div>
</div>
<div class="caption">
  Standard iLQR, whose contact gradients vanish until the feet touch the ground, gets trapped in conservative plans: the Walker2d collapses and stays down (left), and the HalfCheetah shuffles along without breaking contact (right).
</div>

This project introduces **Contact Continuation Trajectory Optimization (CC-TO)**, a general framework that combines realistic contact simulation with smooth, informative gradients using MuJoCo. We applied this framework to the iterative Linear Quadratic Regulator (iLQR) algorithm, developing CC-iLQR to improve contact mode exploration while maintaining stable optimization convergence.

<div class="row mt-3 figures-same-height">
  <div class="col-sm mt-3 mt-md-0" style="--aspect: 1.486">
    {% include figure.liquid loading="lazy" path="assets/img/projects/contact-continuation-trajectory-optimization/contact-force-profile.png" class="img-fluid rounded z-depth-1" zoomable=true alt="Normal contact force against signed distance" %}
  </div>
  <div class="col-sm mt-3 mt-md-0" style="--aspect: 0.777">
    {% include figure.liquid loading="lazy" path="assets/img/projects/contact-continuation-trajectory-optimization/cost-landscape-vanilla-ilqr.png" class="img-fluid rounded z-depth-1" zoomable=true alt="Trajectory cost landscape for vanilla iLQR" %}
  </div>
  <div class="col-sm mt-3 mt-md-0" style="--aspect: 0.804">
    {% include figure.liquid loading="lazy" path="assets/img/projects/contact-continuation-trajectory-optimization/cost-landscape-cc-ilqr.png" class="img-fluid rounded z-depth-1" zoomable=true alt="Trajectory cost landscape for CC-iLQR" %}
  </div>
</div>
<div class="caption">
  Left: normal contact force against signed distance for MuJoCo's nominal contact model (blue) and its contact continuation (orange), which extends past the collision boundary so that gradients exist at a distance. Middle and right: the trajectory cost landscape seen by vanilla iLQR, and the smoother landscape after CC-TO mixes in contact continuation gradients.
</div>

We benchmarked CC-iLQR against standard iLQR across three simulated locomotion environments: HalfCheetah, Walker2d, and Ant. CC-iLQR reduced trajectory costs by **38–66%** and required over **90% fewer optimization iterations** across all three environments. It also discovered dynamic locomotion behaviors that conventional iLQR failed to produce.

<div class="row mt-3">
  <div class="col-sm-3 mt-3 mt-md-0">
    {% include video.liquid path="assets/img/projects/contact-continuation-trajectory-optimization/cc-ilqr-walker2d.mp4" class="img-fluid rounded z-depth-1" autoplay=true loop=true muted=true title="CC-iLQR on Walker2d" %}
  </div>
  <div class="col-sm-3 mt-3 mt-md-0">
    {% include figure.liquid loading="lazy" path="assets/img/projects/contact-continuation-trajectory-optimization/planned-contacts-walker2d.png" class="img-fluid rounded z-depth-1" zoomable=true alt="Planned contacts for Walker2d" %}
  </div>
  <div class="col-sm-3 mt-3 mt-md-0">
    {% include video.liquid path="assets/img/projects/contact-continuation-trajectory-optimization/cc-ilqr-halfcheetah.mp4" class="img-fluid rounded z-depth-1" autoplay=true loop=true muted=true title="CC-iLQR on HalfCheetah" %}
  </div>
  <div class="col-sm-3 mt-3 mt-md-0">
    {% include figure.liquid loading="lazy" path="assets/img/projects/contact-continuation-trajectory-optimization/planned-contacts-halfcheetah.png" class="img-fluid rounded z-depth-1" zoomable=true alt="Planned contacts for HalfCheetah" %}
  </div>
</div>
<div class="caption">
  Walker2d (first two) and HalfCheetah (last two). For each robot, CC-iLQR's planned motion, then the contact patches along the planned path for vanilla iLQR (upper bars) and CC-iLQR (lower bars). From simple costs and no prespecified gait, CC-iLQR finds a stable walking gait for Walker2d that settles into a regular alternating pattern, and a dynamic running gait for HalfCheetah with sparse, long strides.
</div>

These results demonstrate the potential of contact continuation for fast, general-purpose robotic motion planning, providing a foundation for real-time control of physical robots.
