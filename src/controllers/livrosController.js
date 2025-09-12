import NotFound from "../erros/NotFound.js";
import BadRequest from "../erros/BadRequest.js";
import { autores, livros } from "../models/index.js";

class LivroController {

  static listarLivros = async (req, res, next) => {
    try {

      let { limite = 5, pagina = 1 } = req.query;

      limite = parseInt(limite);
      pagina = parseInt(pagina)

      if (limite > 0 && pagina > 0) {
        const livrosResultado = await livros.find()
          .skip((pagina - 1) * limite)
          .limit(limite)
          .populate("autor")
          .exec();

        res.status(200).json(livrosResultado);
      } else {
        next(new BadRequest());
      }
    } catch (erro) {
      next(erro);
    }
  };


  static listarLivroPorId = async (req, res, next) => {
    try {
      const id = req.params.id;

      const livroResultados = await livros.findById(id)
        .populate("autor", "nome")
        .exec();

      if (livroResultados !== null) {
        res.status(200).send(livroResultados);
      } else {
        next(new NotFound(`Nenhum livro encontrado com Id:${req.params.id}.`))
      }
    } catch (erro) {
      next(erro);
    }
  };


  static cadastrarLivro = async (req, res, next) => {
    try {
      let livro = new livros(req.body);

      const livroResultado = await livro.save();

      res.status(201).send(livroResultado.toJSON());
    } catch (erro) {
      next(erro);
    }
  };


  static atualizarLivro = async (req, res, next) => {
    try {
      const id = req.params.id;

      const resultado = await livros.findByIdAndUpdate(id, { $set: req.body });

      if (resultado !== null) {
        res.status(200).send({ message: "Livro atualizado com sucesso" });
      } else {
        next(new NotFound(`Nenhum livro encontrado com Id:${req.params.id}.`))
      }
    } catch (erro) {
      next(erro);
    }
  };


  static excluirLivro = async (req, res, next) => {
    try {
      const id = req.params.id;

      const resultado = await livros.findByIdAndDelete(id);

      if (resultado !== null) {
        res.status(200).send({ message: "Livro removido com sucesso" });
      } else {
        next(new NotFound(`Nenhum livro encontrado com Id:${req.params.id}.`))
      }
    } catch (erro) {
      next(erro);
    }
  };

  static listarLivroPorFiltro = async (req, res, next) => {
    try {
      const busca = await buildSearchParams(req.query);

      if (busca !== null) {
        const livrosResultado = await livros.
          find(busca).
          populate("autor");
        res.status(200).send(livrosResultado);
      } else {
        res.status(200).send([]);
      }
    } catch (erro) {
      console.log(erro)
      next(erro);
    }
  };

}

async function buildSearchParams(params) {
  const { editora, titulo, minPage, maxPage, nomeAutor } = params
  let busca = {};

  /* usando operadores nativos do mongo para filtrar independente
       do texto que vier AAA aaa Aaa
  */
  if (editora) busca.editora = { $regex: editora, $options: "i" };
  if (titulo) busca.titulo = { $regex: titulo, $options: "i" };

  if (minPage || maxPage) busca.paginas = {};

  /* usando operadores nativos do mongo para filtrar maior que */
  /* gte = Greater Than or Equal = Maior ou igual que */
  if (minPage) busca.paginas.$gte = parseInt(maxPage);

  /* usando operadores nativos do mongo para filtrar menor que */
  /* l0te = Less Than or Equal = Menor ou igual que */
  if (maxPage) busca.paginas.$lte = parseInt(maxPage);

  /* Acrestando novo filtro: Realizando filtro por nome do Autor */
  if (nomeAutor) {
    const autor = await autores.findOne({ nome: nomeAutor });

    if (autor !== null) {
      busca.autor = autor._id;
    } else {
      busca = null
    }
  }
  return busca;
}









export default LivroController