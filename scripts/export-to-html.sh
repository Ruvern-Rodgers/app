#!/bin/bash

# Bozza Brands Website Export Script
# This script builds the React frontend and prepares it for deployment

set -e  # Exit on any error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Configuration
PROJECT_ROOT="/app"
FRONTEND_DIR="$PROJECT_ROOT/frontend"
BACKEND_DIR="$PROJECT_ROOT/backend"
EXPORT_DIR="$PROJECT_ROOT/public_html"
BUILD_DIR="$FRONTEND_DIR/build"

echo -e "${BLUE}🚀 Bozza Brands Website Export Script${NC}"
echo -e "${BLUE}======================================${NC}"
echo ""

# Function to print status
print_status() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

# Clean up previous exports
echo -e "${BLUE}🧹 Cleaning up previous exports...${NC}"
if [ -d "$EXPORT_DIR" ]; then
    rm -rf "$EXPORT_DIR"
    print_status "Removed previous export directory"
fi

# Create export directory
mkdir -p "$EXPORT_DIR"
print_status "Created export directory: $EXPORT_DIR"

# Navigate to frontend directory
cd "$FRONTEND_DIR"
print_status "Changed to frontend directory"

# Install dependencies if node_modules doesn't exist
if [ ! -d "node_modules" ]; then
    echo -e "${BLUE}📦 Installing frontend dependencies...${NC}"
    yarn install
    print_status "Frontend dependencies installed"
else
    print_status "Frontend dependencies already installed"
fi

# Build the React application
echo -e "${BLUE}🔨 Building React application for production...${NC}"
yarn build

if [ $? -eq 0 ]; then
    print_status "React build completed successfully"
else
    print_error "React build failed"
    exit 1
fi

# Copy built files to export directory
echo -e "${BLUE}📁 Copying built files to export directory...${NC}"
cp -r "$BUILD_DIR"/* "$EXPORT_DIR/"
print_status "Frontend files copied to $EXPORT_DIR"

# Create backend deployment files
echo -e "${BLUE}🔧 Preparing backend deployment files...${NC}"

# Copy backend files
mkdir -p "$EXPORT_DIR/api"
cp "$BACKEND_DIR/server.py" "$EXPORT_DIR/api/"
cp "$BACKEND_DIR/requirements.txt" "$EXPORT_DIR/api/"

# Create environment template
cat > "$EXPORT_DIR/api/.env.template" << EOF
# Backend Environment Variables Template
# Copy this file to .env and fill in your values

# MongoDB Configuration
MONGO_URL=mongodb://localhost:27017
DB_NAME=bozza_brands_db

# API Configuration
API_HOST=0.0.0.0
API_PORT=8001
EOF

# Create deployment README
cat > "$EXPORT_DIR/DEPLOYMENT_README.md" << 'EOF'
# Bozza Brands Website Deployment Guide

## Overview
This package contains the complete Bozza Brands website with both frontend (static files) and backend API.

## Frontend Deployment (Static Files)
The root directory contains the built React application that can be deployed to any static hosting service:

### Option 1: Web Server (Apache/Nginx)
- Copy all files from the root directory to your web server's document root
- Ensure your web server is configured to serve React Router routes (redirect all routes to index.html)

### Option 2: Static Hosting Services
- **Netlify**: Drag and drop the entire folder or connect to Git
- **Vercel**: Import the project or deploy via CLI
- **GitHub Pages**: Upload files to gh-pages branch
- **AWS S3**: Upload files to S3 bucket with static website hosting

### Web Server Configuration Example (Nginx)
```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /path/to/your/website;
    index index.html;

    # Handle React Router
    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

## Backend API Deployment
The `api/` directory contains the FastAPI backend that needs to be deployed separately.

### Requirements
- Python 3.8+
- MongoDB database
- Virtual environment (recommended)

### Installation Steps
1. Navigate to the `api/` directory
2. Create a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Set up environment variables:
   ```bash
   cp .env.template .env
   # Edit .env with your MongoDB connection string and other settings
   ```
5. Run the API server:
   ```bash
   uvicorn server:app --host 0.0.0.0 --port 8001
   ```

### Production Deployment Options
- **Heroku**: Use the included Procfile
- **DigitalOcean App Platform**: Configure as a Python app
- **AWS EC2**: Deploy with Gunicorn + Nginx
- **Docker**: Use the included Dockerfile

### Environment Variables
Configure these in your production environment:
- `MONGO_URL`: Your MongoDB connection string
- `DB_NAME`: Database name for the application

## Full Stack Deployment
For a complete deployment, you need:
1. Static hosting for the frontend files
2. Server/cloud service for the backend API
3. MongoDB database (Atlas, self-hosted, or cloud service)
4. Update the frontend's `REACT_APP_BACKEND_URL` to point to your deployed API

## Domain Configuration
1. Point your domain to the static hosting service
2. Configure CORS in the backend to allow requests from your domain
3. Update the frontend environment variables with your production API URL

## SSL Certificate
Ensure both frontend and backend are served over HTTPS in production.

## Monitoring and Maintenance
- Set up monitoring for the API server
- Configure database backups
- Monitor website performance and uptime
EOF

# Create Procfile for Heroku deployment
cat > "$EXPORT_DIR/api/Procfile" << EOF
web: uvicorn server:app --host=0.0.0.0 --port=\$PORT
EOF

# Create Dockerfile for containerized deployment
cat > "$EXPORT_DIR/api/Dockerfile" << 'EOF'
FROM python:3.9-slim

WORKDIR /app

# Copy requirements and install dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy application code
COPY server.py .

# Expose port
EXPOSE 8001

# Run the application
CMD ["uvicorn", "server:app", "--host", "0.0.0.0", "--port", "8001"]
EOF

# Create docker-compose.yml for local development
cat > "$EXPORT_DIR/docker-compose.yml" << 'EOF'
version: '3.8'

services:
  frontend:
    image: nginx:alpine
    ports:
      - "80:80"
    volumes:
      - ./:/usr/share/nginx/html:ro
      - ./nginx.conf:/etc/nginx/conf.d/default.conf:ro
    depends_on:
      - backend

  backend:
    build: ./api
    ports:
      - "8001:8001"
    environment:
      - MONGO_URL=mongodb://mongodb:27017
      - DB_NAME=bozza_brands_db
    depends_on:
      - mongodb

  mongodb:
    image: mongo:5
    ports:
      - "27017:27017"
    volumes:
      - mongodb_data:/data/db

volumes:
  mongodb_data:
EOF

# Create Nginx configuration for Docker
cat > "$EXPORT_DIR/nginx.conf" << 'EOF'
server {
    listen 80;
    server_name localhost;
    root /usr/share/nginx/html;
    index index.html;

    # Handle React Router
    location / {
        try_files $uri $uri/ /index.html;
    }

    # Proxy API requests to backend
    location /api {
        proxy_pass http://backend:8001;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
EOF

print_status "Backend deployment files created"

# Create a simple deployment script
cat > "$EXPORT_DIR/deploy.sh" << 'EOF'
#!/bin/bash

# Simple deployment script for Bozza Brands website

echo "🚀 Bozza Brands Deployment Script"
echo "================================="

# Check if we're in the right directory
if [ ! -f "index.html" ]; then
    echo "❌ Error: index.html not found. Please run this script from the website directory."
    exit 1
fi

# Option 1: Deploy to local web server
if [ "$1" = "local" ]; then
    echo "📁 Deploying to local web server..."
    sudo cp -r * /var/www/html/
    echo "✅ Deployed to /var/www/html/"
    exit 0
fi

# Option 2: Deploy using Docker
if [ "$1" = "docker" ]; then
    echo "🐳 Deploying with Docker..."
    docker-compose up -d
    echo "✅ Deployed with Docker Compose"
    echo "🌐 Website available at: http://localhost"
    echo "🔧 API available at: http://localhost:8001"
    exit 0
fi

# Show usage
echo "Usage:"
echo "  ./deploy.sh local    - Deploy to local web server"
echo "  ./deploy.sh docker   - Deploy using Docker Compose"
echo ""
echo "For other deployment options, see DEPLOYMENT_README.md"
EOF

chmod +x "$EXPORT_DIR/deploy.sh"

# Create build info file
cat > "$EXPORT_DIR/BUILD_INFO.txt" << EOF
Bozza Brands Website Build Information
=====================================

Build Date: $(date)
Build Environment: $(uname -a)
Node Version: $(node --version)
Yarn Version: $(yarn --version)
Python Version: $(python3 --version)

Frontend Build: React Production Build
Backend: FastAPI with MongoDB
Services: IT Managed Services, Social Media, Web Design, Event Management

Deployment Options:
- Static hosting for frontend
- Server deployment for backend API
- Docker containerization available
- Full deployment guide in DEPLOYMENT_README.md
EOF

# Generate file listing
echo -e "${BLUE}📋 Generating file listing...${NC}"
find "$EXPORT_DIR" -type f | sort > "$EXPORT_DIR/FILE_LIST.txt"

# Calculate total size
TOTAL_SIZE=$(du -sh "$EXPORT_DIR" | cut -f1)

# Final summary
echo ""
echo -e "${GREEN}🎉 Export completed successfully!${NC}"
echo -e "${GREEN}=================================${NC}"
echo ""
echo -e "${BLUE}📁 Export Location:${NC} $EXPORT_DIR"
echo -e "${BLUE}📊 Total Size:${NC} $TOTAL_SIZE"
echo -e "${BLUE}📋 Files Created:${NC} $(find "$EXPORT_DIR" -type f | wc -l) files"
echo ""
echo -e "${YELLOW}📖 Next Steps:${NC}"
echo "1. Review the DEPLOYMENT_README.md for deployment options"
echo "2. Configure your backend environment variables"
echo "3. Deploy the frontend to your static hosting service"
echo "4. Deploy the backend API to your server"
echo "5. Update CORS and API URLs for production"
echo ""
echo -e "${GREEN}✨ Your Bozza Brands website is ready for deployment!${NC}"
EOF
    </file>