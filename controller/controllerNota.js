// importação da classe que gerencia as notas na memória
const notas = require('../model/notaMongo.js')

// cria e já exporta a função que será responsável pela criação de nota
exports.cria_get = async function (req, res) {
    contexto = {
        titulo_pagina: "Criação de Nota",
    }
    // renderiza o arquivo dentro da pasta view
    res.render('criaNota', contexto);
}


// cria e já exporta a função que será responsável pela criação de nota
exports.cria_post = async function (req, res) {
    // obtém as informações do formulário
    var nota = req.body
    // cria a nota nota
    await notas.cria(nota)
    // redireciona para a página principal
    res.redirect('/')
}

exports.notaTeste = async function (req, res) {
    await notas.cria({
        chave: "nota_1",
        titulo: "Fazer lição de casa de Matemática",
        texto: "Resolver os exercícios do capítulo 3 do livro de álgebra. Focar em equações quadráticas e simplificação de expressões.",
        importancia: 4
    });
    await notas.cria({
        chave: "nota_2",
        titulo: "Estudar para prova de Física",
        texto: "Revisar conceitos de cinemática e leis de Newton. Praticar problemas de movimento uniformemente acelerado e colisões.",
        importancia: 4
    });
    await notas.cria({
        chave: "nota_3",
        titulo: "Fazer lição de Algoritmos",
        texto: "Implementar os exercícios do capítulo 4 sobre estruturas de dados, incluindo listas encadeadas e pilhas.",
        importancia: 2
    });
    await notas.cria({
        chave: "nota_4",
        titulo: "Trabalho de História",
        texto: "Pesquisar sobre a Revolução Francesa e suas implicações para a sociedade. Redigir um relatório de 5 páginas.",
        importancia: 5
    });
    await notas.cria({
        chave: "nota_5",
        titulo: "Preparar apresentação sobre Inteligência Artificial",
        texto: "Criar slides explicando os tipos de IA, suas aplicações práticas e exemplos de empresas que utilizam IA no mercado.",
        importancia: 1
    });

    res.redirect('/');
}

// cria e já exporta a função que será responsável pela consulta a nota
exports.consulta = async function (req, res) {
    //informação passada como parâmetro na url
    var chave = req.params.chave_nota
    var nota = await notas.consulta(chave)
    nota.lida = true
    //atualização no banco de dados
    await notas.atualiza(nota)
    contexto = {
        titulo_pagina: "Consulta a Nota",
        nota: nota, //não preciso mais passar cada campo
    }
    // renderiza o arquivo dentro da pasta view
    res.render('consultaNota', contexto)
}

exports.altera_get = async function (req, res) {
    //informação passada como parâmetro na url
    var chave = req.params.chave_nota
    var nota = await notas.consulta(chave)
    contexto = {
        titulo_pagina: "Altera a Nota",
        nota: nota,
    }
    // renderiza o arquivo dentro da pasta view
    res.render('alteraNota', contexto)
}

// cria e já exporta a função que será responsável pela criação de nota
exports.altera_post = async function (req, res) {
    // obtem as informações do formulário
    var nota = req.body
    if (req.body.status === 'on') {
        nota.lida = true
        delete nota.status //deleta este atributo para ele não ser armazenado em BD
    }
    else
        nota.lida = false
    // atualiza a nota com a chave e o status também
    await notas.atualiza(nota)
    // redireciona para a página principal
    res.redirect('/')
}

exports.quantia = async function (req, res) {

    var quantidade = await notas.qtd(),

        contexto = {
            titulo_pagina: "Quantidade de Notas",
            qtd: quantidade
        }
    res.render('quantia', contexto);
}

//cria e já exporta a função que será responsável pela alteração do status da nota para lida
exports.lida = async function (req, res) {
    var chave = req.params.chave_nota
    var nota = await notas.consulta(chave)
    nota.lida = true

    //atualização no banco de dados
    await notas.atualiza(nota)
    // redireciona para a página principal
    res.redirect('/')
}

//cria e já exporta a função que será responsável pela alteração do status da nota para não lida
exports.naolida = async function (req, res) {
    var chave = req.params.chave_nota
    var nota = await notas.consulta(chave)
    nota.lida = false

    //atualização no banco de dados
    await notas.atualiza(nota)
    // redireciona para a página principal
    res.redirect('/')
}

// cria e já exporta a função que será responsável pela exclusão da nota
exports.deleta = async function (req, res) {
    //informação passada como parâmetro na url
    var chave = req.params.chave_nota
    await notas.deleta(chave);
    // redireciona para a página principal
    res.redirect('/');
}

exports.pesquisa = async function (req, res){
    console.log("Valor da pesquisa: ", req.body.pesquisa)

    const titulo = req.body.pesquisa

    if (!titulo || titulo.trim() === ""){
        return res.redirect('/')
    }

    const resultado = await notas.consultaTitulo(titulo)

    contexto = {
        titulo_pagina: "Resultado da pesquisa",
        notas: resultado
    }

    res.render('index', contexto)
}