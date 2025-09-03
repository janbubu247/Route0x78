import pandas as pd
import numpy as np
from tensorflow.keras.models import load_model
import pickle
from sklearn.preprocessing import MinMaxScaler
import json
import os

# Paths
dataset_path = "PVS/dataset_gps_mpu_left.csv"
model_path = "model/road_surface_lstm.h5"
encoder_path = "model/label_encoder.pkl"
output_path = "predictions/predicted_road_surface.geojson"

os.makedirs("predictions", exist_ok=True)

# 1️⃣ Load dataset
df = pd.read_csv(dataset_path)

# 2️⃣ Prepare features
features = ["acc_x_dashboard","acc_y_dashboard","acc_z_dashboard",
            "gyro_x_dashboard","gyro_y_dashboard","gyro_z_dashboard"]
X = df[features].values

# 3️⃣ Normalize features
scaler = MinMaxScaler()
X_scaled = scaler.fit_transform(X)

# 4️⃣ Sliding window
window_size = 10
X_seq = []
for i in range(len(X_scaled)-window_size):
    X_seq.append(X_scaled[i:i+window_size])
X_seq = np.array(X_seq)

# 5️⃣ Load model and encoder
model = load_model(model_path)
with open(encoder_path, "rb") as f:
    encoder = pickle.load(f)

# 6️⃣ Predict
y_pred = model.predict(X_seq)
labels_pred = encoder.inverse_transform(np.argmax(y_pred, axis=1))

# 7️⃣ Combine with GPS

stride = 50  # take 1 out of every 50 points
features_geojson = []
for i, label in enumerate(labels_pred[::stride]):  # downsample
    idx = i * stride + (window_size - 1)
    lat = df.loc[idx, "latitude"]
    lon = df.loc[idx, "longitude"]
    features_geojson.append({
        "type": "Feature",
        "geometry": {"type": "Point", "coordinates": [lon, lat]},
        "properties": {"road_surface": label}
    })


geojson = {"type": "FeatureCollection", "features": features_geojson}

# 8️⃣ Save GeoJSON
with open(output_path, "w") as f:
    json.dump(geojson, f, indent=2)

print(f"✅ Done! GeoJSON saved at {output_path}")
