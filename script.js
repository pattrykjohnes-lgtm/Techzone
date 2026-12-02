
// ==========================================
// TECHZONE - JAVASCRIPT GERAL
// ==========================================

const CHAVE_CARRINHO = "techzoneCarrinho";


// ==========================================
// FUNÇÕES GERAIS DO CARRINHO
// ==========================================

function obterCarrinho() {
    try {
        return JSON.parse(localStorage.getItem(CHAVE_CARRINHO)) || [];
    } catch (erro) {
        return [];
    }
}

function salvarCarrinho(carrinho) {
    localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(carrinho));
}

function formatarPreco(valor) {
    return Number(valor).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}


// ==========================================
// ADICIONAR PRODUTOS AO CARRINHO
// ==========================================

const botoesAdicionar = document.querySelectorAll(".adicionar");

botoesAdicionar.forEach(function(botao) {

    botao.addEventListener("click", function() {

        const id = this.dataset.id;
        const nome = this.dataset.nome;
        const preco = Number(this.dataset.preco);

        let carrinho = obterCarrinho();

        const produtoExistente = carrinho.find(function(item) {
            return item.id === id;
        });

        if (produtoExistente) {
            produtoExistente.quantidade++;
        } else {
            carrinho.push({
                id: id,
                nome: nome,
                preco: preco,
                quantidade: 1
            });
        }

        salvarCarrinho(carrinho);

        alert(nome + " foi adicionado ao carrinho!");

    });

});


// ==========================================
// MOSTRAR CARRINHO
// ==========================================

function mostrarCarrinho() {

    const lista = document.getElementById("lista-carrinho");
    const resumo = document.getElementById("resumo");

    if (!lista || !resumo) {
        return;
    }

    const carrinho = obterCarrinho();

    lista.innerHTML = "";

    if (carrinho.length === 0) {

        resumo.style.display = "none";

        const vazio = document.createElement("div");
        vazio.className = "vazio";

        const titulo = document.createElement("h3");
        titulo.textContent = "Seu carrinho está vazio!";

        const mensagem = document.createElement("p");
        mensagem.textContent = "Escolha seus produtos na nossa loja.";

        const link = document.createElement("a");
        link.href = "Produtos.html";
        link.className = "botao";
        link.textContent = "Ver produtos";

        vazio.appendChild(titulo);
        vazio.appendChild(mensagem);
        vazio.appendChild(link);

        lista.appendChild(vazio);

        return;
    }

    let total = 0;

    carrinho.forEach(function(produto) {

        const subtotalProduto = produto.preco * produto.quantidade;

        total += subtotalProduto;

        const item = document.createElement("div");
        item.className = "item";

        const informacoes = document.createElement("div");
        informacoes.className = "item-info";

        const titulo = document.createElement("h4");
        titulo.textContent = produto.nome;

        const precoUnitario = document.createElement("p");
        precoUnitario.textContent =
            "Preço unitário: " + formatarPreco(produto.preco);

        const quantidade = document.createElement("div");
        quantidade.className = "quantidade";

        const diminuir = document.createElement("button");
        diminuir.type = "button";
        diminuir.textContent = "−";
        diminuir.dataset.acao = "diminuir";
        diminuir.dataset.id = produto.id;

        const numero = document.createElement("span");
        numero.textContent = produto.quantidade;

        const aumentar = document.createElement("button");
        aumentar.type = "button";
        aumentar.textContent = "+";
        aumentar.dataset.acao = "aumentar";
        aumentar.dataset.id = produto.id;

        quantidade.appendChild(diminuir);
        quantidade.appendChild(numero);
        quantidade.appendChild(aumentar);

        const remover = document.createElement("button");
        remover.type = "button";
        remover.className = "remover";
        remover.textContent = "Remover produto";
        remover.dataset.acao = "remover";
        remover.dataset.id = produto.id;

        const precoTotal = document.createElement("div");
        precoTotal.className = "preco";
        precoTotal.textContent = formatarPreco(subtotalProduto);

        informacoes.appendChild(titulo);
        informacoes.appendChild(precoUnitario);
        informacoes.appendChild(quantidade);
        informacoes.appendChild(remover);

        item.appendChild(informacoes);
        item.appendChild(precoTotal);

        lista.appendChild(item);

    });

    document.getElementById("subtotal").textContent =
        "Subtotal: " + formatarPreco(total);

    document.getElementById("total").textContent =
        "Total: " + formatarPreco(total);

    resumo.style.display = "block";
}


// ==========================================
// ALTERAR QUANTIDADE
// ==========================================

function alterarQuantidade(id, alteracao) {

    let carrinho = obterCarrinho();

    const produto = carrinho.find(function(item) {
        return item.id === id;
    });

    if (produto) {

        produto.quantidade += alteracao;

        if (produto.quantidade <= 0) {

            carrinho = carrinho.filter(function(item) {
                return item.id !== id;
            });

        }
    }

    salvarCarrinho(carrinho);
    mostrarCarrinho();
}


// ==========================================
// REMOVER PRODUTO
// ==========================================

function removerProduto(id) {

    let carrinho = obterCarrinho();

    carrinho = carrinho.filter(function(item) {
        return item.id !== id;
    });

    salvarCarrinho(carrinho);
    mostrarCarrinho();
}


// ==========================================
// LIMPAR CARRINHO
// ==========================================

function limparCarrinho() {

    const confirmar = confirm(
        "Deseja realmente limpar o carrinho?"
    );

    if (confirmar) {

        localStorage.removeItem(CHAVE_CARRINHO);

        mostrarCarrinho();

    }
}


// ==========================================
// CLIQUES NOS BOTÕES DO CARRINHO
// ==========================================

const listaCarrinho = document.getElementById("lista-carrinho");

if (listaCarrinho) {

    listaCarrinho.addEventListener("click", function(evento) {

        const botao = evento.target.closest("button[data-acao]");

        if (!botao) {
            return;
        }

        const acao = botao.dataset.acao;
        const id = botao.dataset.id;

        if (acao === "aumentar") {
            alterarQuantidade(id, 1);
        }

        if (acao === "diminuir") {
            alterarQuantidade(id, -1);
        }

        if (acao === "remover") {
            removerProduto(id);
        }

    });

}


// ==========================================
// BOTÃO LIMPAR
// ==========================================

const botaoLimpar = document.querySelector('[data-acao="limpar"]');

if (botaoLimpar) {
    botaoLimpar.addEventListener("click", limparCarrinho);
}


// ==========================================
// FINALIZAR PEDIDO
// ==========================================

function finalizarPedido() {

    const carrinho = obterCarrinho();

    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    const confirmar = confirm(
        "Deseja realmente finalizar seu pedido?"
    );

    if (!confirmar) {
        return;
    }

    // Calcular o valor total
    const total = carrinho.reduce(function(soma, produto) {
        return soma + (produto.preco * produto.quantidade);
    }, 0);

    const confirmacao = document.getElementById("confirmacao-pedido");

    if (!confirmacao) {
        return;
    }

    // Limpar os produtos do carrinho
    localStorage.removeItem(CHAVE_CARRINHO);

    // Esconder a lista e o resumo
    document.getElementById("lista-carrinho").innerHTML = "";
    document.getElementById("resumo").style.display = "none";

    // Criar confirmação
    confirmacao.innerHTML = "";
    confirmacao.hidden = false;

    const titulo = document.createElement("h2");
    titulo.textContent = "Pedido finalizado com sucesso!";

    const mensagem = document.createElement("p");
    mensagem.textContent =
        "Obrigado por comprar na TechZone! Seu pedido foi registrado.";

    const valor = document.createElement("p");
    valor.className = "total";
    valor.textContent =
        "Total do pedido: " + formatarPreco(total);

    const aviso = document.createElement("p");
    aviso.className = "aviso-pedido";
    aviso.textContent =
        "Esta é uma confirmação demonstrativa. Nenhum pagamento foi realizado.";

    const botao = document.createElement("a");
    botao.href = "Produtos.html";
    botao.className = "botao";
    botao.textContent = "Voltar às compras";

    confirmacao.appendChild(titulo);
    confirmacao.appendChild(mensagem);
    confirmacao.appendChild(valor);
    confirmacao.appendChild(aviso);
    confirmacao.appendChild(botao);

    confirmacao.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}


// ==========================================
// EVENTO DO BOTÃO FINALIZAR PEDIDO
// ==========================================

const botaoFinalizar = document.querySelector('[data-acao="finalizar"]');

if (botaoFinalizar) {
    botaoFinalizar.addEventListener("click", finalizarPedido);
}


// ==========================================
// VALIDAÇÃO DO FORMULÁRIO DE CONTATO
// ==========================================

const formulario = document.getElementById("formContato");

if (formulario) {

    formulario.addEventListener("submit", function(evento) {

        if (!formulario.checkValidity()) {

            evento.preventDefault();

            formulario.reportValidity();

        }

    });

}


// ==========================================
// INICIALIZAR CARRINHO
// ==========================================

mostrarCarrinho();
