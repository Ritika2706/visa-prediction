# AI Enabled Visa Status Prediction and Processing Time Estimator

A web-based predictive analytics tool that estimates visa processing times based on historical data, helping applicants understand how long their application may take.

## Project Overview

Visa applicants often face long waiting times and uncertainty about their application progress. This tool analyzes historical application records — including applicant country, visa type, processing office, and seasonal variations — to provide data-driven processing time estimates.

## Features

- **Processing Time Estimator** — Input your visa type, country, office, and submission month to get an estimated processing time range (e.g. 30–45 days)
- **Analytics Dashboard** — Visual charts showing processing time trends by visa type, region, and season
- **Model Performance Metrics** — MAE, RMSE, and R² scores showing prediction accuracy
- **Historical Data Table** — Searchable records of past applications with color-coded visa type badges

## Modules

| Module | Description |
|--------|-------------|
| Data Collection & Preprocessing | Cleaned historical visa dataset with target variable (processing days) |
| Exploratory Data Analysis | Visualizations of trends across visa types, regions, and seasons |
| Predictive Modeling | Regression models (Linear, Random Forest, Gradient Boosting) |
| Estimator Engine | User input form returning estimated time range with confidence |
| Web Application | Full-stack deployed web app with charts and data explorer |

## Tech Stack

- **Frontend:** React, TypeScript, Tailwind CSS
- **Backend:** Motoko (Internet Computer)
- **Charts:** Recharts
- **Platform:** Caffeine AI / Internet Computer Protocol (ICP)

## Timeline

- Weeks 1–2: Data Collection & Preprocessing
- Weeks 3–4: Exploratory Data Analysis & Feature Engineering
- Weeks 5–6: Predictive Modeling
- Weeks 7–8: Web App Development & Deployment

## Live Demo


[View the deployed app](https://visa-processing-time-estimator-oci.caffeine.xyz/)


## Author

Ritika2706 — [GitHub Profile](https://github.com/Ritika2706)
