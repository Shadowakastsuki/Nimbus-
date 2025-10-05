// frontend/src/api.js

import axios from 'axios';

const apiClient = axios.create({
  // This part sets the prefix for all requests.
  baseURL: 'http://127.0.0.1:5000/api', // <-- This should include '/api'
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getWeatherData = async (location, date) => {
  try {
    // This sends a POST request to '/comfort-index'
    // The final URL becomes: http://127.0.0.1:5000/api/comfort-index
    const response = await apiClient.post('/comfort-index', {
      location: location,
      date: date,
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching weather data:', error.response ? error.response.data : error.message);
    const errorMessage = error.response?.data?.error || 'Failed to connect to the server.';
    throw new Error(errorMessage);
  }
};