import ErroBase from "./ErroBase.js";

class BadRequest extends ErroBase {
    constructor(mensagem = "Um ou mas parametros passados estão incorretos.") {
        super(mensagem, 400)
    }
}

export default BadRequest;