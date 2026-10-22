// Para controlar todas as rotas relacionadas aos usuários do sistema, como cadastro e autenticação

import express from "express"; 
const router = express.Router(); 

// Importando o model de usuario
import Usuario from "../models/Usuario.js";

// Importando a biblioteca BCRYPT (hash de senha)
import bcrypt from "bcrypt"; 

// ROTA DE LOGIN (GET)
router.get("/login", (req, res) => { 
    res.render("login", {
        loggedOut: true, 
    }); 
}); 

// ROTA DE LOGOUT 
router.get("/logout", (req, res) => { 
    
    // Limpa a sessão 
    res.render.user = undefined 
    // Redireciona para a Home Page
    res.redirect
})

// ROTA DE AUTENTICAÇÃO 
router.post("/autenticar", (req, res) => {
    const email = req.body.email
    const password = req.body.password 

    //Buscando usuário no banco
    Usuario.findOne({where: {email}}).then(usuario => {
        //SE USUARIO EXISTIR 
        if (usuario != undefined) {
            //VALIDANDO A SENHA (HASH)
            const senhaCorreta = bcrypt.compareSync(password,usuario.password) 
            // SE A SENHA FOR VÁLIDA 
            if (senhaCorreta) {
                //AUTORIZA O LOGIN E CRIA A SESSÃO PARA O USUÁRIO 
                req.session.user = {
                    id: usuario.id, 
                    email: usuario.email
                }
                //TESTANDO A SESSÃO: 
                // res.send(`Usuário logado<br> 
                //     Id: ${req.session.user['id']} <br>
                //     Email: ${req.session.user['email']}`); 

                //Redireciona para a home após o login
                res.redirect("/"); 
            } else {
                //SE A SENHA FOR INVÁLIDA 
                res.send(`Senha inválida! <br> 
                    Verifique os dados e tente novamente! <br>
                    <a href="/login"> Voltar </a>`)
            }
        } else {
            // SE O USUARIO NAO EXISTIR
            res.send(`Usuário não existe <br> 
                Verifique os dados e tente novamente! <br> 
                <a href="/login">voltar </a>`) 
        }
    })
})

// ROTA CADASTRO (GET)
router.get("/cadastro", (req, res) => {
    res.render("cadastro", {
        loggedOut: true, 
    }); 
}); 

// ROTA DE CADASTRO (POST) - Salvando usuário com Hash
router.post("/cadastro/novo", (req, res) => {
    // Coleta os dados do formulário
    const email = req.body.email;
    const password = req.body.password;

    // Verificando se o usuário já existe
    Usuario.findOne({ where: { email: email } }).then(usuario => {
        
        // Se o usuário não existe, podemos cadastrar
        if (usuario == undefined) {
            
            // Gerando o Hash de Senha antes de mandar para o banco 
            const salt = bcrypt.genSaltSync(10); 
            const hash = bcrypt.hashSync(password, salt); 

            // Enviando para o banco de dados 
            Usuario.create({
                email: email, 
                password: hash,
            }).then(() => {
                res.redirect("/login");
            }).catch(error => {
                console.log("Erro ao criar a conta. Erro: " + error);
            }); 

        } else {
            // Se o usuário já existe
            res.send(`Usuário já cadastrado! <br> 
                Verifique os dados e tente novamente <br>
                <a href= "/login"> Voltar </a>  `);
        }

    }).catch(error => {
        console.log("Erro ao buscar usuário: " + error);
    }); 
}); 



export default router;