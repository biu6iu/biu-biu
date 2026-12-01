---
title: Crypto Trading Research Framework
year: 2026
order: 1
featured: true
summary: A research framework for building and stress-testing systematic trading strategies in cryptocurrency markets.
links:
  - { label: github, href: https://github.com/biu6iu/unstable-coins }
---

1. Strategies cover trend-following (moving-average crossover, time-series momentum), mean reversion (RSI) and breakouts (Donchian channels), with signal filters and voting ensembles.
2. A vectorised backtester runs over a real cash ledger with per-trade fees, basis-point slippage and a one-bar execution delay to remove lookahead bias.
3. Walk-forward validation, with parameter sweeps that favour robust plateaus over fragile optima, gave an out-of-sample Sharpe of 1.19 against 0.79 for buy-and-hold.
4. Monte Carlo block-bootstrap resampling gives distributions of return and drawdown rather than a single historical path, and a noise-perturbation check measures how much the edge depends on the exact prices.
