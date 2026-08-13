from dotenv import dotenv_values

env = dotenv_values(".env")


class Config:
    app = "Bazaar"


for k, v in env.items():
    setattr(Config, k, v)
