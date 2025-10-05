'use strict';

const { useState, useEffect } = React;

// --- Child Component: ToggleSwitch (No changes here) ---
const ToggleSwitch = ({ label, checked, onChange }) => {
  return (
    <div className="toggle-switch-container">
      <span>{label}</span>
      <label className="toggle-switch">
        <input type="checkbox" checked={checked} onChange={onChange} />
        <span className="slider round"></span>
      </label>
    </div>
  );
};

// --- Child Component: SettingsPanel (No changes here) ---
const SettingsPanel = ({ isOpen, onClose, settings, updateSettings }) => {
  const handleSettingChange = (settingKey, value) => {
    updateSettings(prev => ({ ...prev, [settingKey]: value }));
  };

  return (
    <div className={`settings-panel ${isOpen ? 'open' : ''}`}>
      <div className="settings-header">
        <h2>Settings</h2>
        <button onClick={onClose} className="close-btn">&times;</button>
      </div>
      <div className="settings-content">
        <div className="settings-group">
          <h3>Preferences</h3>
          <div className="setting-row">
            <span>Units</span>
            <select value={settings.units} onChange={(e) => handleSettingChange('units', e.target.value)}>
              <option value="celsius">Celsius (°C)</option>
              <option value="fahrenheit">Fahrenheit (°F)</option>
            </select>
          </div>
        </div>
        <div className="settings-group">
          <h3>Theme & Display</h3>
          <ToggleSwitch
            label="Dark Mode"
            checked={settings.darkMode}
            onChange={() => handleSettingChange('darkMode', !settings.darkMode)}
          />
          <ToggleSwitch
            label="Animations"
            checked={settings.animations}
            onChange={() => handleSettingChange('animations', !settings.animations)}
          />
        </div>
        <div className="settings-group">
          <h3>Notifications</h3>
          <ToggleSwitch
            label="Severe Weather Alerts"
            checked={settings.severeAlerts}
            onChange={() => handleSettingChange('severeAlerts', !settings.severeAlerts)}
          />
        </div>
        <div className="settings-group about-section">
          <p>EventWeather Planner v1.0</p>
          <button className="logout-btn">Logout</button>
        </div>
      </div>
    </div>
  );
};

// --- Main App Component (This is where the changes are) ---
const App = () => {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [settings, setSettings] = useState({
    units: 'celsius',
    darkMode: true,
    animations: true,
    severeAlerts: true,
  });

  useEffect(() => {
    const savedSettings = localStorage.getItem('appSettings');
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('appSettings', JSON.stringify(settings));
    if (settings.darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [settings]);

  return (
    <div>
      {/* NEW: A proper header for the app */}
      <header className="app-header">
        <h1>Dashboard</h1>
        {/* NEW: A button with a gear icon emoji */}
        <button className="settings-btn" onClick={() => setIsSettingsOpen(true)}>
          ⚙️
        </button>
      </header>

      {/* The SettingsPanel component remains the same */}
      <SettingsPanel
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        updateSettings={setSettings}
      />
      
      {/* You can add the rest of your app's content below the header */}
    </div>
  );
};

// --- Render the App to the page (No changes here) ---
const domContainer = document.querySelector('#root');
const root = ReactDOM.createRoot(domContainer);
root.render(<App />);