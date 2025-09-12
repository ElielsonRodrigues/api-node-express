import express from "express";
import AutorController from "../controllers/autoresController.js";
import pageable from "../middlewares/pageable.js";

const router = express.Router();

router
  .get("/autores", AutorController.listarAutores, pageable)
  .get("/autores/:id", AutorController.listarAutorPorId, pageable)
  .post("/autores", AutorController.cadastrarAutor)
  .put("/autores/:id", AutorController.atualizarAutor)
  .delete("/autores/:id", AutorController.excluirAutor)

export default router;   