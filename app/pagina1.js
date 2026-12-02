import {
  Alert,
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  TextInput,
  TouchableOpacity,
  ActivityIndicator
} from 'react-native';

import { GluestackUIProvider } from '@/components/ui/gluestack-ui-provider';
import '@/global.css';
import { Button, ButtonText } from '../components/ui/button';
import { useState } from 'react';

export default function Pagina1() {
  const URL_BASE = 'https://www.themealdb.com/api/json/v1/1';

  const [data, setData] = useState([]);
  const [carregando, setCarregando] = useState(false);
  const [produtoSelecionado, setProdutoSelecionado] = useState(null);

  // Estados da barra de pesquisa e da página de opções
  const [termoPesquisa, setTermoPesquisa] = useState('');
  const [telaPesquisaAberta, setTelaPesquisaAberta] = useState(false);
  const [opcoesPesquisa, setOpcoesPesquisa] = useState([]);

  const [nome, setNome] = useState('');
  const [endereco, setEndereco] = useState('');
  const [telefone, setTelefone] = useState('');
  const [quantidade, setQuantidade] = useState('1');

  const comidasBrasileiras = [
    { nome: 'Feijoada', busca: 'Feijoada', preco: 35, tipo: 'comida', emoji: '🍲' },
    { nome: 'Brigadeiro', busca: 'Brigadeiro', preco: 5, tipo: 'comida', emoji: '🍫' },
    { nome: 'Moqueca', busca: 'Moqueca', preco: 42, tipo: 'comida', emoji: '🐟' },
    { nome: 'Pão de queijo', busca: 'Pao de queijo', preco: 8, tipo: 'comida', emoji: '🧀' },
    { nome: 'Coxinha', busca: 'Coxinha', preco: 7, tipo: 'comida', emoji: '🥟' },
    { nome: 'Pudim', busca: 'Pudim', preco: 10, tipo: 'comida', emoji: '🍮' },
    { nome: 'Farofa', busca: 'Farofa', preco: 12, tipo: 'comida', emoji: '🍛' },
    { nome: 'Escondidinho', busca: 'Escondidinho', preco: 28, tipo: 'comida', emoji: '🥘' },
    { nome: 'Acarajé', busca: 'Acaraje', preco: 18, tipo: 'comida', emoji: '🫘' },
    { nome: 'Pastel', busca: 'Pastel', preco: 9, tipo: 'comida', emoji: '🥟' },
    { nome: 'Caipirinha', busca: 'Caipirinha', preco: 18, tipo: 'bebida', emoji: '🍹' },
    { nome: 'Água de coco', busca: 'Coconut water', preco: 8, tipo: 'bebida', emoji: '🥥' },
    { nome: 'Guaraná', busca: 'Guarana', preco: 7, tipo: 'bebida', emoji: '🥤' },
    { nome: 'Caldo de cana', busca: 'Sugarcane juice', preco: 9, tipo: 'bebida', emoji: '🧃' },
    { nome: 'Café brasileiro', busca: 'Brazilian coffee', preco: 5, tipo: 'bebida', emoji: '☕' },
    { nome: 'Suco de maracujá', busca: 'Passion fruit juice', preco: 10, tipo: 'bebida', emoji: '🥭' },
    { nome: 'Vitamina de banana', busca: 'Banana smoothie', preco: 10, tipo: 'bebida', emoji: '🍌' },
    { nome: 'Limonada', busca: 'Lemonade', preco: 8, tipo: 'bebida', emoji: '🍋' },
  ];

  const buscarItensComImagens = async () => {
    const resultados = await Promise.all(
      comidasBrasileiras.map(async (comida) => {
        try {
          const response = await fetch(
            URL_BASE + '/search.php?s=' + encodeURIComponent(comida.busca)
          );
          const result = await response.json();

          if (result.meals && result.meals.length > 0) {
            return {
              ...comida,
              imagem: result.meals[0].strMealThumb
            };
          }

          return {
            ...comida,
            imagem: null
          };
        } catch (error) {
          return {
            ...comida,
            imagem: null
          };
        }
      })
    );
    return resultados;
  };

  const getData = async () => {
    try {
      setCarregando(true);
      const resultados = await buscarItensComImagens();
      setData(resultados);
    } catch (error) {
      Alert.alert('Cardápio', 'Erro ao carregar os produtos.');
    } finally {
      setCarregando(false);
    }
  };

  // Abre a página de opções filtradas pela barra de pesquisa
  const irParaOpcoesPesquisa = async (textoBusca = termoPesquisa) => {
    const consulta = textoBusca.trim().toLowerCase();
    let baseLista = data;

    if (baseLista.length === 0) {
      setCarregando(true);
      try {
        baseLista = await buscarItensComImagens();
        setData(baseLista);
      } catch (error) {
        baseLista = comidasBrasileiras.map((item) => ({ ...item, imagem: null }));
      } finally {
        setCarregando(false);
      }
    }

    const filtrados = consulta
      ? baseLista.filter(
          (item) =>
            item.nome.toLowerCase().includes(consulta) ||
            item.tipo.toLowerCase().includes(consulta)
        )
      : baseLista;

    setOpcoesPesquisa(filtrados);
    setProdutoSelecionado(null);
    setTelaPesquisaAberta(true);
  };

  const voltarDaPesquisa = () => {
    setTelaPesquisaAberta(false);
  };

  const limpar = () => {
    setData([]);
    setProdutoSelecionado(null);
    setTermoPesquisa('');
    setOpcoesPesquisa([]);
    setTelaPesquisaAberta(false);
  };

  const abrirPedido = (produto) => {
    setTelaPesquisaAberta(false);
    setProdutoSelecionado(produto);
    setQuantidade('1');
  };

  const voltar = () => {
    setProdutoSelecionado(null);
  };

  const confirmarPedido = () => {
    if (!nome.trim() || !endereco.trim() || !telefone.trim()) {
      Alert.alert('Atenção', 'Preencha nome, endereço e telefone.');
      return;
    }

    const qtd = Number(quantidade);

    if (!Number.isInteger(qtd) || qtd < 1 || qtd > 99) {
      Alert.alert('Atenção', 'Digite uma quantidade entre 1 e 99.');
      return;
    }

    const total = produtoSelecionado.preco * qtd;

    Alert.alert(
      'Pedido confirmado!',
      'Nome: ' + nome +
      '\nProduto: ' + produtoSelecionado.nome +
      '\nQuantidade: ' + qtd +
      '\nTotal: R$ ' + total.toFixed(2) +
      '\nEndereço: ' + endereco +
      '\nTelefone: ' + telefone,
      [
        {
          text: 'OK',
          onPress: () => {
            setProdutoSelecionado(null);
            setTelaPesquisaAberta(false);
            setTermoPesquisa('');
            setNome('');
            setEndereco('');
            setTelefone('');
            setQuantidade('1');
          }
        }
      ]
    );
  };

  return (
    <GluestackUIProvider mode="light">
      <View style={styles.container}>
        {produtoSelecionado ? (
          <ScrollView contentContainerStyle={styles.paginaPedido}>
            <TouchableOpacity style={styles.voltar} onPress={voltar}>
              <Text style={styles.textoVoltar}>← Voltar ao cardápio</Text>
            </TouchableOpacity>

            <Text style={styles.tituloPedido}>Fazer pedido</Text>

            <View style={styles.cardPedido}>
              {produtoSelecionado.imagem ? (
                <Image
                  source={{ uri: produtoSelecionado.imagem }}
                  style={styles.imagemPedido}
                />
              ) : (
                <Text style={styles.emojiGrande}>
                  {produtoSelecionado.emoji}
                </Text>
              )}

              <Text style={styles.nomePedido}>{produtoSelecionado.nome}</Text>

              <Text style={styles.precoPedido}>
                R$ {produtoSelecionado.preco.toFixed(2)}
              </Text>
            </View>

            <View style={styles.formulario}>
              <Text style={styles.tituloFormulario}>Dados para entrega</Text>

              <Text style={styles.label}>Nome completo</Text>
              <TextInput
                style={styles.input}
                placeholder="Digite seu nome"
                placeholderTextColor="#888"
                value={nome}
                onChangeText={setNome}
              />

              <Text style={styles.label}>Endereço</Text>
              <TextInput
                style={styles.input}
                placeholder="Rua, número e bairro"
                placeholderTextColor="#888"
                value={endereco}
                onChangeText={setEndereco}
              />

              <Text style={styles.label}>Telefone</Text>
              <TextInput
                style={styles.input}
                placeholder="(00) 00000-0000"
                placeholderTextColor="#888"
                keyboardType="phone-pad"
                value={telefone}
                onChangeText={setTelefone}
              />

              <Text style={styles.label}>Quantidade</Text>
              <TextInput
                style={styles.input}
                placeholder="Digite a quantidade"
                placeholderTextColor="#888"
                keyboardType="number-pad"
                value={quantidade}
                onChangeText={setQuantidade}
              />

              <View style={styles.totalBox}>
                <Text style={styles.textoTotal}>Total:</Text>
                <Text style={styles.valorTotal}>
                  R$ {(produtoSelecionado.preco * (Number(quantidade) || 0)).toFixed(2)}
                </Text>
              </View>

              <TouchableOpacity
                style={styles.botaoConfirmar}
                onPress={confirmarPedido}
              >
                <Text style={styles.textoConfirmar}>Confirmar pedido</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        ) : telaPesquisaAberta ? (
          /* PÁGINA DE OPÇÕES DA PESQUISA */
          <ScrollView contentContainerStyle={styles.paginaOpcoes}>
            <TouchableOpacity style={styles.voltar} onPress={voltarDaPesquisa}>
              <Text style={styles.textoVoltar}>← Voltar ao cardápio principal</Text>
            </TouchableOpacity>

            <Text style={styles.tituloOpcoes}>Opções encontradas</Text>

            <Text style={styles.subtituloOpcoes}>
              {termoPesquisa.trim()
                ? `Filtro: "${termoPesquisa.trim()}" (${opcoesPesquisa.length} ${
                    opcoesPesquisa.length === 1 ? 'opção' : 'opções'
                  })`
                : `Todas as opções (${opcoesPesquisa.length})`}
            </Text>

            <View style={styles.barraPesquisaBox}>
              <TextInput
                style={styles.inputPesquisa}
                placeholder="Refinar busca (ex: bebida, café, pastel)..."
                placeholderTextColor="#777"
                value={termoPesquisa}
                onChangeText={setTermoPesquisa}
                returnKeyType="search"
                onSubmitEditing={() => irParaOpcoesPesquisa(termoPesquisa)}
              />
              <TouchableOpacity
                style={styles.botaoPesquisar}
                onPress={() => irParaOpcoesPesquisa(termoPesquisa)}
              >
                <Text style={styles.textoBotaoPesquisar}>Buscar</Text>
              </TouchableOpacity>
            </View>

            {carregando ? (
              <View style={styles.mensagem}>
                <ActivityIndicator size="large" color="#FFFFFF" />
                <Text style={styles.textoMensagem}>Buscando opções...</Text>
              </View>
            ) : opcoesPesquisa.length > 0 ? (
              <View style={styles.grade}>
                {opcoesPesquisa.map((element, index) => (
                  <TouchableOpacity
                    key={element.nome + index}
                    style={styles.card}
                    onPress={() => abrirPedido(element)}
                  >
                    {element.imagem ? (
                      <Image
                        source={{ uri: element.imagem }}
                        style={styles.imagem}
                      />
                    ) : (
                      <View style={styles.imagemAlternativa}>
                        <Text style={styles.emoji}>{element.emoji}</Text>
                      </View>
                    )}

                    <Text style={styles.nome}>{element.nome}</Text>

                    <Text style={styles.tipoBadge}>
                      {element.tipo === 'bebida' ? '🥤 Bebida' : '🍽️ Comida'}
                    </Text>

                    <Text style={styles.preco}>
                      R$ {element.preco.toFixed(2)}
                    </Text>

                    <Text style={styles.clicar}>Toque para pedir</Text>
                  </TouchableOpacity>
                ))}
              </View>
            ) : (
              <View style={styles.mensagem}>
                <Text style={styles.emojiGrande}>🔍</Text>
                <Text style={styles.textoMensagem}>Nenhuma opção encontrada</Text>
                <Text style={styles.textoMenor}>
                  Tente buscar por outro nome ou categoria (comida ou bebida).
                </Text>
                <TouchableOpacity
                  style={styles.botaoLimparFiltro}
                  onPress={() => {
                    setTermoPesquisa('');
                    irParaOpcoesPesquisa('');
                  }}
                >
                  <Text style={styles.textoVoltar}>Ver todas as opções</Text>
                </TouchableOpacity>
              </View>
            )}
          </ScrollView>
        ) : (
          /* TELA PRINCIPAL DO CARDÁPIO */
          <>
            <View style={styles.header}>
              <Text style={styles.titulo}>🇧🇷 Sabores do Brasil</Text>
              <Text style={styles.subtitulo}>Comidas e bebidas brasileiras</Text>
              <Text style={styles.disciplina}>DDM I - 2026</Text>
            </View>

            <View style={styles.barraPesquisaContainer}>
              <View style={styles.barraPesquisaBox}>
                <TextInput
                  style={styles.inputPesquisa}
                  placeholder="Pesquisar comida ou bebida..."
                  placeholderTextColor="#777"
                  value={termoPesquisa}
                  onChangeText={setTermoPesquisa}
                  returnKeyType="search"
                  onSubmitEditing={() => irParaOpcoesPesquisa(termoPesquisa)}
                />
                <TouchableOpacity
                  style={styles.botaoPesquisar}
                  onPress={() => irParaOpcoesPesquisa(termoPesquisa)}
                >
                  <Text style={styles.textoBotaoPesquisar}>Opções</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.botoes}>
              <Button
                variant="solid"
                size="lg"
                onPress={getData}
                className="bg-blue-600 rounded-xl"
              >
                <ButtonText className="text-white font-bold">
                  {carregando ? 'Carregando...' : 'Buscar cardápio'}
                </ButtonText>
              </Button>

              <Button
                variant="outline"
                size="lg"
                onPress={limpar}
                className="rounded-xl border-gray-400"
              >
                <ButtonText className="text-white font-bold">Limpar</ButtonText>
              </Button>
            </View>

            <ScrollView style={styles.scroll}>
              <View style={styles.grade}>
                {data.map((element, index) => (
                  <TouchableOpacity
                    key={element.nome + index}
                    style={styles.card}
                    onPress={() => abrirPedido(element)}
                  >
                    {element.imagem ? (
                      <Image
                        source={{ uri: element.imagem }}
                        style={styles.imagem}
                      />
                    ) : (
                      <View style={styles.imagemAlternativa}>
                        <Text style={styles.emoji}>{element.emoji}</Text>
                      </View>
                    )}

                    <Text style={styles.nome}>{element.nome}</Text>

                    <Text style={styles.preco}>
                      R$ {element.preco.toFixed(2)}
                    </Text>

                    <Text style={styles.clicar}>Toque para pedir</Text>
                  </TouchableOpacity>
                ))}
              </View>

              {data.length === 0 && (
                <View style={styles.mensagem}>
                  <Text style={styles.emojiGrande}>🍛</Text>
                  <Text style={styles.textoMensagem}>
                    Bem-vindo ao nosso cardápio!
                  </Text>
                  <Text style={styles.textoMenor}>
                    Clique em Buscar cardápio ou pesquise uma opção.
                  </Text>
                </View>
              )}
            </ScrollView>
          </>
        )}
      </View>
    </GluestackUIProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#696969',
    paddingTop: 50,
  },
  header: {
    alignItems: 'center',
    marginBottom: 15,
  },
  titulo: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  subtitulo: {
    fontSize: 14,
    color: '#EEEEEE',
    marginTop: 5,
  },
  disciplina: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#D4E5FF',
    marginTop: 8,
  },
  barraPesquisaContainer: {
    paddingHorizontal: 16,
    marginBottom: 15,
  },
  barraPesquisaBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  inputPesquisa: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 14,
    color: '#222222',
  },
  botaoPesquisar: {
    backgroundColor: '#168044',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textoBotaoPesquisar: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  botoes: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    marginBottom: 20,
  },
  scroll: {
    flex: 1,
  },
  grade: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    paddingHorizontal: 8,
    paddingBottom: 30,
  },
  card: {
    backgroundColor: '#EEEEEE',
    width: '44%',
    margin: '2%',
    borderRadius: 15,
    padding: 10,
    alignItems: 'center',
    elevation: 4,
  },
  imagem: {
    width: '100%',
    height: 115,
    borderRadius: 10,
  },
  imagemAlternativa: {
    width: '100%',
    height: 115,
    backgroundColor: '#D0D0D0',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: {
    fontSize: 45,
  },
  emojiGrande: {
    fontSize: 55,
    textAlign: 'center',
  },
  nome: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#263445',
    textAlign: 'center',
    marginTop: 10,
  },
  tipoBadge: {
    fontSize: 11,
    color: '#444444',
    marginTop: 4,
  },
  preco: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#168044',
    marginTop: 5,
  },
  clicar: {
    color: '#555555',
    fontSize: 11,
    marginTop: 5,
  },
  mensagem: {
    alignItems: 'center',
    marginTop: 40,
    paddingHorizontal: 20,
  },
  textoMensagem: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 10,
    textAlign: 'center',
  },
  textoMenor: {
    color: '#EEEEEE',
    marginTop: 5,
    textAlign: 'center',
  },
  botaoLimparFiltro: {
    backgroundColor: '#444444',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
    marginTop: 15,
  },
  paginaOpcoes: {
    padding: 16,
    paddingBottom: 40,
  },
  tituloOpcoes: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subtituloOpcoes: {
    color: '#E0E0E0',
    fontSize: 14,
    marginBottom: 14,
  },
  paginaPedido: {
    padding: 20,
    paddingBottom: 40,
  },
  voltar: {
    backgroundColor: '#444444',
    padding: 12,
    borderRadius: 10,
    alignSelf: 'flex-start',
    marginBottom: 20,
  },
  textoVoltar: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  tituloPedido: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  cardPedido: {
    backgroundColor: '#EEEEEE',
    borderRadius: 18,
    padding: 15,
    alignItems: 'center',
    marginBottom: 20,
  },
  imagemPedido: {
    width: 180,
    height: 150,
    borderRadius: 15,
  },
  nomePedido: {
    color: '#263445',
    fontWeight: 'bold',
    fontSize: 22,
    marginTop: 10,
  },
  precoPedido: {
    color: '#168044',
    fontWeight: 'bold',
    fontSize: 20,
    marginTop: 5,
  },
  formulario: {
    backgroundColor: '#EEEEEE',
    padding: 20,
    borderRadius: 18,
  },
  tituloFormulario: {
    fontSize: 21,
    color: '#263445',
    fontWeight: 'bold',
    marginBottom: 15,
  },
  label: {
    color: '#263445',
    fontWeight: 'bold',
    marginBottom: 7,
    marginTop: 12,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 10,
    padding: 13,
    color: '#222222',
    fontSize: 14,
  },
  totalBox: {
    backgroundColor: '#D9EBDD',
    borderRadius: 12,
    padding: 15,
    marginVertical: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  textoTotal: {
    color: '#263445',
    fontWeight: 'bold',
    fontSize: 16,
  },
  valorTotal: {
    color: '#168044',
    fontSize: 20,
    fontWeight: 'bold',
  },
  botaoConfirmar: {
    backgroundColor: '#168044',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  textoConfirmar: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});