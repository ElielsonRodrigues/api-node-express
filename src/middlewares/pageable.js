import BadRequest from "../erros/BadRequest.js";

async function pageable(req, res, next) {
    try {
        let { limite = 5, pagina = 1, ordenacao = "_id:1" } = req.query;

        /* pega o que ta vindo da query params ordencao e quebra em um array
         com de acordo com caractere ":", atribuindo na posição [0] campoOrdencao e
         posição [1] ordem
        */
        let [campoOrdencao, ordem] = ordenacao.split(":");

        limite = parseInt(limite);
        pagina = parseInt(pagina)
        ordem = parseInt(ordem);

        const resultado = req.resultado;

        if (limite > 0 && pagina > 0) {
            const resultadoPaginado = await resultado.find()
                //.sort({ _id: 1 }) /** -1 ->  para ordenar decrescente e 1 -> para crescente */
                .sort({ [campoOrdencao]: ordem })
                .skip((pagina - 1) * limite)
                .limit(limite)
                .exec();

            res.status(200).json(resultadoPaginado);
        } else {
            next(new BadRequest());
        }
    } catch (erro) {
        next(erro);
    }
}

export default pageable;