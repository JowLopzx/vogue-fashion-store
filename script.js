const FRETE_PADRAO = 19.90;
const foto = (id, w=900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`;
const catalogoVogue = [
  {id:1001,title:'Vestido Midi Elegance',category:'feminino',price:289.90,image:foto('photo-1566206091558-7f218b696731'),tag:'MAIS VENDIDO'},
  {id:1002,title:'Blazer Alfaiataria Areia',category:'feminino',price:359.90,image:foto('photo-1591047139829-d91aecb6caea'),tag:'VOGUE EDIT'},
  {id:1003,title:'Camisa Oversized Clássica',category:'feminino',price:189.90,image:foto('photo-1598554747436-c9293d6a588f')},
  {id:1004,title:'Conjunto Minimal Chic',category:'feminino',price:329.90,image:foto('photo-1515886657613-9f3515b0c78f')},
  {id:1005,title:'Calça Wide Leg Premium',category:'feminino',price:219.90,image:foto('photo-1594633312681-425c7b97ccd1')},
  {id:1006,title:'Jaqueta de Couro Urbana',category:'feminino',price:429.90,image:foto('photo-1551028719-00167b16eac5')},
  {id:1007,title:'Top Canelado Essential',category:'feminino',price:99.90,image:foto('photo-1576566588028-4147f3842f27')},
  {id:1008,title:'Vestido Preto Noite',category:'feminino',price:319.90,image:foto('photo-1539109136881-3be0616acf4b')},
  {id:1009,title:'Trench Coat Contemporâneo',category:'feminino',price:489.90,image:foto('photo-1548126032-079a0fb0099d')},
  {id:1010,title:'Saia Midi Plissada',category:'feminino',price:179.90,image:foto('photo-1583496661160-fb5886a0aaaa')},
  {id:1011,title:'Camiseta Premium Essential',category:'masculino',price:119.90,image:foto('photo-1521572163474-6864f9cf17ab'),tag:'ESSENTIAL'},
  {id:1012,title:'Jaqueta Jeans Classic',category:'masculino',price:259.90,image:foto('photo-1516257984-b1b4d707412e')},
  {id:1013,title:'Camisa Linho Natural',category:'masculino',price:199.90,image:foto('photo-1603252109303-2751441dd157')},
  {id:1014,title:'Calça de Alfaiataria',category:'masculino',price:249.90,image:foto('photo-1516257984-b1b4d707412e')},
  {id:1015,title:'Moletom Urban Comfort',category:'masculino',price:189.90,image:foto('photo-1556821840-3a63f95609a7')},
  {id:1016,title:'Polo Textura Clássica',category:'masculino',price:149.90,image:foto('photo-1625910513413-5fc3f6b7b5a7')},
  {id:1017,title:'Sobretudo City',category:'masculino',price:459.90,image:foto('photo-1539533018447-63fcce2678e3')},
  {id:1018,title:'Camisa Casual Oxford',category:'masculino',price:179.90,image:foto('photo-1604695573706-53170668f6a6')},
  {id:1019,title:'Bolsa Tiracolo Estruturada',category:'acessorios',price:279.90,image:foto('photo-1548036328-c9fa89d128fa'),tag:'VOGUE PICK'},
  {id:1020,title:'Bolsa Tote Minimal',category:'acessorios',price:319.90,image:foto('photo-1584917865442-de89df76afd3')},
  {id:1021,title:'Óculos Solar Classic',category:'acessorios',price:159.90,image:foto('photo-1511497584788-876760111969')},
  {id:1022,title:'Colar Dourado Aura',category:'acessorios',price:129.90,image:foto('photo-1611652022419-a9419f74343d')},
  {id:1023,title:'Brincos Golden Shape',category:'acessorios',price:89.90,image:foto('photo-1617038220319-276d3cfab638')},
  {id:1024,title:'Cinto Couro Essential',category:'acessorios',price:119.90,image:foto('photo-1624222247344-550fb8d3c9e7')},
  {id:1025,title:'Relógio Minimal Steel',category:'acessorios',price:249.90,image:foto('photo-1524592094714-0f0654e20314')},
  {id:1026,title:'Lenço Estampa Art',category:'acessorios',price:79.90,image:foto('photo-1601924994987-69e26d50dc26')},
  {id:1027,title:'Mochila City Premium',category:'acessorios',price:229.90,image:foto('photo-1553062407-98eeb64c6a62')},
  {id:1028,title:'Carteira Couro Compact',category:'acessorios',price:99.90,image:foto('photo-1627123424574-724758594e93')}
].map(p => ({...p, precoBRL:p.price, rating:{rate:4.8,count:Math.floor(18 + (p.id%80))}}));

let todosOsProdutos = catalogoVogue;
let categoriaAtual = 'all';
let termoBusca = '';
let carrinho = carregarCarrinhoSalvo();
let toastTimer;
function carregarCarrinhoSalvo(){try{const d=JSON.parse(localStorage.getItem('vogue_cart'))||[];return Array.isArray(d)?d.filter(i=>i&&Number.isFinite(i.id)&&Number.isFinite(i.preco)&&Number.isFinite(i.qtd)&&i.qtd>0):[]}catch{return[]}}
const moeda = v => Number(v||0).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const escapar = v => String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function carregarProdutos(){renderizarProdutos()}
function nomeCategoria(cat){return ({feminino:'Feminino',masculino:'Masculino',acessorios:'Acessórios'})[cat]||cat}
function renderizarProdutos(){const container=document.getElementById('produtosContainer');const filtrados=todosOsProdutos.filter(p=>(categoriaAtual==='all'||p.category===categoriaAtual)&&`${p.title} ${p.category}`.toLowerCase().includes(termoBusca));document.getElementById('resultCount').textContent=`${filtrados.length} produto${filtrados.length===1?'':'s'}`;if(!filtrados.length){container.innerHTML='<div class="empty-state"><i class="fa-solid fa-magnifying-glass"></i><h3>Nenhum produto encontrado</h3><p>Tente outra busca ou categoria.</p></div>';return}container.innerHTML=filtrados.map(p=>`<article class="produto"><div class="product-image-wrap"><img src="${escapar(p.image)}" alt="${escapar(p.title)}" loading="lazy" onerror="this.src='https://placehold.co/700x900/f4f1ed/333?text=VOGUE'">${p.tag?`<span class="product-tag">${escapar(p.tag)}</span>`:''}</div><div class="product-info"><span class="product-category">${nomeCategoria(p.category)}</span><h3>${escapar(p.title)}</h3><div class="product-rating"><span>★★★★★</span><small>(${p.rating.count})</small></div><p class="price">${moeda(p.precoBRL)}</p><button class="add-to-cart" onclick="adicionarAoCarrinho(${p.id})"><i class="fa-solid fa-plus"></i> ADICIONAR À SACOLA</button></div></article>`).join('')}
function filtrarBusca(){termoBusca=document.getElementById('searchInput').value.trim().toLowerCase();renderizarProdutos()}
function filtrarCategoria(cat){categoriaAtual=cat;document.querySelectorAll('.cat-btn').forEach(b=>b.classList.toggle('active',b.dataset.category===cat));renderizarProdutos()}
function adicionarAoCarrinho(id){const p=todosOsProdutos.find(x=>x.id===id);if(!p)return;const item=carrinho.find(x=>x.id===id);if(item)item.qtd++;else carrinho.push({id:p.id,nome:p.title,preco:p.precoBRL,imagem:p.image,qtd:1});atualizarUI();mostrarCarrinho();mostrarToast('Produto adicionado à sua sacola.')}
function alterarQuantidade(id,delta){const i=carrinho.find(x=>x.id===id);if(!i)return;i.qtd+=delta;if(i.qtd<=0)carrinho=carrinho.filter(x=>x.id!==id);atualizarUI()}
function removerItem(id){carrinho=carrinho.filter(x=>x.id!==id);atualizarUI();mostrarToast('Produto removido da sacola.')}
function calcularSubtotal(){return carrinho.reduce((s,i)=>s+i.preco*i.qtd,0)}
function calcularFrete(s){return !s||s>=499?0:FRETE_PADRAO}
function atualizarUI(){localStorage.setItem('vogue_cart',JSON.stringify(carrinho));const qtd=carrinho.reduce((s,i)=>s+i.qtd,0),sub=calcularSubtotal(),frete=calcularFrete(sub);document.getElementById('cart-count').textContent=qtd;document.getElementById('cart-title-count').textContent=qtd?`(${qtd})`:'';const lista=document.getElementById('itensCarrinho');lista.innerHTML=carrinho.length?carrinho.map(i=>`<div class="cart-item"><img src="${escapar(i.imagem)}" alt="${escapar(i.nome)}"><div class="cart-item-info"><h3>${escapar(i.nome)}</h3><strong>${moeda(i.preco)}</strong><div class="quantity-control"><button aria-label="Diminuir" onclick="alterarQuantidade(${i.id},-1)">−</button><span>${i.qtd}</span><button aria-label="Aumentar" onclick="alterarQuantidade(${i.id},1)">+</button></div></div><button class="remove-item" onclick="removerItem(${i.id})" aria-label="Remover item"><i class="fa-regular fa-trash-can"></i></button></div>`).join(''):'<div class="cart-empty"><i class="fa-solid fa-bag-shopping"></i><h3>Sua sacola está vazia</h3><p>Explore a coleção e encontre seus próximos favoritos.</p><button onclick="fecharCarrinho()">Explorar produtos</button></div>';document.getElementById('subtotalCarrinho').textContent=moeda(sub);document.getElementById('freteCarrinho').textContent=frete?moeda(frete):'Grátis';document.getElementById('totalCarrinho').textContent=moeda(sub+frete)}
function mostrarCarrinho(){document.getElementById('carrinhoLateral').classList.add('active');document.getElementById('carrinhoOverlay').classList.add('active');document.getElementById('carrinhoLateral').setAttribute('aria-hidden','false');document.body.classList.add('no-scroll')}
function fecharCarrinho(){document.getElementById('carrinhoLateral').classList.remove('active');document.getElementById('carrinhoOverlay').classList.remove('active');document.getElementById('carrinhoLateral').setAttribute('aria-hidden','true');if(document.getElementById('checkoutModal').style.display!=='flex')document.body.classList.remove('no-scroll')}
function abrirCheckout(){if(!carrinho.length)return mostrarToast('Sua sacola está vazia.');const sub=calcularSubtotal(),frete=calcularFrete(sub);document.getElementById('checkoutSummary').innerHTML=`<div><span>${carrinho.reduce((s,i)=>s+i.qtd,0)} item(ns)</span><strong>${moeda(sub)}</strong></div><div><span>Entrega</span><strong>${frete?moeda(frete):'Grátis'}</strong></div><div class="summary-total"><span>Total do pedido</span><strong>${moeda(sub+frete)}</strong></div>`;fecharCarrinho();document.getElementById('checkoutModal').style.display='flex';document.body.classList.add('no-scroll')}
function fecharCheckout(){document.getElementById('checkoutModal').style.display='none';document.body.classList.remove('no-scroll')}
function processarPagamento(e){e.preventDefault();if(!carrinho.length)return fecharCheckout();const form=e.currentTarget;if(!form.reportValidity())return;const dados=Object.fromEntries(new FormData(form).entries()),sub=calcularSubtotal(),frete=calcularFrete(sub),pedido={numero:`VG-${Date.now().toString().slice(-8)}`,data:new Date().toISOString(),cliente:dados,itens:carrinho.map(i=>({...i})),subtotal:sub,frete,total:sub+frete};const historico=JSON.parse(localStorage.getItem('vogue_orders')||'[]');historico.push(pedido);localStorage.setItem('vogue_orders',JSON.stringify(historico));carrinho=[];atualizarUI();fecharCheckout();form.reset();alert(`Pedido ${pedido.numero} registrado com sucesso!\nTotal: ${moeda(pedido.total)}\nPagamento: ${dados.payment}\n\nConfirmação demonstrativa. Nenhum pagamento real foi realizado.`)}
function mostrarToast(msg){const el=document.getElementById('toast');el.textContent=msg;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2600)}
document.addEventListener('DOMContentLoaded',()=>{document.getElementById('searchInput').addEventListener('input',filtrarBusca);document.querySelectorAll('.cat-btn').forEach(b=>b.addEventListener('click',()=>filtrarCategoria(b.dataset.category)));document.getElementById('checkoutForm').addEventListener('submit',processarPagamento);document.getElementById('checkoutModal').addEventListener('click',e=>{if(e.target.id==='checkoutModal')fecharCheckout()});document.addEventListener('keydown',e=>{if(e.key==='Escape'){fecharCarrinho();fecharCheckout()}});atualizarUI();carregarProdutos()});
