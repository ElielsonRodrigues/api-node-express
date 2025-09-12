import mongoose from "mongoose";
import ErroBase from "../erros/ErroBase.js";
import BadRequest from "../erros/BadRequest.js";
import ValidationErro from "../erros/ValidationErro.js";
//import NotFound from "../erros/NotFound.js";

function managerErros(erro, req, res, next) {
    if (erro instanceof mongoose.Error.CastError) {
        new BadRequest().sendMessage(res);
    } else if (erro instanceof mongoose.Error.ValidationError) {
        new ValidationErro(erro).sendMessage(res)
    } else if (erro instanceof ErroBase) {
        erro.sendMessage(res);
    } else {
        new ErroBase().sendMessage(res);
    }
}

export default managerErros;
