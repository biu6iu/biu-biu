---
title: Reverse-mode Automatic Differentiation Engine in C++
year: 2026
order: 1
summary: A comparative study on graph-based and tape-based autodiff engines
links:
  - { label: github, href: https://github.com/biu6iu/cassette }
---

1. Looking through Andrej Karpathy's [microGPT](https://gist.github.com/karpathy/8627fe009c40f57531cb18360106ce95), one section caught my eye, the autograd section. Differentiation is so ubiquitous in machine learning, so much so that I never even thought about how it actually worked. Hence, I went on a deep dive into how it actually works. 
2. Long story short, differentiation programs use something called [automatic differentiation](https://en.wikipedia.org/wiki/Automatic_differentiation), and there are two ways to perform it - a tape or a computation graph. The two data structures can be thought of as equivalent in the sense that they store the same stuff, do the same thing, but just represent them differently. In this project, we compare the performance of the two data structures.  
3. Both engines are written in C++ using only standard libraries, with custom vector and matrix types and linear algebra operations. The engines support addition, subtraction, multiplication, matrix-vector products, dot products, sums and softplus, each has a forward rule and a hand-derived backward rule. They both also can keep a recording, overwrite the input values, recompute the forward values and rerun the backward pass, known as reuse. 
4. This project revolves around 3 hypotheses that I tested:
- H1: Reusing a recording is faster than rebuilding it, for both representations,
- H2: Reuse saves more time for the graph than for the tape,
- H3: Even when both representations are reused, the tape is faster than the graph.  
So we tested four conditions - graph, graph with reuse, tape, and tape with reuse, and we fixed the test model to the Bayesian logistic regression. Furthermore, the data was synthetically generated from a standard normal distribution. 
5. For the test statistic, we use the speed-up ratio, which is the median time of one design divided by the median time of another:
$$S_{B/A} = \frac{\hat{M}_A}{\hat{M}_B}$$
6. A single run is too fast to time reliably, so we time batches of K = 512 calls and divide by K. We collect 30 batches per condition, after 10 warm-up calls, and shuffle the order of the conditions in each repetition. We resample the 30 timings of each condition with replacement 10,000 times and recompute each ratio. The middle 95% of these values gives a 95% confidence interval. 
7. The test resulted in 86.29 microseconds median time per gradient for the graph, 82.13 microseconds for the graph with reuse, 78.08 microseconds for the tape, and 77.11 microseconds for the tape with reuse. The tape with and without reuse is faster than the graph, and reuse clearly made both representations faster. But reuse reduces graph median time by roughly 5%, whereas it only reduces tape median time by roughly 1.3%. Hence, all three hypotheses were supported from this test. 
8. There are quite a lot of limitations of this project, such as the fact that my code is never going to be as optimised as the code written by some of the brightest minds in the world. But regardless, the whole project was very rewarding. A more detailed write up is [here](https://github.com/biu6iu/cassette/blob/main/README.md). 
9. It was really interesting researching such a tiny part of AI, and it truly puts things into perspective of how much work and effort goes into building things like ChatGPT. I can't wait to dig myself into another rabbithole again!