// Importando o Express com ES6 Modules
import express from "express";
// Importando o arquivo de conexão do Sequelize
import connection from "./config/sequelize-config.js";
// Importando o Express-Session 
import session from "express-session"; 

//Importando o Express-Flash (flash-messages - mensagens de feedback)
import flash from "express-flash"

// Iniciando o Express na variável app
const app = express();

// Importando os Controllers (onde estão as rotas)
import PedidosController from "./controllers/PedidosController.js";
import ClientesController from "./controllers/ClientesController.js";
import ProdutoController from "./controllers/ProdutosController.js";
import UsuariosController from "./controllers/UsuariosController.js"; 

// Importando models
import Cliente from "./models/Cliente.js";
import Pedido from "./models/Pedido.js";
import Produto from "./models/Produto.js"; 
import Usuario from "./models/Usuario.js";


// Importando as Associações: 
import defineAssociations from "./config/associations.js";

// Importando o Middleware de autenticação --> Com um ponto só, porque este arquivo está na raiz
import Auth from "./middlewares/Auth.js"; 
 

// Configurando a sessão do usuário: 
app.use(session({
    // Defindo um segredo 
    secret: "segredoLoja", 
    cookie: {maxAge: 3600000}, // Sessão expira em uma hora
    saveUninitialized: false, 
    resave: false
 })); 

 // Iniciando o express flash
 app.use(flash()); 
// Configurações do Express
app.use(express.urlencoded({ extended: false }));

// Define o EJS como Renderizador de páginas
app.set("view engine", "ejs");
// Define o uso da pasta "public" para uso de arquivos estáticos
app.use(express.static("public"));

// Definindo o uso das rotas dos Controllers
app.use("/", PedidosController);
app.use("/", ClientesController); 
app.use("/", ProdutoController); 
app.use("/", UsuariosController); 

// ROTA PRINCIPAL
app.get("/", Auth, function (req, res) {
  res.render("index", {
    //Coletando a flash messae enviando para a página
    message : req.flash()
  });
});

// FUNÇÃO PARA INICIALIZAR O BANCO E O SERVIDOR COM SEGURANÇA
const initApp = async () => {
    try {
        const DB_NAME = "loja_relacional"; 
        
        // 1. Cria o banco de dados se não existir
        await connection.query(`CREATE DATABASE IF NOT EXISTS ${DB_NAME};`);
        console.log(`O banco de dados ${DB_NAME} está criado!`);

        // 2. Autentica a conexão
        await connection.authenticate();
        console.log("Conexão com o banco de dados realizada com sucesso!");

        // 3. Aplica as Associações
        defineAssociations(); 

        // 4. Sincroniza TODOS os Models (Incluindo Usuário e Produto)
        await Promise.all([
            Cliente.sync({ force: false }), 
            Pedido.sync({ force: false }),
            Produto.sync({ force: false }),
            Usuario.sync({ force: false })
        ]);
        console.log("Tabelas e relacionamentos sincronizados com sucesso!");

        // 5. Inicia o Servidor APÓS tudo estar pronto no banco
        app.listen(8080, () => {
            console.log("Servidor iniciado com sucesso na porta 8080!");
        });

    } catch (error) {
        console.log("Ocorreu um erro ao inicializar a aplicação:", error);
    }
};

// Executa a inicialização
initApp();