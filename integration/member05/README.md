# ⚡ Nimbus - Cyberpunk Event Planner

> **Built for Hackathon 2025** - A complete full-stack application showcasing the future of event planning with cyberpunk aesthetics and AI-powered personalization.

## 🌟 Features

### 🎯 Core Functionality
- **User Authentication**: Secure signup/login with Supabase
- **Onboarding Tutorial**: Multi-step guided setup for new users
- **Profile Dashboard**: Personalized stats, preferences, and insights
- **Event Management**: Create, discover, save, and organize events
- **Smart Alerts**: Weather-based notifications for saved events
- **Activity Preferences**: Customizable interests for personalized recommendations

### 🎨 Cyberpunk Aesthetics
- **Dark Theme**: Deep navy background (#1a1a2e) with neon accents
- **Neon Effects**: Glowing borders and hover animations
- **Futuristic Fonts**: Orbitron and Rajdhani for that sci-fi feel
- **Responsive Design**: Seamless experience across all devices

### 🤖 AI-Powered Personalization
- **Smart Recommendations**: Events tailored to user preferences
- **Weather Integration**: Alerts based on activity types and conditions
- **Usage Analytics**: Track user engagement and favorite activities
- **Adaptive UI**: Interface evolves based on user behavior

## 🛠️ Tech Stack

### Backend
- **FastAPI**: Modern Python web framework
- **Supabase**: PostgreSQL database with real-time features
- **Row Level Security**: Secure data access patterns
- **Pydantic**: Data validation and serialization

### Frontend
- **React 18**: Modern UI library with hooks
- **Custom CSS**: Hand-crafted cyberpunk styling
- **React Router**: Client-side routing
- **Real-time Updates**: Live data synchronization

### Database
- **PostgreSQL**: Robust relational database
- **Supabase Auth**: Built-in authentication system
- **Real-time Subscriptions**: Live data updates
- **RLS Policies**: Row-level security for data protection

## 🚀 Quick Start

### Option 1: Automated Setup (Recommended)
```bash
# Clone and navigate to project
git clone <repository-url>
cd cyberpunk-event-planner

# Run the automated setup script
./start-demo.sh
```

### Option 2: Manual Setup

#### Prerequisites
- **Node.js** (v16+): [Download here](https://nodejs.org/)
- **Python** (v3.8+): [Download here](https://python.org/)
- **Supabase Account**: [Sign up here](https://supabase.com/)

#### Installation Steps

1. **Install Dependencies**:
   ```bash
   # Node.js dependencies
   npm install

   # Python dependencies
   pip install -r requirements.txt
   ```

2. **Database Setup**:
   - Create a new Supabase project
   - Copy the SQL from `supabase_schema.sql`
   - Run it in your Supabase SQL Editor
   - Get your project URL and API keys
   - **Security Note**: Supabase manages JWT secrets automatically - no manual configuration needed

3. **Environment Configuration**:
   ```bash
   cp .env.example .env
   # Edit .env with your Supabase credentials
   ```

4. **Start Development Servers**:
   ```bash
   # Terminal 1 - Backend
   cd backend
   uvicorn main:app --reload --port 8000

   # Terminal 2 - Frontend
   npm start
   ```

5. **Access the Application**:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000
   - API Documentation: http://localhost:8000/docs

## 📁 Project Structure
```
cyberpunk-event-planner/
├── backend/
│   ├── main.py              # FastAPI application
│   ├── models.py            # Pydantic data models
│   ├── auth.py              # Authentication utilities
│   └── requirements.txt     # Python dependencies
├── src/
│   ├── components/          # React components
│   │   ├── ProfilePage.js   # User dashboard
│   │   ├── EventsPage.js    # Event discovery
│   │   ├── OnboardingTutorial.js # New user flow
│   │   └── ...              # Other components
│   ├── styles/              # CSS styling
│   │   ├── index.css        # Global styles
│   │   └── components.css   # Component styles
│   ├── utils/               # Utility functions
│   │   ├── api.js           # API client
│   │   └── personalization.js # AI features
│   └── App.js               # Main React application
├── public/
│   └── index.html           # HTML template
├── supabase_schema.sql      # Database schema
├── start-demo.sh            # Quick start script
├── TESTING_GUIDE.md         # Comprehensive testing guide
├── DEMO_SCRIPT.md           # Hackathon demo script
└── package.json             # Node.js dependencies
```

## 🎨 Design System

### Color Palette
- **Primary Background**: `#1a1a2e` (Dark Navy)
- **Secondary Background**: `#16213e` (Dark Blue)
- **Accent Blue**: `#00bfff` (Neon Blue)
- **Neon Green**: `#39ff14` (Success/Active)
- **Neon Pink**: `#ff1493` (Highlights)
- **Text Primary**: `#ffffff` (White)
- **Text Secondary**: `#b0b0b0` (Light Gray)

### Typography
- **Primary Font**: Orbitron (Futuristic headers)
- **Secondary Font**: Rajdhani (Body text)
- **Weights**: 400, 600, 700, 900

### Effects
- **Glow Effects**: CSS box-shadow with neon colors
- **Animations**: Fade-in, slide-up, glow-pulse
- **Transitions**: Smooth hover states and interactions

## 🧪 Testing & Demo

### Quick Test
```bash
# Run comprehensive tests
npm test

# Check backend health
curl http://localhost:8000/health

# Verify database connection
# Check Supabase dashboard
```

### Demo Preparation
1. **Load Sample Data**: Run SQL from `supabase_schema.sql`
2. **Test All Features**: Follow `TESTING_GUIDE.md`
3. **Practice Demo**: Use `DEMO_SCRIPT.md`

## 🚀 Deployment

### Environment Variables
```env
# Required for production
SUPABASE_URL=your_production_supabase_url
SUPABASE_ANON_KEY=your_production_anon_key
SECRET_KEY=your_secure_secret_key
REACT_APP_API_URL=your_production_api_url
```

### Build Commands
```bash
# Build frontend
npm run build

# Start production backend
uvicorn backend.main:app --host 0.0.0.0 --port 8000
```

## 🏆 Hackathon Highlights

### Built in One Session
- **Complete Full-Stack Application**
- **Modern Tech Stack**
- **Production-Ready Architecture**
- **Comprehensive Feature Set**

### Key Achievements
- ✅ **Authentication & Security**: Complete user management
- ✅ **Real-time Features**: Live updates and notifications
- ✅ **AI Personalization**: Smart recommendations and insights
- ✅ **Responsive Design**: Works on all devices
- ✅ **Cyberpunk Aesthetics**: Immersive visual experience

### Demo Ready Features
- 🎯 **Onboarding Flow**: Guided user setup
- 📊 **Analytics Dashboard**: User stats and insights
- 🔍 **Smart Discovery**: Preference-based filtering
- 🌤️ **Weather Integration**: Activity-based alerts
- ⭐ **Social Features**: Save and share events

## 📚 Documentation

- **[Testing Guide](TESTING_GUIDE.md)**: Comprehensive testing checklist
- **[Demo Script](DEMO_SCRIPT.md)**: 10-minute hackathon presentation
- **[Supabase Setup](SUPABASE_SETUP.md)**: Database configuration guide

## 🤝 Contributing

This project was built for a hackathon but is designed with production scalability in mind. Key areas for future enhancement:

- **Mobile App**: React Native implementation
- **Real Weather API**: Integration with weather services
- **Social Features**: User connections and event sharing
- **Advanced AI**: Machine learning recommendations
- **Performance**: Caching and optimization

## 📄 License

Built for educational and demonstration purposes. Feel free to use as inspiration for your own projects!

---

**🚀 Ready to jack into the event matrix? Welcome to the future! ⚡**

*Built with ❤️ for Hackathon 2025*
