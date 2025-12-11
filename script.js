// =========================================
// DADOS DOS PRODUTOS - COM IMAGENS CORRIGIDAS
// =========================================
const produtos = [
    // Smash Burgers Artesanal (1-7)
    { id: 1, nome: "Smash Simples", descricao: "Pão, carne de 90g, cheddar cremoso e maionese.", preco: 21.00, imagem: "imagens/smash-simples.jpeg", categoria: "smash" },
    { id: 2, nome: "Smash Cheddar", descricao: "Pão, carne de 90g, bacon, cheddar cremoso, alface, tomate e maionese.", preco: 28.00, imagem: "imagens/smash-cheddar.jpeg", categoria: "smash" },
    { id: 3, nome: "Smash Catupiry", descricao: "Pão, carne de 90g, bacon, catupiry cremoso, alface, tomate e maionese.", preco: 28.00, imagem: "imagens/smash-catupiry.jpeg", categoria: "smash" },
    { id: 4, nome: "Smash Salada", descricao: "Pão, carne de 90g, cheddar cremoso, calabresa, maionese, alface e tomate.", preco: 23.00, imagem: "imagens/smash-salada.jpeg", categoria: "smash" },
    { id: 5, nome: "Smash Duplo", descricao: "Pão, duas carne de 90g, cheddar cremoso, bacon e maionese.", preco: 35.00, imagem: "imagens/smash-duplo.jpeg", categoria: "smash" },
    { id: 6, nome: "Smash Triplo", descricao: "Pão, três carnes de 90g, bacon, cheddar cremoso e maionese.", preco: 40.00, imagem: "imagens/smash-triplo.jpeg", categoria: "smash" },
    { id: 7, nome: "Smash Duplo Catupiry", descricao: "Pão, duas carne de 90g, catupiry cremoso, bacon e maionese.", preco: 35.00, imagem: "imagens/smash-duplo-catupiry.jpeg", categoria: "smash" },

    // GB Artesanal (8-12)
    { id: 8, nome: "GB Kids", descricao: "Pão, carne de 150g, cheddar cremoso e maionese. Acompanha batata frita P", preco: 28.00, imagem: "imagens/kids.jpeg", categoria: "gb" },
    { id: 9, nome: "GB Salada", descricao: "Pão, carne de 150g, calabresa, cheddar cremoso, maionese, alface, tomate. Acompanha batata frita P", preco: 32.00, imagem: "imagens/gb-salada.jpeg", categoria: "gb" },
    { id: 10, nome: "GB Bacon", descricao: "Pão, carne de 150g, bacon, ovo, cheddar e maionese. Acompanha batata frita P", preco: 34.00, imagem: "imagens/gb-bacon.jpeg", categoria: "gb" },
    { id: 11, nome: "GB Catupiry", descricao: "Pão, carne de 150g, bacon, Catupiry, alface, tomate e maionese. Acompanha batata frita P", preco: 33.00, imagem: "imagens/gb-catupiry.jpeg", categoria: "gb" },
    { id: 12, nome: "GB Duplo", descricao: "Pão, duas carne de 150g, cheddar cremoso e maionese. Acompanha batata frita P", preco: 39.00, imagem: "imagens/gb-duplo.jpeg", categoria: "gb" },

    // Hambúrguer Tradicional (13-16)
    { id: 13, nome: "X-Egg", descricao: "Pão, hambúrguer de boi 90g, presunto, mussarela, ovo, barbecue, maionese e ketchup.", preco: 18.00, imagem: "imagens/x-egg.jpeg", categoria: "tradicional" },
    { id: 14, nome: "X-Salada", descricao: "Pão, hambúrguer de boi 90g, presunto, mussarela, ovo, calabresa, barbecue, maionese, ketchup, alface e tomate.", preco: 23.00, imagem: "imagens/x-salada.jpeg", categoria: "tradicional" },
    { id: 15, nome: "X-Bacon", descricao: "Pão, hamburguer de boi 90g, presunto, mussarela, ovo, bacon, barbecue, maionese e ketchup.", preco: 23.00, imagem: "imagens/x-bacon.jpeg", categoria: "tradicional" },
    { id: 16, nome: "X-Tudão", descricao: "Pão, duas hambúrguer de boi 90g, presunto, mussarela, ovo, bacon, calabresa, alface, tomate, barbecue, maionese e ketchup.", preco: 28.00, imagem: "imagens/x-tudo.jpeg", categoria: "tradicional" },

    // Combos e Porções (17-23)
    { id: 17, nome: "Combo Casal", descricao: "2 deliciosos Smash cheddar + porção de batata frita, (cheddar, catupiry ou mussarela), bacon picado e calabresa.", preco: 90.00, imagem: "imagens/combo-casal.jpeg", categoria: "combos" },
    { id: 18, nome: "Combo Casal com Frango", descricao: "2 deliciosos Smash cheddar + porção de batata frita, (cheddar, catupiry ou mussarela), bacon picado e calabresa e frango empanado.", preco: 110.00, imagem: "imagens/combo-casal-frango.jpeg", categoria: "combos" },
    { id: 19, nome: "Combo 1 Artesanal", descricao: "2 smash simples + porção de batata frita, (cheddar, catupiry ou mussarela), bacon picado e calabresa.", preco: 77.00, imagem: "imagens/combo-1.jpeg", categoria: "combos" },
    { id: 20, nome: "Combo 2 Artesanal", descricao: "2 smash simples + porção de batata frita, (cheddar, catupiry ou mussarela), bacon picado e calabresa e frango empanado.", preco: 97.00, imagem: "imagens/combo-2.jpeg", categoria: "combos" },
    { id: 21, nome: "Combo 3 Artesanal", descricao: "4 smash simples + porção de batata frita, (cheddar, catupiry ou mussarela), bacon picado e calabresa e frango empanado.", preco: 139.00, imagem: "imagens/combo-3.jpeg", categoria: "combos" },
    { id: 22, nome: "Porção de Batata", descricao: "Batata frita, (cheddar, catupiry ou mussarela), bacon picado e calabresa.", preco: 40.00, imagem: "imagens/monte-sua-batata.jpeg", categoria: "combos" },
    { id: 23, nome: "Porção de Batata com Frango", descricao: "Batata frita, (cheddar, catupiry ou mussarela), bacon e calabresa + frango empanado.", preco: 60.00, imagem: "imagens/porcao-batata-frango.jpeg", categoria: "combos" },

    // Bebidas (24-29) - GARANTIR QUE O ID 28 EXISTE
    { id: 24, nome: "Mate Couro 1L", descricao: "Sabor guaraná 1 litro.", preco: 7.00, imagem: "imagens/mate-couro.jpeg", categoria: "bebidas" },
    { id: 25, nome: "Guaraná 2L", descricao: "Guaraná Antártica 2 litros.", preco: 12.00, imagem: "imagens/guarana-2l.jpeg", categoria: "bebidas" },
    { id: 26, nome: "Coca-Cola 2L", descricao: "Coca-Cola 2 litros.", preco: 15.00, imagem: "imagens/coca-cola-2l.jpeg", categoria: "bebidas" },
    { id: 27, nome: "Coca-Cola Lata", descricao: "Coca-Cola lata 350ml.", preco: 5.00, imagem: "imagens/coca-lata.jpeg", categoria: "bebidas" },
    { id: 28, nome: "Guaraná Antártica Lata", descricao: "Guaraná Antártica lata 350ml.", preco: 5.00, imagem: "imagens/guarana-lata.jpeg", categoria: "bebidas" }, // ← ID 28 AQUI
    { id: 29, nome: "Água Mineral", descricao: "Água mineral sem gás.", preco: 3.00, imagem: "imagens/agua.jpeg", categoria: "bebidas" }
];

// =========================================
// CARRINHO DE COMPRAS
// =========================================
let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];

// =========================================
// FUNÇÃO PRINCIPAL - ADICIONAR AO CARRINHO
// =========================================
function adicionarAoCarrinho(idProduto) {
    console.log("🛒 Adicionando produto ID:", idProduto);
    
    // 1. Encontra o produto
    const produto = produtos.find(p => p.id === idProduto);
    
    if (!produto) {
        console.error("❌ Produto não encontrado ID:", idProduto);
        alert("❌ Produto não encontrado!");
        return;
    }
    
    console.log("✅ Produto encontrado:", produto.nome);
    
    // 2. Verifica se já está no carrinho
    const itemExistente = carrinho.find(item => item.id === produto.id);
    
    if (itemExistente) {
        // Aumenta quantidade
        itemExistente.quantidade += 1;
        console.log("➕ Aumentou quantidade para:", itemExistente.quantidade);
    } else {
        // Adiciona novo item
        carrinho.push({
            id: produto.id,
            nome: produto.nome,
            preco: produto.preco,
            quantidade: 1,
            imagem: produto.imagem
        });
        console.log("🆕 Novo item adicionado:", produto.nome);
    }
    
    // 3. Atualiza interface
    atualizarContadorCarrinho();
    salvarCarrinhoNoLocalStorage();
    
    // 4. Mostra mensagem de sucesso
    mostrarNotificacao(`✅ ${produto.nome} adicionado ao carrinho!`);
}

// =========================================
// FUNÇÃO PARA AS PROMOÇÕES (USAR ESTA)
// =========================================
function adicionarProdutoRapido(idProduto) {
    // Mesma função que adicionarAoCarrinho
    adicionarAoCarrinho(idProduto);
}

// =========================================
// FUNÇÕES AUXILIARES DO CARRINHO
// =========================================
function atualizarContadorCarrinho() {
    const totalItens = carrinho.reduce((total, item) => total + item.quantidade, 0);
    const contador = document.getElementById('contador-carrinho');
    
    if (contador) {
        contador.textContent = totalItens;
        
        // Animação
        contador.style.transform = 'scale(1.3)';
        setTimeout(() => {
            contador.style.transform = 'scale(1)';
        }, 300);
    }
}

function salvarCarrinhoNoLocalStorage() {
    localStorage.setItem('carrinho', JSON.stringify(carrinho));
    console.log("💾 Carrinho salvo no localStorage");
}

function mostrarNotificacao(mensagem) {
    // Remove notificação anterior se existir
    const notificacaoAnterior = document.querySelector('.notificacao-flutuante');
    if (notificacaoAnterior) {
        notificacaoAnterior.remove();
    }

    // Cria nova notificação
    const notificacao = document.createElement('div');
    notificacao.className = 'notificacao-flutuante';
    notificacao.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #28a745;
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        z-index: 10000;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        animation: slideIn 0.3s ease;
        max-width: 300px;
        font-size: 14px;
        border-left: 5px solid #1e7e34;
    `;
    
    notificacao.innerHTML = `
        <div style="display: flex; align-items: center; gap: 10px;">
            <span style="font-size: 1.5rem;">✅</span>
            <span>${mensagem}</span>
        </div>
    `;
    
    document.body.appendChild(notificacao);
    
    // Remove após 3 segundos
    setTimeout(() => {
        notificacao.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (notificacao.parentNode) {
                notificacao.parentNode.removeChild(notificacao);
            }
        }, 300);
    }, 3000);
}

// =========================================
// FUNÇÃO PARA ABRIR CARRINHO
// =========================================
function abrirCarrinho() {
    const modal = document.getElementById('modal-carrinho');
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        renderizarCarrinho();
    }
}

function renderizarCarrinho() {
    const container = document.getElementById('itens-carrinho');
    if (!container) return;
    
    if (carrinho.length === 0) {
        container.innerHTML = '<p style="text-align: center; padding: 40px; color: #888;">🛒 Seu carrinho está vazio</p>';
        return;
    }
    
    let html = '';
    let subtotal = 0;
    
    carrinho.forEach((item, index) => {
        const totalItem = item.preco * item.quantidade;
        subtotal += totalItem;
        
        html += `
            <div class="item-carrinho">
                <div class="item-info">
                    <h4>${item.nome}</h4>
                    <p>${item.quantidade}x R$ ${item.preco.toFixed(2)}</p>
                </div>
                <div class="item-controles">
                    <span class="item-total">R$ ${totalItem.toFixed(2)}</span>
                    <button class="btn-remover" onclick="removerDoCarrinho(${index})">🗑️</button>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
    
    // Atualiza totais
    const taxaEntrega = 5.00;
    const total = subtotal + taxaEntrega;
    
    document.getElementById('subtotal').textContent = `R$ ${subtotal.toFixed(2)}`;
    document.getElementById('taxa-entrega').textContent = `R$ ${taxaEntrega.toFixed(2)}`;
    document.getElementById('total-geral').textContent = `R$ ${total.toFixed(2)}`;
}

function removerDoCarrinho(index) {
    if (confirm('Remover este item do carrinho?')) {
        carrinho.splice(index, 1);
        atualizarContadorCarrinho();
        salvarCarrinhoNoLocalStorage();
        renderizarCarrinho();
        
        if (carrinho.length === 0) {
            mostrarNotificacao("🛒 Carrinho esvaziado!");
        }
    }
}

// =========================================
// FUNÇÃO PARA GITHUB PAGES
// =========================================
function corrigirImagensParaGitHub() {
    // Verifica se está no GitHub Pages
    if (window.location.hostname.includes('github.io')) {
        // MUDE AQUI: Coloque o NOME do seu repositório
        const repoName = 'Good-burguernl'; // ⚠️ SUBSTITUA PELO NOME DO SEU REPOSITÓRIO!
        
        // Corrige todas as imagens
        const imagens = document.querySelectorAll('img');
        imagens.forEach(img => {
            const src = img.getAttribute('src');
            if (src && !src.startsWith('http') && !src.startsWith('data:')) {
                // Se já tem "imagens/", mantém
                if (src.includes('imagens/')) {
                    img.src = `/${repoName}/${src}`;
                } else {
                    img.src = `/${repoName}/imagens/${src}`;
                }
                console.log("🖼️ Imagem corrigida:", img.src);
            }
        });
        
        // Corrige CSS e JS
        const links = document.querySelectorAll('link[href], script[src]');
        links.forEach(link => {
            const href = link.getAttribute('href');
            const src = link.getAttribute('src');
            
            if (href && href.includes('./')) {
                link.href = `/${repoName}/${href.replace('./', '')}`;
                console.log("📁 CSS corrigido:", link.href);
            }
            
            if (src && src.includes('./')) {
                link.src = `/${repoName}/${src.replace('./', '')}`;
                console.log("📜 JS corrigido:", link.src);
            }
        });
        
        console.log("✅ GitHub Pages corrigido para repositório:", repoName);
    }
}

// =========================================
// INICIALIZAÇÃO DO SITE
// =========================================
document.addEventListener('DOMContentLoaded', function() {
    console.log("🚀 GOOD BURGUER - Site carregado!");
    console.log("📊 Total de produtos:", produtos.length);
    console.log("🛒 Carrinho inicial:", carrinho.length, "itens");
    
    // 1. Atualiza contador do carrinho
    atualizarContadorCarrinho();
    
    // 2. Corrige imagens para GitHub Pages
    corrigirImagensParaGitHub();
    
    // 3. Menu mobile
    const menuToggle = document.getElementById('menu-toggle');
    const menu = document.getElementById('main-menu');
    
    if (menuToggle && menu) {
        menuToggle.addEventListener('click', function() {
            menu.classList.toggle('active');
            document.body.style.overflow = menu.classList.contains('active') ? 'hidden' : 'auto';
        });
        
        // Fecha menu ao clicar em link
        menu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', function() {
                menu.classList.remove('active');
                document.body.style.overflow = 'auto';
            });
        });
    }
    
    // 4. Fechar modais ao clicar fora
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', function(event) {
            if (event.target === this) {
                this.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    });
});

// =========================================
// CSS PARA ANIMAÇÕES
// =========================================
const estiloCSS = document.createElement('style');
estiloCSS.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    .item-carrinho {
        background: #2A2A2A;
        padding: 15px;
        border-radius: 8px;
        margin-bottom: 10px;
        display: flex;
        justify-content: space-between;
        align-items: center;
    }
    
    .item-info h4 {
        margin: 0 0 5px 0;
        color: white;
    }
    
    .item-total {
        color: #FFD700;
        font-weight: bold;
    }
    
    .btn-remover {
        background: #DC3545;
        color: white;
        border: none;
        padding: 5px 10px;
        border-radius: 5px;
        cursor: pointer;
    }
`;
document.head.appendChild(estiloCSS);