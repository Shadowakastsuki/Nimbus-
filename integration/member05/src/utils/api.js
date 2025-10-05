/**
 * API utility functions for Cyberpunk Event Planner
 */

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

class ApiClient {
  constructor() {
    this.baseURL = API_BASE_URL;
    this.token = localStorage.getItem('access_token');
  }

  setToken(token) {
    this.token = token;
    if (token) {
      localStorage.setItem('access_token', token);
    } else {
      localStorage.removeItem('access_token');
    }
  }

  getHeaders() {
    const headers = {
      'Content-Type': 'application/json',
    };

    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }

    return headers;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      headers: this.getHeaders(),
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.detail || `HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Authentication methods
  async signup(userData) {
    const response = await this.request('/auth/signup', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
    
    if (response.access_token) {
      this.setToken(response.access_token);
    }
    
    return response;
  }

  async login(credentials) {
    const response = await this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
    
    if (response.access_token) {
      this.setToken(response.access_token);
    }
    
    return response;
  }

  async logout() {
    try {
      await this.request('/auth/logout', { method: 'POST' });
    } finally {
      this.setToken(null);
    }
  }

  // Profile methods
  async getProfile() {
    return this.request('/profile');
  }

  async updateProfile(profileData) {
    return this.request('/profile', {
      method: 'PUT',
      body: JSON.stringify(profileData),
    });
  }

  async getStats() {
    return this.request('/profile/stats');
  }

  // Preferences methods
  async getPreferences() {
    return this.request('/preferences');
  }

  async updatePreference(activityType, preferenceData) {
    return this.request(`/preferences/${activityType}`, {
      method: 'PUT',
      body: JSON.stringify(preferenceData),
    });
  }

  async createPreference(preferenceData) {
    return this.request('/preferences', {
      method: 'POST',
      body: JSON.stringify(preferenceData),
    });
  }

  // Events methods
  async getEvents(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    const endpoint = queryString ? `/events?${queryString}` : '/events';
    return this.request(endpoint);
  }

  async getEvent(eventId) {
    return this.request(`/events/${eventId}`);
  }

  async createEvent(eventData) {
    return this.request('/events', {
      method: 'POST',
      body: JSON.stringify(eventData),
    });
  }

  async saveEvent(eventId) {
    return this.request(`/events/${eventId}/save`, {
      method: 'POST',
    });
  }

  async unsaveEvent(eventId) {
    return this.request(`/events/${eventId}/save`, {
      method: 'DELETE',
    });
  }

  async getSavedEvents() {
    return this.request('/events/saved');
  }

  // Alerts methods
  async getAlerts(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    const endpoint = queryString ? `/alerts?${queryString}` : '/alerts';
    return this.request(endpoint);
  }

  async updateAlert(alertId, alertData) {
    return this.request(`/alerts/${alertId}`, {
      method: 'PUT',
      body: JSON.stringify(alertData),
    });
  }

  async markAllAlertsRead() {
    return this.request('/alerts/mark-all-read', {
      method: 'POST',
    });
  }

  // Weather methods
  async getWeather(location) {
    return this.request(`/weather/${encodeURIComponent(location)}`);
  }
}

// Create and export a singleton instance
const apiClient = new ApiClient();

export default apiClient;

// Helper functions
export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const formatRelativeTime = (dateString) => {
  const date = new Date(dateString);
  const now = new Date();
  const diffInSeconds = Math.floor((now - date) / 1000);

  if (diffInSeconds < 60) return 'Just now';
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
  if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)}d ago`;
  
  return formatDate(dateString);
};

export const getActivityIcon = (activityType) => {
  const icons = {
    hiking: '🥾',
    concerts: '🎵',
    fishing: '🎣',
    sports: '⚽',
    festivals: '🎪',
    outdoor: '🌲',
    indoor: '🏢',
  };
  return icons[activityType] || '📅';
};

export const getWeatherIcon = (condition) => {
  const icons = {
    'Clear': '☀️',
    'Partly Cloudy': '⛅',
    'Cloudy': '☁️',
    'Rainy': '🌧️',
    'Stormy': '⛈️',
    'Snowy': '❄️',
    'Foggy': '🌫️',
  };
  return icons[condition] || '🌤️';
};

export const getSeverityColor = (severity) => {
  const colors = {
    info: 'var(--accent-blue)',
    warning: 'var(--warning-color)',
    critical: 'var(--error-color)',
  };
  return colors[severity] || colors.info;
};
