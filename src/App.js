import React, { useEffect, useRef, useState } from "react";
import { Viewer, Cartesian3, Ion, createOsmBuildingsAsync, GeoJsonDataSource, Color, HeightReference} from "cesium";
import "cesium/Build/Cesium/Widgets/widgets.css";

function App() {
  const cesiumContainer = useRef(null);
  const viewerRef = useRef(null);
  const [lat, setLat] = useState("");
  const [lon, setLon] = useState("");
  const [alt, setAlt] = useState("");

  useEffect(() => {
    Ion.defaultAccessToken =
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiJiOTQwNzJjYy1lZGI0LTQ2MTYtODY1Ni1jZGMyYjU0ZTQwOGMiLCJpZCI6MzM0NjQwLCJpYXQiOjE3NTU5MzM1OTl9.0q1MCnUW4xlYdP8vs2bRkxKHXEqZVUvowT26P0aICCk";
    const viewer = new Viewer(cesiumContainer.current, {
      terrain: undefined,
      animation: false,
      timeline: false,
    });

    viewerRef.current = viewer;
    // Example: Add a sample point
    const pnu = viewer.entities.add({
      name: "Brazil",
      description: "Somewhere",
      position: Cartesian3.fromDegrees(-51.1, -27.7, 0),
      point: { pixelSize: 20, color: Color.RED },
    });

    viewer.flyTo(pnu, { duration: 3 });

    // Add OSM buildings
    createOsmBuildingsAsync().then((buildingTileset) => {
      viewer.scene.primitives.add(buildingTileset);
    });

    

    // ✅ Load your road classification GeoJSON here
    GeoJsonDataSource.load("prediction/predicted_road_surface.geojson").then((dataSource) => {
      viewer.dataSources.add(dataSource);

      const entities = dataSource.entities.values;
      for (let i = 0; i < entities.length; i++) {
        const entity = entities[i];
        const surface = entity.properties.road_surface?.getValue();
        
        let color = Color.WHITE;
        if (surface === "asphalt") color = Color.GRAY;
        else if (surface === "paved") color = Color.BLUE;
        else if (surface === "unpaved") color = Color.BROWN;
        else if (surface === "cobblestone") color = Color.RED;
        else if (surface === "dirt") color = Color.ORANGE;

        // Apply to point instead of polyline
        entity.point = { pixelSize: 10, color: color , heightReference: HeightReference.CLAMP_TO_GROUND,};
        entity.description = `<b>Road Surface:</b> ${surface}`;
      }

      // Optional: fly to first point
      if (entities.length > 0) {
        viewer.flyTo(entities[0], { duration: 3 });
      }
    });

    return () => {
      if (!viewer.isDestroyed()) viewer.destroy();
    };
  }, []);

  const flyToLocation = () => {
    if(!viewerRef.current) return;
    if(!lat & !lon) return alert("Enter latitude and longitude");

    const position = Cartesian3.fromDegrees(
      parseFloat(lon),
      parseFloat(lat),
      parseFloat(alt) || 1000
    );
    viewerRef.current.camera.flyTo({
      destination: position,
      duration: 3,
    });
  };

  return (
    <div className="flex flex-col h-screen w-screen">
      {/* Header */}
      <header className="bg-blue-600 text-white p-4 text-2xl font-bold">
        Road Surface Classification & Route Safety
      </header>

      {/* Main Content */}
      <div className="flex flex-1">
        {/* Map */}
        <div ref={cesiumContainer} className="flex-1 m-4 border rounded shadow" />

        {/* Sidebar */}
        <aside className="w-80 bg-gray-100 p-4 flex flex-col gap-4 shadow-inner">
          <div className="font-semibold text-lg">Controls</div>
          <div>
            <label className="block text-sm">Latitude</label>
            <input
              type="text"
              value={lat}
              onChange={(e) => setLat(e.target.value)}
              className="w-full p-2 border rounded"
            />
          </div>
          <div>
            <label className="block text-sm">Longitude</label>
            <input
              type="text"
              value={lon}
              onChange={(e) => setLon(e.target.value)}
              className="w-full p-2 border rounded"
            />
          </div>
          <div>
            <label className="block text-sm">Altitude</label>
            <input
              type="text"
              value={alt}
              onChange={(e) => setAlt(e.target.value)}
              className="w-full p-2 border rounded"
            />
          </div>
          <button className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700" onClick={flyToLocation}>
            Go to Location
          </button>

          <div className="mt-4">
            <h2 className="font-semibold text-lg">Layers</h2>
            <button className="w-full py-2 bg-green-500 text-white rounded hover:bg-green-600">
              Road Surface Classification
            </button>
            <button className="w-full py-2 bg-red-500 text-white rounded hover:bg-red-600 mt-2">
              Show Risk Index
            </button>
          </div>
        </aside>
      </div>

      {/* Footer */}
      <footer className="bg-gray-200 p-2 text-center text-sm">
        Route 0x78 | Status: Ready
      </footer>
    </div>
  );
}

export default App;
