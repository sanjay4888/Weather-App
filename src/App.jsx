import { useState } from 'react';
import './App.css';

function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const API_KEY = 'fd995f78c2ba84e67fe107ea3162501e'; 

  const getWeather = async () => {
  if (!city.trim()) return;
  setLoading(true);
  setError('');
  setWeather(null);
  console.log('API Key:', API_KEY); // Check what key you're sending
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
    console.log('Fetching:', url); // Check full URL
    const res = await fetch(url);
    const data = await res.json();
    console.log('Response:', data); // See exact error from API
    
    if (!res.ok) throw new Error(data.message || 'City not found');
    setWeather(data);
  } catch (err) {
    setError(err.message);
  }
  setLoading(false);
};

  return (
    <div className="app">
      <div className="container">
        <h1>Weather Dashboard</h1>
        <p className="subtitle">Get real-time weather for any city</p>
        
        <div className="search">
          <input 
            value={city} 
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter city name..."
            onKeyPress={(e) => e.key === 'Enter' && getWeather()}
          />
          <button onClick={getWeather} disabled={loading}>
            {loading? 'Searching...' : 'Search'}
          </button>
        </div>

        {error && <p className="error">{error}</p>}
        
        {weather && (
          <div className="weather-card">
            <div className="weather-main">
              <div>
                <h2>{weather.name}, {weather.sys.country}</h2>
                <p className="desc">{weather.weather[0].description}</p>
              </div>
              <img 
                src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                alt="weather icon"
              />
            </div>
            <h3 className="temp">{Math.round(weather.main.temp)}°C</h3>
            <div className="details">
              <div className="detail-item">
                <span>Feels like</span>
                <strong>{Math.round(weather.main.feels_like)}°C</strong>
              </div>
              <div className="detail-item">
                <span>Humidity</span>
                <strong>{weather.main.humidity}%</strong>
              </div>
              <div className="detail-item">
                <span>Wind</span>
                <strong>{weather.wind.speed} m/s</strong>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;