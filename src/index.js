import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import "cesium/Build/Cesium/Widgets/widgets.css";

import { Ion } from "cesium";

window.CESIUM_BASE_URL = "/cesium";



// Set Cesium Ion token (required if you want basemap/tiles)
Ion.defaultAccessToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiJiOTQwNzJjYy1lZGI0LTQ2MTYtODY1Ni1jZGMyYjU0ZTQwOGMiLCJpZCI6MzM0NjQwLCJpYXQiOjE3NTU5MzM1OTl9.0q1MCnUW4xlYdP8vs2bRkxKHXEqZVUvowT26P0aICCk"; 

// Point Cesium to public/cesium folder
window.CESIUM_BASE_URL = "/cesium";

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
