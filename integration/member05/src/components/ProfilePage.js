import React, { useState, useEffect } from 'react';
import apiClient, { formatDate, formatRelativeTime, getActivityIcon } from '../utils/api';
import personalizationService, { getPersonalizedGreeting, getMotivationalMessage } from '../utils/personalization';
import LoadingSpinner from './LoadingSpinner';
import UserStats from './UserStats';
import PreferencesPanel from './PreferencesPanel';
import SavedEvents from './SavedEvents';
import AlertsPanel from './AlertsPanel';
import PersonalizedInsights from './PersonalizedInsights';

const ProfilePage = ({ user, setUser }) => {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);
  const [preferences, setPreferences] = useState([]);
  const [savedEvents, setSavedEvents] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [insights, setInsights] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    loadProfileData();
  }, []);

  const loadProfileData = async () => {
    try {
      setLoading(true);
      
      // Load all profile data in parallel
      const [statsData, preferencesData, savedEventsData, alertsData] = await Promise.all([
        apiClient.getStats(),
        apiClient.getPreferences(),
        apiClient.getSavedEvents(),
        apiClient.getAlerts({ limit: 10 })
      ]);

      setStats(statsData);
      setPreferences(preferencesData);
      setSavedEvents(savedEventsData);
      setAlerts(alertsData);

      // Load personalization data
      await personalizationService.loadUserPreferences();
      const personalizedInsights = personalizationService.getPersonalizedInsights(savedEventsData, alertsData);
      setInsights(personalizedInsights);
    } catch (error) {
      console.error('Failed to load profile data:', error);
      setError('Failed to load profile data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handlePreferenceUpdate = async (activityType, preferenceData) => {
    try {
      await apiClient.updatePreference(activityType, preferenceData);
      // Reload preferences
      const updatedPreferences = await apiClient.getPreferences();
      setPreferences(updatedPreferences);
    } catch (error) {
      console.error('Failed to update preference:', error);
    }
  };

  const handleEventUnsave = async (eventId) => {
    try {
      await apiClient.unsaveEvent(eventId);
      // Remove from saved events
      setSavedEvents(savedEvents.filter(event => event.id !== eventId));
      // Reload stats
      const updatedStats = await apiClient.getStats();
      setStats(updatedStats);
    } catch (error) {
      console.error('Failed to unsave event:', error);
    }
  };

  const handleAlertUpdate = async (alertId, updateData) => {
    try {
      await apiClient.updateAlert(alertId, updateData);
      // Update local alerts
      setAlerts(alerts.map(alert => 
        alert.id === alertId ? { ...alert, ...updateData } : alert
      ));
    } catch (error) {
      console.error('Failed to update alert:', error);
    }
  };

  if (loading) {
    return <LoadingSpinner message="Loading your cyberpunk profile..." />;
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="alert alert-error max-w-md mx-auto">
          <span>⚠️</span>
          {error}
        </div>
        <button 
          onClick={loadProfileData}
          className="btn btn-primary mt-4"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-8 fade-in">
      {/* Profile Header */}
      <div className="panel">
        <div className="flex items-center space-x-6">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-accent-blue to-neon-green flex items-center justify-center text-3xl font-bold">
            {user.full_name ? user.full_name.charAt(0).toUpperCase() : '👤'}
          </div>
          <div className="flex-1">
            <h1 className="text-3xl font-bold mb-2">
              {getPersonalizedGreeting(user).split(',')[0]}, <span className="text-accent">{user.full_name || 'Cyber User'}</span>
            </h1>
            <p className="text-accent text-sm mb-1">
              {getMotivationalMessage(stats)}
            </p>
            <p className="text-secondary">
              {user.email} • Member since {formatDate(user.created_at)}
            </p>
            <p className="text-muted text-sm mt-1">
              Last login: {formatRelativeTime(user.last_login)}
            </p>
          </div>
          <div className="text-right">
            <div className="text-accent text-2xl font-bold">
              ⚡ Level {Math.floor((stats?.total_events || 0) / 5) + 1}
            </div>
            <div className="text-secondary text-sm">Cyber Planner</div>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <UserStats stats={stats} />

      {/* Personalized Insights */}
      {insights.length > 0 && (
        <PersonalizedInsights insights={insights} />
      )}

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Preferences & Alerts */}
        <div className="lg:col-span-1 space-y-8">
          <PreferencesPanel 
            preferences={preferences}
            onUpdate={handlePreferenceUpdate}
          />
          
          <AlertsPanel 
            alerts={alerts}
            onUpdate={handleAlertUpdate}
          />
        </div>

        {/* Right Column - Saved Events */}
        <div className="lg:col-span-2">
          <SavedEvents 
            events={savedEvents}
            onUnsave={handleEventUnsave}
          />
        </div>
      </div>

      {/* Quick Actions */}
      <div className="panel">
        <h3 className="text-xl font-bold mb-4 text-accent">⚡ Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button 
            onClick={() => window.location.href = '/events'}
            className="btn btn-primary"
          >
            <span className="mr-2">🔍</span>
            Discover Events
          </button>
          <button 
            onClick={loadProfileData}
            className="btn btn-secondary"
          >
            <span className="mr-2">🔄</span>
            Refresh Data
          </button>
          <button 
            onClick={() => apiClient.markAllAlertsRead().then(() => {
              setAlerts(alerts.map(alert => ({ ...alert, read: true })));
            })}
            className="btn btn-secondary"
          >
            <span className="mr-2">✓</span>
            Mark All Read
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
