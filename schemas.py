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
    event_date: datetime
    max_booking: int
