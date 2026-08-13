import json

from fastapi import APIRouter, Depends, Body, Query
from pydantic import BaseModel
from mysql_conn import mysql_conn
from sqlalchemy import select, insert, delete, update
from sqlalchemy.orm import declarative_base, Mapped, mapped_column
from typing import List
from fastapi.responses import JSONResponse
from products_router import get_product_details
import redis

redis_client = redis.Redis(host="localhost", port=6379, decode_responses=True)
cart_router = APIRouter()

Base = declarative_base()


class OrderItem(BaseModel):
    # id: int | None = None
    product_id: str
    name: str
    quantity: int
    user_id: int


class CartModel(Base):
    __tablename__ = "cart"
    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int]
    product_id: Mapped[str]
    quantity: Mapped[int]


@cart_router.get("/")
def cart(user_id: int = Query(...), sql_conn=Depends(mysql_conn)) -> List[OrderItem]:
    cart_items = redis_client.get(f"user:{user_id}")
    if cart_items:
        return json.loads(cart_items)
    s = select(CartModel).where(CartModel.user_id == user_id)

    res = sql_conn.execute(s)
    products = []
    for r in res:
        prod = get_product_details(r.product_id)
        products.append(
            OrderItem(
                product_id=r.product_id,
                name=prod["name"],
                quantity=r.quantity,
                user_id=r.user_id,
            )
        )
    redis_client.set(f"user:{user_id}", json.dumps([p.model_dump() for p in products]))
    return products


@cart_router.post("/add")
def add(
    product_id: str = Body(...), user_id: int = Body(...), sql_conn=Depends(mysql_conn)
):
    s = select(CartModel).where(
        CartModel.user_id == user_id, CartModel.product_id == product_id
    )
    res = sql_conn.execute(s)
    if list(res):
        return JSONResponse(status_code=404, content="Item already exists")
    item = {"product_id": product_id, "quantity": 1, "user_id": user_id}
    s = insert(CartModel).values(item)
    # set in redis
    cart_items = redis_client.get(f"user:{user_id}")
    if cart_items:
        cart_items = json.loads(cart_items)
    cart_items.append(item)
    redis_client.set(f"user:{user_id}", cart_items)
    sql_conn.execute(s)
    sql_conn.commit()


def remove():
    return
