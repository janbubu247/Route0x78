import csv
import json
from datetime import datetime

def csv_to_tdml(csv_file, json_file):
    dataset = {
        "tdml:TrainingDataset": {
            "id": "vehicle-sensor-dataset-v1",
            "title": "Vehicle Suspension Sensor Data",
            "description": "Dataset containing accelerometer, gyroscope, magnetometer, temperature, and GPS data.",
            "creator": {
                "name": "Research Lab X",
                "contact": "labx@example.com"
            },
            "license": "CC-BY-4.0",
            "provenance": {
                "dateCollected": str(datetime.utcnow().isoformat()) + "Z",
                "sensorPlatform": "Car with dashboard and suspension-mounted IMU sensors"
            },
            "dataItems": [],
            "classDefinitions": [
                {
                    "classId": "1",
                    "className": "normal_driving",
                    "description": "Vehicle driving under normal road conditions"
                },
                {
                    "classId": "2",
                    "className": "rough_road",
                    "description": "Vehicle experiencing potholes, bumps, or rough suspension activity"
                }
            ]
        }
    }

    with open(csv_file, newline='') as f:
        reader = csv.DictReader(f)
        for i, row in enumerate(reader):
            data_item = {
                "id": f"record_{i+1}",
                "timestamp": float(row["timestamp"]),
                "timestamp_gps": float(row["timestamp_gps"]),
                "location": {
                    "latitude": float(row["latitude"]),
                    "longitude": float(row["longitude"]),
                    "speed_mps": float(row["speed"])
                },
                "features": {
                    "accelerometer": {
                        "dashboard": [
                            float(row["acc_x_dashboard"]),
                            float(row["acc_y_dashboard"]),
                            float(row["acc_z_dashboard"])
                        ],
                        "above_suspension": [
                            float(row["acc_x_above_suspension"]),
                            float(row["acc_y_above_suspension"]),
                            float(row["acc_z_above_suspension"])
                        ],
                        "below_suspension": [
                            float(row["acc_x_below_suspension"]),
                            float(row["acc_y_below_suspension"]),
                            float(row["acc_z_below_suspension"])
                        ]
                    },
                    "gyroscope": {
                        "dashboard": [
                            float(row["gyro_x_dashboard"]),
                            float(row["gyro_y_dashboard"]),
                            float(row["gyro_z_dashboard"])
                        ],
                        "above_suspension": [
                            float(row["gyro_x_above_suspension"]),
                            float(row["gyro_y_above_suspension"]),
                            float(row["gyro_z_above_suspension"])
                        ],
                        "below_suspension": [
                            float(row["gyro_x_below_suspension"]),
                            float(row["gyro_y_below_suspension"]),
                            float(row["gyro_z_below_suspension"])
                        ]
                    },
                    "magnetometer": {
                        "dashboard": [
                            float(row["mag_x_dashboard"]),
                            float(row["mag_y_dashboard"]),
                            float(row["mag_z_dashboard"])
                        ],
                        "above_suspension": [
                            float(row["mag_x_above_suspension"]),
                            float(row["mag_y_above_suspension"]),
                            float(row["mag_z_above_suspension"])
                        ]
                    },
                    "temperature": {
                        "dashboard": float(row["temp_dashboard"]),
                        "above_suspension": float(row["temp_above_suspension"]),
                        "below_suspension": float(row["temp_below_suspension"])
                    }
                },
                "label": "normal_driving"  # <-- placeholder, replace with real classification if available
            }

            dataset["tdml:TrainingDataset"]["dataItems"].append(data_item)

    # Save JSON
    with open(json_file, "w") as f:
        json.dump(dataset, f, indent=2)

# Example usage
csv_to_tdml("./PVS/dataset_gps_mpu_left.csv", "./dataset_gps_mpu_left_tdml.json")
