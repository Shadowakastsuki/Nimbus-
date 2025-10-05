#!/bin/bash

# Cyberpunk Event Planner - Quick Start Script
echo "🚀 Starting Cyberpunk Event Planner Demo..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if .env file exists
if [ ! -f ".env" ]; then
    print_warning ".env file not found. Creating from template..."
    cp .env.example .env
    print_warning "Please edit .env file with your Supabase credentials before continuing."
    print_warning "Press any key to continue after updating .env..."
    read -n 1 -s
fi

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    print_status "Installing Node.js dependencies..."
    npm install
    if [ $? -eq 0 ]; then
        print_success "Node.js dependencies installed"
    else
        print_error "Failed to install Node.js dependencies"
        exit 1
    fi
fi

# Check if Python dependencies are installed
print_status "Checking Python dependencies..."
python3 -c "import fastapi, uvicorn, supabase" 2>/dev/null
if [ $? -ne 0 ]; then
    print_status "Installing Python dependencies..."
    pip install -r requirements.txt
    if [ $? -eq 0 ]; then
        print_success "Python dependencies installed"
    else
        print_error "Failed to install Python dependencies"
        exit 1
    fi
fi

# Function to start backend
start_backend() {
    print_status "Starting FastAPI backend on port 8000..."
    cd backend 2>/dev/null || true
    uvicorn main:app --reload --port 8000 &
    BACKEND_PID=$!
    cd .. 2>/dev/null || true
    sleep 3
    
    # Check if backend is running
    curl -s http://localhost:8000/health > /dev/null
    if [ $? -eq 0 ]; then
        print_success "Backend started successfully (PID: $BACKEND_PID)"
    else
        print_error "Backend failed to start"
        return 1
    fi
}

# Function to start frontend
start_frontend() {
    print_status "Starting React frontend on port 3000..."
    npm start &
    FRONTEND_PID=$!
    sleep 5
    
    # Check if frontend is running
    curl -s http://localhost:3000 > /dev/null
    if [ $? -eq 0 ]; then
        print_success "Frontend started successfully (PID: $FRONTEND_PID)"
    else
        print_error "Frontend failed to start"
        return 1
    fi
}

# Function to cleanup on exit
cleanup() {
    print_status "Shutting down servers..."
    if [ ! -z "$BACKEND_PID" ]; then
        kill $BACKEND_PID 2>/dev/null
        print_success "Backend stopped"
    fi
    if [ ! -z "$FRONTEND_PID" ]; then
        kill $FRONTEND_PID 2>/dev/null
        print_success "Frontend stopped"
    fi
    exit 0
}

# Set trap to cleanup on script exit
trap cleanup SIGINT SIGTERM EXIT

# Start services
print_status "🌟 Initializing Cyberpunk Event Planner..."
echo ""

# Start backend
start_backend
if [ $? -ne 0 ]; then
    print_error "Failed to start backend. Check your .env configuration."
    exit 1
fi

# Start frontend
start_frontend
if [ $? -ne 0 ]; then
    print_error "Failed to start frontend."
    exit 1
fi

# Success message
echo ""
print_success "🚀 Cyberpunk Event Planner is running!"
echo ""
echo -e "${BLUE}📱 Frontend:${NC} http://localhost:3000"
echo -e "${BLUE}🔧 Backend API:${NC} http://localhost:8000"
echo -e "${BLUE}📚 API Docs:${NC} http://localhost:8000/docs"
echo ""
print_status "Press Ctrl+C to stop all servers"
echo ""

# Keep script running
while true; do
    sleep 1
done
