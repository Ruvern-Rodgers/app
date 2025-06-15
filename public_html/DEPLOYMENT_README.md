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
