import { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    Pclass: 1,
    Sex: 0,
    Age: 25,
    SibSp: 0,
    Parch: 0,
    Fare: 80,
    Embarked: "C",
  });

  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = {
      Pclass: Number(formData.Pclass),
      Sex: Number(formData.Sex),
      Age: Number(formData.Age),
      SibSp: Number(formData.SibSp),
      Parch: Number(formData.Parch),
      Fare: Number(formData.Fare),

      Embarked_C: formData.Embarked === "C" ? 1 : 0,
      Embarked_Q: formData.Embarked === "Q" ? 1 : 0,
      Embarked_S: formData.Embarked === "S" ? 1 : 0,
    };

  const response = await fetch(
  `${import.meta.env.VITE_API_URL}/predict`,
  {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  }
);

const result = await response.json();

setResult(result);
  };

  return (
    <div className="page">
      <div className="container">

        {/* Header */}
        <div className="header">
          

          <h1>Titanic Survival Predictor</h1>

          <p>
            Enter passenger details and let the ML model predict
            the probability of survival.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className="card">

            <div className="form-grid">

              {/* Passenger Class */}
              <div className="field">
                <label>Passenger Class</label>

                <select
                  name="Pclass"
                  value={formData.Pclass}
                  onChange={handleChange}
                >
                  <option value="1">1st Class</option>
                  <option value="2">2nd Class</option>
                  <option value="3">3rd Class</option>
                </select>
              </div>

              {/* Sex */}
              <div className="field">
                <label>Sex</label>

                <select
                  name="Sex"
                  value={formData.Sex}
                  onChange={handleChange}
                >
                  <option value="0">Female</option>
                  <option value="1">Male</option>
                </select>
              </div>

              {/* Age */}
              <div className="field">
                <label>Age</label>

                <input
                  type="number"
                  name="Age"
                  value={formData.Age}
                  onChange={handleChange}
                  min="0"
                  max="100"
                />
              </div>

              {/* Siblings / Spouses */}
              <div className="field">
                <label>Siblings / Spouses</label>

                <input
                  type="number"
                  name="SibSp"
                  value={formData.SibSp}
                  onChange={handleChange}
                  min="0"
                />
              </div>

              {/* Parents / Children */}
              <div className="field">
                <label>Parents / Children</label>

                <input
                  type="number"
                  name="Parch"
                  value={formData.Parch}
                  onChange={handleChange}
                  min="0"
                />
              </div>

              {/* Fare */}
              <div className="field">
                <label>Fare</label>

                <input
                  type="number"
                  name="Fare"
                  value={formData.Fare}
                  onChange={handleChange}
                  min="0"
                  step="0.01"
                />
              </div>

              {/* Embarked */}
              <div className="field full">
                <label>Port of Embarkation</label>

                <select
                  name="Embarked"
                  value={formData.Embarked}
                  onChange={handleChange}
                >
                  <option value="C">Cherbourg</option>
                  <option value="Q">Queenstown</option>
                  <option value="S">Southampton</option>
                </select>
              </div>

            </div>

            {/* Predict Button */}
            <button type="submit" className="predict-btn">
              Predict Survival
            </button>

            {result && (
  <div className="result">
    <h2>
      {result.survived === 1
        ? "Likely to Survive"
        : " Likely Not to Survive"}
    </h2>

    <p>Survival Probability</p>

    <div className="probability">
      {(result.survival_probability * 100).toFixed(1)}%
    </div>
  </div>
)}

          </div>
        </form>

        

      </div>
    </div>
  );
}

export default App;