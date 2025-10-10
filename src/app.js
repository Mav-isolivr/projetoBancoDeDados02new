import express from 'express'
import mysql from 'mysql2/promise';
const pool = await mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'senai',
  database: 'users_db'
});
const app = express();
app.use(express.json());

app.get("/", (req, res)=>{
    res.send("Olá Mundo")
})

app.get("/usuarios", async (req, res)=>{
    const [results] = await pool.query(
        'SELECT * FROM usuario'
      );
    res.send(results)
})

app.get("/usuarios/:id", async (req, res)=>{
    const { id } = req.params
    const [results] = await pool.query(
        'SELECT * FROM usuario WHERE id=?', id
      );
    res.send(results)
})

app.post("/usuarios", async (req, res) =>{
  try {
    const {body} = req;
    const [results] = await pool.query(
      "INSERT INTO usuario (nome, idade) VALUES (?, ?)", 
      [body.nome, body.idade]
    );
    const [usuarioCriado] = await pool.query(
    ("SELECT * FROM usuario WHERE id_usuario=?"),
    results.insertId
    )
    return res.status(201).json(usuarioCriado)

  } catch (error) {
    console.log(error);
  }
})

app.post("/log", async (req, res) =>{
  try {
    const {body} = req;
    const [results] = await pool.query(
      "INSERT INTO log (categoria, horas_trabalhadas, codeline, correção_bug) VALUES (?, ?, ?, ?)", 
      [body.categoria, body.horas_trabalhadas, body.codeline, body.correção_bug]
    );
    const [logCriado] = await pool.query(
    ("SELECT * FROM log WHERE id_log=?"),
    results.insertId
    )
    return res.status(201).json(logCriado)

  } catch (error) {
    console.log(error);
  }
})

app.get("/log", async (req, res)=>{
  const [results] = await pool.query(
      'SELECT * FROM log'
    );
  res.send(results)
  })

app.delete("/usuarios/:id", async (req, res) =>{
  try {
    const {id} = req.params
    const [results] = await pool.query
    ("DELETE FROM usuario WHERE id_usuario=?", id);
    res.status(200).send("Usuário deletado com sucesso!", results)

  } catch (error) {
    console.log(error)
  }
})

app.put("/usuarios/:id", async(req, res) =>{
  try {
    const {id} = req.params
    const {body} = req
    const [results] = await pool.query
    ("UPDATE usuario SET `nome` = ?, `idade` = ? WHERE id_usuario = ?", 
      [body.nome, body.idade, id])
    res.status(200).send("Usuário atualizado", results)
    
  } catch (error) {
    console.log(error)
  }
})


app.listen(3000, () => {
    console.log(`Servidor rodando na porta: 3000`);
});