import express from "express";
import LivroController from "../controllers/livrosController.js";
import pageable from "../middlewares/pageable.js";

const router = express.Router();

router
  .get("/livros", LivroController.listarLivros, pageable)
  .get("/livros/busca", LivroController.listarLivroPorFiltro, pageable)
  .get("/livros/:id", LivroController.listarLivroPorId)
  .post("/livros", LivroController.cadastrarLivro)
  .put("/livros/:id", LivroController.atualizarLivro)
  .delete("/livros/:id", LivroController.excluirLivro)

export default router;   