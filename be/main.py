from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
from typing import Optional, List
from dotenv import dotenv_values
from products_router import products_router
from cart import cart_router

from sqlalchemy import create_engine, select
from sqlalchemy.orm import Mapped, mapped_column

app = FastAPI()
app.include_router(products_router, prefix="/products")
app.include_router(cart_router, prefix="/cart")


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def f() -> str:
    return "Hiii"
