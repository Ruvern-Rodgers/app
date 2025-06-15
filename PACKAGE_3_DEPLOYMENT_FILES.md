# 📦 BOZZA BRANDS PACKAGE - PART 3: DEPLOYMENT FILES

## 🐳 docker-compose.yml
```yaml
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
```

## 🌐 nginx.conf
```nginx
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
```

## 🚀 deploy.sh
```bash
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
```

## 📖 DEPLOYMENT_README.md
```markdown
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
```

## 📋 BUILD_INFO.txt
```txt
Bozza Brands Website Build Information
=====================================

Build Date: 2025-03-15
Build Environment: Linux Ubuntu 20.04
Node Version: v18.17.0
Yarn Version: 1.22.22
Python Version: Python 3.9.7

Frontend Build: React Production Build
Backend: FastAPI with MongoDB
Services: IT Managed Services, Social Media, Web Design, Event Management

Deployment Options:
- Static hosting for frontend
- Server deployment for backend API
- Docker containerization available
- Full deployment guide in DEPLOYMENT_README.md

Package Contents:
- Production-ready frontend (1.9MB)
- Complete backend API
- Deployment scripts and configurations
- Comprehensive documentation

Features:
- 4 service categories with 12 packages total
- Pricing range: R299-R25,000
- Professional electric blue theme
- Mobile-responsive design
- SEO-optimized structure
- Contact form with backend processing
```