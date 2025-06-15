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
