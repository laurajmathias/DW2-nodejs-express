// ROTA CLIENTES

import express from "express";
import Cliente from "../models/Cliente.js";
// Importando o Middleware de autenticação 
import Auth from "../middlewares/Auth.js"; 

const rota = express.Router();



// Rota de listagem de clientes
rota.get("/clientes", Auth,  function (req, res) {
    Cliente.findAll().then(clientes => {
        res.render("clientes", {
            clientes: clientes,
        });
    }).catch(error => {
        console.log("Ocorreu um erro ao listar os clientes: " + error);
    });
});

// Rota de cadastro de clientes (POST)
rota.post("/clientes/cadastrar", Auth, (req, res) => {
    // Capturando os dados vindos do formulário
    const nome = req.body.nome;
    const cpf = req.body.cpf;
    const endereco = req.body.endereco; 

    // Chamando o model para gravar os dados no banco: 
    Cliente.create({
        nome: nome, 
        cpf: cpf, 
        endereco: endereco, 
    }).then(() => {
        res.redirect("/clientes");
    }).catch(error => {
        console.log(`Ocorreu um erro ao cadastrar o cliente. Erro: ${error}`);
    }); 
});

// Rota para excluir um cliente
rota.get("/clientes/excluir/:id", Auth,  (req, res) => {
    // Criando uma variável para armazenar o parâmetro que chega pela URL
    const id = req.params.id; 

    // Chamando o model e pedindo para ele excluir um cliente: 
    Cliente.destroy({
        where: {
            id: id
        }
    }).then(() => {
        res.redirect("/clientes"); 
    }).catch(error => {
        console.log(`Ocorreu um erro ao excluir o cliente. Erro: ${error}.`);
    }); 
}); 

// Rota de edição de cliente (Carregar o formulário com os dados)
rota.get("/clientes/editar/:id", Auth, (req, res) => {
    // Coletando o parâmetro URL
    const id = req.params.id; 

    // Buscando o cliente no banco pelo ID (findByPk)
    Cliente.findByPk(id).then(cliente => {
        res.render("clienteEditar", {
            // Enviando um objeto com os dados do cliente para a página
            cliente: cliente, 
        }); 
    }).catch(error => {
        console.log(`Ocorreu um erro ao buscar o cliente para edição. Erro: ${error}.`);
        res.redirect("/clientes");
    });
}); 

// ROTA QUE ALTERA UM CLIENTE NO BANCO DE DADOS: 
rota.post("/clientes/atualizar", Auth,  (req, res) => {
    // Coletando os dados do formulário
    const id = req.body.id; 
    const nome = req.body.nome; 
    const cpf = req.body.cpf; 
    const endereco = req.body.endereco; 

    // Chamando o Model e pedindo para alterar no banco de dados 
    Cliente.update({
        nome: nome, 
        cpf: cpf, 
        endereco: endereco
    }, {
        where: { 
            id: id 
        }
    }).then(() => {
        res.redirect("/clientes"); 
    }).catch(error => {
        console.log(`Ocorreu um erro ao alterar o cliente. Erro: ${error}`);
    });
});

export default rota; 