import React, { useState } from 'react';

const CreateEventModal = ({ onClose, onCreate }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    event_date: '',
    location: '',
    activity_type: 'outdoor',
    weather_condition: '',
    temperature: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const activityTypes = [
    { value: 'hiking', label: 'Hiking & Trails' },
    { value: 'concerts', label: 'Concerts & Music' },
    { value: 'fishing', label: 'Fishing' },
    { value: 'sports', label: 'Sports Events' },
    { value: 'festivals', label: 'Festivals' },
    { value: 'outdoor', label: 'Outdoor Activities' },
    { value: 'indoor', label: 'Indoor Events' }
  ];

  const weatherConditions = [
    { value: '', label: 'Unknown' },
    { value: 'Clear', label: 'Clear' },
    { value: 'Partly Cloudy', label: 'Partly Cloudy' },
    { value: 'Cloudy', label: 'Cloudy' },
    { value: 'Rainy', label: 'Rainy' },
    { value: 'Stormy', label: 'Stormy' },
    { value: 'Snowy', label: 'Snowy' },
    { value: 'Foggy', label: 'Foggy' }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Validate required fields
    if (!formData.title || !formData.event_date || !formData.location) {
      setError('Please fill in all required fields');
      setLoading(false);
      return;
    }

    // Validate date is in the future
    const eventDate = new Date(formData.event_date);
    if (eventDate <= new Date()) {
      setError('Event date must be in the future');
      setLoading(false);
      return;
    }

    // Prepare data for API
    const eventData = {
      ...formData,
      event_date: new Date(formData.event_date).toISOString(),
      temperature: formData.temperature ? parseFloat(formData.temperature) : null
    };

    const result = await onCreate(eventData);
    
    if (!result.success) {
      setError(result.error);
    }
    
    setLoading(false);
  };

  // Get current date for min attribute
  const now = new Date();
  const minDate = now.toISOString().slice(0, 16);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal p-6 w-full max-w-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-accent">
            <span className="mr-2">➕</span>
            Create New Event
          </h2>
          <button
            onClick={onClose}
            className="btn btn-small btn-danger"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="form-group">
              <label htmlFor="title" className="form-label">
                Event Title *
              </label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="form-input"
                placeholder="Enter event title"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="activity_type" className="form-label">
                Activity Type
              </label>
              <select
                id="activity_type"
                name="activity_type"
                value={formData.activity_type}
                onChange={handleChange}
                className="form-input form-select"
              >
                {activityTypes.map(type => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="description" className="form-label">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="form-input form-textarea"
              placeholder="Describe your event..."
              rows="3"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="form-group">
              <label htmlFor="event_date" className="form-label">
                Event Date & Time *
              </label>
              <input
                type="datetime-local"
                id="event_date"
                name="event_date"
                value={formData.event_date}
                onChange={handleChange}
                className="form-input"
                min={minDate}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="location" className="form-label">
                Location *
              </label>
              <input
                type="text"
                id="location"
                name="location"
                value={formData.location}
                onChange={handleChange}
                className="form-input"
                placeholder="Event location"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="form-group">
              <label htmlFor="weather_condition" className="form-label">
                Expected Weather
              </label>
              <select
                id="weather_condition"
                name="weather_condition"
                value={formData.weather_condition}
                onChange={handleChange}
                className="form-input form-select"
              >
                {weatherConditions.map(condition => (
                  <option key={condition.value} value={condition.value}>
                    {condition.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="temperature" className="form-label">
                Temperature (°C)
              </label>
              <input
                type="number"
                id="temperature"
                name="temperature"
                value={formData.temperature}
                onChange={handleChange}
                className="form-input"
                placeholder="e.g., 22"
                step="0.1"
              />
            </div>
          </div>

          {error && (
            <div className="alert alert-error">
              <span>⚠️</span>
              {error}
            </div>
          )}

          <div className="flex items-center justify-end space-x-4 pt-4 border-t border-border-color">
            <button
              type="button"
              onClick={onClose}
              className="btn btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary"
            >
              {loading ? (
                <>
                  <div className="spinner w-4 h-4 mr-2"></div>
                  Creating...
                </>
              ) : (
                'Create Event'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateEventModal;
