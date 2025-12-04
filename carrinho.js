// ========================================
// SISTEMA DE CARRINHO DE COMPRAS
// Lume Beauty - E-commerce
// ========================================

// Array para armazenar os itens do carrinho
let carrinho = [];

// ========================================
// FUNÇÕES PRINCIPAIS DO CARRINHO
// ========================================

/**
 * Adiciona um produto ao carrinho
 * @param {string} nome - Nome do produto
 * @param {number} preco - Preço do produto
 * @param {string} imagem - Caminho da imagem do produto
 */
function adicionarAoCarrinho(nome, preco, imagem) {
    // Verifica se o produto já existe no carrinho
    const itemExistente = carrinho.find(item => item.nome === nome);
    
    if (itemExistente) {
        // Se já existe, apenas aumenta a quantidade
        itemExistente.quantidade++;
    } else {
        // Se não existe, adiciona novo item
        carrinho.push({
            nome: nome,
            preco: preco,
            imagem: imagem,
            quantidade: 1
        });
    }
    
    // Atualiza a interface
    atualizarCarrinho();
    atualizarContador();
    
    // Feedback visual para o usuário
    mostrarNotificacao(`${nome} adicionado ao carrinho!`);
}

/**
 * Remove um produto completamente do carrinho
 * @param {string} nome - Nome do produto a ser removido
 */
function removerDoCarrinho(nome) {
    carrinho = carrinho.filter(item => item.nome !== nome);
    atualizarCarrinho();
    atualizarContador();
    mostrarNotificacao('Produto removido do carrinho');
}

/**
 * Altera a quantidade de um produto no carrinho
 * @param {string} nome - Nome do produto
 * @param {number} delta - Valor a ser adicionado/subtraído (1 ou -1)
 */
function alterarQuantidade(nome, delta) {
    const item = carrinho.find(item => item.nome === nome);
    
    if (item) {
        item.quantidade += delta;
        
        // Se a quantidade chegar a zero, remove o item
        if (item.quantidade <= 0) {
            removerDoCarrinho(nome);
        } else {
            atualizarCarrinho();
            atualizarContador();
        }
    }
}

/**
 * Limpa todos os itens do carrinho
 */
function limparCarrinho() {
    carrinho = [];
    atualizarCarrinho();
    atualizarContador();
}

// ========================================
// FUNÇÕES DE ATUALIZAÇÃO DA INTERFACE
// ========================================

/**
 * Atualiza a exibição do carrinho no modal
 */
function atualizarCarrinho() {
    const itensCarrinho = document.getElementById('itensCarrinho');
    const carrinhoTotal = document.getElementById('carrinhoTotal');
    
    // Se o carrinho estiver vazio
    if (carrinho.length === 0) {
        itensCarrinho.innerHTML = `
            <div class="carrinho-vazio">
                <p style="font-size: 48px; margin: 0;">🛒</p>
                <p style="font-size: 18px; font-weight: bold; margin: 10px 0;">Seu carrinho está vazio</p>
                <p style="color: #999;">Adicione produtos para começar suas compras!</p>
            </div>
        `;
        carrinhoTotal.style.display = 'none';
        return;
    }
    
    // Se houver itens no carrinho
    let html = '';
    let total = 0;
    
    carrinho.forEach(item => {
        const subtotal = item.preco * item.quantidade;
        total += subtotal;
        
        html += `
            <div class="item-carrinho">
                <img src="${item.imagem}" alt="${item.nome}">
                <div class="item-info">
                    <p class="item-nome">${item.nome}</p>
                    <p class="item-preco">R$ ${item.preco.toFixed(2)}</p>
                    <p style="color: #666; font-size: 14px;">Subtotal: R$ ${subtotal.toFixed(2)}</p>
                </div>
                <div class="controles-quantidade">
                    <button class="btn-quantidade" onclick="alterarQuantidade('${item.nome}', -1)" title="Diminuir quantidade">-</button>
                    <span class="quantidade">${item.quantidade}</span>
                    <button class="btn-quantidade" onclick="alterarQuantidade('${item.nome}', 1)" title="Aumentar quantidade">+</button>
                </div>
                <button class="btn-remover" onclick="removerDoCarrinho('${item.nome}')" title="Remover produto">🗑️</button>
            </div>
        `;
    });
    
    itensCarrinho.innerHTML = html;
    document.getElementById('valorTotal').textContent = `R$ ${total.toFixed(2)}`;
    carrinhoTotal.style.display = 'block';
}

/**
 * Atualiza o contador de itens no ícone do carrinho
 */
function atualizarContador() {
    const contador = document.getElementById('contadorCarrinho');
    const totalItens = carrinho.reduce((sum, item) => sum + item.quantidade, 0);
    
    if (totalItens > 0) {
        contador.textContent = totalItens;
        contador.style.display = 'flex';
    } else {
        contador.style.display = 'none';
    }
}

/**
 * Mostra uma notificação temporária para o usuário
 * @param {string} mensagem - Mensagem a ser exibida
 */
function mostrarNotificacao(mensagem) {
    // Remove notificação anterior se existir
    const notificacaoExistente = document.querySelector('.notificacao-carrinho');
    if (notificacaoExistente) {
        notificacaoExistente.remove();
    }
    
    // Cria nova notificação
    const notificacao = document.createElement('div');
    notificacao.className = 'notificacao-carrinho';
    notificacao.textContent = mensagem;
    notificacao.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: #4CAF50;
        color: white;
        padding: 15px 25px;
        border-radius: 5px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
        font-weight: bold;
    `;
    
    document.body.appendChild(notificacao);
    
    // Remove após 3 segundos
    setTimeout(() => {
        notificacao.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notificacao.remove(), 300);
    }, 3000);
}

// ========================================
// FUNÇÕES DE FINALIZAÇÃO
// ========================================

/**
 * Finaliza a compra e processa o pedido
 */
function finalizarCompra() {
    if (carrinho.length === 0) {
        alert('Seu carrinho está vazio!');
        return;
    }
    
    // Calcula o total
    const total = carrinho.reduce((sum, item) => sum + (item.preco * item.quantidade), 0);
    
    // Gera resumo do pedido
    let resumo = 'RESUMO DO PEDIDO\n\n';
    resumo += '═══════════════════════════════\n\n';
    
    carrinho.forEach(item => {
        const subtotal = item.preco * item.quantidade;
        resumo += `${item.nome}\n`;
        resumo += `Quantidade: ${item.quantidade} x R$ ${item.preco.toFixed(2)}\n`;
        resumo += `Subtotal: R$ ${subtotal.toFixed(2)}\n\n`;
    });
    
    resumo += '═══════════════════════════════\n';
    resumo += `TOTAL: R$ ${total.toFixed(2)}\n\n`;
    resumo += 'Obrigado por comprar na Lume Beauty! 💄';
    
    alert(resumo);
    
    // Limpa o carrinho
    limparCarrinho();
    
    // Fecha o modal
    fecharModal();
}

/**
 * Calcula o total do carrinho
 * @returns {number} Valor total
 */
function calcularTotal() {
    return carrinho.reduce((sum, item) => sum + (item.preco * item.quantidade), 0);
}

/**
 * Retorna a quantidade total de itens no carrinho
 * @returns {number} Quantidade total
 */
function obterQuantidadeTotal() {
    return carrinho.reduce((sum, item) => sum + item.quantidade, 0);
}

// ========================================
// FUNÇÕES DE CONTROLE DO MODAL
// ========================================

/**
 * Abre o modal do carrinho
 */
function abrirModal() {
    document.getElementById('modalCarrinho').style.display = 'block';
    document.body.style.overflow = 'hidden'; // Previne scroll da página
}

/**
 * Fecha o modal do carrinho
 */
function fecharModal() {
    document.getElementById('modalCarrinho').style.display = 'none';
    document.body.style.overflow = 'auto'; // Restaura scroll da página
}

// ========================================
// INICIALIZAÇÃO E EVENT LISTENERS
// ========================================

/**
 * Inicializa o sistema de carrinho quando o DOM estiver pronto
 */
document.addEventListener('DOMContentLoaded', function() {
    // Event listener para abrir o modal
    const btnAbrirCarrinho = document.getElementById('abrirCarrinho');
    if (btnAbrirCarrinho) {
        btnAbrirCarrinho.addEventListener('click', function(e) {
            e.preventDefault();
            abrirModal();
        });
    }
    
    // Event listener para fechar o modal
    const btnFecharCarrinho = document.getElementById('fecharCarrinho');
    if (btnFecharCarrinho) {
        btnFecharCarrinho.addEventListener('click', fecharModal);
    }
    
    // Fecha o modal ao clicar fora dele
    window.addEventListener('click', function(e) {
        const modal = document.getElementById('modalCarrinho');
        if (e.target === modal) {
            fecharModal();
        }
    });
    
    // Fecha o modal com a tecla ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            fecharModal();
        }
    });
    
    // Adiciona animações CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    console.log('🛒 Sistema de carrinho inicializado com sucesso!');
});

// ========================================
// FUNÇÕES AUXILIARES
// ========================================

/**
 * Salva o carrinho no localStorage (para persistência)
 */
function salvarCarrinho() {
    localStorage.setItem('carrinho_lume_beauty', JSON.stringify(carrinho));
}

/**
 * Carrega o carrinho do localStorage
 */
function carregarCarrinho() {
    const carrinhoSalvo = localStorage.getItem('carrinho_lume_beauty');
    if (carrinhoSalvo) {
        carrinho = JSON.parse(carrinhoSalvo);
        atualizarCarrinho();
        atualizarContador();
    }
}

// Carrega o carrinho ao iniciar (opcional - descomente para ativar persistência)
// carregarCarrinho();

// Salva o carrinho sempre que houver alterações (opcional - descomente para ativar persistência)
// window.addEventListener('beforeunload', salvarCarrinho);
