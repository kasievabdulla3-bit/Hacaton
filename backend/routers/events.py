from fastapi import APIRouter, Depends, HTTPException
from database import get_db
from schemas import EventOut, EventDetailOut

event = APIRouter(prefix="/api/events", tags=["events"])

def rows_to_events(rows):
    return [dict(row) for row in rows]

@event.get("", response_model=list[EventOut])
def get_events(db=Depends(get_db), region: str | None = None, category: str | None = None, search: str | None = None):
    sql = """
        SELECT e.*, d.id AS event_date_id, d.event_date, d.max_booking, d.booked
        FROM events e
        JOIN event_dates d ON d.event_id = e.id
        WHERE 1=1
    """
    params = []

    if category == "Природа":
        category = "mount"
    if category == "Города":
        category = "city"

    if category:
        sql += " AND e.category = ?"
        params.append(category)
    if region:
        sql += " AND e.region = ?"
        params.append(region)
    if search:
        sql += " AND (lower(e.title) LIKE ? OR lower(e.description) LIKE ?)"
        s = f"%{search.lower()}%"
        params.extend([s, s])

    rows = db.execute(sql, params).fetchall()
    events = rows_to_events(rows)

    if search:
        s = search.lower()
        events = [
            e for e in events
            if s in e["title"].lower() or s in e["description"].lower()
        ]

    return events


@event.get("/{event_id}", response_model=EventDetailOut)
def get_event(event_id: int, db=Depends(get_db)):
    rows = db.execute(
        """
        SELECT e.*, d.id AS event_date_id, d.event_date, d.max_booking, d.booked
        FROM events e
        JOIN event_dates d ON d.event_id = e.id
        WHERE e.id = ?
        ORDER BY d.event_date
        """,
        (event_id,)
    ).fetchall()

    if not rows:
        raise HTTPException(status_code=404, detail="Event not found")

    events = rows_to_events(rows)
    result = events[0].copy()
    result["dates"] = [
        {
            "id": item["event_date_id"],
            "event_date": item["event_date"],
            "max_booking": item["max_booking"],
            "booked": item["booked"],
        }
        for item in events
    ]
    return result