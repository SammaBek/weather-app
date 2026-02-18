import { useState } from 'react';
import './App.css';
import Header from './components/Header/Header';
import WeatherDisplay from './components/WeatherDisplay/WeatherDisplay';
import locations from './data/locations.json';

function App() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredLocations = locations.filter((location) =>
    location.city.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="app">
      <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <p className="result-count">
        {filteredLocations.length} {filteredLocations.length === 1 ? 'city' : 'cities'} found
      </p>

      {filteredLocations.length > 0 ? (
        <div className="weather-grid">
          {filteredLocations.map((location) => (
            <WeatherDisplay
              key={location.city}
              city={location.city}
              temperature={location.temperature}
              weather={location.weather}
            />
          ))}
        </div>
      ) : (
        <div className="no-results">
          <span>🌫</span>
          No cities found for "{searchQuery}"
        </div>
      )}
    </div>
  );
}

export default App;
