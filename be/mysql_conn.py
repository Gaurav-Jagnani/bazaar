from sqlalchemy import create_engine
from config import Config

engine = create_engine("sqlite:///bazaar.db")


def mysql_conn():
    try:
        conn = engine.connect()
        yield conn
    finally:
        conn.close()
