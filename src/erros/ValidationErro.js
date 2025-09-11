import BadRequest from "./BadRequest.js"

class ValidationErro extends BadRequest {
    constructor(erro) {
        const mensagensErro = Object.values(erro.errors)
            .map(erro => erro.message)
            .join("; ");
        super(`Os seguintes erros foram encontrados: ${mensagensErro}`);
    }
}

export default ValidationErro;