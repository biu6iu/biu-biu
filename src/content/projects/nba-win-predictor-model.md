---
title: NBA Win Predictor
year: 2025
order: 2
featured: true
summary: An XGBoost classifier for predicting the outcomes of NBA regular season games.
links:
  - { label: github, href: https://github.com/biu6iu/nba-predictor }
---

1. This is my first ML project outside of coursework, and as a big NBA fan, I thought it would be good to utilise the expansive set of public data to train a model to predict whether the home team wins.
2. The pipeline is very textbook: process data, engineer better features, tune the hyperparameters, calibrate, pick a decision threshold, and evaluate on a held-out test season. However, a lot more thought went into each section as I quickly realised that the methods taught in courses are too elementary to produce noteworthy and reliable results.

   <figure>
     <img src="/biu-biu/img/nba-pipeline.svg" alt="The pipeline, from raw data to evaluation" />
     <figcaption>The pipeline, from raw data to evaluation</figcaption>
   </figure>

3. Firstly, getting good data is not easy. Originally, I tried to scrape it but for legal reasons, I opted to just manually download the data from [Basketball Reference](https://www.basketball-reference.com/) (I'm working on automating this process). This limits the data I am able to access to team data and no individual player stats, whereas production-grade models have more advanced data such as injury reports, line-up combinations, etc. Given this, my model heavily relies on previous team-level performances, but there is no consideration to trades, line-up changes, coaching staff changes, etc. Regardless, I tried to make the most of what I have, so I engineered 28 features, mostly the difference between the home and visiting team:

   | Group | Examples |
   | --- | --- |
   | form | points scored/allowed, win % and point differential over the last 5 and 10 games |
   | Schedule | days of rest, back-to-back games |
   | Venue | home team's win % at home, visitor's win % away |
   | Team strength | previous season's SRS, offensive/defensive/net rating, pace |
   | Efficiency | previous season's shooting, turnover and rebound rates |
   | Momentum | last-5 win % minus last-10 win % |

   Every rolling feature is shifted by one game before it is averaged, so a game's features only use games played before it:

   ```python
   team_games["win_pct_last5"] = grp["Win"].transform(
       lambda x: x.shift().rolling(ROLLING_WINDOW_SHORT).mean()
   )
   ```

   <p class="caption">From src/preprocessor.py</p>

4. For the model, I opted for [XGBoost](https://en.wikipedia.org/wiki/XGBoost) as it consistently performs well on tabular data and is also pretty fast. To prevent data leakage, the games are split by season, never randomly, so the model is always tested on games that happen after the ones it trained on:

   <figure>
     <img src="/biu-biu/img/nba-split.svg" alt="Seasons used for training, validation and testing" />
     <figcaption>2020-21 only supplies previous-season stats for 2021-22 games</figcaption>
   </figure>

   The hyperparameters are tuned with [Bayesian optimisation](https://en.wikipedia.org/wiki/Bayesian_optimization) (80 trials), and each trial is scored by log loss over 5 time-ordered cross-validation folds (TimeSeriesSplit).
5. Probabilities are calibrated with Platt scaling on the last 20% of the training games. The decision threshold is then chosen on the 2024-25 validation season from precision-recall analysis, where we maximise recall while keeping precision at or above 65%.

6. The model is evaluated on the 2025-26 season, which was never used for tuning, calibration or threshold selection. The baseline always predicts a home win, using that season's home-win rate as its probability:

   | Metric | Baseline | Model |
   | --- | ---: | ---: |
   | Accuracy | 55.5% | 65.0% |
   | Log loss | 0.687 | 0.619 |
   | Brier score | 0.247 | 0.215 |
   | ROC-AUC | n/a | 0.712 |
   | Precision / recall | n/a | 65.6% / 77.5% |

   The model beats the baseline on every metric, by about 9.5 points of accuracy, and the 65% precision target chosen on the validation season still held on the test season.
7. Overall, I'm somewhat proud of this project as it taught me a lot more than those basic house price prediction or animal classification projects in every machine learning course at uni. I had to think about how to source the data, how to prevent data leakage, which model to select, the decision threshold, how to evaluate the performance, where improvements can be made, and how to reproduce the results. Working through this problem end-to-end got me hooked on machine learning, and the main thing I learnt from this is no matter how over-engineered your model is, if your data sucks, then your model sucks. So data collection is probably the most important thing in machine learning.
