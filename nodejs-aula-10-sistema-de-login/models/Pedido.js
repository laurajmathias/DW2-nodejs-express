//Pedidos: 

//Importando o arquivo de conexão 
import connection from "../controllers/config/sequelize-config.js";

//importando a biblioteca do sequelize 
import  Sequelize  from "sequelize";

const Pedido = connection.define( "pedidos", {
    //Atributos: 
    numero: {
        type: Sequelize.INTEGER, 
        allowNull: false, 
    }, 

    valor: {
        type: Sequelize.FLOAT, 
        allowNull: false, 
    }, 

    //Chave Estrangeira 
    cliente_id: {
        type: Sequelize.INTEGER, 
        allowNull: false, 
    }, 

    
}); 

// Essa linha será movida para o arquivo index.js
// Pedido.sync({ force: false}); 

export default Pedido; 