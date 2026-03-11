# AI Enabled Visa Status Prediction and Processing Time Estimator

## Current State
New project — no existing code.

## Requested Changes (Diff)

### Add
- Visa processing time estimator web app with synthetic historical data built into the backend
- Input form for users to enter: visa type, applicant country, processing office, and application submission date
- Prediction engine that returns an estimated processing time range (min–max days) with a confidence level
- Dashboard/EDA section showing charts for: processing time distributions by visa type, seasonal trends by month, and processing times by region/country
- Historical data table showing sample past application records
- Model metrics display (MAE, RMSE, R² score) for transparency
- Feature importance visualization showing which factors most affect processing time

### Modify
N/A

### Remove
N/A

## Implementation Plan

### Backend (Motoko)
1. Define data types: `VisaApplication` (id, visaType, country, office, submissionMonth, processingDays), `PredictionResult` (minDays, maxDays, estimatedDays, confidencePercent, factors)
2. Seed synthetic historical dataset (~50+ records) covering multiple visa types, countries, offices, and months
3. Implement `predictProcessingTime(visaType, country, office, submissionMonth)` — rule-based statistical engine using averages and variance from historical data
4. Implement `getHistoricalData()` — returns all seeded records
5. Implement `getEDAStats()` — returns aggregated stats: avg by visa type, avg by month (seasonal), avg by country/region, model metrics
6. Implement `getFeatureImportance()` — returns weighted importance scores for each factor

### Frontend (React + TypeScript)
1. Navigation with tabs: Estimator, Analytics Dashboard, Historical Data
2. Estimator tab: form with dropdowns (visa type, country, office, month), submit button, result card showing range + confidence bar
3. Analytics tab: three charts using a charting library (bar chart for visa types, line chart for seasonal trends, horizontal bar for top countries), model metrics cards (MAE, RMSE, R²), feature importance bar chart
4. Historical Data tab: paginated table of sample application records with filtering
5. Responsive layout, clean professional design suitable for a government/immigration tool
