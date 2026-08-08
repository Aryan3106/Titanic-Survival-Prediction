# Titanic Survival Prediction

An end-to-end Machine Learning web application that predicts whether a Titanic passenger is likely to survive based on passenger information.

The project combines **Machine Learning, FastAPI, React, and Vercel deployment** into a complete production-style application.

##  Live Demo

**Frontend:**  
https://titanic-survival-prediction-six.vercel.app/

**Backend API:**  
https://titanic-survival-prediction-l6kr.vercel.app/

---

## Project Overview

The goal of this project is to build a Machine Learning model that predicts passenger survival using the famous **Titanic dataset**.

The project follows a complete ML workflow:

```text
Data
 ↓
Data Cleaning
 ↓
Exploratory Data Analysis
 ↓
Feature Engineering
 ↓
Model Training
 ↓
Model Evaluation
 ↓
Model Serialization
 ↓
FastAPI Backend
 ↓
React Frontend
 ↓
Vercel Deployment
```

##  Machine Learning Model

The primary model used in this project is:

Logistic Regression

The model predicts:

0 → Did not survive
1 → Survived

The application also returns the predicted survival probability.

Model Performance
Model	Accuracy
Logistic Regression	81.01%
Decision Tree	79.89%

Logistic Regression was selected as the final model because it achieved better validation accuracy and provides interpretable coefficients.

##  Dataset

The project uses the classic Titanic dataset containing information about passengers aboard the RMS Titanic.

Features Used
Feature	Description
Pclass	Passenger class
Sex	Passenger gender
Age	Passenger age
SibSp	Number of siblings/spouses aboard
Parch	Number of parents/children aboard
Fare	Passenger fare
Embarked_C	Embarked from Cherbourg
Embarked_Q	Embarked from Queenstown
Embarked_S	Embarked from Southampton
Data Preprocessing

The dataset contained missing values in:

Age
Cabin
Embarked

The following preprocessing steps were performed:

Missing Age values were handled using median age grouped by sex.
Missing Embarked values were filled using the most frequent value.
Cabin was removed because a large proportion of its values were missing.
Categorical variables were encoded into numerical features.
Unnecessary columns were removed before training.


##  Machine Learning Workflow
1. Data Analysis

Initial analysis was performed using:

Pandas
NumPy
Matplotlib / Seaborn

Missing values and feature distributions were examined before training.

2. Feature Engineering

Categorical variables such as Sex and Embarked were converted into numerical representations suitable for Machine Learning.

3. Model Training

The dataset was divided into training and testing sets.

A Logistic Regression classifier was trained on the processed features.

4. Model Evaluation

The model was evaluated using:

Accuracy
Precision
Recall
F1-score
Confusion Matrix

##  Application Architecture
```text 
                    User
                     │
                     ▼
            ┌─────────────────┐
            │ React Frontend  │
            │     Vercel      │
            └────────┬────────┘
                     │
                     │ POST /predict
                     ▼
            ┌─────────────────┐
            │ FastAPI Backend │
            │     Vercel      │
            └────────┬────────┘
                     │
                     ▼
            ┌─────────────────┐
            │ Logistic        │
            │ Regression      │
            │ Model           │
            └────────┬────────┘
                     │
                     ▼
             Prediction +
           Survival Probability
```
## Tech Stack 
Machine Learning: 
 Python
 Pandas
 NumPy
 Scikit-learn
 Joblib
 Jupyter Notebook
 
Backend: 
 FastAPI
 Pydantic
 Uvicorn
 Python

Frontend: 
 React
 Vite
 JavaScript
 CSS
 
Deployment: 
 Vercel
 GitHub

 ## Project Structure
 ```text
Titanic-Survival-Prediction/
│
├── backend/
│   ├── main.py
│   └── requirements.txt
│
├── data/
│   └── train.csv
│
├── model/
│   └── titanic_model.pkl
│
├── notebooks/
│   └── Untitled.ipynb
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
├── .gitignore
├── vercel.json
└── README.md
```




