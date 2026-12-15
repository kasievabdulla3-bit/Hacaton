from fastapi import APIRouter, Depends, HTTPException
from database import get_db
from schemas import EventOut

event = APIRouter(prefix="/api/events", tags=["events"])

@event.get("", response_model=list[EventOut])
def get_events(db=Depends(get_db), region: str | None = None, category: str | None = None, search: str | None = None):
    sql = "SELECT * FROM events WHERE 1=1"
    params = []

    if category:
        sql += " AND category = ?"
        params.append(category)
    if region:
        sql += " AND region = ?"
        params.append(region)

        rows = db.execute(sql, params).fetchall()
        events = [dict(row) for row in rows]

    if search:
        s = search.lower()
        events = [e for e in events if s in e['title'].lower()]

    return events


    