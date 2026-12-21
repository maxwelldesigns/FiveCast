import { useState } from "react";

function App() {
  const [location, setLocation] = useState("nigeria");
  const [isLoading, setIsLoading] = useState(false);
  const [displayLocation, setDisplayLocation] = useState("");
  const [weather, setWeather] = useState({});

  function fetchWeather() {
    async function getWeather(location) {
      try {
        setIsLoading(true);
        // 1) Getting location (geocoding)
        const geoRes = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${location}`,
        );
        const geoData = await geoRes.json();
        console.log(geoData);

        if (!geoData.results) throw new Error("Location not found");

        const { latitude, longitude, timezone, name, country_code } =
          geoData.results.at(0);
        setDisplayLocation(`${name}`);

        // 2) Getting actual weather
        const weatherRes = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&timezone=${timezone}&daily=weathercode,temperature_2m_max,temperature_2m_min`,
        );
        const weatherData = await weatherRes.json();
        // console.log(weatherData.daily);
        setWeather(weatherData.daily);
      } catch (err) {
        console.err(err);
      } finally {
        setIsLoading(false);
      }
    }

    getWeather(location);
  }

  return (
    <div className="app">
      <h1>FiveCast</h1>
      <input
        type="text"
        placeholder="Search location"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
      />
      <button className="get-button" onClick={() => fetchWeather()}>
        Get weather
      </button>
      {isLoading && <p className="loader">Loading...</p>}

      {weather?.weathercode && (
        <Weather weather={weather} location={displayLocation} />
      )}
    </div>
  );
}

function Weather({ weather, location }) {
  const {
    time: dates,
    weathercode: codes,
    temperature_2m_max: max,
    temperature_2m_min: min,
  } = weather;
  return (
    <div>
      <h2>Weather {location}</h2>
      <ul className="weather">
        {dates.map((date, i) => (
          <Day
            date={date}
            code={codes.at(i)}
            max={max.at(i)}
            min={min.at(i)}
            key={date}
          />
        ))}
      </ul>
    </div>
  );
}

function Day({ date, code, max, min }) {
  return (
    <div>
      <li className="day">
        <p>
          <strong>{date}</strong>
        </p>
        <p>
          {Math.floor(min)}&deg; - {Math.ceil(max)}&deg;
        </p>
      </li>
    </div>
  );
}
export default App;
