from fastapi import APIRouter, Depends, HTTPException
from database import get_db
from schemas import BookingCreate, BookingOut

booking = APIRouter(prefix="/api/bookings", tags=["bookings"])

@booking.post("", response_model=BookingOut, status_code=201)
def create_booking(data: BookingCreate, db=Depends(get_db)):
    if data.people < 1:
        raise HTTPException(status_code=400, detail="People must be more than 0")

    date_row = db.execute(
        "SELECT * FROM event_dates WHERE id = ?",
        (data.event_date_id,)
    ).fetchone()
    if date_row is None:
        raise HTTPException(status_code=404, detail="Event date not found")

    user_row = db.execute(
        "SELECT * FROM users WHERE id = ?",
        (data.user_id,)
    ).fetchone()
    if user_row is None:
        raise HTTPException(status_code=404, detail="User not found")

    free_places = date_row["max_booking"] - date_row["booked"]
    if data.people > free_places:
        raise HTTPException(status_code=400, detail="Not enough free places")

    db.execute(
        "UPDATE event_dates SET booked = booked + ? WHERE id = ?",
        (data.people, data.event_date_id)
    )
    cursor = db.execute(
        "INSERT INTO bookings (event_date_id, user_id, status) VALUES (?, ?, ?)",
        (data.event_date_id, data.user_id, "created")
    )
    db.commit()

    return {
        "id": cursor.lastrowid,
        "event_date_id": data.event_date_id,
        "user_id": data.user_id,
        "status": "created",
    }

@booking.get("/{booking_id}", response_model=BookingOut)
def get_booking(booking_id: int, db=Depends(get_db)):
    row = db.execute(
        "SELECT * FROM bookings WHERE id = ?",
        (booking_id,)
    ).fetchone()
    if row is None:
        raise HTTPException(status_code=404, detail="Booking not found")

    return dict(row)