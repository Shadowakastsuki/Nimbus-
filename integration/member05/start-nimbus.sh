#!/bin/bash

echo "🚀 Starting Nimbus - Cyberpunk Event Planner"
echo "============================================="

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: Please run this script from the project root directory"
    exit 1
fi

# Check if .env file exists
if [ ! -f ".env" ]; then
    echo "❌ Error: .env file not found. Please create it with your Supabase credentials."
    exit 1
fi

echo "📋 Checking dependencies..."

# Check Python dependencies
if ! python3 -c "import fastapi, uvicorn, supabase" 2>/dev/null; then
    echo "📦 Installing Python dependencies..."
    python3 -m pip install -r requirements.txt
fi

echo "✅ Dependencies ready!"

echo ""
echo "🌐 Starting Nimbus application..."
echo ""
echo "📍 Available URLs:"
echo "   • Backend API: http://localhost:8000"
echo "   • API Docs: http://localhost:8000/docs"
echo "   • Nimbus App: file://$(pwd)/nimbus.html"
echo ""
echo "🎮 Opening Nimbus in your browser..."

# Start backend server in background
cd backend
python3 -m uvicorn main:app --reload --port 8000 &
BACKEND_PID=$!
cd ..

# Wait a moment for server to start
sleep 3

# Test if backend is running
if wget -q --spider http://localhost:8000/health; then
    echo "✅ Backend server is running!"
else
    echo "❌ Backend server failed to start"
    kill $BACKEND_PID 2>/dev/null
    exit 1
fi

# Open the application in browser
if command -v xdg-open > /dev/null; then
    xdg-open "file://$(pwd)/nimbus.html"
elif command -v open > /dev/null; then
    open "file://$(pwd)/nimbus.html"
else
    echo "🌐 Please open this URL in your browser:"
    echo "   file://$(pwd)/nimbus.html"
fi

echo ""
echo "🎉 Nimbus is now running!"
echo ""
echo "💡 Features available:"
echo "   • Real Supabase authentication"
echo "   • Cyberpunk UI with animations"
echo "   • User dashboard and stats"
echo "   • Event management system"
echo "   • Weather integration"
echo ""
echo "🛑 To stop the server, press Ctrl+C"

# Keep script running and handle cleanup
trap "echo ''; echo '🛑 Stopping Nimbus...'; kill $BACKEND_PID 2>/dev/null; echo '✅ Nimbus stopped.'; exit 0" INT

# Wait for backend process
wait $BACKEND_PID
