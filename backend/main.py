from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import joblib

app = FastAPI()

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

model = joblib.load("../model/titanic_model.pkl")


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
    return {"message": "Titanic Survival Prediction API is running!"}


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