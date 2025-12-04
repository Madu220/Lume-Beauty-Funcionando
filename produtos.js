// ========================================
// LÓGICA DE FILTRAGEM DE PRODUTOS
// Lume Beauty - Página de Produtos
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    const botoesCategoria = document.querySelectorAll('.cat-btn');
    const checkboxesFiltro = document.querySelectorAll('.filtro-tipo');
    const listaProdutos = document.getElementById('listaProdutos');
    const todosProdutos = listaProdutos ? listaProdutos.querySelectorAll('.produtop') : [];

    let categoriaAtiva = 'rosto'; // Categoria inicial (baseada no HTML original)
    let tiposAtivos = [];

    // ========================================
    // FUNÇÕES DE FILTRAGEM
    // ========================================

    /**
     * Aplica os filtros de categoria e tipo aos produtos.
     */
    function aplicarFiltros() {
        todosProdutos.forEach(produto => {
            const categoriaProduto = produto.getAttribute('data-categoria');
            const tipoProduto = produto.getAttribute('data-tipo');

            // 1. Filtrar por Categoria
            const filtroCategoria = (categoriaAtiva === 'todos' || categoriaProduto === categoriaAtiva);

            // 2. Filtrar por Tipo (checkboxes)
            const filtroTipo = (tiposAtivos.length === 0 || tiposAtivos.includes(tipoProduto));

            // Mostrar ou esconder o produto
            if (filtroCategoria && filtroTipo) {
                produto.classList.remove('hidden');
            } else {
                produto.classList.add('hidden');
            }
        });
    }

    // ========================================
    // EVENT LISTENERS
    // ========================================

    // 1. Filtro por Categoria (Botões)
    botoesCategoria.forEach(botao => {
        botao.addEventListener('click', function() {
            // Remove a classe 'active' de todos os botões
            botoesCategoria.forEach(btn => btn.classList.remove('active'));

            // Adiciona a classe 'active' ao botão clicado
            this.classList.add('active');

            // Atualiza a categoria ativa
            categoriaAtiva = this.getAttribute('data-categoria');

            // Aplica os filtros
            aplicarFiltros();
        });
    });

    // 2. Filtro por Tipo (Checkboxes)
    checkboxesFiltro.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            tiposAtivos = Array.from(checkboxesFiltro)
                .filter(i => i.checked)
                .map(i => i.value);

            // Aplica os filtros
            aplicarFiltros();
        });
    });

    // ========================================
    // INICIALIZAÇÃO
    // ========================================

    // Garante que a categoria inicial 'rosto' esteja ativa no carregamento
    const botaoRosto = document.querySelector('.cat-btn[data-categoria="rosto"]');
    if (botaoRosto) {
        botaoRosto.classList.add('active');
    }
    
    // Aplica os filtros iniciais (mostra apenas a categoria 'rosto' por padrão)
    aplicarFiltros();
    
    console.log('✨ Lógica de filtragem de produtos inicializada.');
});
