from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import mysql.connector

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def conectar():
    return mysql.connector.connect(
        host="localhost",
        port=3307,
        user="root",
        password="291004",
        database="restaurante"
    )

class Carro(BaseModel):
    marca: str
    modelo: str
    ano: int
    preco: float

@app.post("/carros")
def cadastrar_carro(carro: Carro):

    conexao = conectar()
    cursor = conexao.cursor()

    sql = """
        INSERT INTO carros(marca, modelo, ano, preco)
        VALUES (%s, %s, %s, %s)
    """

    valores = (
        carro.marca,
        carro.modelo,
        carro.ano,
        carro.preco
    )

    cursor.execute(sql, valores)

    conexao.commit()

    cursor.close()
    conexao.close()

    return {"mensagem": "Carro cadastrado com sucesso!"}


@app.get("/carros")
def listar_carros():

    conexao = conectar()

    cursor = conexao.cursor(dictionary=True)

    cursor.execute("""
        SELECT id, marca, modelo, ano, preco
        FROM carros
        ORDER BY id DESC
    """)

    carros = cursor.fetchall()

    cursor.close()
    conexao.close()

    return carros