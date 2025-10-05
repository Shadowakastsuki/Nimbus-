import React, { useState } from 'react';
import apiClient from '../utils/api';

const OnboardingTutorial = ({ user, onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [preferences, setPreferences] = useState({
    hiking: false,
    concerts: false,
    fishing: false,
    sports: false,
    festivals: false,
    outdoor: false,
    indoor: false
  });
  const [loading, setLoading] = useState(false);

  const steps = [
    {
      title: 'Welcome to CyberEvents',
      icon: '🚀',
      content: (
        <div className="text-center space-y-6">
          <div className="text-8xl mb-4">⚡</div>
          <h2 className="text-3xl font-bold text-accent mb-4">
            Welcome to the Future of Event Planning!
          </h2>
          <p className="text-lg text-secondary mb-6">
            Hello <span className="text-accent">{user.full_name || user.email}</span>! 
            You've just entered the cyberpunk world of personalized event management.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="p-4 bg-tertiary-bg rounded-lg border border-accent">
              <div className="text-2xl mb-2">🎯</div>
              <h4 className="font-semibold text-primary mb-1">Personalized</h4>
              <p className="text-secondary">Events tailored to your interests</p>
            </div>
            <div className="p-4 bg-tertiary-bg rounded-lg border border-neon-green">
              <div className="text-2xl mb-2">🌤️</div>
              <h4 className="font-semibold text-primary mb-1">Weather-Smart</h4>
              <p className="text-secondary">Get alerts based on conditions</p>
            </div>
            <div className="p-4 bg-tertiary-bg rounded-lg border border-neon-pink">
              <div className="text-2xl mb-2">⭐</div>
              <h4 className="font-semibold text-primary mb-1">Save & Organize</h4>
              <p className="text-secondary">Keep track of your favorites</p>
            </div>
          </div>
        </div>
      )
    },
    {
      title: 'Set Your Preferences',
      icon: '⚙️',
      content: (
        <div className="space-y-6">
          <div className="text-center mb-8">
            <div className="text-6xl mb-4">🎯</div>
            <h2 className="text-2xl font-bold text-accent mb-2">
              What Activities Interest You?
            </h2>
            <p className="text-secondary">
              Select your favorite activities to get personalized event recommendations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries({
              hiking: { label: 'Hiking & Trails', icon: '🥾', desc: 'Outdoor adventures' },
              concerts: { label: 'Concerts & Music', icon: '🎵', desc: 'Live performances' },
              fishing: { label: 'Fishing', icon: '🎣', desc: 'Angling activities' },
              sports: { label: 'Sports Events', icon: '⚽', desc: 'Athletic competitions' },
              festivals: { label: 'Festivals', icon: '🎪', desc: 'Cultural celebrations' },
              outdoor: { label: 'Outdoor Activities', icon: '🌲', desc: 'General outdoor fun' },
              indoor: { label: 'Indoor Events', icon: '🏢', desc: 'Indoor activities' }
            }).map(([key, activity]) => (
              <label
                key={key}
                className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                  preferences[key] 
                    ? 'border-accent bg-secondary-bg' 
                    : 'border-border-color hover:border-accent'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    checked={preferences[key]}
                    onChange={(e) => setPreferences({
                      ...preferences,
                      [key]: e.target.checked
                    })}
                    className="w-5 h-5 accent-color-accent"
                  />
                  <div className="text-2xl">{activity.icon}</div>
                  <div>
                    <h4 className="font-semibold text-primary">{activity.label}</h4>
                    <p className="text-secondary text-sm">{activity.desc}</p>
                  </div>
                </div>
              </label>
            ))}
          </div>

          <div className="text-center text-sm text-muted">
            💡 You can always change these preferences later in your profile
          </div>
        </div>
      )
    },
    {
      title: 'Explore Features',
      icon: '🌟',
      content: (
        <div className="space-y-6">
          <div className="text-center mb-8">
            <div className="text-6xl mb-4">🌟</div>
            <h2 className="text-2xl font-bold text-accent mb-2">
              Explore Your Cyberpunk Dashboard
            </h2>
            <p className="text-secondary">
              Here's what you can do with CyberEvents
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-start space-x-4 p-4 bg-tertiary-bg rounded-lg border border-accent">
              <div className="text-3xl">👤</div>
              <div>
                <h4 className="font-semibold text-primary mb-1">Profile Dashboard</h4>
                <p className="text-secondary text-sm">
                  View your stats, manage preferences, see saved events, and check alerts
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4 p-4 bg-tertiary-bg rounded-lg border border-neon-green">
              <div className="text-3xl">📅</div>
              <div>
                <h4 className="font-semibold text-primary mb-1">Discover Events</h4>
                <p className="text-secondary text-sm">
                  Browse events, filter by activity type, save favorites, and create your own
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4 p-4 bg-tertiary-bg rounded-lg border border-warning">
              <div className="text-3xl">🔔</div>
              <div>
                <h4 className="font-semibold text-primary mb-1">Smart Alerts</h4>
                <p className="text-secondary text-sm">
                  Get weather-based notifications for events matching your preferences
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4 p-4 bg-tertiary-bg rounded-lg border border-neon-pink">
              <div className="text-3xl">⭐</div>
              <div>
                <h4 className="font-semibold text-primary mb-1">Save & Organize</h4>
                <p className="text-secondary text-sm">
                  Save events to your favorites and keep track of upcoming activities
                </p>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: 'Ready to Go!',
      icon: '🎉',
      content: (
        <div className="text-center space-y-6">
          <div className="text-8xl mb-4">🎉</div>
          <h2 className="text-3xl font-bold text-accent mb-4">
            You're All Set!
          </h2>
          <p className="text-lg text-secondary mb-6">
            Welcome to the cyberpunk future of event planning. Your personalized dashboard awaits!
          </p>
          
          <div className="p-6 bg-gradient-to-r from-accent to-neon-green rounded-lg text-primary-bg">
            <h3 className="font-bold text-xl mb-2">🚀 Quick Start Tips:</h3>
            <ul className="text-left space-y-1 text-sm">
              <li>• Check your profile for personalized stats</li>
              <li>• Browse events and save your favorites</li>
              <li>• Create your first event to get started</li>
              <li>• Watch for weather alerts on saved events</li>
            </ul>
          </div>

          <div className="text-sm text-muted">
            Ready to explore your cyberpunk event world? Let's go! ⚡
          </div>
        </div>
      )
    }
  ];

  const handleNext = async () => {
    if (currentStep === 1) {
      // Save preferences
      setLoading(true);
      try {
        const selectedPrefs = Object.entries(preferences)
          .filter(([_, enabled]) => enabled)
          .map(([activity_type, _]) => ({
            activity_type,
            enabled: true,
            notification_enabled: true
          }));

        await Promise.all(
          selectedPrefs.map(pref => apiClient.createPreference(pref))
        );
      } catch (error) {
        console.error('Failed to save preferences:', error);
      } finally {
        setLoading(false);
      }
    }

    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSkip = () => {
    onComplete();
  };

  const currentStepData = steps[currentStep];

  return (
    <div className="modal-overlay">
      <div className="modal p-8 w-full max-w-4xl max-h-90vh overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-3">
            <span className="text-3xl">{currentStepData.icon}</span>
            <h1 className="text-2xl font-bold text-accent">
              {currentStepData.title}
            </h1>
          </div>
          <button
            onClick={handleSkip}
            className="btn btn-small btn-secondary"
          >
            Skip Tutorial
          </button>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-secondary">
              Step {currentStep + 1} of {steps.length}
            </span>
            <span className="text-sm text-secondary">
              {Math.round(((currentStep + 1) / steps.length) * 100)}% Complete
            </span>
          </div>
          <div className="w-full bg-tertiary-bg rounded-full h-2">
            <div
              className="bg-gradient-to-r from-accent to-neon-green h-2 rounded-full transition-all duration-500"
              style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Content */}
        <div className="mb-8 min-h-96">
          {currentStepData.content}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between pt-6 border-t border-border-color">
          <button
            onClick={handlePrevious}
            disabled={currentStep === 0}
            className="btn btn-secondary"
          >
            Previous
          </button>

          <div className="flex space-x-2">
            {steps.map((_, index) => (
              <div
                key={index}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentStep
                    ? 'bg-accent'
                    : index < currentStep
                    ? 'bg-neon-green'
                    : 'bg-border-color'
                }`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            disabled={loading}
            className="btn btn-primary"
          >
            {loading ? (
              <>
                <div className="spinner w-4 h-4 mr-2"></div>
                Saving...
              </>
            ) : currentStep === steps.length - 1 ? (
              'Get Started!'
            ) : (
              'Next'
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default OnboardingTutorial;
