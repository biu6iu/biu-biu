---
title: Reverse-mode Automatic Differentiation Engine in C++
year: 2026
order: 1
featured: true
summary: A comparative study on graph-based and tape-based autodiff engines
links:
  - { label: github, href: https://github.com/biu6iu/cassette }
---

1. Looking through Andrej Karpathy's [microGPT](https://gist.github.com/karpathy/8627fe009c40f57531cb18360106ce95), one section caught my eye, the autograd section. Differentiation is so ubiquitous in machine learning, so much so that I never even thought about how it actually worked. Hence, I went on a deep dive into this topic. 

   ```python
   # Let there be Autograd to recursively apply the chain rule through a computation graph
   class Value:
       __slots__ = ('data', 'grad', '_children', '_local_grads') # Python optimization for memory usage

       def __init__(self, data, children=(), local_grads=()):
           self.data = data                # scalar value of this node calculated during forward pass
           self.grad = 0                   # derivative of the loss w.r.t. this node, calculated in backward pass
           self._children = children       # children of this node in the computation graph
           self._local_grads = local_grads # local derivative of this node w.r.t. its children
   ```

   <p class="caption">Autograd from Andrej Karpathy's <a href="https://gist.github.com/karpathy/8627fe009c40f57531cb18360106ce95">microGPT</a></p>

2. Long story short, differentiation programs use something called [automatic differentiation](https://en.wikipedia.org/wiki/Automatic_differentiation), and reverse-mode autodiff is usually built on one of two data structures - a tape or a computation graph. The two data structures can be thought of as equivalent in the sense that they store the same stuff, do the same thing, but just represent them differently. In this project, we compare the performance of the two data structures.

   <figure>
     <img src="/biu-biu/img/autodiff-overview.svg" alt="Autodiff: compute f forward, then its gradients backward" />
     <figcaption>Autodiff: compute f forward, then its gradients backward</figcaption>
   </figure>

   <figure>
     <img src="/biu-biu/img/autodiff-graph.svg" alt="Graph: f = x · y + x as linked nodes" />
     <figcaption>Graph: f = x · y + x as linked nodes</figcaption>
   </figure>

   <figure>
     <img src="/biu-biu/img/autodiff-tape.svg" alt="Tape: f = x · y + x as a list of steps" />
     <figcaption>Tape: f = x · y + x as a list of steps</figcaption>
   </figure>
3. Both engines are written in C++ using only standard libraries, with custom vector and matrix types and linear algebra operations. The engines support addition, subtraction, multiplication, matrix-vector products, dot products, sums and softplus, and each has a forward rule and a hand-derived backward rule. They both also can keep a recording, overwrite the input values, recompute the forward values and rerun the backward pass, known as reuse. 
4. This project revolves around 3 hypotheses that I tested:
   - **H1** Reusing a recording is faster than rebuilding it, for both representations.
   - **H2** Reuse saves more time for the graph than for the tape.
   - **H3** Even when both representations are reused, the tape is faster than the graph.

   So we tested four conditions:
   - **C1** Graph
   - **C2** Graph with reuse
   - **C3** Tape
   - **C4** Tape with reuse

   We fixed the test model to the Bayesian logistic regression. Furthermore, the data was synthetic, with the predictors drawn from a standard normal distribution. 
5. For the test statistic, we use the speed-up ratio, which is the median time of one design divided by the median time of another:

   <p style="text-align: center">S(B/A) = median time of A / median time of B</p>
6. A single run is too fast to time reliably, so we time batches of K = 512 calls and divide by K. We collect 30 batches per condition, after 10 warm-up calls, and shuffle the order of the conditions in each repetition. We resample the 30 timings of each condition with replacement 10,000 times and recompute each ratio. The middle 95% of these values gives a 95% confidence interval. 
7. The test resulted in the following median times per gradient:

   | Condition | Median time (µs) |
   | --- | ---: |
   | Graph | 86.29 |
   | Graph with reuse | 82.13 |
   | Tape | 78.08 |
   | Tape with reuse | 77.11 |

   The tape with and without reuse is faster than the graph, and reuse clearly made both representations faster. Moreover, reuse made the graph about 5.1% faster, whereas it only made the tape about 1.3% faster. Hence, all three hypotheses were supported from this test.
8. There are quite a lot of limitations of this project. The test was run once, on one machine, at one model size, so the results may not hold on other machines, at other sizes or for other functions. Production engines also use hybrid designs and heavily optimised memory allocation, so this is a clean comparison of the two representations rather than a benchmark of real-world engines. But regardless, the whole project was very rewarding and I have a more detailed write-up [here](https://github.com/biu6iu/cassette/blob/main/README.md). 
9. It was really interesting researching such a tiny part of AI, and it truly puts things into perspective of how much work and effort goes into building things like ChatGPT. I can't wait to dig myself into another rabbithole again!