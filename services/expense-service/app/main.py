from fastapi import FastAPI, HTTPException, Depends, Header
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Optional
from pydantic import BaseModel, Field
from datetime import date
from motor.motor_asyncio import AsyncIOMotorClient
import os
from jose import jwt, JWTError
from dotenv import load_dotenv
from bson import ObjectId

load_dotenv()

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

MONGO_URI = os.getenv("MONGO_URI", "mongodb://mongodb:27017")
JWT_SECRET = os.getenv("JWT_SECRET", "wanderwallet_secret")
ALGORITHM = "HS256"

client = AsyncIOMotorClient(MONGO_URI)
db = client.wanderwallet

class PyObjectId(ObjectId):
    @classmethod
    def __get_validators__(cls):
        yield cls.validate

    @classmethod
    def validate(cls, v):
        if not ObjectId.is_valid(v):
            raise ValueError("Invalid objectid")
        return ObjectId(v)

    @classmethod
    def __get_pydantic_json_schema__(cls, field_schema):
        field_schema.update(type="string")

class ExpenseBase(BaseModel):
    trip_id: str
    title: str
    amount: float
    category: str
    date: date

class Expense(ExpenseBase):
    id: PyObjectId = Field(default_factory=PyObjectId, alias="_id")
    user_id: str

    class Config:
        populate_by_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}

def get_current_user(authorization: str = Header(...)):
    if not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Invalid authorization header")
    token = authorization.split(" ")[1]
    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=[ALGORITHM])
        return payload
    except JWTError:
        raise HTTPException(status_code=401, detail="Could not validate credentials")

@app.get("/health")
def health():
    return {"status": "healthy", "service": "expense-service"}

@app.get("/api/expenses")
async def get_expenses(trip_id: Optional[str] = None, user=Depends(get_current_user)):
    query = {"user_id": user['id']}
    if trip_id:
        query["trip_id"] = trip_id
    
    cursor = db.expenses.find(query).sort("date", -1)
    expenses = []
    async for doc in cursor:
        doc["_id"] = str(doc["_id"])
        expenses.append(doc)
    return expenses

@app.post("/api/expenses", status_code=201)
async def create_expense(expense: ExpenseBase, user=Depends(get_current_user)):
    expense_dict = expense.dict()
    expense_dict["user_id"] = user['id']
    
    try:
        result = await db.expenses.insert_one(expense_dict)
        return {"message": "Expense created successfully", "id": str(result.inserted_id)}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.delete("/api/expenses/{expense_id}")
async def delete_expense(expense_id: str, user=Depends(get_current_user)):
    result = await db.expenses.delete_one({"_id": ObjectId(expense_id), "user_id": user['id']})
    
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Expense not found or unauthorized")
    
    return {"message": "Expense deleted successfully"}

if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("PORT", 5003))
    uvicorn.run(app, host="0.0.0.0", port=port)
