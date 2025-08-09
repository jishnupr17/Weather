import React, { useEffect, useState } from "react";
import City from "./City";
import "./weather.css"

const App = () => {
  const [data, setData] = useState(null);
  const [inputData, setInputData] = useState("");

  const WeatherApi = (location) => {
    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=8ac5c4d57ba6a4b3dfcf622700447b1e&units=metric`
    )
      .then((res) => {
        if (!res.ok) {
          throw new Error("City not found");
        }
        return res.json();
      })
      .then((result) => {
        console.log("Fetched data:", result); // ✅ check this
        setData(result);
      })
      .catch((error) => {
        console.error("Error fetching weather:", error);
        setData(null);
      });
  };

  useEffect(() => {
    WeatherApi(inputData);
  }, []);

  const searchBtn = () => {
    WeatherApi(inputData);
  };

  return (
   <>
  <div className="content">
    <h1 className="title"> 🌥️How is the weather today</h1>

    <div className="search-row">
      <input
        type="text"
        value={inputData}
        placeholder="Enter your location"
        onChange={(e) => setInputData(e.target.value)}
      />
      <button onClick={searchBtn}>Search</button>
    </div>

    <City data={data} />
  </div>
</>

  );
};

export default App;
