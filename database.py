import sqlite3

DB_PATH = "data/tourism.db"

SCHEMAS_SQL = """
CREATE TABLE IF NOT EXISTS events (
    id INTEGER PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT DEFAULT '',
    price INTEGER NOT NULL,
    category TEXT DEFAULT 'other',
    region TEXT NOT NULL,
    duration TIME DEFAULT '01:00:00',
    image VARCHAR(255) DEFAULT ''
);

CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    password TEXT NOT NULL,
    call_number TEXT NOT NULL
);


CREATE TABLE IF NOT EXISTS event_dates (
    id INTEGER PRIMARY KEY,
    event_id INTEGER NOT NULL REFERENCES events(id),
    event_date TIMESTAMP NOT NULL,
    max_booking INTEGER NOT NULL,
    booked INTEGER DEFAULT 0
);


CREATE TABLE IF NOT EXISTS bookings (
    id INTEGER PRIMARY KEY,
    event_date_id INTEGER NOT NULL REFERENCES  event_dates(id),
    user_id INTEGER NOT NULL REFERENCES users(id),
    status TEXT NOT NULL
);
"""


def init_db():
    db = sqlite3.connect(DB_PATH)
    db.executescript(SCHEMAS_SQL)
    db.commit()
    db.close()




def get_db():
    db = sqlite3.connect(DB_PATH, check_same_thread=False)
    db.row_factory = sqlite3.Row
    db.execute("PRAGMA foreign_keys = ON;")
    try:
        yield db
    finally:
        db.close()



if __name__ == "__main__":
    init_db()