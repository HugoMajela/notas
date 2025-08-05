// importação da classe que gerencia as notas na memória
const notas = require('../model/notaMongo.js')

// cria e já exporta a função que será responsável pela tela principal
exports.tela_principal = async function (req, res) {
    let listaNotas = []
    let contexto = {
        titulo_pagina: "Gerenciador de Notas de Texto",
    }

    // Se GET ou botão "Cancelar Pesquisa"
    if (req.method === 'GET' || req.body.btn_cancelar !== undefined) {
        listaNotas = await notas.lista()
    }

    // Botão de pesquisa
    else if (req.body.btn_pesquisar !== undefined) {
        const pesquisa = req.body.pesquisa
        contexto.pesquisa = pesquisa
        listaNotas = await notas.consultaTitulo(pesquisa)
        contexto.em_pesquisa = true
    }

    // Botão de filtro
    else if (req.body.btn_filtro !== undefined) {
        const importancia = req.body.importancia
        const importanciaArray = Array.isArray(importancia)
            ? importancia.map(Number)
            : importancia
                ? [Number(importancia)]
                : []

        const filtros = {
            importancia: importanciaArray,
            lida: req.body.lida === "true",
            nao_lida: req.body.nao_lida === "true"
        }

        listaNotas = await notas.filtra(filtros)

        // Passa flags individuais para Handlebars (sem includes)
        contexto.filtros = {
            importancia: {
                1: importanciaArray.includes(1),
                2: importanciaArray.includes(2),
                3: importanciaArray.includes(3),
                4: importanciaArray.includes(4),
                5: importanciaArray.includes(5),
            },
            lida: filtros.lida,
            nao_lida: filtros.nao_lida,
        }
    }

    // Envia a lista para o contexto
    contexto.notas = listaNotas

    // Renderiza index.hbs
    res.render('index', contexto)
}

exports.sobre = async function (req, res) {
    const contexto = {
        titulo_pagina: "Sobre o Aplicativo",
    }
    res.render('sobre', contexto);
}

exports.ajuda = async function (req, res) {
    contexto = {
        titulo_pagina: "Ajuda sobre o Aplicativo",
    }
    // renderiza o arquivo na dentro da pasta view
    res.render('ajuda', contexto);
}
