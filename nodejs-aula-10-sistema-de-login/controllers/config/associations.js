// Neste arquivo, será definido os relacionamentos "associations" entre as tabelas

//Mddel Cliente 
import Cliente from "../../models/Cliente.js";

//Model Pedido 
import Pedido from "../../models/Pedido.js";

//Definindo os relacionamentos entre os modos 

const defineAssociations = () => {
    //Um cliente possui (hasMany) muitos pedidos
    Cliente.hasMany(Pedido, {foreignKey:"cliente_id"}); 
    // Caminho inverso --> Um pedido pertence (belongsTo) um cliente
    Pedido.belongsTo(Cliente, {foreignKey:"cliente_id"}); 
}


// Exportando o Modúlo:
export default defineAssociations; 

// A base é a mesma --> Importa o Model e depois cria a relação 