---
title: "Predicting flight fares with a decision tree"
description: "For a master’s project I compared three models on a large flight-fare dataset. A decision tree with fewer features came out on top, and linear regression wasn’t close."
pubDate: 2026-12-29
tags: ["Machine Learning", "Python", "Scikit-learn"]
category: Project
draft: true
---

For Project B in my master’s at Hochschule Emden/Leer, I worked on a familiar question: can you predict what a flight ticket will cost?

## The data

The dataset had about 11.7 million data cells, and 2.7% of them were missing. So the first job was cleaning, before any model could be trained.

## Three models, one question

I compared three approaches:

- **Linear regression:** a simple baseline that assumes each feature moves the price in a straight line.
- **ARIMA:** a time-series model that predicts from past values.
- **Decision tree regressor:** splits the data into smaller groups with a series of yes/no questions.

## The result

The best model was a decision tree with a reduced set of features.

| Model | R² | Mean absolute error |
| --- | --- | --- |
| Linear regression | 0.34 | – |
| Decision tree, reduced features | **0.83** | **Rs. 1,686** |

R² says how much of the variation in price a model explains. The tree explained about 83% of it, and linear regression about 34%. On average, the tree’s predictions were off by Rs. 1,686.

## What the numbers say

A gap that large suggests that fares don’t follow straight lines. A tree can treat combinations of features differently, while plain linear regression gives each feature one fixed effect.

The best tree also used a *reduced* feature set. More columns don’t automatically make a better model.

---

Have you worked on price prediction? I’d like to hear what worked for you. You can reach me on [LinkedIn](https://www.linkedin.com/in/akshay-c-kashyap/).
