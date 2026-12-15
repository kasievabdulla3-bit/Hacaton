import os
from fastapi import APIRouter, Depends, HTTPException
from cryptography.fernet import Fernet, InvalidToken
from database import get_db
from schemas import UserCreate, UserLogin, UserOut

auth = APIRouter(prefix="/api/auth", tags=["auth"])

KEY_PATH = "data/auth.key"

def get_key():
    if os.path.exists(KEY_PATH):
        with open(KEY_PATH, "rb") as f:
            return f.read()

    key = Fernet.generate_key()
    with open(KEY_PATH, "wb") as f:
        f.write(key)
    return key

fernet = Fernet(get_key())

@auth.post("/register", response_model=UserOut, status_code=201)
def register(data: UserCreate, db=Depends(get_db)):
    row = db.execute(
        "SELECT * FROM users WHERE call_number = ?",
        (data.call_number,)
    ).fetchone()
    if row is not None:
        raise HTTPException(status_code=400, detail="Phone already registered")

    password = fernet.encrypt(data.password.encode()).decode()
    cursor = db.execute(
        "INSERT INTO users (name, password, call_number) VALUES (?, ?, ?)",
        (data.name, password, data.call_number)
    )
    db.commit()

    return {
        "id": cursor.lastrowid,
        "name": data.name,
        "call_number": data.call_number,
    }

@auth.post("/login", response_model=UserOut)
def login(data: UserLogin, db=Depends(get_db)):
    row = db.execute(
        "SELECT * FROM users WHERE call_number = ?",
        (data.call_number,)
    ).fetchone()
    if row is None:
        raise HTTPException(status_code=401, detail="Wrong phone or password")

    try:
        password = fernet.decrypt(row["password"].encode()).decode()
    except InvalidToken:
        raise HTTPException(status_code=401, detail="Wrong phone or password")

    if password != data.password:
        raise HTTPException(status_code=401, detail="Wrong phone or password")

    return {
        "id": row["id"],
        "name": row["name"],
        "call_number": row["call_number"],
    }