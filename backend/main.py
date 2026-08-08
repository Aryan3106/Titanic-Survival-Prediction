from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import joblib
import os

app = FastAPI()

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "https://titanic-survival-prediction-six.vercel.app",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load ML model
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODEL_PATH = os.path.join(BASE_DIR, "model", "titanic_model.pkl")

model = joblib.load(MODEL_PATH)


# Input schema
class Passenger(BaseModel):
    Pclass: int
    Sex: int
    Age: float
    SibSp: int
    Parch: int
    Fare: float
    Embarked_C: int
    Embarked_Q: int
    Embarked_S: int


@app.get("/")
def home():
    return {
        "message": "Titanic Survival Prediction API is running!"
    }


@app.post("/predict")
def predict(passenger: Passenger):

    data = [[
        passenger.Pclass,
        passenger.Sex,
        passenger.Age,
        passenger.SibSp,
        passenger.Parch,
        passenger.Fare,
        passenger.Embarked_C,
        passenger.Embarked_Q,
        passenger.Embarked_S
    ]]

    prediction = model.predict(data)[0]
    probabilities = model.predict_proba(data)[0]

    return {
        "survived": int(prediction),
        "survival_probability": float(probabilities[1])
    }