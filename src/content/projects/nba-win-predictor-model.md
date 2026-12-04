---
title: NBA Win Predictor
year: 2025
order: 3
featured: true
summary: An XGBoost classifier for predicting the outcomes of NBA regular season games.
links:
  - { label: github, href: https://github.com/biu6iu/nba-predictor }
---

1. This is my first ML project outside of coursework, and as a big NBA fan, I thought it would be good to utilise the expansive set of public data to train a model to predict outcomes of matches. 
2. The pipeline is very textbook: process data, engineer better features, fit the model on a training split, tune the hyperparameters, run on test split and evaluate. However, a lot more thought went into each section as I quickly realised that the methods taught in courses are too elementary to produce noteworthy and reliable results. 
3. Firstly, getting good data is not easy. Originally, I tried to scrape it but for legal reasons, I opted to just manually download the data from basketball reference (I'm working on automating this process). This limits the data I am able to access to team data and no individual player stats, whereas production-grade models have more advanced data such as injury reports, line-ups combinations, etc. Given this, my model heavily relies on previous team-level performances, but there is no consideration to trades, line up changes, coaching staff changes, etc. Regardless, I tried to make the most of what I have, so I engineered rolling and differential features including scoring averages, win percentages, and point differentials. 
4. For the model, I opted for XGBoost as it consistently performs well on tabular data and also pretty fast. The data is firstly split using timeSeriesSplit to prevent data leakage, and trained with 5-fold cross validation. Furthermore, we use Bayesian optimisation to tune the hyperparameters.  
5. Finally, we calibrate the outputted probabilities with Platt scaling, and select a decision threshold with precision-recall analysis. 
6. Probabilities are calibrated with Platt scaling, and the decision threshold is chosen from precision-recall analysis, where we maximise recall while keeping precision above a baseline target (Selected 0.65). 
7. The model is evaluated against a baseline on accuracy, log loss, Brier score, ROC-AUC and calibration curves. It achieved a 65% accuracy, 0.619 log loss, and 0.215 Brier score, all outperforming the majority-class baseline. 
8. Overall, I'm somewhat proud of this project as it taught me a lot more than those basic house price prediction or animal classification projects in every machine learning course at uni. I had to think about how to attach source the data, how to prevent data leakage, which model to select, the decision threshold, how to evaluate the performance, where can improvements be made, and how to reproduce the results. Working through this problem end-to-end got me hooked into machine learning, and the main thing I learnt from this is no matter how over-engineered your model is, if your data sucks, then your model sucks. So data collection is probably the most important thing in machine learning. 
