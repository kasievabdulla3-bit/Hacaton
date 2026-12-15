
from pydantic import BaseModel
from datetime import datetime, time

class EventOut(BaseModel):
    id: int
    title: str
    description: str
    duration: time
    price: int
    region: str
    category: str
    image: str
    event_date_id: int
    event_date: datetime
    max_booking: int
    booked: int

class EventDateOut(BaseModel):
    id: int
    event_date: datetime
    max_booking: int
    booked: int

class EventDetailOut(EventOut):
    dates: list[EventDateOut]

class UserCreate(BaseModel):
    name: str
    password: str
    call_number: str

class UserLogin(BaseModel):
    call_number: str
    password: str

class UserOut(BaseModel):
    id: int
    name: str
    call_number: str

class BookingCreate(BaseModel):
    event_date_id: int
    user_id: int
    people: int = 1

class BookingOut(BaseModel):
    id: int
    event_date_id: int
    user_id: int
    status: str