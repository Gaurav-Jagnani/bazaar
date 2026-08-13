from pymongo import MongoClient
from elasticsearch import Elasticsearch

es = Elasticsearch("http://localhost:9200")
client = MongoClient("mongodb://admin:admin123@localhost:27017/bazaar?authSource=admin")

db = client["bazaarDB"]
products_coll = db["products"]


products = products_coll.find({}, {"_id": 0})

print(products)
for product in products:
    print(product)
# es.index(index="products", id=product["product_id"], document=product)
