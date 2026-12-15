import csv
import sqlite3
from database import DB_PATH

def csv_loader():
    try:
        with open("data/data_csv.csv", encoding="utf-8") as f:
                content = csv.DictReader(f)
                for row in content:
                    places= {
                         
                    }