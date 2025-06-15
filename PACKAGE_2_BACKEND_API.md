# 📦 BOZZA BRANDS PACKAGE - PART 2: BACKEND API

## 🔧 api/server.py
```python
from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
import uuid
from datetime import datetime
from enum import Enum

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI(title="Bozza Brands API", description="IT Managed Services, Social Media, Web Design & Event Management")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Enums
class ServiceType(str, Enum):
    IT_MANAGED = "it_managed"
    SOCIAL_MEDIA = "social_media"
    WEB_DESIGN = "web_design"
    EVENT_MANAGEMENT = "event_management"

class BusinessSize(str, Enum):
    SMALL = "small_business"
    ENTERPRISE = "enterprise"

# Models
class ServicePackage(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    description: str
    features: List[str]
    price_monthly: Optional[float] = None
    price_one_time: Optional[float] = None
    business_size: BusinessSize
    popular: bool = False

class Service(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    type: ServiceType
    title: str
    description: str
    packages: List[ServicePackage]
    icon: str

class ContactInquiry(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    phone: Optional[str] = None
    company: Optional[str] = None
    service_type: ServiceType
    package_id: Optional[str] = None
    message: str
    business_size: BusinessSize
    timestamp: datetime = Field(default_factory=datetime.utcnow)

class ContactInquiryCreate(BaseModel):
    name: str
    email: str
    phone: Optional[str] = None
    company: Optional[str] = None
    service_type: ServiceType
    package_id: Optional[str] = None
    message: str
    business_size: BusinessSize

class AboutInfo(BaseModel):
    company_name: str = "Bozza Brands"
    tagline: str = "Next-Gen IT Solutions & Digital Innovation"
    mission: str
    vision: str
    values: List[str]
    experience_years: int = 5
    clients_served: int = 100
    projects_completed: int = 250

# Initialize services data
async def initialize_services():
    """Initialize default services and packages"""
    
    # IT Managed Services
    it_packages = [
        ServicePackage(
            name="Essential Support",
            description="Perfect for small businesses getting started with professional IT management",
            features=[
                "24/7 Remote Monitoring",
                "Monthly Security Updates",
                "Email & Phone Support",
                "Basic Backup Solutions",
                "Antivirus Management",
                "Up to 10 Devices"
            ],
            price_monthly=299.00,
            business_size=BusinessSize.SMALL
        ),
        ServicePackage(
            name="Business Pro",
            description="Comprehensive IT management for growing small businesses",
            features=[
                "24/7 Remote Monitoring & Management",
                "Priority Support (4-hour response)",
                "Advanced Security Suite",
                "Cloud Backup & Recovery",
                "Network Infrastructure Management",
                "Up to 25 Devices",
                "Monthly IT Consulting"
            ],
            price_monthly=599.00,
            business_size=BusinessSize.SMALL,
            popular=True
        ),
        ServicePackage(
            name="Enterprise Shield",
            description="Advanced IT infrastructure management for large organizations",
            features=[
                "24/7 NOC Monitoring",
                "1-hour Priority Response",
                "Advanced Threat Protection",
                "Compliance Management",
                "Disaster Recovery Planning",
                "Unlimited Devices",
                "Dedicated Account Manager",
                "Custom Integration Support"
            ],
            price_monthly=1499.00,
            business_size=BusinessSize.ENTERPRISE
        )
    ]
    
    # Social Media Management
    social_packages = [
        ServicePackage(
            name="Starter Presence",
            description="Essential social media management for small businesses",
            features=[
                "2 Social Media Platforms",
                "8 Posts per Month",
                "Basic Content Creation",
                "Community Management",
                "Monthly Analytics Report"
            ],
            price_monthly=399.00,
            business_size=BusinessSize.SMALL
        ),
        ServicePackage(
            name="Growth Accelerator",
            description="Comprehensive social media strategy for expanding businesses",
            features=[
                "4 Social Media Platforms",
                "20 Posts per Month",
                "Custom Graphics & Videos",
                "Story & Reel Creation",
                "Advanced Analytics",
                "Paid Ad Management ($500 ad spend included)",
                "Weekly Strategy Calls"
            ],
            price_monthly=899.00,
            business_size=BusinessSize.SMALL,
            popular=True
        ),
        ServicePackage(
            name="Enterprise Dominance",
            description="Full-scale social media management for large organizations",
            features=[
                "Unlimited Social Platforms",
                "40+ Posts per Month",
                "Professional Video Production",
                "Influencer Partnerships",
                "Advanced Campaign Management",
                "Custom Analytics Dashboard",
                "Dedicated Social Media Team",
                "$2000 Ad Spend Included"
            ],
            price_monthly=2499.00,
            business_size=BusinessSize.ENTERPRISE
        )
    ]
    
    # Web Design Services
    web_packages = [
        ServicePackage(
            name="Professional Starter",
            description="Modern, responsive website for small businesses",
            features=[
                "5-Page Custom Website",
                "Mobile Responsive Design",
                "Basic SEO Optimization",
                "Contact Form Integration",
                "1 Year Hosting Included",
                "SSL Certificate",
                "Google Analytics Setup"
            ],
            price_one_time=2499.00,
            business_size=BusinessSize.SMALL
        ),
        ServicePackage(
            name="Business Premium",
            description="Advanced website with e-commerce capabilities",
            features=[
                "10-Page Custom Website",
                "E-commerce Integration",
                "Advanced SEO Package",
                "CMS Integration",
                "Payment Gateway Setup",
                "Social Media Integration",
                "2 Years Hosting Included",
                "Monthly Maintenance"
            ],
            price_one_time=4999.00,
            business_size=BusinessSize.SMALL,
            popular=True
        ),
        ServicePackage(
            name="Enterprise Solution",
            description="Custom web application with advanced functionality",
            features=[
                "Custom Web Application",
                "Advanced Backend Development",
                "API Integrations",
                "Custom Dashboard",
                "Multi-user Access Control",
                "Advanced Security Features",
                "Scalable Architecture",
                "24/7 Monitoring & Support"
            ],
            price_one_time=15000.00,
            business_size=BusinessSize.ENTERPRISE
        )
    ]
    
    # Event Management Services
    event_packages = [
        ServicePackage(
            name="Corporate Essentials",
            description="Professional event management for small corporate events",
            features=[
                "Event Planning & Coordination",
                "Venue Selection Assistance",
                "Vendor Management",
                "Basic AV Setup",
                "Registration Management",
                "Up to 50 Attendees"
            ],
            price_one_time=2999.00,
            business_size=BusinessSize.SMALL
        ),
        ServicePackage(
            name="Executive Experience",
            description="Comprehensive event management for important business events",
            features=[
                "Full Event Planning & Execution",
                "Premium Venue Coordination",
                "Catering Management",
                "Professional AV & Tech Setup",
                "Branding & Signage",
                "Live Streaming Capabilities",
                "Up to 200 Attendees"
            ],
            price_one_time=7999.00,
            business_size=BusinessSize.SMALL,
            popular=True
        ),
        ServicePackage(
            name="Enterprise Spectacle",
            description="Large-scale event management for major corporate events",
            features=[
                "Complete Event Production",
                "Multi-day Event Coordination",
                "VIP Experience Management",
                "Advanced Technology Integration",
                "Security Coordination",
                "Media & PR Management",
                "Custom Mobile App",
                "Unlimited Attendees"
            ],
            price_one_time=25000.00,
            business_size=BusinessSize.ENTERPRISE
        )
    ]
    
    services = [
        Service(
            type=ServiceType.IT_MANAGED,
            title="IT Managed Services",
            description="Comprehensive IT infrastructure management and support to keep your business running smoothly with cutting-edge technology solutions.",
            packages=it_packages,
            icon="🛡️"
        ),
        Service(
            type=ServiceType.SOCIAL_MEDIA,
            title="Social Media Management",
            description="Strategic social media management that builds your brand presence and engages your audience across all digital platforms.",
            packages=social_packages,
            icon="📱"
        ),
        Service(
            type=ServiceType.WEB_DESIGN,
            title="Web Design & Development",
            description="Modern, responsive websites and web applications that deliver exceptional user experiences and drive business growth.",
            packages=web_packages,
            icon="💻"
        ),
        Service(
            type=ServiceType.EVENT_MANAGEMENT,
            title="Event Management",
            description="Professional event planning and execution that creates memorable experiences and drives business success.",
            packages=event_packages,
            icon="🎯"
        )
    ]
    
    # Clear existing services and insert new ones
    await db.services.delete_many({})
    for service in services:
        await db.services.insert_one(service.dict())

# API Routes
@api_router.get("/")
async def root():
    return {"message": "Bozza Brands API - Next-Gen IT Solutions & Digital Innovation"}

@api_router.get("/services", response_model=List[Service])
async def get_services():
    services = await db.services.find().to_list(1000)
    return [Service(**service) for service in services]

@api_router.get("/services/{service_type}", response_model=Service)
async def get_service(service_type: ServiceType):
    service = await db.services.find_one({"type": service_type})
    if not service:
        raise HTTPException(status_code=404, detail="Service not found")
    return Service(**service)

@api_router.post("/contact", response_model=ContactInquiry)
async def create_contact_inquiry(inquiry: ContactInquiryCreate):
    inquiry_dict = inquiry.dict()
    inquiry_obj = ContactInquiry(**inquiry_dict)
    await db.contact_inquiries.insert_one(inquiry_obj.dict())
    return inquiry_obj

@api_router.get("/contact", response_model=List[ContactInquiry])
async def get_contact_inquiries():
    inquiries = await db.contact_inquiries.find().sort("timestamp", -1).to_list(1000)
    return [ContactInquiry(**inquiry) for inquiry in inquiries]

@api_router.get("/about")
async def get_about_info():
    about = await db.about.find_one()
    if not about:
        # Create default about info
        default_about = AboutInfo(
            mission="To empower businesses with cutting-edge IT solutions and digital innovation that drive growth and success in the modern digital landscape.",
            vision="To be the leading provider of next-generation IT services, transforming how businesses operate through technology excellence.",
            values=[
                "Innovation & Excellence",
                "Client-Centric Approach", 
                "Reliability & Trust",
                "Continuous Learning",
                "Results-Driven Solutions"
            ]
        )
        await db.about.insert_one(default_about.dict())
        return default_about.dict()
    
    # Remove the MongoDB ObjectId field before returning
    if "_id" in about:
        del about["_id"]
    return about

@api_router.get("/stats")
async def get_company_stats():
    return {
        "experience_years": 5,
        "clients_served": 100,
        "projects_completed": 250,
        "services_offered": 4,
        "uptime_guarantee": "99.9%"
    }

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("startup")
async def startup_event():
    await initialize_services()
    logger.info("Bozza Brands API started successfully")

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
```

## 📋 api/requirements.txt
```txt
fastapi==0.110.1
uvicorn==0.25.0
boto3>=1.34.129
requests-oauthlib>=2.0.0
cryptography>=42.0.8
python-dotenv>=1.0.1
pymongo==4.5.0
pydantic>=2.6.4
email-validator>=2.2.0
pyjwt>=2.10.1
passlib>=1.7.4
tzdata>=2024.2
motor==3.3.1
pytest>=8.0.0
black>=24.1.1
isort>=5.13.2
flake8>=7.0.0
mypy>=1.8.0
python-jose>=3.3.0
requests>=2.31.0
pandas>=2.2.0
numpy>=1.26.0
python-multipart>=0.0.9
jq>=1.6.0
typer>=0.9.0
```

## 🔧 api/.env.template
```env
# Backend Environment Variables Template
# Copy this file to .env and fill in your values

# MongoDB Configuration
MONGO_URL=mongodb://localhost:27017
DB_NAME=bozza_brands_db

# API Configuration
API_HOST=0.0.0.0
API_PORT=8001
```

## 🐳 api/Dockerfile
```dockerfile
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
```

## ⚡ api/Procfile
```txt
web: uvicorn server:app --host=0.0.0.0 --port=$PORT
```