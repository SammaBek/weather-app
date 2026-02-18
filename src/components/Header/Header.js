import './Header.css';

function Header({ searchQuery, onSearchChange }) {
  return (
    <div className="header-section">
      <div className="header">
        <h1 className="title"><span>🌤</span>Weather App</h1>
        <p className="subtitle">Live weather updates for cities across the US</p>
      </div>

      <div className="search-wrapper">
        <span className="search-icon">🔍</span>
        <input
          className="search-input"
          type="text"
          placeholder="Search for a city..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
    </div>
  );
}

export default Header;
