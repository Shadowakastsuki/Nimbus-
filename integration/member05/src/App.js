import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './styles/index.css';
import './styles/components.css';

// Import components
import Navigation from './components/Navigation';
import LoginForm from './components/LoginForm';
import SignupForm from './components/SignupForm';
import ProfilePage from './components/ProfilePage';
import EventsPage from './components/EventsPage';
import OnboardingTutorial from './components/OnboardingTutorial';
import LoadingSpinner from './components/LoadingSpinner';

// Import utilities
import apiClient from './utils/api';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showOnboarding, setShowOnboarding] = useState(false);

  useEffect(() => {
    // Check if user is already logged in
    const token = localStorage.getItem('access_token');
    if (token) {
      apiClient.setToken(token);
      loadUserProfile();
    } else {
      setLoading(false);
    }
  }, []);

  const loadUserProfile = async () => {
    try {
      const profile = await apiClient.getProfile();
      setUser(profile);
      
      // Check if this is a new user (show onboarding)
      const hasSeenOnboarding = localStorage.getItem('hasSeenOnboarding');
      if (!hasSeenOnboarding) {
        setShowOnboarding(true);
      }
    } catch (error) {
      console.error('Failed to load user profile:', error);
      // Token might be invalid, clear it
      apiClient.setToken(null);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (credentials) => {
    try {
      const response = await apiClient.login(credentials);
      setUser(response.user);
      
      // Check if this is a new user
      const hasSeenOnboarding = localStorage.getItem('hasSeenOnboarding');
      if (!hasSeenOnboarding) {
        setShowOnboarding(true);
      }
      
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const handleSignup = async (userData) => {
    try {
      const response = await apiClient.signup(userData);
      setUser(response.user);
      setShowOnboarding(true); // Always show onboarding for new users
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const handleLogout = async () => {
    try {
      await apiClient.logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setUser(null);
      localStorage.removeItem('hasSeenOnboarding');
    }
  };

  const handleOnboardingComplete = () => {
    setShowOnboarding(false);
    localStorage.setItem('hasSeenOnboarding', 'true');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <Router>
      <div className="App min-h-screen">
        {/* Show onboarding tutorial for new users */}
        {showOnboarding && user && (
          <OnboardingTutorial 
            user={user}
            onComplete={handleOnboardingComplete}
          />
        )}

        {/* Main application */}
        {user ? (
          <>
            <Navigation user={user} onLogout={handleLogout} />
            <main className="container mx-auto px-4 py-8">
              <Routes>
                <Route 
                  path="/profile" 
                  element={<ProfilePage user={user} setUser={setUser} />} 
                />
                <Route 
                  path="/events" 
                  element={<EventsPage user={user} />} 
                />
                <Route 
                  path="/" 
                  element={<Navigate to="/profile" replace />} 
                />
              </Routes>
            </main>
          </>
        ) : (
          <div className="min-h-screen flex items-center justify-center p-4">
            <div className="w-full max-w-md">
              <Routes>
                <Route 
                  path="/signup" 
                  element={<SignupForm onSignup={handleSignup} />} 
                />
                <Route 
                  path="/*" 
                  element={<LoginForm onLogin={handleLogin} />} 
                />
              </Routes>
            </div>
          </div>
        )}
      </div>
    </Router>
  );
}

export default App;
