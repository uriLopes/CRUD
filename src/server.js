// server.js
const express = require("express"); // use require para evitar erro

const app = express();
app.use(express.json());

let users = [];
let id = 1;

// CREATE - adicionar usuário
app.post("/users", (req, res) => {
  const user = { id: id++, ...req.body };
  users.push(user);
  res.json(user);
});

// READ - listar todos os usuários
app.get("/users", (req, res) => {
  res.json(users);
});

// READ - buscar usuário por ID
app.get("/users/:id", (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) return res.status(404).json({ error: "Usuário não encontrado" });
  res.json(user);
});

// Inicia servidor
app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});
