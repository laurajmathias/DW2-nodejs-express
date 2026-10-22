// ROTA PEDIDOS: 

import express from "express";
import Pedido from "../models/Pedido.js";
// Importando o Model de clientes para poder fazer um inner join 
import Cliente from "../models/Cliente.js";
// Importando o Middleware de autenticação 
import Auth from "../middlewares/Auth.js"; 


const rota = express.Router();

// Rota de pedidos
rota.get("/pedidos", Auth,  function (req, res) {

    Promise.all([
        // Listando todos os pedidos: 
        Pedido.findAll({
            // Trazendo os dados dos clientes junto com os pedidos (inner join)
            include: [
                {
                    model: Cliente, // Inclui a tabela de clientes no SELECT 
                    required: true, // Garante que somente pedidos com clientes associados sejam retornados (INNER JOIN)
                },
            ],
        }),
        
        // Selecionando todos os clientes --> 
        Cliente.findAll()
    ])
    .then(([pedidos, clientes]) => {
        res.render("pedidos", {
            pedidos: pedidos,
            clientes: clientes
        });
    })
    .catch(error => {
        console.log(`Erro ao listar os pedidos. Erro: ${error}`);
        res.status(500).send("Erro ao carregar a página de pedidos.");
    }); 
});
// ROTA DE CADASTRO DE PEDIDO 
rota.post("/pedidos/cadastrar", Auth, (req, res) => {
    // Capturando dados do formulário: 
    const numero = req.body.numero; 
    
    // Tratamento para substituir vírgula por ponto no valor (caso o usuário digite "10,50")
    let valorStr = req.body.valor.replace(",", ".");
    const valor = parseFloat(valorStr);

    const clienteId = req.body.clienteId;
    
    // Debug para você conferir no terminal o que está chegando
    console.log({ numero, valor, cliente_id: clienteId });

    Pedido.create({
        numero: numero, 
        valor: valor, 
        cliente_id: clienteId // Usando 'cliente_id' exatamente como está no seu Model
    })
    .then(() => {
        res.redirect("/pedidos");
    })
    .catch(error => {
        console.log(`Erro ao cadastrar o pedido: ${error}`);
        res.status(500).send("Erro ao cadastrar o pedido: " + error.message);
    }); 
});
export default rota;