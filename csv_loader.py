import csv
import sqlite3
from database import DB_PATH

def csv_loader(path: str, path_date: str):
    try:
        with open(path, encoding="utf-8") as f:
                db = sqlite3.connect(DB_PATH)
                count_event = 0
                event = csv.DictReader(f)
                for row in event:
                    events = {
                        "title": row["title"].strip(),
                        "description": row.get("description", "").strip(),
                        "price": int(row.get("price") or 0),
                        "category": row["category"].strip(),
                        "region": row["region"].strip(),
                        "duration": row["duration"].strip(),
                        "image": row["image"].strip(),
                    }

                    db.execute("""INSERT INTO events (title, description, price, category, region, duration, image)
                               VALUES (:title, :description, :price, :category, :region, :duration, :image)
                    """, events)
                    count_event += 1
                db.commit()
                print(f"Добавленно {count_event} строк")
    finally:
        db.close()






    try:
        with open(path_date, encoding="utf-8") as f:
                db = sqlite3.connect(DB_PATH)
                count_event_dates = 0
                event_date = csv.DictReader(f)
                for row in event_date:
                    dates = {
                         "event_id": int(row.get("event_id")),
                         "event_date": row["event_date"],
                         "max_booking": int(row["max_booking"]),
                         "booked": int(row["booked"]),
                    }

                    db.execute("""INSERT INTO event_dates (event_id, event_date, max_booking, booked)
                              VALUES (:event_id, :event_date, :max_booking, :booked)
                    """, dates)
                    count_event_dates += 1
                db.commit()
                print(f"Добавленно {count_event_dates} строк")
    finally:
        db.close()


csv_loader("data/events.csv", "data/event_dates.csv")