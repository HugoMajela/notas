const mongodb = require('mongodb')
// cria uma instância do cliente do mongo
const ClienteMongo = mongodb.MongoClient;
var cliente;
// estabelece conexão com o Banco de Dados
const conexao_bd = async () => {
    if (!cliente)
        cliente = await ClienteMongo.connect('mongodb://localhost:27017/');
}
// retorna o referência para o banco de dados da aplicação
const bd = () => {
    return cliente.db('notas');
}
class NotaMongo {
    async close() {
        if (cliente)
            cliente.close()
        cliente = undefined
    }

    async atualiza(nota) {
        await conexao_bd();
        const colecao = bd().collection("notas")
        await colecao.updateOne(
            { chave: nota.chave },
            { $set: { titulo: nota.titulo, texto: nota.texto, importancia: nota.importancia, lida: nota.lida } }
        )
    }

    async cria(nota) {
        await conexao_bd()
        const colecao = bd().collection("notas")
        nota.lida = false //toda nota deve ser criada como não lida
        await colecao.insertOne(nota)
    }

    async consulta(chave) {
        await conexao_bd()
        const colecao = bd().collection("notas")
        const nota = await colecao.findOne({ chave: chave })
        return nota
    }

    async deleta(chave) {
        await conexao_bd()
        const colecao = bd().collection("notas")
        const doc = await colecao.findOne({ chave: chave })
        if (!doc) {
            throw new Error(`Não existe a nota com chave: ${chave}`)
        } else {
            await colecao.findOneAndDelete({ chave: chave })
        }
    }

    async lista() {
        await conexao_bd()
        const colecao = bd().collection("notas")
        var notas = colecao.find({}).toArray()
        return notas
    }

    async lista_chaves() {
        await conexao_bd()
        const colecao = bd().collection("notas")
        var chaves = []
        await colecao.find({}, { projection: { _id: 0, chave: 1 } }).forEach((nota) => {
            chaves.push(nota.chave)
        })
        return chaves
    }
    async qtd() {
        await conexao_bd()
        const colecao = bd().collection("notas")
        const qtd = await colecao.count({})
        return qtd
    }

    async consultaTitulo(titulo) {
        await conexao_bd()
        const colecao = bd().collection("notas")
        await colecao.createIndex({ "titulo": "text" })
        var notas = await colecao.find({ $text: { $search: titulo } }).toArray()
        return notas
    }

    async filtra(filtros) {
        await conexao_bd();
        const colecao = bd().collection("notas");

        const query = {};

        // Filtro de importância
        if (filtros.importancia && filtros.importancia.length > 0) {
            query.importancia = { $in: filtros.importancia };
        }

        // Filtro de lida / não lida
        if (filtros.lida && !filtros.nao_lida) {
            query.lida = true;
        } else if (!filtros.lida && filtros.nao_lida) {
            query.lida = false;
        }

        const resultado = await colecao.find(query).toArray();
        return resultado;
    }
}
module.exports = new NotaMongo()