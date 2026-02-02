import express from "express";

const app = express();
app.use(express.json());

const livros = [
  {
    id: 1,
    titulo: "JavaScript",
    autor: "Guilherme Taira",
  },
  {
    id: 2,
    titulo: "Node.js",
    autor: "Guilherme Taira",
  },
];

function buscaLivro(id) {
  return livros.find((l) => l.id === id);
}

app.get("/", (req, res) => {
  res.status(200).send("Curso de Node.js");
});

app.get("/livros", (req, res) => {
  res.status(200).json(livros);
});

app.get("/livros/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const livro = buscaLivro(id);
  if (livro) {
    res.status(200).json(livro);
  } else {
    res.status(404).send("Livro não encontrado");
  }
});

app.post("/livros", (req, res) => {
  livros.push(req.body);
  res.status(201).send("Livro cadastrado com sucesso");
});

app.put("/livros/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const livro = buscaLivro(id);
  if (livro) {
    Object.assign(livro, req.body);
    res.status(200).send("Livro atualizado com sucesso");
  } else {
    res.status(404).send("Livro não encontrado");
  }
});

app.delete("/livros/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = livros.findIndex((l) => l.id === id);
  if (index !== -1) {
    livros.splice(index, 1);
    res.status(200).send("Livro removido com sucesso");
  } else {
    res.status(404).send("Livro não encontrado");
  }
});

export default app;
