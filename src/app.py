from flask import Flask, request, jsonify
import numpy as np
import tensorflow as tf
import pandas as pd
import pickle

# Load model
model = tf.keras.models.load_model("road_surface_lstm.h5")

# Load label encoder
with open("label_encoder.pkl", "rb") as f:
    encoder = pickle.load(f)

# Initialize Flask
app = Flask(__name__)

@app.route("/predict", methods=["POST"])
def predict():
    data = request.json  # expecting {"features": [[...], [...], ...]}
    X_input = np.array(data["features"])  # shape: [windows, features]
    X_input = np.expand_dims(X_input, axis=0)  # make batch of 1
    pred = model.predict(X_input)
    label = encoder.inverse_transform([np.argmax(pred)])
    return jsonify({"road_surface": label[0]})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
