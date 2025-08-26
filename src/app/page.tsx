"use client";
import React, { useState, useEffect } from "react";
const API_KEY="09c6210c752a74efbcdeced07c33bbc4"; 
const BASE_URL="https://api.openweathermap.org/data/2.5";

interface Forecast {
  date: string;
  temp: number;
  icon: string;
  condition: string;
}

interface Weather {
  city: string;
  temp: number;
  condition: string;
  icon: string;
  forecast: Forecast[];
}

interface WeatherAPIResponse {
  name: string;
  main: {
    temp: number;
  };
  weather: {
    main: string;
    description: string;
    icon: string;
  }[];
}


interface ForecastAPIResponse {
  list: {
    dt_txt: string;
    main: { temp: number };
    weather: { description: string; icon: string }[];
  }[];
}
export default function WeatherPage() {
  const [search, setSearch] = useState<string>("");
  const [weatherList, setWeatherList] = useState<Weather[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [showFavorites, setShowFavorites] = useState<boolean>(false);
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  // useEffect(() => {
  //   const favs = localStorage.getItem("favorites");
  //   if (favs) setFavorites(JSON.parse(favs));
  // }, []);

  // useEffect(() => {
  //   localStorage.setItem("favorites", JSON.stringify(favorites));
  // }, [favorites]);
  // inside useEffect
useEffect(() => {
  const favs = localStorage.getItem("favorites");
  if (favs) {
    const favCities = JSON.parse(favs);
    console.log(favCities)
    setFavorites(favCities);
    favCities.forEach((city: string) => {
      fetchWeather(city);
    });
  }
}, []);


  const toggleFavorite = (city: string) => {
    setFavorites((prev) =>
      prev.includes(city) ? prev.filter((c) => c !== city) : [...prev, city]
    );
  };

  const fetchWeather = async (city: string) => {
    try {
      setError("");

   
      const res = await fetch(
        `${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      if (!res.ok) throw new Error("City not found");
      const data: WeatherAPIResponse = await res.json();

      const forecastRes = await fetch(
        `${BASE_URL}/forecast?q=${city}&appid=${API_KEY}&units=metric`
      );
      if (!forecastRes.ok) throw new Error("Forecast not available");
      const forecastData: ForecastAPIResponse = await forecastRes.json();

      const forecast: Forecast[] = forecastData.list
        .filter((_, i: number) =>i%8 === 0) 
        .slice(0, 5)
        .map((f) => ({
          date: new Date(f.dt_txt).toLocaleDateString("en-US", {
            weekday: "short",
            day: "numeric",
            month: "short",
          }),
          temp: f.main.temp,
          icon: f.weather[0].icon,
          condition: f.weather[0].description,
        }));

      const weather: Weather = {
        city: data.name,
        temp: data.main.temp,
        condition: data.weather[0].main,
        icon: data.weather[0].icon,
        forecast,
      };

      setWeatherList((prev) => {
        const exists = prev.find((w) => w.city === weather.city);
        if (exists) {
          return prev.map((w) => (w.city === weather.city ? weather : w));
        }
        return [...prev, weather];
      });
 
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Something went wrong");
      }
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) {
      fetchWeather(search.trim());
      setSearch("");
    }
  };

  return (
    <div
      className={
        darkMode ? "bg-dark text-light min-vh-100" : "bg-light text-dark min-vh-100"
      }
    >
      <div className="container py-4 mb-5">
     
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 style={{fontFamily:"Algerian"}}>🌦️ Weather Dashboard</h2>
          <div>
            <button
              className="btn btn-outline-secondary me-2"  style={{fontFamily:"Algerian"}}
              onClick={() => setShowFavorites(!showFavorites)}
            >
              {showFavorites ? "Show All" : "Show Favorites"}
            </button>
            <button
             style={{fontFamily:"Algerian"}}
              className="btn btn-outline-dark"
              onClick={() => setDarkMode(!darkMode)}
            >
              {darkMode ? "Light Mode" : "Dark Mode"}
            </button>
          </div>
        </div>

           <form onSubmit={handleSearch} className="input-group mb-4">
          <input
            type="text"
            className="form-control"
            placeholder="Search city..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="btn bg-primary-subtle border border-primary"  style={{fontFamily:"Algerian"}} type="submit">
            Search
          </button>
        </form>
        {error && <div className="alert alert-danger">{error}</div>}
        <div className="row  " style={{fontFamily:"Algerian"}}>
          {weatherList
            .filter((w) => (showFavorites ? favorites.includes(w.city) : true))
            .map((w) => (
              <div key={w.city} className="col-md-6 col-lg-4 mb-4">
                <div className="card shadow-lg h-100">
                  <div className="card-body text-center">
                    <div className="d-flex justify-content-between align-items-center">
                      <h5 className="card-title mb-0">{w.city}</h5>
                      <button
                        className="btn"
                        onClick={() => toggleFavorite(w.city)}
                      >
                        {favorites.includes(w.city) ? "⭐" : "favourite"}
                      </button>
                    </div>

                    <h3 className="mt-3">{Math.round(w.temp)}°C</h3>
                    <p className="text-muted">{w.condition}</p>
                    <img
                      src={`https://openweathermap.org/img/wn/${w.icon}@2x.png`}
                      alt={w.condition}
                    />

                    <div className="mt-4">
                      <b>5-Day Forecast:</b>
                      <div className="d-flex flex-wrap justify-content-center mt-3">
                        {w.forecast.map((f) => (
                          <div
                            key={f.date}
                            className="card p-2 text-center m-2 shadow"
                            style={{ width: "90px" }}
                          >
                            <small>{f.date}</small>
                            <img
                              src={`https://openweathermap.org/img/wn/${f.icon}.png`}
                              alt={f.condition}
                            />
                            <div>{Math.round(f.temp)}C</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
