from fastapi import FastAPI
from pydantic import BaseModel
import numpy as np
from tensorflow.keras.models import load_model
import pickle

# Load model and encoder
model = load_model("model/road_surface_lstm.h5")
with open("model/label_encoder.pkl", "rb") as f:
    encoder = pickle.load(f)

app = FastAPI()

# Define expected sensor input
class SensorInput(BaseModel):
    acc_x_dashboard: float
    acc_y_dashboard: float
    acc_z_dashboard: float
    gyro_x_dashboard: float
    gyro_y_dashboard: float
    gyro_z_dashboard: float

@app.post("/predict")
def predict(input: SensorInput):
    # Convert input to shape (1,1,6) for single timestep
    X = np.array([[
        [
            input.acc_x_dashboard,
            input.acc_y_dashboard,
            input.acc_z_dashboard,
            input.gyro_x_dashboard,
            input.gyro_y_dashboard,
            input.gyro_z_dashboard
        ]
    ]])
    y_pred = model.predict(X)
    label = encoder.inverse_transform([np.argmax(y_pred)])
    return {"road_surface": label[0]}
