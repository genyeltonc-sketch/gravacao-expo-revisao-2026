/* ===== app/Pagina1.js  —  Cardápio (menu principal) ===== */
import {
  Alert,
  StyleSheet,
  Text,
  View,
  ScrollView,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
} from 'react-native';

import { GluestackUIProvider } from '@/components/ui/gluestack-ui-provider';
import '@/global.css';
import { useEffect, useMemo, useState } from 'react';

import Foto from '@/components/Foto';
import { COR, CATEGORIAS, CARDAPIO, semAcento, carregarFotos, brl } from '@/constants/cardapio';

function CardPrato({ item, imagem, esperando, onPress }) {
  return (
    <TouchableOpacity activeOpacity={0.85} style={styles.card} onPress={() => onPress(item)}>
      <View>
        <Foto item={item} url={imagem} esperando={esperando} style={styles.cardFoto} />
        <View style={styles.cardTag}>
          <Text style={styles.cardTagTexto}>{item.tipo}</Text>
        </View>
      </View>

      <View style={styles.cardCorpo}>
        <Text style={styles.cardNome} numberOfLines={1}>{item.nome}</Text>
        <Text style={styles.cardDesc} numberOfLines={2}>{item.desc}</Text>

        <View style={styles.cardRodape}>
          <Text style={styles.cardPreco}>{brl(item.preco)}</Text>
          <View style={styles.cardMais}>
            <Text style={styles.cardMaisTexto}>+</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

export default function Pagina1() {
  const [imagens, setImagens] = useState({});
  const [carregandoFotos, setCarregandoFotos] = useState(true);

  const [termoPesquisa, setTermoPesquisa] = useState('');
  const [categoria, setCategoria] = useState('todos');
  const [produtoSelecionado, setProdutoSelecionado] = useState(null);

  const [nome, setNome] = useState('');
  const [endereco, setEndereco] = useState('');
  const [telefone, setTelefone] = useState('');
  const [quantidade, setQuantidade] = useState(1);

  useEffect(() => {
    let ativo = true;
    carregarFotos()
      .then((m) => ativo && setImagens(m))
      .finally(() => ativo && setCarregandoFotos(false));
    return () => {
      ativo = false;
    };
  }, []);

  const itensFiltrados = useMemo(() => {
    const q = semAcento(termoPesquisa.trim());
    return CARDAPIO.filter((item) => {
      const okCategoria = categoria === 'todos' || item.tipo === categoria;
      const okBusca =
        !q ||
        semAcento(item.nome).includes(q) ||
        semAcento(item.desc).includes(q) ||
        semAcento(item.tipo).includes(q);
      return okCategoria && okBusca;
    });
  }, [termoPesquisa, categoria]);

  const abrirPedido = (produto) => {
    setProdutoSelecionado(produto);
    setQuantidade(1);
  };

  const mudarQuantidade = (delta) =>
    setQuantidade((q) => Math.min(99, Math.max(1, q + delta)));

  const confirmarPedido = () => {
    if (!nome.trim() || !endereco.trim() || !telefone.trim()) {
      Alert.alert('Atenção', 'Preencha nome, endereço e telefone.');
      return;
    }

    const total = produtoSelecionado.preco * quantidade;

    Alert.alert(
      'Pedido confirmado! 🎉',
      `Nome: ${nome}\nProduto: ${produtoSelecionado.nome}\nQuantidade: ${quantidade}\nTotal: ${brl(total)}\nEndereço: ${endereco}\nTelefone: ${telefone}`,
      [
        {
          text: 'OK',
          onPress: () => {
            setProdutoSelecionado(null);
            setNome('');
            setEndereco('');
            setTelefone('');
            setQuantidade(1);
          },
        },
      ]
    );
  };

  /* ------------------------- TELA DE PEDIDO ------------------------- */
  const telaPedido = produtoSelecionado && (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.paginaPedido} keyboardShouldPersistTaps="handled">
        <TouchableOpacity style={styles.voltar} onPress={() => setProdutoSelecionado(null)}>
          <Text style={styles.textoVoltar}>← Voltar ao cardápio</Text>
        </TouchableOpacity>

        <View style={styles.heroPedido}>
          <Foto
            item={produtoSelecionado}
            url={imagens[produtoSelecionado.id]}
            esperando={carregandoFotos}
            style={styles.heroFoto}
            emojiSize={80}
          />
          <View style={styles.heroInfo}>
            <Text style={styles.cardTagTextoInline}>{produtoSelecionado.tipo}</Text>
            <Text style={styles.nomePedido}>{produtoSelecionado.nome}</Text>
            <Text style={styles.descPedido}>{produtoSelecionado.desc}</Text>
            <Text style={styles.precoPedido}>{brl(produtoSelecionado.preco)}</Text>
          </View>
        </View>

        <View style={styles.formulario}>
          <Text style={styles.tituloFormulario}>Informações de entrega</Text>

          <Text style={styles.label}>Nome completo</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite seu nome"
            placeholderTextColor={COR.textoSuave}
            value={nome}
            onChangeText={setNome}
          />

          <Text style={styles.label}>Endereço</Text>
          <TextInput
            style={styles.input}
            placeholder="Rua, número e bairro"
            placeholderTextColor={COR.textoSuave}
            value={endereco}
            onChangeText={setEndereco}
          />

          <Text style={styles.label}>Telefone</Text>
          <TextInput
            style={styles.input}
            placeholder="(00) 00000-0000"
            placeholderTextColor={COR.textoSuave}
            keyboardType="phone-pad"
            value={telefone}
            onChangeText={setTelefone}
          />

          <Text style={styles.label}>Quantidade</Text>
          <View style={styles.stepper}>
            <TouchableOpacity style={styles.stepperBotao} onPress={() => mudarQuantidade(-1)}>
              <Text style={styles.stepperSimbolo}>−</Text>
            </TouchableOpacity>
            <Text style={styles.stepperValor}>{quantidade}</Text>
            <TouchableOpacity style={styles.stepperBotao} onPress={() => mudarQuantidade(1)}>
              <Text style={styles.stepperSimbolo}>+</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.totalBox}>
            <Text style={styles.textoTotal}>Total a pagar</Text>
            <Text style={styles.valorTotal}>{brl(produtoSelecionado.preco * quantidade)}</Text>
          </View>

          <TouchableOpacity style={styles.botaoConfirmar} onPress={confirmarPedido} activeOpacity={0.85}>
            <Text style={styles.textoConfirmar}>Confirmar pedido 🚀</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );

  /* ------------------------- TELA PRINCIPAL ------------------------- */
  const cabecalho = (
    <View>
      <View style={styles.header}>
        <View style={styles.badgeTopo}>
          <View style={styles.badgePonto} />
          <Text style={styles.textoBadgeTopo}>Sabor autêntico</Text>
        </View>
        <Text style={styles.titulo}>
          Sabores do <Text style={{ color: COR.primaria }}>Brasil</Text> 🇧🇷
        </Text>
        <Text style={styles.subtitulo}>
          {CARDAPIO.length} receitas da culinária brasileira, do Oiapoque ao Chuí
        </Text>
      </View>

      <View style={styles.buscaBox}>
        <Text style={styles.buscaIcone}>🔍</Text>
        <TextInput
          style={styles.inputPesquisa}
          placeholder="O que você quer comer hoje?"
          placeholderTextColor={COR.textoSuave}
          value={termoPesquisa}
          onChangeText={setTermoPesquisa}
          returnKeyType="search"
        />
        {termoPesquisa.length > 0 && (
          <TouchableOpacity onPress={() => setTermoPesquisa('')} hitSlop={10}>
            <Text style={styles.buscaLimpar}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chips}
      >
        {CATEGORIAS.map((c) => {
          const ativo = categoria === c.id;
          return (
            <TouchableOpacity
              key={c.id}
              onPress={() => setCategoria(c.id)}
              style={[styles.chip, ativo && styles.chipAtivo]}
              activeOpacity={0.8}
            >
              <Text style={styles.chipEmoji}>{c.emoji}</Text>
              <Text style={[styles.chipTexto, ativo && styles.chipTextoAtivo]}>{c.nome}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <View style={styles.linhaResultado}>
        <Text style={styles.textoResultado}>
          {itensFiltrados.length} {itensFiltrados.length === 1 ? 'item' : 'itens'}
        </Text>
        {carregandoFotos && (
          <View style={styles.carregandoFotos}>
            <ActivityIndicator size="small" color={COR.primaria} />
            <Text style={styles.textoCarregando}>carregando fotos…</Text>
          </View>
        )}
      </View>
    </View>
  );

  const telaCardapio = (
    <FlatList
      data={itensFiltrados}
      keyExtractor={(item) => item.id}
      numColumns={2}
      columnWrapperStyle={styles.colunas}
      contentContainerStyle={styles.lista}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      ListHeaderComponent={cabecalho}
      renderItem={({ item }) => (
        <CardPrato item={item} imagem={imagens[item.id]} esperando={carregandoFotos} onPress={abrirPedido} />
      )}
      ListEmptyComponent={
        <View style={styles.vazio}>
          <Text style={styles.emojiGrande}>🔍</Text>
          <Text style={styles.textoMensagem}>Nenhum item encontrado</Text>
          <Text style={styles.textoMenor}>Tente outro nome ou escolha outra categoria.</Text>
          <TouchableOpacity
            style={styles.botaoLimparFiltro}
            onPress={() => {
              setTermoPesquisa('');
              setCategoria('todos');
            }}
          >
            <Text style={styles.textoBotaoLimpar}>Ver tudo</Text>
          </TouchableOpacity>
        </View>
      }
    />
  );

  return (
    <GluestackUIProvider mode="dark">
      <StatusBar barStyle="light-content" />
      <View style={styles.container}>{produtoSelecionado ? telaPedido : telaCardapio}</View>
    </GluestackUIProvider>
  );
}

/* ------------------------------------------------------------------ */
/*  ESTILOS                                                            */
/* ------------------------------------------------------------------ */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COR.fundo,
    paddingTop: 48,
  },

  /* header */
  header: { paddingHorizontal: 20, marginBottom: 18 },
  badgeTopo: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: COR.superficie,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: COR.borda,
  },
  badgePonto: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: COR.secundaria,
    marginRight: 7,
  },
  textoBadgeTopo: { color: COR.secundaria, fontSize: 12, fontWeight: '700', letterSpacing: 0.3 },
  titulo: { fontSize: 32, fontWeight: '800', color: COR.texto, letterSpacing: -0.5 },
  subtitulo: { fontSize: 14, color: COR.textoSuave, marginTop: 6, lineHeight: 20 },

  /* busca */
  buscaBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COR.superficie,
    marginHorizontal: 20,
    borderRadius: 18,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: COR.borda,
  },
  buscaIcone: { fontSize: 16, marginRight: 10 },
  inputPesquisa: { flex: 1, paddingVertical: 14, fontSize: 15, color: COR.texto },
  buscaLimpar: { color: COR.textoSuave, fontSize: 16, paddingLeft: 8 },

  /* chips */
  chips: { paddingHorizontal: 20, paddingVertical: 16, gap: 10 },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COR.superficie,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COR.borda,
  },
  chipAtivo: { backgroundColor: COR.primaria, borderColor: COR.primaria },
  chipEmoji: { fontSize: 14, marginRight: 6 },
  chipTexto: { color: COR.textoSuave, fontWeight: '700', fontSize: 13 },
  chipTextoAtivo: { color: COR.primariaTexto },

  linhaResultado: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  textoResultado: { color: COR.textoSuave, fontSize: 13, fontWeight: '600' },
  carregandoFotos: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  textoCarregando: { color: COR.textoSuave, fontSize: 12 },

  /* lista / cards */
  lista: { paddingBottom: 40 },
  colunas: { paddingHorizontal: 20, justifyContent: 'space-between' },
  card: {
    backgroundColor: COR.superficie,
    width: '48%',
    marginBottom: 16,
    borderRadius: 22,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COR.borda,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
  },
  cardFoto: { width: '100%', height: 130 },
  fotoVazia: {
    backgroundColor: COR.superficie2,
    alignItems: 'center',
    justifyContent: 'center',
    height: 130,
    width: '100%',
  },
  cardTag: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: 'rgba(11,16,14,0.78)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  cardTagTexto: {
    color: COR.texto,
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'capitalize',
  },
  cardTagTextoInline: {
    color: COR.secundaria,
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  cardCorpo: { padding: 12 },
  cardNome: { fontSize: 15, fontWeight: '800', color: COR.texto },
  cardDesc: { fontSize: 11.5, color: COR.textoSuave, marginTop: 4, lineHeight: 16, minHeight: 32 },
  cardRodape: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  cardPreco: { fontSize: 16, fontWeight: '800', color: COR.primaria },
  cardMais: {
    width: 32,
    height: 32,
    borderRadius: 11,
    backgroundColor: COR.primaria,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardMaisTexto: { color: COR.primariaTexto, fontSize: 20, fontWeight: '800', marginTop: -2 },

  /* vazio */
  vazio: { alignItems: 'center', marginTop: 40, paddingHorizontal: 30 },
  emojiGrande: { fontSize: 56, textAlign: 'center', marginBottom: 10 },
  textoMensagem: { fontSize: 18, fontWeight: '800', color: COR.texto, textAlign: 'center' },
  textoMenor: { color: COR.textoSuave, fontSize: 13, marginTop: 6, textAlign: 'center' },
  botaoLimparFiltro: {
    marginTop: 18,
    backgroundColor: COR.superficie2,
    paddingHorizontal: 20,
    paddingVertical: 11,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COR.borda,
  },
  textoBotaoLimpar: { color: COR.texto, fontWeight: '700', fontSize: 13 },

  /* pedido */
  paginaPedido: { padding: 20, paddingBottom: 50 },
  voltar: {
    backgroundColor: COR.superficie,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 12,
    alignSelf: 'flex-start',
    marginBottom: 18,
    borderWidth: 1,
    borderColor: COR.borda,
  },
  textoVoltar: { color: COR.texto, fontWeight: '700', fontSize: 13 },
  heroPedido: {
    backgroundColor: COR.superficie,
    borderRadius: 26,
    overflow: 'hidden',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: COR.borda,
  },
  heroFoto: { width: '100%', height: 210 },
  heroInfo: { padding: 18 },
  nomePedido: { color: COR.texto, fontWeight: '800', fontSize: 24, marginTop: 4 },
  descPedido: { color: COR.textoSuave, fontSize: 14, marginTop: 6, lineHeight: 20 },
  precoPedido: { color: COR.primaria, fontWeight: '800', fontSize: 22, marginTop: 12 },

  formulario: {
    backgroundColor: COR.superficie,
    padding: 20,
    borderRadius: 26,
    borderWidth: 1,
    borderColor: COR.borda,
  },
  tituloFormulario: { fontSize: 18, color: COR.texto, fontWeight: '800', marginBottom: 6 },
  label: { color: COR.textoSuave, fontWeight: '700', fontSize: 12, marginTop: 14, marginBottom: 6 },
  input: {
    backgroundColor: COR.fundo,
    borderWidth: 1,
    borderColor: COR.borda,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 13,
    color: COR.texto,
    fontSize: 15,
  },

  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: COR.fundo,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COR.borda,
  },
  stepperBotao: { width: 46, height: 46, alignItems: 'center', justifyContent: 'center' },
  stepperSimbolo: { color: COR.primaria, fontSize: 24, fontWeight: '700' },
  stepperValor: {
    color: COR.texto,
    fontSize: 17,
    fontWeight: '800',
    minWidth: 44,
    textAlign: 'center',
  },

  totalBox: {
    backgroundColor: 'rgba(34,197,94,0.12)',
    borderRadius: 16,
    padding: 16,
    marginVertical: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(34,197,94,0.4)',
  },
  textoTotal: { color: COR.secundaria, fontWeight: '700', fontSize: 14 },
  valorTotal: { color: COR.texto, fontSize: 22, fontWeight: '800' },
  botaoConfirmar: {
    backgroundColor: COR.primaria,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: COR.primaria,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 6,
  },
  textoConfirmar: { color: COR.primariaTexto, fontSize: 16, fontWeight: '800' },
});