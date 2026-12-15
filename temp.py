import sqlite3
from database import DB_PATH

db = sqlite3.connect(DB_PATH)
db.executescript("""
    INSERT INTO events (id, title, description, price, category, region, duration) VALUES
    (1, 'Экскурсия в Приэльбрусье', 'Поездка к подножию Эльбруса с подъемом на канатной дороге и прогулкой по поляне Нарзанов.', 3500, 'tours', 'Кабардино-Балкария', '08:00:00'),
    (2, 'Мастер-класс по гончарному делу', 'Создание собственного изделия на гончарном круге под руководством мастера. Все материалы включены.', 2000, 'workshops', 'Нальчик', '01:30:00');

    INSERT INTO event_dates (event_id, event_date, max_booking, booked) VALUES
    (1, '2026-12-20 08:00:00', 15, 4),
    (1, '2026-12-27 08:00:00', 15, 0),
    (1, '2027-01-04 08:00:00', 20, 12),
    (2, '2026-12-18 18:30:00', 8, 6),
    (2, '2026-12-22 18:30:00', 8, 2),
    (2, '2026-12-26 14:00:00', 10, 0);
""")

db.commit()
db.close()