from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class ContactMessage(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    phone: str
    message: Optional[str] = None
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ContactMessageCreate(BaseModel):
    name: str
    phone: str
    message: Optional[str] = None

class Product(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str
    name: str
    category: str
    description: str
    image_url: str
    price_text: str = "Price on Request"

class Testimonial(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str
    name: str
    message: str
    rating: int

class FestiveOffer(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str
    title: str
    description: str
    festival: str
    image_url: str


# Routes
@api_router.get("/")
async def root():
    return {"message": "Welcome to Shakti Sweets API"}


@api_router.get("/products", response_model=List[Product])
async def get_products():
    """Get all products with categories"""
    products = [
        {
            "id": "1",
            "name": "Kaju Katli",
            "category": "Kaju Sweets",
            "description": "Premium cashew fudge, delicately crafted with pure ghee",
            "image_url": "https://images.pexels.com/photos/10514163/pexels-photo-10514163.jpeg",
            "price_text": "Price on Request"
        },
        {
            "id": "2",
            "name": "Kaju Roll",
            "category": "Kaju Sweets",
            "description": "Rolled cashew delight with traditional flavor",
            "image_url": "https://images.pexels.com/photos/36236282/pexels-photo-36236282.jpeg",
            "price_text": "Price on Request"
        },
        {
            "id": "3",
            "name": "Rasgulla",
            "category": "Bengali Sweets",
            "description": "Soft spongy cottage cheese balls soaked in sugar syrup",
            "image_url": "https://images.unsplash.com/photo-1606491048934-23cf3a24e87a",
            "price_text": "Price on Request"
        },
        {
            "id": "4",
            "name": "Cham Cham",
            "category": "Bengali Sweets",
            "description": "Traditional Bengali sweet with coconut coating",
            "image_url": "https://images.pexels.com/photos/5878321/pexels-photo-5878321.jpeg",
            "price_text": "Price on Request"
        },
        {
            "id": "5",
            "name": "Peda",
            "category": "Milk Sweets",
            "description": "Soft milk-based sweet with cardamom flavor",
            "image_url": "https://images.unsplash.com/photo-1678469802106-e9e9f29e5e06",
            "price_text": "Price on Request"
        },
        {
            "id": "6",
            "name": "Kalakand",
            "category": "Milk Sweets",
            "description": "Rich milk cake with authentic taste",
            "image_url": "https://images.pexels.com/photos/12735056/pexels-photo-12735056.jpeg",
            "price_text": "Price on Request"
        },
        {
            "id": "7",
            "name": "Gulab Jamun",
            "category": "Fried Sweets",
            "description": "Deep-fried milk dumplings in rose-flavored syrup",
            "image_url": "https://images.unsplash.com/photo-1727018427695-35a6048c91e7",
            "price_text": "Price on Request"
        },
        {
            "id": "8",
            "name": "Imarti",
            "category": "Fried Sweets",
            "description": "Crispy orange swirls dipped in sugar syrup",
            "image_url": "https://images.unsplash.com/photo-1631452180519-c014fe946bc7",
            "price_text": "Price on Request"
        },
        {
            "id": "9",
            "name": "Premium Gift Box",
            "category": "Special",
            "description": "Assorted premium sweets perfect for gifting",
            "image_url": "https://static.prod-images.emergentagent.com/jobs/5c0df1ec-2082-4c18-a992-fbbee428baf0/images/f9b208839a57b78efcb459f8c402aaa135319bd3ce0dadfe2b8fa4bd4107edc6.png",
            "price_text": "Price on Request"
        }
    ]
    return products


@api_router.get("/products/category/{category}", response_model=List[Product])
async def get_products_by_category(category: str):
    """Get products by category"""
    all_products = await get_products()
    return [p for p in all_products if p['category'] == category]


@api_router.get("/testimonials", response_model=List[Testimonial])
async def get_testimonials():
    """Get customer testimonials"""
    testimonials = [
        {
            "id": "1",
            "name": "Rajesh Kumar",
            "message": "Best sweets in Shamli! Their Kaju Katli is absolutely divine. Been buying from them for 10 years.",
            "rating": 5
        },
        {
            "id": "2",
            "name": "Priya Sharma",
            "message": "Authentic taste and fresh sweets every time. Perfect for all occasions!",
            "rating": 5
        },
        {
            "id": "3",
            "name": "Amit Verma",
            "message": "Trusted shop for our family gatherings. Quality and taste is unmatched in the region.",
            "rating": 5
        }
    ]
    return testimonials


@api_router.get("/festive-offers", response_model=List[FestiveOffer])
async def get_festive_offers():
    """Get current festive offers"""
    offers = [
        {
            "id": "1",
            "title": "Diwali Special",
            "description": "Premium gift boxes with assorted sweets. Perfect for sharing joy this festive season.",
            "festival": "Diwali",
            "image_url": "https://images.pexels.com/photos/5878321/pexels-photo-5878321.jpeg"
        },
        {
            "id": "2",
            "title": "Wedding Collection",
            "description": "Elegant sweet boxes for your special day. Custom orders available.",
            "festival": "Wedding",
            "image_url": "https://static.prod-images.emergentagent.com/jobs/5c0df1ec-2082-4c18-a992-fbbee428baf0/images/f9b208839a57b78efcb459f8c402aaa135319bd3ce0dadfe2b8fa4bd4107edc6.png"
        },
        {
            "id": "3",
            "title": "Holi Celebration",
            "description": "Colorful and delicious sweets to celebrate the festival of colors.",
            "festival": "Holi",
            "image_url": "https://images.pexels.com/photos/36236282/pexels-photo-36236282.jpeg"
        }
    ]
    return offers


@api_router.post("/contact", response_model=ContactMessage)
async def create_contact_message(input: ContactMessageCreate):
    """Submit a contact form message"""
    contact_obj = ContactMessage(**input.model_dump())
    
    # Convert to dict and serialize datetime to ISO string for MongoDB
    doc = contact_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.contact_messages.insert_one(doc)
    return contact_obj


@api_router.get("/contact", response_model=List[ContactMessage])
async def get_contact_messages():
    """Get all contact messages (admin use)"""
    messages = await db.contact_messages.find({}, {"_id": 0}).to_list(1000)
    
    # Convert ISO string timestamps back to datetime objects
    for msg in messages:
        if isinstance(msg['timestamp'], str):
            msg['timestamp'] = datetime.fromisoformat(msg['timestamp'])
    
    return messages


# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()