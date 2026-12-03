/* ===== constants/cardapio.js ===== */
const WIKI_API = 'https://pt.wikipedia.org/w/api.php';
const MEAL_API = 'https://www.themealdb.com/api/json/v1/1';

export const COR = {
  fundo: '#0B100E',
  superficie: '#151C19',
  superficie2: '#1D2723',
  borda: '#2A3732',
  texto: '#F4F7F5',
  textoSuave: '#93A39B',
  primaria: '#FACC15', // amarelo Brasil
  primariaTexto: '#1A1500',
  secundaria: '#22C55E', // verde Brasil
  perigo: '#F87171',
};

export const CATEGORIAS = [
  { id: 'todos', nome: 'Todos', emoji: '✨' },
  { id: 'prato', nome: 'Pratos', emoji: '🍲' },
  { id: 'lanche', nome: 'Lanches', emoji: '🥟' },
  { id: 'sobremesa', nome: 'Sobremesas', emoji: '🍮' },
  { id: 'bebida', nome: 'Bebidas', emoji: '🍹' },
];

/* wiki = título do artigo na Wikipédia (de onde vem a foto)
   busca = termo de pesquisa usado se o título não tiver foto */
export const CARDAPIO = [
  // ---------- PRATOS ----------
  { nome: 'Feijoada', wiki: 'Feijoada', busca: 'feijoada', preco: 35, tipo: 'prato', emoji: '🍲', desc: 'Feijão preto com carnes, servido com arroz, couve e laranja.' },
  { nome: 'Moqueca', wiki: 'Moqueca', busca: 'moqueca', preco: 42, tipo: 'prato', emoji: '🐟', desc: 'Peixe cozido no leite de coco, dendê e pimentões.' },
  { nome: 'Churrasco', wiki: 'Churrasco', busca: 'churrasco brasileiro', preco: 55, tipo: 'prato', emoji: '🥩', desc: 'Cortes nobres assados na brasa com farofa e vinagrete.' },
  { nome: 'Baião de dois', wiki: 'Baião de dois', busca: 'baião de dois', preco: 32, tipo: 'prato', emoji: '🍚', desc: 'Arroz com feijão de corda, queijo coalho e carne seca.' },
  { nome: 'Feijão tropeiro', wiki: 'Feijão tropeiro', busca: 'feijão tropeiro', preco: 26, tipo: 'prato', emoji: '🫘', desc: 'Feijão com farinha, bacon, linguiça, ovos e couve.' },
  { nome: 'Bobó de camarão', wiki: 'Bobó de camarão', busca: 'bobó de camarão', preco: 45, tipo: 'prato', emoji: '🍤', desc: 'Creme de mandioca com camarões e leite de coco.' },
  { nome: 'Arroz carreteiro', wiki: 'Arroz de carreteiro', busca: 'arroz de carreteiro', preco: 30, tipo: 'prato', emoji: '🍲', desc: 'Clássico gaúcho de arroz com charque.' },
  { nome: 'Galinhada', wiki: 'Galinhada', busca: 'galinhada', preco: 28, tipo: 'prato', emoji: '🍗', desc: 'Arroz cozido com frango, açafrão e temperos.' },
  { nome: 'Vatapá', wiki: 'Vatapá', busca: 'vatapá', preco: 34, tipo: 'prato', emoji: '🥘', desc: 'Creme baiano de pão, camarão, amendoim e dendê.' },
  { nome: 'Escondidinho', wiki: 'Escondidinho', busca: 'escondidinho de carne seca', preco: 28, tipo: 'prato', emoji: '🥘', desc: 'Purê de mandioca gratinado com recheio de carne seca.' },
  { nome: 'Carne de sol', wiki: 'Carne de sol', busca: 'carne de sol', preco: 38, tipo: 'prato', emoji: '🥩', desc: 'Carne curada servida com macaxeira e manteiga de garrafa.' },
  { nome: 'Rabada', wiki: 'Rabada', busca: 'rabada', preco: 40, tipo: 'prato', emoji: '🍖', desc: 'Rabo de boi cozido lentamente com agrião e polenta.' },
  { nome: 'Virado à paulista', wiki: 'Virado à paulista', busca: 'virado à paulista', preco: 33, tipo: 'prato', emoji: '🍛', desc: 'Tutu de feijão, bisteca, couve, ovo e banana frita.' },
  { nome: 'Tutu de feijão', wiki: 'Tutu de feijão', busca: 'tutu de feijão', preco: 22, tipo: 'prato', emoji: '🫘', desc: 'Purê de feijão engrossado com farinha de mandioca.' },
  { nome: 'Cuscuz nordestino', wiki: 'Cuscuz', busca: 'cuscuz nordestino', preco: 15, tipo: 'prato', emoji: '🌽', desc: 'Flocos de milho cozidos no vapor, com manteiga e ovo.' },
  { nome: 'Farofa', wiki: 'Farofa', busca: 'farofa', preco: 12, tipo: 'prato', emoji: '🍛', desc: 'Farinha de mandioca torrada na manteiga com bacon.' },
  { nome: 'Strogonoff', wiki: 'Strogonoff', busca: 'strogonoff de frango', preco: 29, tipo: 'prato', emoji: '🍛', desc: 'Frango ao creme com champignon, arroz e batata palha.' },
  { nome: 'Acarajé', wiki: 'Acarajé', busca: 'acarajé', preco: 18, tipo: 'prato', emoji: '🫘', desc: 'Bolinho de feijão-fradinho frito no dendê, com vatapá.' },
  { nome: 'Tacacá', wiki: 'Tacacá', busca: 'tacacá', preco: 24, tipo: 'prato', emoji: '🍜', desc: 'Caldo amazônico de tucupi com jambu e camarão seco.' },
  { nome: 'Caruru', wiki: 'Caruru', busca: 'caruru', preco: 27, tipo: 'prato', emoji: '🥘', desc: 'Cozido de quiabo com camarão seco, castanha e dendê.' },

  // ---------- LANCHES ----------
  { nome: 'Coxinha', wiki: 'Coxinha', busca: 'coxinha', preco: 7, tipo: 'lanche', emoji: '🥟', desc: 'Massa crocante recheada com frango desfiado e catupiry.' },
  { nome: 'Pão de queijo', wiki: 'Pão de queijo', busca: 'pão de queijo', preco: 8, tipo: 'lanche', emoji: '🧀', desc: 'Quentinho, macio por dentro e crocante por fora.' },
  { nome: 'Pastel', wiki: 'Pastel', busca: 'pastel de feira', preco: 9, tipo: 'lanche', emoji: '🥟', desc: 'Massa fina e sequinha frita na hora com recheio a gosto.' },
  { nome: 'Empadão', wiki: 'Empadão', busca: 'empadão', preco: 16, tipo: 'lanche', emoji: '🥧', desc: 'Torta de massa amanteigada recheada com frango.' },
  { nome: 'Kibe', wiki: 'Kibe', busca: 'kibe', preco: 7, tipo: 'lanche', emoji: '🥙', desc: 'Trigo e carne moída, frito ou assado.' },
  { nome: 'Esfiha', wiki: 'Esfiha', busca: 'esfiha', preco: 6, tipo: 'lanche', emoji: '🥟', desc: 'Pãozinho aberto com carne temperada.' },
  { nome: 'Tapioca', wiki: 'Tapioca', busca: 'tapioca recheada', preco: 14, tipo: 'lanche', emoji: '🌮', desc: 'Goma de mandioca com queijo coalho e coco.' },
  { nome: 'Pamonha', wiki: 'Pamonha', busca: 'pamonha', preco: 10, tipo: 'lanche', emoji: '🌽', desc: 'Massa de milho verde cozida na palha.' },
  { nome: 'Cachorro-quente', wiki: 'Cachorro-quente', busca: 'cachorro-quente', preco: 12, tipo: 'lanche', emoji: '🌭', desc: 'Salsicha, purê, milho, ervilha e batata palha.' },
  { nome: 'Misto quente', wiki: 'Misto-quente', busca: 'misto quente', preco: 10, tipo: 'lanche', emoji: '🥪', desc: 'Pão de forma na chapa com presunto e queijo.' },
  { nome: 'Mandioca frita', wiki: 'Mandioca frita', busca: 'mandioca frita', preco: 18, tipo: 'lanche', emoji: '🍟', desc: 'Porção crocante, ótima com carne de sol.' },
  { nome: 'Pão na chapa', wiki: 'Pão francês', busca: 'pão francês', preco: 6, tipo: 'lanche', emoji: '🥖', desc: 'Pão francês na chapa com manteiga derretida.' },

  // ---------- SOBREMESAS ----------
  { nome: 'Brigadeiro', wiki: 'Brigadeiro', busca: 'brigadeiro', preco: 5, tipo: 'sobremesa', emoji: '🍫', desc: 'O doce de festa mais amado do Brasil.' },
  { nome: 'Beijinho', wiki: 'Beijinho', busca: 'beijinho doce', preco: 5, tipo: 'sobremesa', emoji: '🥥', desc: 'Leite condensado e coco ralado.' },
  { nome: 'Pudim', wiki: 'Pudim de leite', busca: 'pudim de leite condensado', preco: 10, tipo: 'sobremesa', emoji: '🍮', desc: 'Cremoso, com calda de caramelo.' },
  { nome: 'Quindim', wiki: 'Quindim', busca: 'quindim', preco: 8, tipo: 'sobremesa', emoji: '🟡', desc: 'Gemas, açúcar e coco: brilhante e irresistível.' },
  { nome: 'Açaí na tigela', wiki: 'Açaí', busca: 'açaí na tigela', preco: 20, tipo: 'sobremesa', emoji: '🫐', desc: 'Açaí gelado com banana, granola e mel.' },
  { nome: 'Bolo de cenoura', wiki: 'Bolo de cenoura', busca: 'bolo de cenoura', preco: 12, tipo: 'sobremesa', emoji: '🍰', desc: 'Fofinho, com cobertura de chocolate.' },
  { nome: 'Paçoca', wiki: 'Paçoca', busca: 'paçoca doce', preco: 4, tipo: 'sobremesa', emoji: '🥜', desc: 'Amendoim moído com açúcar. Doce de infância.' },
  { nome: 'Cocada', wiki: 'Cocada', busca: 'cocada', preco: 6, tipo: 'sobremesa', emoji: '🍬', desc: 'Coco e açúcar em ponto de corte.' },
  { nome: 'Bolinho de chuva', wiki: 'Bolinho de chuva', busca: 'bolinho de chuva', preco: 8, tipo: 'sobremesa', emoji: '🍩', desc: 'Frito, passado no açúcar e canela.' },
  { nome: 'Maria-mole', wiki: 'Maria-mole', busca: 'maria mole doce', preco: 5, tipo: 'sobremesa', emoji: '☁️', desc: 'Marshmallow brasileiro com coco ralado.' },
  { nome: 'Cajuzinho', wiki: 'Cajuzinho', busca: 'cajuzinho doce', preco: 5, tipo: 'sobremesa', emoji: '🥜', desc: 'Amendoim e chocolate em formato de caju.' },
  { nome: 'Rapadura', wiki: 'Rapadura', busca: 'rapadura', preco: 6, tipo: 'sobremesa', emoji: '🟫', desc: 'Doce de cana, tradição nordestina.' },
  { nome: 'Canjica', wiki: 'Canjica', busca: 'canjica doce', preco: 11, tipo: 'sobremesa', emoji: '🥣', desc: 'Milho branco com leite de coco e amendoim.' },
  { nome: 'Curau', wiki: 'Curau', busca: 'curau de milho', preco: 9, tipo: 'sobremesa', emoji: '🌽', desc: 'Creme de milho verde com canela.' },
  { nome: 'Mungunzá', wiki: 'Mungunzá', busca: 'mungunzá', preco: 10, tipo: 'sobremesa', emoji: '🥣', desc: 'Milho cozido no leite com coco e canela.' },

  // ---------- BEBIDAS ----------
  { nome: 'Caipirinha', wiki: 'Caipirinha', busca: 'caipirinha', preco: 18, tipo: 'bebida', emoji: '🍹', desc: 'Cachaça, limão, açúcar e gelo.' },
  { nome: 'Água de coco', wiki: 'Água de coco', busca: 'água de coco', preco: 8, tipo: 'bebida', emoji: '🥥', desc: 'Geladinha, direto do coco verde.' },
  { nome: 'Guaraná', wiki: 'Guaraná (fruto)', busca: 'guaraná', preco: 7, tipo: 'bebida', emoji: '🥤', desc: 'Refrigerante de guaraná gelado.' },
  { nome: 'Caldo de cana', wiki: 'Caldo de cana', busca: 'caldo de cana', preco: 9, tipo: 'bebida', emoji: '🧃', desc: 'Garapa fresquinha, com limão.' },
  { nome: 'Café brasileiro', wiki: 'Café', busca: 'café coado', preco: 5, tipo: 'bebida', emoji: '☕', desc: 'Coado na hora, forte e aromático.' },
  { nome: 'Suco de maracujá', wiki: 'Maracujá', busca: 'suco de maracujá', preco: 10, tipo: 'bebida', emoji: '🥭', desc: 'Azedinho e refrescante.' },
  { nome: 'Vitamina de banana', wiki: 'Banana', busca: 'vitamina de banana', preco: 10, tipo: 'bebida', emoji: '🍌', desc: 'Banana, leite e aveia batidos.' },
  { nome: 'Limonada', wiki: 'Limonada', busca: 'limonada suíça', preco: 8, tipo: 'bebida', emoji: '🍋', desc: 'Limão batido com leite condensado.' },
  { nome: 'Chimarrão', wiki: 'Chimarrão', busca: 'chimarrão', preco: 12, tipo: 'bebida', emoji: '🧉', desc: 'Erva-mate tradicional do Sul.' },
  { nome: 'Batida de coco', wiki: 'Batida (bebida)', busca: 'batida de coco', preco: 20, tipo: 'bebida', emoji: '🥛', desc: 'Cachaça, leite de coco e leite condensado.' },
  { nome: 'Cachaça artesanal', wiki: 'Cachaça', busca: 'cachaça', preco: 15, tipo: 'bebida', emoji: '🥃', desc: 'Dose de cachaça envelhecida.' },
  { nome: 'Suco de caju', wiki: 'Caju', busca: 'suco de caju', preco: 9, tipo: 'bebida', emoji: '🧃', desc: 'Suco natural do fruto do cajueiro.' },
].map((item, i) => ({ ...item, id: String(i) }));

export const semAcento = (s) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

const fatiar = (arr, n) => {
  const out = [];
  for (let i = 0; i < arr.length; i += n) out.push(arr.slice(i, i + n));
  return out;
};

// 1) Foto pelo título exato do artigo (em lotes)
async function fotosPorTitulo(itens) {
  const mapa = {};
  await Promise.all(
    fatiar(itens, 25).map(async (lote) => {
      try {
        const titulos = lote.map((i) => i.wiki);
        const url =
          `${WIKI_API}?action=query&format=json&prop=pageimages&pithumbsize=500&redirects=1&origin=*&titles=` +
          encodeURIComponent(titulos.join('|'));
        const json = await (await fetch(url)).json();
        const q = json.query || {};

        const normalizado = {};
        (q.normalized || []).forEach((n) => (normalizado[n.from] = n.to));
        const redirecionado = {};
        (q.redirects || []).forEach((r) => (redirecionado[r.from] = r.to));

        const porTitulo = {};
        Object.values(q.pages || {}).forEach((p) => {
          if (p.thumbnail?.source) porTitulo[p.title] = p.thumbnail.source;
        });

        lote.forEach((item) => {
          let t = normalizado[item.wiki] || item.wiki;
          t = redirecionado[t] || t;
          if (porTitulo[t]) mapa[item.id] = porTitulo[t];
        });
      } catch (e) {}
    })
  );
  return mapa;
}

// 2) Se não achou: pesquisa na Wikipédia e pega o primeiro resultado com foto
async function fotoPorPesquisa(item) {
  try {
    const url =
      `${WIKI_API}?action=query&format=json&generator=search&gsrlimit=5&prop=pageimages&pithumbsize=500&origin=*&gsrsearch=` +
      encodeURIComponent(item.busca);
    const json = await (await fetch(url)).json();
    const paginas = Object.values(json.query?.pages || {})
      .filter((p) => p.thumbnail?.source)
      .sort((a, b) => a.index - b.index);
    return paginas[0]?.thumbnail.source || null;
  } catch (e) {
    return null;
  }
}

// 3) Último recurso: TheMealDB
async function fotoMealDB(item) {
  try {
    const r = await fetch(`${MEAL_API}/search.php?s=${encodeURIComponent(item.busca)}`);
    const j = await r.json();
    return j.meals?.[0]?.strMealThumb || null;
  } catch (e) {
    return null;
  }
}

async function _carregarFotos() {
  const mapa = await fotosPorTitulo(CARDAPIO);
  const faltando = CARDAPIO.filter((i) => !mapa[i.id]);

  await Promise.all(
    faltando.map(async (item) => {
      const url = (await fotoPorPesquisa(item)) || (await fotoMealDB(item));
      if (url) mapa[item.id] = url;
    })
  );
  return mapa;
}

// Carrega uma única vez e reaproveita em todas as telas
let _cache = null;
export function carregarFotos() {
  if (!_cache) _cache = _carregarFotos();
  return _cache;
}

export const brl = (v) => `R$ ${v.toFixed(2).replace('.', ',')}`;

// Lista de endereços de imagem para tentar, em ordem
export function candidatasDeFoto(item, urlWiki) {
  const slug = semAcento(item.nome).replace(/[^a-z0-9]+/g, ',').replace(/^,|,$/g, '');
  const lista = [];
  if (urlWiki) lista.push(urlWiki);
  lista.push(`https://loremflickr.com/500/400/${slug},food/all?lock=${item.id}`);
  return lista;
}