from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
from database import init_db
from backend.routers.bookings import booking
from backend.routers.events import event 
from backend.routers.auth import auth

app = FastAPI(title="Kavkaz Travel")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

app.include_router(event)
app.include_router(booking)
app.include_router(auth)