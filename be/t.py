from sqlalchemy import (
    create_engine,
    MetaData,
    Table,
    Column,
    BigInteger,
    Text,
    DateTime,
    ForeignKey,
)

sqlite = create_engine("sqlite:///bazaar.db")

metadata = MetaData()
from sqlalchemy import text

with sqlite.begin() as conn:
    conn.execute(text("DROP TABLE cart"))
    conn.execute(text("DROP TABLE orders"))
    conn.execute(text("DROP TABLE users"))

    conn.execute(text("ALTER TABLE users_new RENAME TO users"))
    conn.execute(text("ALTER TABLE cart_new RENAME TO cart"))
    conn.execute(text("ALTER TABLE orders_new RENAME TO orders"))
