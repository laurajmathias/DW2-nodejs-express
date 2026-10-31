// Model de Usuários - Cria a tabela do usuário

import Sequelize from "sequelize";
import connection from "../config/sequelize-config.js";

const Usuario = connection.define('usuarios', {
    email: {
        type: Sequelize.STRING, 
        allowNull: false, 
    }, 
    password: {
        type: Sequelize.STRING, // Adicionado o "type:" que faltava
        allowNull: false,
    }, 
}); 

Usuario.sync({ force: false }); 

export default Usuario; 