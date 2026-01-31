import React, { useState } from 'react';

const WeatherPage = () => {
    const [city, setCity] = useState('');
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // Fetching API Key from .env file
    const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

    const handleSearch = async () => {
        if (!city.trim()) return;

        // Security Check: If the API Key is missing, it will trigger an alert.
        if (!API_KEY) {
            setError("API Key is missing in .env file!");
            return;
        }

        setLoading(true);
        setError('');
        setWeather(null);

        try {
            const response = await fetch(
                `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
            );

            const data = await response.json();

            if (response.ok) {
                setWeather(data);
            } else {
                setError("City not found!.");
            }
        } catch (err) {
            setError("Something went wrong. Please check your network.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="weather-box">
            <h2>Weather Application</h2>

            <div className="search-container">
                <input
                    type="text"
                    placeholder="Enter City Name (e.g. Madurai)"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                />
                <button onClick={handleSearch}>Search</button>
            </div>

            {loading && <div className="loader">Searching...</div>}

            {error && <div className="error-text">{error}</div>}

            {weather && (
                <div className="weather-display">
                    <h3>{weather.name}, {weather.sys.country}</h3>
                    <p className="temperature">{Math.round(weather.main.temp)}°C</p>
                    <p style={{ textTransform: 'capitalize' }}>{weather.weather[0].description}</p>

                    <div className="weather-details">
                        <div>
                            <p>Humidity</p>
                            <p>{weather.main.humidity}%</p>
                        </div>
                        <div>
                            <p>Condition</p>
                            <p>{weather.weather[0].main}</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default WeatherPage;