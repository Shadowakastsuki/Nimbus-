import React, { useState, useEffect } from 'react';
import apiClient, { formatDate, getActivityIcon, getWeatherIcon } from '../utils/api';
import LoadingSpinner from './LoadingSpinner';
import EventCard from './EventCard';
import CreateEventModal from './CreateEventModal';

const EventsPage = ({ user }) => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    activity_type: '',
    search: ''
  });
  const [showCreateModal, setShowCreateModal] = useState(false);

  useEffect(() => {
    loadEvents();
  }, [filters.activity_type]);

  const loadEvents = async () => {
    try {
      setLoading(true);
      const params = {};
      if (filters.activity_type) {
        params.activity_type = filters.activity_type;
      }
      
      const eventsData = await apiClient.getEvents(params);
      setEvents(eventsData);
    } catch (error) {
      console.error('Failed to load events:', error);
      setError('Failed to load events. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleEventSave = async (eventId) => {
    try {
      await apiClient.saveEvent(eventId);
      // Update the event in the list
      setEvents(events.map(event => 
        event.id === eventId ? { ...event, is_saved: true } : event
      ));
    } catch (error) {
      console.error('Failed to save event:', error);
    }
  };

  const handleEventUnsave = async (eventId) => {
    try {
      await apiClient.unsaveEvent(eventId);
      // Update the event in the list
      setEvents(events.map(event => 
        event.id === eventId ? { ...event, is_saved: false } : event
      ));
    } catch (error) {
      console.error('Failed to unsave event:', error);
    }
  };

  const handleCreateEvent = async (eventData) => {
    try {
      const newEvent = await apiClient.createEvent(eventData);
      setEvents([newEvent, ...events]);
      setShowCreateModal(false);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const filteredEvents = events.filter(event => {
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      return (
        event.title.toLowerCase().includes(searchTerm) ||
        event.description?.toLowerCase().includes(searchTerm) ||
        event.location.toLowerCase().includes(searchTerm)
      );
    }
    return true;
  });

  const activityTypes = [
    { value: '', label: 'All Activities' },
    { value: 'hiking', label: 'Hiking' },
    { value: 'concerts', label: 'Concerts' },
    { value: 'fishing', label: 'Fishing' },
    { value: 'sports', label: 'Sports' },
    { value: 'festivals', label: 'Festivals' },
    { value: 'outdoor', label: 'Outdoor' },
    { value: 'indoor', label: 'Indoor' }
  ];

  if (loading) {
    return <LoadingSpinner message="Loading cyberpunk events..." />;
  }

  return (
    <div className="max-w-7xl mx-auto space-y-8 fade-in">
      {/* Page Header */}
      <div className="panel">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">
              <span className="text-accent">🚀</span> Discover Events
            </h1>
            <p className="text-secondary">
              Find and save amazing events in your cyberpunk world
            </p>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="btn btn-primary"
          >
            <span className="mr-2">➕</span>
            Create Event
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex-1 min-w-64">
            <input
              type="text"
              placeholder="Search events, locations, descriptions..."
              value={filters.search}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              className="form-input w-full"
            />
          </div>
          
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-secondary">Activity:</label>
            <select
              value={filters.activity_type}
              onChange={(e) => setFilters({ ...filters, activity_type: e.target.value })}
              className="form-input form-select"
            >
              {activityTypes.map(type => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={loadEvents}
            className="btn btn-secondary"
          >
            <span className="mr-2">🔄</span>
            Refresh
          </button>
        </div>
      </div>

      {/* Error State */}
      {error && (
        <div className="alert alert-error">
          <span>⚠️</span>
          {error}
          <button 
            onClick={loadEvents}
            className="btn btn-small btn-primary ml-4"
          >
            Try Again
          </button>
        </div>
      )}

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEvents.length === 0 ? (
          <div className="col-span-full text-center py-12 text-secondary">
            <div className="text-6xl mb-4">🌌</div>
            <h3 className="text-xl font-semibold mb-2">No events found</h3>
            <p className="mb-4">
              {filters.search || filters.activity_type 
                ? 'Try adjusting your filters' 
                : 'Be the first to create an event!'}
            </p>
            <button
              onClick={() => setShowCreateModal(true)}
              className="btn btn-primary"
            >
              Create First Event
            </button>
          </div>
        ) : (
          filteredEvents.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              onSave={handleEventSave}
              onUnsave={handleEventUnsave}
            />
          ))
        )}
      </div>

      {/* Stats */}
      {filteredEvents.length > 0 && (
        <div className="card">
          <div className="flex items-center justify-between text-sm text-secondary">
            <span>
              Showing {filteredEvents.length} of {events.length} events
            </span>
            <span>
              {events.filter(e => e.is_saved).length} saved events
            </span>
          </div>
        </div>
      )}

      {/* Create Event Modal */}
      {showCreateModal && (
        <CreateEventModal
          onClose={() => setShowCreateModal(false)}
          onCreate={handleCreateEvent}
        />
      )}
    </div>
  );
};

export default EventsPage;
