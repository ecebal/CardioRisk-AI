# CardioRisk AI – Cardiovascular Risk Analysis and Prediction Platform

CardioRisk AI is an educational machine learning web application designed to analyze cardiovascular health-related data and demonstrate binary classification using two machine learning models: Logistic Regression and Random Forest.

The project combines a React-based frontend with a Python FastAPI backend to provide an interactive data entry interface and display model prediction results.

> **Disclaimer:** This project is developed for educational and demonstration purposes only. It is not a clinically validated medical tool and must not be used for diagnosis or personal medical risk assessment.

## Project Overview

CardioRisk AI aims to demonstrate how machine learning techniques can be applied to cardiovascular health-related datasets through an interactive web application.

Users can enter 15 input features, submit the data to the backend, and view predictions generated independently by two classification models.

## Features

- Interactive data entry form with 15 features.
- Logistic Regression prediction.
- Random Forest prediction.
- Probability outputs for the positive class.
- Model performance comparison dashboard.
- Dataset statistics and class distribution visualizations.
- Confusion matrix visualization.
- Input validation and error handling.
- LocalStorage-based user notes.

## Technologies Used

### Frontend
- React
- JavaScript
- CSS
- Vite
- Recharts

### Backend
- Python
- FastAPI
- Uvicorn
- Pandas
- NumPy
- Scikit-learn

### Machine Learning
- Logistic Regression
- Random Forest Classifier
- Classification metrics
- Data preprocessing and feature scaling

## Dataset

The project uses an educational subset of the Framingham Heart Study dataset.

- Number of observations: 4,240
- Number of input features: 15
- Target variable: `TenYearCHD`
- Problem type: Binary classification

The target variable represents whether a coronary heart disease (CHD) event was observed during the 10-year follow-up.

- `0`: No observed CHD event
- `1`: CHD event observed

The dataset contains missing values, which are handled during preprocessing.

## Model Performance

The following results were obtained during model evaluation:

| Metric | Logistic Regression | Random Forest |
|---|---:|---:|
| Accuracy | 67.1% | 69.7% |
| Precision | 25.5% | 25.6% |
| Recall | 60.5% | 51.9% |
| F1-score | 0.359 | 0.343 |
| ROC-AUC | 0.701 | 0.674 |

These metrics are based on the project's test dataset. They are educational model evaluation results, not clinical performance indicators.

## Project Structure

```text
CardioRisk-AI/
│
├── backend/
│   ├── main.py
│   ├── requirements.txt
│   └── model files
│
├── src/
│   ├── components/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── public/
├── screenshots/
├── package.json
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd CardioRisk-AI
```

### 2. Install frontend dependencies

```bash
npm install
```

### 3. Start the frontend

```bash
npm run dev
```

The frontend will be available at:

```text
http://localhost:5173
```

### 4. Set up the backend

Open a new terminal:

```bash
cd backend
```

Create and activate a virtual environment on Windows:

```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
```

Install backend dependencies:

```bash
pip install -r requirements.txt
```

### 5. Start the FastAPI server

```bash
uvicorn main:app --reload
```

The backend API will be available at:

```text
http://127.0.0.1:8000
```

Interactive API documentation:

```text
http://127.0.0.1:8000/docs
```

**Note:** The backend requires the trained model files. Ensure they are available in the expected paths and that the scikit-learn version is compatible with the version used when the models were trained.

## AI-Assisted Development

AI tools were used throughout the development process to support:

- Project planning and architecture design.
- React component development.
- CSS styling and interface improvements.
- Python backend and API integration.
- Debugging and error handling.
- Code explanations and documentation preparation.

All generated code and suggestions were reviewed and tested during development.

## Future Improvements

- Deploy the frontend and backend to cloud hosting platforms.
- Improve form validation and user experience.
- Enhance dashboard visualizations.
- Improve API error handling.
- Optimize model performance and evaluation.

## Project Purpose

CardioRisk AI was developed as a portfolio project to combine bioengineering, data analysis, machine learning, and modern web development technologies in a single application.