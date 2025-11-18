import React, { useState } from 'react';
import './App.css';

function App() {
  const [startPoint, setStartPoint] = useState('');
  const [destination, setDestination] = useState('');
  const [routes, setRoutes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showResults, setShowResults] = useState(false);

  const popularRoutes = [
    'Majestic → MG Road',
    'Indiranagar → Whitefield', 
    'Jayanagar → Silk Board'
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!startPoint || !destination) {
      setError('Please enter both starting point and destination');
      return;
    }

    setError('');
    setLoading(true);
    setShowResults(true);

    try {
      const response = await fetch('http://localhost:3001/api/routes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          startPoint,
          destination
        })
      });

      const data = await response.json();

      if (response.ok) {
        setRoutes(data.routes);
      } else {
        throw new Error(data.error || 'Failed to fetch routes');
      }
    } catch (err) {
      setError('Failed to search routes. Please try again.');
      console.error('Error searching routes:', err);
    } finally {
      setLoading(false);
    }
  };

  const handlePopularRouteClick = (route) => {
    const [start, end] = route.split(' → ');
    setStartPoint(start);
    setDestination(end);
  };

  return (
    <div className="App">
      <div className="container">
        <header>
          <h1>MoveSmart</h1>
          <p className="subtitle">Karnataka Transit</p>
        </header>

        <main>
          <section className="journey-planner">
            <h2>Plan Your Journey</h2>
            <p className="section-description">Enter your starting point and destination</p>

            <form onSubmit={handleSubmit} className="journey-form">
              <div className="input-group checkbox-group">
                <div className="checkbox-wrapper">
                  <input 
                    type="checkbox" 
                    id="startPointCheckbox"
                    className="hidden-checkbox"
                    defaultChecked
                  />
                  <label htmlFor="startPointCheckbox" className="checkbox-label">
                    <span className="checkmark"></span>
                    Current Location / Starting Point
                  </label>
                </div>
                <input 
                  type="text" 
                  value={startPoint}
                  onChange={(e) => setStartPoint(e.target.value)}
                  placeholder="e.g., MG Road, Bangalore"
                  className="text-input"
                  required
                />
              </div>

              <div className="input-group checkbox-group">
                <div className="checkbox-wrapper">
                  <input 
                    type="checkbox" 
                    id="destinationCheckbox"
                    className="hidden-checkbox"
                    defaultChecked
                  />
                  <label htmlFor="destinationCheckbox" className="checkbox-label">
                    <span className="checkmark"></span>
                    Destination
                  </label>
                </div>
                <input 
                  type="text" 
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="e.g., Whitefield, Bangalore"
                  className="text-input"
                  required
                />
              </div>

              <button type="submit" className="search-btn" disabled={loading}>
                {loading ? 'Searching...' : 'Search Routes'}
              </button>
            </form>
          </section>

          <div className="divider"></div>

          <section className="popular-routes">
            <h3>Popular Routes:</h3>
            <div className="route-list">
              {popularRoutes.map((route, index) => (
                <div 
                  key={index}
                  className="route-item"
                  onClick={() => handlePopularRouteClick(route)}
                >
                  <span className="route-text">{route}</span>
                </div>
              ))}
            </div>
          </section>

          {showResults && (
            <section className="results-section">
              <h3>Available Routes</h3>
              <div className="route-results">
                {loading && (
                  <div className="loading-message">Searching for routes...</div>
                )}
                
                {error && (
                  <div className="error-message">{error}</div>
                )}
                
                {!loading && !error && routes.length === 0 && (
                  <div className="no-routes-message">
                    No direct routes found from {startPoint} to {destination}. 
                  </div>
                )}
                
                {!loading && !error && routes.map((route, index) => (
                  <div key={index} className="route-result-item">
                    <div className="route-name">{route.name}</div>
                    <div className="route-details">
                      Duration: {route.duration} | Fare: ₹{route.fare} | Type: {route.type}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;