---
layout: page
title: Accelerating Contact-Rich First-Order Reinforcement Learning
date: 2026-12-01
highlight: true
img: assets/img/publication_preview/accelerating-contact-rich-first-order-rl.mp4
keywords:
  - reinforcement learning
  - differentiable simulation
  - contact modeling
  - MuJoCo
  - JAX
  - humanoids
  - dexterous manipulation
tagline: Reinforcement learning using differentiable simulation has historically been slow and unstable for contact-rich tasks. We introduce multi-faceted improvements to the simulator, network architecture, and algorithm to accelerate first-order learning.
---

Training robotic control policies through reinforcement learning often requires millions of simulated interactions, consuming substantial computational resources. Differentiable physics simulators offer more informative learning signals, but contact dynamics frequently introduce unstable gradients and expensive computations. This project aimed to make first-order reinforcement learning faster, more stable, and practical for contact-rich robotic tasks.

We designed and developed **DashFORL**, a training framework encompassing differentiable simulation, reinforcement learning, and neural network architecture. After investigating the numerical and computational challenges of differentiating through contact dynamics, we implemented several techniques for stabilizing simulator gradients. The framework also includes BatchSHAC, a novel reinforcement learning algorithm that introduces truncated batching and analytic gradient reuse to improve training stability and efficiency.

<div class="row mt-3">
  <div class="col-sm mt-3 mt-md-0">
    {% include figure.liquid loading="lazy" path="assets/img/projects/accelerating-contact-rich-first-order-rl/dashforl-overview.png" class="img-fluid rounded z-depth-1" zoomable=true alt="Overview of DashFORL's simulator, architecture and algorithm components" %}
  </div>
</div>
<div class="caption">
  Overview of DashFORL. Simulator (blue): stop-gradients through collision detection, contact anticipation, smoothed friction, median-relative gradient clipping, converged solves with implicit differentiation, and smooth reward drop-ins. Architecture (orange): twin categorical critics, weight projection, and inverted residual blocks. Algorithm (green): BatchSHAC's truncated batching, entropy regularization, and analytic policy gradient reuse.
</div>

DashFORL was benchmarked against PPO and standard SHAC on humanoid locomotion and robotic manipulation tasks. BatchSHAC achieved higher final rewards than PPO using **10–20× fewer environment interactions**. On the G1 humanoid locomotion task, it also achieved superior performance in **one-quarter of the training time**.

<div class="row mt-3 figures-same-height">
  <div class="col-sm mt-3 mt-md-0" style="--aspect: 1.167">
    {% include video.liquid path="assets/img/publication_preview/accelerating-contact-rich-first-order-rl.mp4" class="img-fluid rounded z-depth-1" autoplay=true loop=true muted=true title="BatchSHAC policy reorienting a cube with the LEAP Hand" %}
  </div>
  <div class="col-sm mt-3 mt-md-0" style="--aspect: 1.333">
    {% include video.liquid path="assets/img/projects/accelerating-contact-rich-first-order-rl/g1-joystick.mp4" class="img-fluid rounded z-depth-1" autoplay=true loop=true muted=true title="BatchSHAC policy for G1 joystick locomotion" %}
  </div>
  <div class="col-sm mt-3 mt-md-0" style="--aspect: 2.031">
    {% include figure.liquid loading="lazy" path="assets/img/projects/accelerating-contact-rich-first-order-rl/g1-joystick-return.png" class="img-fluid rounded z-depth-1" zoomable=true alt="Episodic return of BatchSHAC, PPO and SHAC on G1 Joystick" %}
  </div>
</div>
<div class="caption">
  BatchSHAC policies reorienting a cube to match a target pose with the LEAP Hand (left) and following joystick velocity commands on the G1 humanoid (middle). Right: episodic return on the G1 Joystick task against environment steps and wall-clock training time on one GPU. BatchSHAC exceeds PPO's final return with 20× fewer steps and in a quarter of the time, while SHAC does not learn. Lines show the mean over 3 seeds; shaded regions show one standard deviation.
</div>

These preliminary results demonstrate how principled improvements across simulation, optimization, and network architecture can make robotic policy learning more computationally efficient, reducing the resources required to train autonomous robots.
