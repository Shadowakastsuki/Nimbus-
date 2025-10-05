import React, { useState, useEffect } from 'react';
import './style.css';
import ComfortGauge from './ComfortGauge';
import RecommendationCard from './RecommendationCard';
import { getWeatherData } from './api';

const getTodayDateString = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

function App() {
  const [location, setLocation] = useState('Golden Gate Park, SF');
  const [date, setDate] = useState(getTodayDateString());
  const [weatherData, setWeatherData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [savedEvents, setSavedEvents] = useState([]);

  useEffect(() => {
    const storedEvents = localStorage.getItem('savedWeatherEvents');
    if (storedEvents) {
      setSavedEvents(JSON.parse(storedEvents));
    }
  }, []);

  const fetchWeather = async (currentLocation, currentDate) => {
    setIsLoading(true);
    setError('');
    setWeatherData(null);
    try {
      const data = await getWeatherData(currentLocation, currentDate);
      setWeatherData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchWeather(location, date);
  };

  const handleSaveEvent = () => {
    if (!weatherData) return;
    const newEvent = {
      ...weatherData,
      id: Date.now(),
      location: location,
      date: date
    };
    const updatedEvents = [...savedEvents, newEvent];
    setSavedEvents(updatedEvents);
    localStorage.setItem('savedWeatherEvents', JSON.stringify(updatedEvents));
  };
  
  const handleDeleteEvent = (eventId) => {
    const updatedEvents = savedEvents.filter(event => event.id !== eventId);
    setSavedEvents(updatedEvents);
    localStorage.setItem('savedWeatherEvents', JSON.stringify(updatedEvents));
  };

  return (
    <div className="dashboard">
      <section className="top-section">
        <div className="event-details">
          <h1>Event Planning Dashboard</h1>
          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label>📍 Location</label>
              <input type="text" className="input-field" value={location} onChange={(e) => setLocation(e.target.value)} />
            </div>
            <div className="input-group">
              <label>🗓️ Date</label>
              <input type="date" className="input-field" value={date} onChange={(e) => setDate(e.target.value)} />
            </div>
            <button type="submit" className="search-button" disabled={isLoading}>
              {isLoading ? 'Searching...' : 'Search'}
            </button>
          </form>
          {weatherData && !isLoading && !error && (
            <button onClick={handleSaveEvent} className="plan-event-button save-button">
              Save This Event
            </button>
          )}
        </div>

        {isLoading && <p className="status-message">Loading...</p>}
        {error && <p className="status-message error-message">Error: {error}</p>}
        {weatherData && !isLoading && !error && (
            <div className="gauge-container">
              <ComfortGauge
                value={weatherData.comfort_index}
                text={weatherData.comfort_text}
                conditions={weatherData.conditions}
              />
              {weatherData.predicted_comfort_index && (
                <p className="prediction-text">
                  Prediction based on historical data: <strong>{weatherData.predicted_comfort_index}/10</strong>
                </p>
              )}
            </div>
        )}
      </section>

      {weatherData && (
        <section className="bottom-section">
          <h2>Recommendation Cards</h2>
          <div className="recommendations-container">
            {weatherData?.recommendations?.map((rec, index) => (
              <RecommendationCard key={index} icon={rec.icon} title={rec.title} subtitle={rec.subtitle}/>
            ))}
          </div>
        </section>
      )}
      
      <section className="saved-events">
        <h2>Saved Events</h2>
        {savedEvents.length === 0 ? (
          <span>No saved events yet!</span>
        ) : (
          <div className="saved-events-list">
            {savedEvents.map(event => (
              <div key={event.id} className="saved-event-card">
                <div className="saved-event-info">
                  <h3>{event.location}</h3>
                  <p>{new Date(event.date).toDateString()}</p>
                  <p><strong>Comfort: {event.comfort_index}/10</strong> ({event.comfort_text})</p>
                  <p>{event.conditions}</p>
                </div>
                <button onClick={() => handleDeleteEvent(event.id)} className="delete-button">×</button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default App;