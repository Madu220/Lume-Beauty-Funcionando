
    const buttons = document.querySelectorAll(".cat-btn");
    const categorias = document.querySelectorAll(".categoria-content");

    // Esconde todas as categorias, exceto a primeira
    categorias.forEach((c, i) => {
        if (i !== 0) c.style.display = "none";
    });

    buttons.forEach(btn => {
        btn.addEventListener("click", () => {
            
            // Remover ativo dos botões
            buttons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            // Trocar conteúdo
            const cat = btn.dataset.cat;

            categorias.forEach(sec => {
                sec.style.display = sec.id === cat ? "block" : "none";
            });
        });
    });

    /* ============================
   CATEGORIAS (ROSTO, LÁBIOS...)
============================ */

const tabButtons = document.querySelectorAll(".cat-tab");

tabButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    
    // visual ativo
    tabButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const categoria = btn.dataset.cat;

    let lista = products.slice();

    if (categoria !== "todos") {
      lista = lista.filter(p => p.category === categoria);
    }

    // manter filtro e ordenação funcionando
    renderProducts(lista);
  });
});
