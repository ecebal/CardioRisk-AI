
from pathlib import Path

import joblib
import pandas as pd

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field


# --------------------------------------------------
# 1. Model dosyalarının konumları
# --------------------------------------------------

BASE_DIR = Path(__file__).resolve().parent
MODEL_DIR = BASE_DIR / "models"

logistic_model = joblib.load(MODEL_DIR / "logistic_model.pkl")
random_forest_model = joblib.load(MODEL_DIR / "random_forest_model.pkl")


# --------------------------------------------------
# 2. FastAPI uygulaması
# --------------------------------------------------

app = FastAPI(
    title="CardioRisk AI API",
    description="Eğitim amaçlı kardiyovasküler risk tahmin API'si",
    version="1.0.0"
)


# --------------------------------------------------
# 3. React uygulamasına bağlantı izni
# --------------------------------------------------

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173",
    "https://cardio-risk-ai-rust.vercel.app"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# --------------------------------------------------
# 4. React'ten gelecek verilerin şeması
# --------------------------------------------------

class PatientData(BaseModel):
    male: int = Field(ge=0, le=1)
    age: int = Field(ge=1, le=120)
    education: int = Field(ge=1, le=4)
    currentSmoker: int = Field(ge=0, le=1)
    cigsPerDay: float = Field(ge=0)
    BPMeds: int = Field(ge=0, le=1)
    prevalentStroke: int = Field(ge=0, le=1)
    prevalentHyp: int = Field(ge=0, le=1)
    diabetes: int = Field(ge=0, le=1)
    totChol: float = Field(gt=0)
    sysBP: float = Field(gt=0)
    diaBP: float = Field(gt=0)
    BMI: float = Field(gt=0)
    heartRate: float = Field(gt=0)
    glucose: float = Field(gt=0)


# --------------------------------------------------
# 5. Ana sayfa
# --------------------------------------------------

@app.get("/")
def home():
    return {
        "message": "CardioRisk AI API başarıyla çalışıyor!",
        "models": ["Logistic Regression", "Random Forest"]
    }


# --------------------------------------------------
# 6. Tahmin endpoint'i
# --------------------------------------------------

@app.post("/predict")
def predict(data: PatientData):

    # Gelen verileri DataFrame'e dönüştür
    input_data = pd.DataFrame([data.model_dump()])

    # Logistic Regression tahmini
    logistic_prediction = int(
        logistic_model.predict(input_data)[0]
    )

    logistic_probabilities = logistic_model.predict_proba(input_data)[0]
    logistic_classes = list(logistic_model.classes_)
    logistic_positive_index = logistic_classes.index(1)

    logistic_probability = float(
        logistic_probabilities[logistic_positive_index]
    )

    # Random Forest tahmini
    rf_prediction = int(
        random_forest_model.predict(input_data)[0]
    )

    rf_probabilities = random_forest_model.predict_proba(input_data)[0]
    rf_classes = list(random_forest_model.classes_)
    rf_positive_index = rf_classes.index(1)

    rf_probability = float(
        rf_probabilities[rf_positive_index]
    )

    # Sonuçları React'e gönder
    return {
        "logistic_regression": {
            "prediction": logistic_prediction,
            "probability": round(logistic_probability, 4)
        },
        "random_forest": {
            "prediction": rf_prediction,
            "probability": round(rf_probability, 4)
        },
        "disclaimer": (
            "Bu sonuçlar eğitim amaçlı model çıktılarıdır. "
            "Tıbbi tanı veya kişisel sağlık değerlendirmesi değildir."
        )
    }
