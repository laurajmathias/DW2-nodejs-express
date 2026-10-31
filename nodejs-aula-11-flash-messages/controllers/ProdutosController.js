
// ROTA PRODUTOS

import express from "express";
import Produto from "../models/Produto.js";
// Importando o Middleware de autenticação 
import Auth from "../middlewares/Auth.js"; 
 

const rota = express.Router();

// Rota de produtos
rota.get("/produtos", Auth, function (req, res) {

    Produto.findAll().then(produtos => {

        res.render("produtos", {
            produtos: produtos,
        });

    });

});

export default rota;
