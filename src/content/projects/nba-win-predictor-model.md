---
title: NBA Win Predictor
year: 2026
order: 2
featured: true
summary: An XGBoost classifier for predicting the outcomes of NBA regular season games.
links:
  - { label: github, href: https://github.com/biu6iu/nba-predictor }
---

1. Rolling and differential features include scoring averages, win percentages, point differentials and schedule factors.
2. Hyperparameters are tuned with Bayesian optimisation and time-series cross-validation.
3. Probabilities are calibrated with Platt scaling, and the decision threshold is chosen from precision-recall analysis.
4. The model is evaluated against a baseline on accuracy, log loss, Brier score, ROC-AUC and calibration curves.
