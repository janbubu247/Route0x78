import React, { useEffect, useRef } from "react";
import { Viewer, Cartesian3, Ion, createOsmBuildingsAsync, Math as CesiumMath } from "cesium";
import "cesium/Build/Cesium/Widgets/widgets.css";

function Cesium() {
  const cesiumContainer = useRef(null);

  useEffect(() => {
    // 🔑 Set your Cesium Ion token
    Ion.defaultAccessToken =
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiJiOTQwNzJjYy1lZGI0LTQ2MTYtODY1Ni1jZGMyYjU0ZTQwOGMiLCJpZCI6MzM0NjQwLCJpYXQiOjE3NTU5MzM1OTl9.0q1MCnUW4xlYdP8vs2bRkxKHXEqZVUvowT26P0aICCk";

    // Initialize Cesium Viewer
    const viewer = new Viewer(cesiumContainer.current, {
      terrain: undefined, // you can replace with Cesium.Terrain.fromWorldTerrain() if needed
    });

    // Add a point for Pusan National University
    const pnu = viewer.entities.add({
      name: "Pusan National University",
      description: "PNU Main Campus",
      // Coordinates: (Longitude, Latitude, Height)
      position: Cartesian3.fromDegrees(129.0820, 35.2330, 50),
      point: { pixelSize: 12},
    });

    // Fly camera to PNU
    viewer.flyTo(pnu, {
      duration: 3,
      // offset: new Cesium.HeadingPitchRange(
      //   CesiumMath.toRadians(0.0),
      //   CesiumMath.toRadians(-20.0),
      //   500
      // ),
    });

    // Optionally add OSM 3D Buildings
    createOsmBuildingsAsync().then((buildingTileset) => {
      viewer.scene.primitives.add(buildingTileset);
    });

    return () => {
      if (!viewer.isDestroyed()) viewer.destroy();
    };
  }, []);

  return (
    <div className="App" style={{ width: "100%", height: "100vh" }}>
      <div ref={cesiumContainer} style={{ width: "100%", height: "100%" }} />
    </div>
  );
}

export default Cesium;