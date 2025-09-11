class ErroBase extends Error {

    constructor(mensagem = "Error interno do servidor.", status = 500) {
        super();
        this.message = mensagem;
        this.status = status;
    }

    sendMessage(res) {
        res.status(this.status).send({
            mensagem: this.message,
            status: this.status
        });

    }
}


export default ErroBase;