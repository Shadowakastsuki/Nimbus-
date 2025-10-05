import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler
} from 'chart.js';
import './App.css';

ChartJS.register( CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler );

const API_BASE_URL = 'http://127.0.0.1:5001';

const App = () => {
  const [inputs, setInputs] = useState({
    latitude: '12.97',
    longitude: '77.59',
    startDate: '',
    endDate: ''
  });
  const [bestDayData, setBestDayData] = useState(null);
  const [trendsData, setTrendsData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const today = new Date();
    const futureDate = new Date();
    futureDate.setDate(today.getDate() + 14);
    setInputs(prev => ({
      ...prev,
      startDate: today.toISOString().split('T')[0],
      endDate: futureDate.toISOString().split('T')[0]
    }));
  }, []);

  const handleInputChange = (e) => setInputs(prev => ({ ...prev, [e.target.id]: e.target.value }));

  const handleFetchData = async () => {
    setLoading(true);
    setError('');
    setBestDayData(null);
    setTrendsData(null);
    try {
      const params = {
        lat: inputs.latitude, lon: inputs.longitude,
        start_date: inputs.startDate, end_date: inputs.endDate,
      };
      const [bestDayRes, trendsRes] = await Promise.all([
        axios.get(`${API_BASE_URL}/best-day-finder`, { params }),
        axios.get(`${API_BASE_URL}/weather-trends`, { params })
      ]);
      setBestDayData(bestDayRes.data);
      setTrendsData(trendsRes.data);
    } catch (err) {
      console.error("--- DETAILED ERROR ---", err);
      setError('Could not get data. Check console and ensure backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const chartData = {
    labels: trendsData?.labels || [],
    datasets: [{
      label: 'Average Max Temperature (°C)',
      data: trendsData?.data || [],
      borderColor: 'var(--secondary-accent)',
      backgroundColor: 'rgba(0, 245, 196, 0.1)',
      fill: true,
      tension: 0.3,
      pointBackgroundColor: 'var(--secondary-accent)',
      pointHoverRadius: 7,
    }]
  };
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: { ticks: { color: '#a0a0c0' }, grid: { color: 'rgba(74, 74, 106, 0.5)' } },
      x: { ticks: { color: '#a0a0c0' }, grid: { color: 'rgba(74, 74, 106, 0.5)' } }
    },
    plugins: { legend: { labels: { color: '#a0a0c0' } } }
  };

  return (
    <div className="container">
      <h1>Historical Weather Trends</h1>
      <p className="sub-header">Find the best day for an outdoor activity based on 10 years of NASA data.</p>
      <div className="controls">
        <div className="input-group">
          <label htmlFor="latitude">Latitude</label>
          <input type="text" id="latitude" value={inputs.latitude} onChange={handleInputChange} />
        </div>
        <div className="input-group">
          <label htmlFor="longitude">Longitude</label>
          <input type="text" id="longitude" value={inputs.longitude} onChange={handleInputChange} />
        </div>
        <div className="input-group">
          <label htmlFor="startDate">Start Date</label>
          <input type="date" id="startDate" value={inputs.startDate} onChange={handleInputChange} />
        </div>
        <div className="input-group">
          <label htmlFor="endDate">End Date</label>
          <input type="date" id="endDate" value={inputs.endDate} onChange={handleInputChange} />
        </div>
        <button className="fetch-button" onClick={handleFetchData} disabled={loading}>
          {loading ? 'Fetching...' : 'Find Best Day'}
        </button>
      </div>
      {loading && <div className="status-message">Contacting NASA...</div>}
      {error && <div className="status-message">{error}</div>}
      {bestDayData && trendsData && (
        <div className="results-grid">
          <div className="card best-day-card">
            <h2>Best Historical Day</h2>
            <p>{bestDayData.best_day_formatted}</p>
            <div className="alternate">
              <strong>Alternate Option:</strong>
              <span>{bestDayData.alternate_day_formatted}</span>
            </div>
            <small>Based on 10 years of historical data for your selected date range.</small>
          </div>
          <div className="card chart-container">
            <h2>Average Max Temperature Trend</h2>
            <Line data={chartData} options={chartOptions} />
          </div>
        </div>
      )}
    </div>
  );
};

export default App;