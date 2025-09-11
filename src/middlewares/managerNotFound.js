import NotFound from "../erros/NotFound.js";

function managerNotFound(req, res, next) {
    const error404 = new NotFound();
    next(error404);
}

export default managerNotFound;