---
title: Naive Bayes Classifier
year: 2026
order: 3
featured: true
summary: An end-to-end Naive Bayes classification pipeline.
links:
  - { label: github, href: https://github.com/biu6iu/naive-bayes-classifier }
---

1. Naive Bayes was the first probabilistic machine learning model I ever learnt, and for some reason it really stuck with me. The whole model is built on an assumption that is honestly kind of stupid, that every feature is independent of every other feature once you know the class. That is almost never true in real data, yet the model still works surprisingly well haha. I wanted to know why something so "wrong" could be so useful, so I decided to build it myself.
2. Naive Bayes is a [generative classifier](https://en.wikipedia.org/wiki/Generative_model). Given an instance with features x₁, …, xₙ, it picks the class C with the highest posterior probability, using Bayes' theorem:

   <p style="text-align: center">P(C | x₁, …, xₙ) ∝ P(C) · P(x₁, …, xₙ | C)</p>

   Estimating the joint likelihood P(x₁, …, xₙ | C) directly is hopeless, since the number of feature combinations grows exponentially with n. The "naive" assumption is that the features are conditionally independent given the class, so the joint likelihood factorises into a product of per-feature likelihoods:

   <p style="text-align: center">P(C | x₁, …, xₙ) ∝ P(C) · ∏ᵢ P(xᵢ | C)</p>

   Each term is now a one-dimensional distribution that is cheap to estimate from counts or simple statistics. Multiplying many small probabilities underflows quickly, so in practice we sum log-probabilities instead and predict the class that maximises

   <p style="text-align: center">log P(C) + Σᵢ log P(xᵢ | C)</p>

   The independence assumption makes the probability estimates badly calibrated (they tend to be overconfident), but classification only needs the *ranking* of the classes to be right, not the exact probabilities. That is a big part of why it still works so well.
3. I implemented the full pipeline in Python - preprocess, train, predict and evaluate - with the model itself written from scratch using only pandas and numpy. Real datasets usually have a mix of categorical and continuous features, so the classifier is a hybrid that uses a different likelihood for each type.

   For **categorical** features, P(xᵢ = v | C) is estimated from counts. If a value never shows up with a class in training, its probability would be 0 and wipe out the whole product, so I use [Laplace smoothing](https://en.wikipedia.org/wiki/Additive_smoothing) with a pseudocount α = 1, where k is the number of distinct values of the feature:

   <p style="text-align: center">P(xᵢ = v | C) = (count(v, C) + α) / (count(C) + α · k)</p>

   ```python
   for c in label_classes:
       cat_params[c] = {}
       for col in cat_features:
           cat_params[c][col] = {}
           for val in data[col].unique():
               # handle missing values with Laplace smoothing
               count = counts[col][c].get(val, 0)
               cat_params[c][col][val] = (count + alpha) / (class_counts[c] + alpha * k_values[col])
   ```

   For **continuous** features, counting doesn't make sense, so each feature is modelled as a Gaussian per class, with the mean and variance fitted on that class's training data. At prediction time the log-density is just:

   ```python
   def gaussian_log_prob(x, mean, var):
       return -0.5 * np.log(2 * np.pi * var) - ((x - mean) ** 2) / (2 * var)
   ```

   Prediction then sums everything up in log space for each class, falling back to the smoothed probability for categorical values that were never seen in training:

   ```python
   for c in priors:
       posterior = np.log(priors[c])

       for col in cont_features:
           mean = gaussian_params[c][col]['mean']
           var = gaussian_params[c][col]['var']
           posterior += gaussian_log_prob(instance[col], mean, var)

       for col in cat_features:
           val = instance[col]
           if val in cat_params[c][col]:
               prob = cat_params[c][col][val]
           else:
               prob = alpha / (class_counts[c] + alpha * k_values[col])
           posterior += np.log(prob)

       posterior_prob[c] = posterior
   ```

   The evaluate step reports accuracy, precision, recall and F1, saves a confusion matrix, and flags how many instances had unseen values and which predictions the model was least confident about.
4. This was my first time ever implementing a model from scratch instead of just calling fit() and predict() from a library, and it kind of changed how I look at ML. Writing out every probability myself made the model feel way less like a black box, and it sparked an interest in understanding these models properly by actually engineering them from the ground up. Going forward, I hope to not just re-implement these models, but to also extend to them!