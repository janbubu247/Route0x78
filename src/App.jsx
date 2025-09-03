import React, { useEffect } from "react";
import { Viewer, Cartesian3, Ion, Color } from "cesium";
import "cesium/Build/Cesium/Widgets/widgets.css";

function App() {
  useEffect(() => {
    // Create Cesium viewer
    const viewer = new Viewer("cesiumContainer", {
      terrain: undefined,
      animation: false,
      timeline: false,
    });

    // Async function to fetch road surface prediction
    const getPredictionAndAddPoint = async () => {
      const sensorData = {
        acc_x_dashboard: 0.365,
        acc_y_dashboard: 0.168,
        acc_z_dashboard: 9.794,
        gyro_x_dashboard: -0.134,
        gyro_y_dashboard: -0.019,
        gyro_z_dashboard: 0.138
      };

      const response = await fetch("http://localhost:8000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(sensorData)
      });
      const data = await response.json();
      const predictedSurface = data.road_surface;

      // Set color based on prediction
      let color = Color.WHITE;
      if (predictedSurface === "asphalt") color = Color.GRAY;
      if (predictedSurface === "cobblestone") color = Color.YELLOW;
      if (predictedSurface === "dirt") color = Color.BROWN;
      if (predictedSurface === "paved") color = Color.BLUE;
      if (predictedSurface === "unpaved") color = Color.ORANGE;

      // Add point to Cesium map
      viewer.entities.add({
        position: Cartesian3.fromDegrees(-51.098865, -27.717841),
        point: { pixelSize: 10, color: color },
        description: `Predicted road surface: ${predictedSurface}`
      });
    };

    getPredictionAndAddPoint(); // call the async function

    return () => {
      if (!viewer.isDestroyed()) viewer.destroy();
    };
  }, []);

  return <div id="cesiumContainer" style={{ width: "100%", height: "100vh" }} />;
}

export default App;
