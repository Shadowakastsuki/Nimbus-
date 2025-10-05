/**
 * Personalization utilities for Cyberpunk Event Planner
 */

import apiClient from './api';

class PersonalizationService {
  constructor() {
    this.userPreferences = [];
    this.lastUpdated = null;
  }

  async loadUserPreferences() {
    try {
      this.userPreferences = await apiClient.getPreferences();
      this.lastUpdated = new Date();
      return this.userPreferences;
    } catch (error) {
      console.error('Failed to load user preferences:', error);
      return [];
    }
  }

  getEnabledPreferences() {
    return this.userPreferences.filter(pref => pref.enabled);
  }

  getPreferredActivityTypes() {
    return this.getEnabledPreferences().map(pref => pref.activity_type);
  }

  isActivityPreferred(activityType) {
    return this.getPreferredActivityTypes().includes(activityType);
  }

  shouldReceiveNotifications(activityType) {
    const pref = this.userPreferences.find(p => p.activity_type === activityType);
    return pref && pref.enabled && pref.notification_enabled;
  }

  /**
   * Filter events based on user preferences
   */
  filterEventsByPreferences(events, showOnlyPreferred = false) {
    if (!showOnlyPreferred || this.userPreferences.length === 0) {
      return events;
    }

    const preferredTypes = this.getPreferredActivityTypes();
    return events.filter(event => preferredTypes.includes(event.activity_type));
  }

  /**
   * Sort events by relevance to user preferences
   */
  sortEventsByRelevance(events) {
    const preferredTypes = this.getPreferredActivityTypes();
    
    return [...events].sort((a, b) => {
      const aPreferred = preferredTypes.includes(a.activity_type);
      const bPreferred = preferredTypes.includes(b.activity_type);
      
      // Preferred events first
      if (aPreferred && !bPreferred) return -1;
      if (!aPreferred && bPreferred) return 1;
      
      // Then by date (upcoming first)
      return new Date(a.event_date) - new Date(b.event_date);
    });
  }

  /**
   * Get personalized event recommendations
   */
  getRecommendations(events, limit = 5) {
    const preferredEvents = this.filterEventsByPreferences(events, true);
    const sortedEvents = this.sortEventsByRelevance(preferredEvents);
    
    // Filter for upcoming events only
    const now = new Date();
    const upcomingEvents = sortedEvents.filter(event => 
      new Date(event.event_date) > now
    );
    
    return upcomingEvents.slice(0, limit);
  }

  /**
   * Generate weather alerts for user's preferred activities
   */
  generateWeatherAlerts(events, weatherData) {
    const alerts = [];
    const preferredTypes = this.getPreferredActivityTypes();
    const now = new Date();
    
    events.forEach(event => {
      const eventDate = new Date(event.event_date);
      const isUpcoming = eventDate > now;
      const isPreferred = preferredTypes.includes(event.activity_type);
      const shouldNotify = this.shouldReceiveNotifications(event.activity_type);
      
      if (isUpcoming && isPreferred && shouldNotify && event.weather_condition) {
        // Generate alerts based on weather conditions
        const weatherCondition = event.weather_condition.toLowerCase();
        
        if (weatherCondition.includes('clear') || weatherCondition.includes('sunny')) {
          alerts.push({
            type: 'weather',
            severity: 'info',
            title: 'Perfect Weather Alert!',
            message: `Great conditions for your saved ${event.activity_type} event: ${event.title}`,
            eventId: event.id,
            eventTitle: event.title
          });
        } else if (weatherCondition.includes('rain') || weatherCondition.includes('storm')) {
          alerts.push({
            type: 'weather',
            severity: 'warning',
            title: 'Weather Warning',
            message: `${event.weather_condition} expected for your ${event.activity_type} event: ${event.title}. Consider checking conditions.`,
            eventId: event.id,
            eventTitle: event.title
          });
        }
      }
    });
    
    return alerts;
  }

  /**
   * Get activity statistics for user
   */
  getActivityStats(events) {
    const stats = {};
    const preferredTypes = this.getPreferredActivityTypes();
    
    // Initialize stats for preferred activities
    preferredTypes.forEach(type => {
      stats[type] = {
        total: 0,
        saved: 0,
        upcoming: 0,
        past: 0
      };
    });
    
    const now = new Date();
    
    events.forEach(event => {
      const activityType = event.activity_type;
      const eventDate = new Date(event.event_date);
      const isUpcoming = eventDate > now;
      
      if (stats[activityType]) {
        stats[activityType].total++;
        if (event.is_saved) stats[activityType].saved++;
        if (isUpcoming) stats[activityType].upcoming++;
        else stats[activityType].past++;
      }
    });
    
    return stats;
  }

  /**
   * Get personalized insights for user
   */
  getPersonalizedInsights(events, alerts) {
    const insights = [];
    const preferredTypes = this.getPreferredActivityTypes();
    const stats = this.getActivityStats(events);
    
    // Most active category
    const mostActiveCategory = Object.entries(stats)
      .sort(([,a], [,b]) => b.saved - a.saved)[0];
    
    if (mostActiveCategory && mostActiveCategory[1].saved > 0) {
      insights.push({
        type: 'activity',
        icon: '🏆',
        title: 'Your Top Activity',
        message: `You love ${mostActiveCategory[0]} events! You have ${mostActiveCategory[1].saved} saved.`
      });
    }
    
    // Upcoming events reminder
    const upcomingCount = Object.values(stats)
      .reduce((sum, stat) => sum + stat.upcoming, 0);
    
    if (upcomingCount > 0) {
      insights.push({
        type: 'reminder',
        icon: '📅',
        title: 'Upcoming Events',
        message: `You have ${upcomingCount} upcoming events in your preferred categories.`
      });
    }
    
    // Weather alerts summary
    const weatherAlerts = alerts.filter(alert => alert.alert_type === 'weather');
    if (weatherAlerts.length > 0) {
      insights.push({
        type: 'weather',
        icon: '🌤️',
        title: 'Weather Updates',
        message: `${weatherAlerts.length} weather alerts for your saved events.`
      });
    }
    
    return insights;
  }
}

// Create and export singleton instance
const personalizationService = new PersonalizationService();

export default personalizationService;

// Helper functions
export const getPersonalizedGreeting = (user, timeOfDay = null) => {
  const hour = timeOfDay || new Date().getHours();
  let greeting;
  
  if (hour < 12) greeting = 'Good morning';
  else if (hour < 17) greeting = 'Good afternoon';
  else greeting = 'Good evening';
  
  const name = user.full_name || 'Cyber User';
  const cyberpunkGreetings = [
    `${greeting}, ${name}! Ready to jack into the event matrix?`,
    `${greeting}, ${name}! The neon lights await your next adventure.`,
    `${greeting}, ${name}! Time to explore the digital frontier of events.`,
    `${greeting}, ${name}! Your cyberpunk journey continues.`
  ];
  
  return cyberpunkGreetings[Math.floor(Math.random() * cyberpunkGreetings.length)];
};

export const getMotivationalMessage = (stats) => {
  const messages = [
    "You're building an impressive event portfolio! 🚀",
    "Your cyberpunk adventure is just getting started! ⚡",
    "The future of event planning is in your hands! 🌟",
    "Every saved event brings you closer to the perfect experience! 🎯",
    "You're becoming a true cyber event master! 👑"
  ];
  
  return messages[Math.floor(Math.random() * messages.length)];
};
