from fastapi import APIRouter, Query
from pymongo import AsyncMongoClient, MongoClient
from pydantic import BaseModel, field_validator, Field

products_router = APIRouter()

# client = AsyncMongoClient(
client = MongoClient("mongodb://admin:admin123@localhost:27017/bazaar?authSource=admin")

db = client["bazaarDB"]
products_coll = db["products"]


@products_router.get("/")
async def get_products():
    products = [p for p in products_coll.find({}, {"_id": 0})]
    # for p in products:
    # p["_id"] = str(p["_id"])
    print(products)
    return products


@products_router.get("/product")
async def get_product(name=Query(...)):
    prod = products_coll.find_one({"name": name}, {"_id": 0})
    # prod["_id"] = str(prod["_id"])
    return prod


def get_product_details(product_id):
    prod = products_coll.find_one({"product_id": product_id}, {"_id": 0})
    return prod


from elasticsearch import Elasticsearch

es = Elasticsearch("http://localhost:9200")


@products_router.get("/autocomplete")
def autocomplete(name: str = Query(...)):
    result = es.search(index="products", query={"prefix": {"name": name}})
    return result


class Product(BaseModel):
    name: str
    # product_id:
    description: str
    price: int
    quantity: int
    thumbnail: str | None
    images: str | None
    brand: str
    category: str
    subcategory: str | None
    rating: str | None
    reviewCount: str | None
    color: str | None
    storage: str | None
    ram: str | None
    operatingSystem: str | None
    inStock: str

    @field_validator("inStock")
    @classmethod
    def check_inStock(cls, v):
        if v not in ["Yes", "No"]:
            raise ValueError("inStock must be Yes/No")


@products_router.post("/add")
def add(product: Product):
    print(product)
