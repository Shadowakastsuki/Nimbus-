#!/bin/bash

# Nimbus Local Server Starter
echo "🚀 Starting Nimbus Local Development Server"
echo "============================================"

# Check if Python is available
if command -v python3 &> /dev/null; then
    echo "✅ Python 3 found"
    PYTHON_CMD="python3"
elif command -v python &> /dev/null; then
    echo "✅ Python found"
    PYTHON_CMD="python"
else
    echo "❌ Python not found. Please install Python to run local server."
    exit 1
fi

# Check if port 3000 is available
if lsof -Pi :3000 -sTCP:LISTEN -t >/dev/null ; then
    echo "⚠️  Port 3000 is already in use"
    echo "🔄 Trying port 3001..."
    PORT=3001
else
    PORT=3000
fi

echo "🌐 Starting server on http://localhost:$PORT"
echo "📁 Serving files from: $(pwd)"
echo ""
echo "🎮 Access your Nimbus app at:"
echo "   👉 http://localhost:$PORT/nimbus.html"
echo ""
echo "📋 Other pages available:"
echo "   🏠 Home Dashboard: http://localhost:$PORT/home.html"
echo "   🔧 Admin Setup: http://localhost:$PORT/admin-test-setup.html"
echo "   🎯 Demo Creator: http://localhost:$PORT/create-demo-user.html"
echo "   🧪 Google Auth Test: http://localhost:$PORT/test-google-auth.html"
echo ""
echo "⚠️  IMPORTANT: Update your Google OAuth redirect URLs to:"
echo "   👉 http://localhost:$PORT/home.html"
echo ""
echo "🛑 Press Ctrl+C to stop the server"
echo "============================================"

# Start the Python HTTP server
$PYTHON_CMD -m http.server $PORT
