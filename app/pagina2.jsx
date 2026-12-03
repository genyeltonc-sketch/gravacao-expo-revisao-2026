/* ===== app/(tabs)/pagina2.js  —  Ofertas e combos ===== */
import { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  FlatList,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { GluestackUIProvider } from '@/components/ui/gluestack-ui-provider';
import '@/global.css';

import Foto from '@/components/Foto';
import { COR, CARDAPIO, carregarFotos, brl } from '@/constants/cardapio';

const achar = (nome) => CARDAPIO.find((i) => i.nome === nome);

const COMBOS = [
  { titulo: 'Combo Feijoada Completa', desconto: 15, nomes: ['Feijoada', 'Farofa', 'Caipirinha'] },
  { titulo: 'Combo Lanche da Tarde', desconto: 10, nomes: ['Coxinha', 'Pão de queijo', 'Café brasileiro'] },
  { titulo: 'Combo Nordeste', desconto: 12, nomes: ['Carne de sol', 'Cuscuz nordestino', 'Água de coco'] },
  { titulo: 'Combo Churrasco', desconto: 10, nomes: ['Churrasco', 'Farofa', 'Guaraná'] },
  { titulo: 'Combo Doces do Brasil', desconto: 20, nomes: ['Brigadeiro', 'Quindim', 'Pudim'] },
].map((c) => {
  const itens = c.nomes.map(achar).filter(Boolean);
  const total = itens.reduce((s, i) => s + i.preco, 0);
  return { ...c, itens, total, final: total * (1 - c.desconto / 100) };
});

const MAIS_PEDIDOS = ['Coxinha', 'Feijoada', 'Pão de queijo', 'Brigadeiro', 'Açaí na tigela', 'Pastel']
  .map(achar)
  .filter(Boolean);

export default function Pagina2() {
  const [imagens, setImagens] = useState({});
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    let ativo = true;
    carregarFotos()
      .then((m) => ativo && setImagens(m))
      .finally(() => ativo && setCarregando(false));
    return () => {
      ativo = false;
    };
  }, []);

  const pedirCombo = (combo) =>
    Alert.alert(
      'Pedir combo?',
      `${combo.titulo}\n${combo.itens.map((i) => i.nome).join(' + ')}\n\nTotal: ${brl(combo.final)}`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Confirmar',
          onPress: () => Alert.alert('Pedido enviado! 🎉', 'Seu combo já está sendo preparado.'),
        },
      ]
    );

  return (
    <GluestackUIProvider mode="dark">
      <StatusBar barStyle="light-content" />
      <View style={styles.container}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 30 }}>
          <View style={styles.header}>
            <View style={styles.badge}>
              <View style={styles.ponto} />
              <Text style={styles.badgeTexto}>Promoções do dia</Text>
            </View>
            <Text style={styles.titulo}>
              Ofertas <Text style={{ color: COR.primaria }}>especiais</Text> 🔥
            </Text>
            <Text style={styles.subtitulo}>Combos com desconto e os queridinhos da casa</Text>
          </View>

          <Text style={styles.secao}>Mais pedidos</Text>
          <FlatList
            horizontal
            data={MAIS_PEDIDOS}
            keyExtractor={(i) => i.id}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 20, gap: 14 }}
            renderItem={({ item }) => (
              <View style={styles.mini}>
                <Foto
                  item={item}
                  url={imagens[item.id]}
                  esperando={carregando}
                  style={styles.miniFoto}
                />
                <Text style={styles.miniNome} numberOfLines={1}>{item.nome}</Text>
                <Text style={styles.miniPreco}>{brl(item.preco)}</Text>
              </View>
            )}
          />

          <Text style={[styles.secao, { marginTop: 26 }]}>Combos</Text>
          {COMBOS.map((combo) => (
            <View key={combo.titulo} style={styles.combo}>
              <View>
                <Foto
                  item={combo.itens[0]}
                  url={imagens[combo.itens[0].id]}
                  esperando={carregando}
                  style={styles.comboFoto}
                  emojiSize={64}
                />
                <View style={styles.desconto}>
                  <Text style={styles.descontoTexto}>-{combo.desconto}%</Text>
                </View>
              </View>

              <View style={styles.comboCorpo}>
                <Text style={styles.comboTitulo}>{combo.titulo}</Text>
                <Text style={styles.comboItens}>
                  {combo.itens.map((i) => `${i.emoji} ${i.nome}`).join('  +  ')}
                </Text>

                <View style={styles.comboRodape}>
                  <View>
                    <Text style={styles.precoAntigo}>{brl(combo.total)}</Text>
                    <Text style={styles.precoNovo}>{brl(combo.final)}</Text>
                  </View>
                  <TouchableOpacity
                    style={styles.botao}
                    activeOpacity={0.85}
                    onPress={() => pedirCombo(combo)}
                  >
                    <Text style={styles.botaoTexto}>Pedir combo</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))}
        </ScrollView>
      </View>
    </GluestackUIProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COR.fundo, paddingTop: 48 },
  header: { paddingHorizontal: 20, marginBottom: 22 },
  badge: {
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
  ponto: { width: 7, height: 7, borderRadius: 4, backgroundColor: COR.primaria, marginRight: 7 },
  badgeTexto: { color: COR.primaria, fontSize: 12, fontWeight: '700' },
  titulo: { fontSize: 32, fontWeight: '800', color: COR.texto, letterSpacing: -0.5 },
  subtitulo: { fontSize: 14, color: COR.textoSuave, marginTop: 6 },
  secao: { color: COR.texto, fontSize: 18, fontWeight: '800', paddingHorizontal: 20, marginBottom: 12 },

  mini: {
    width: 130,
    backgroundColor: COR.superficie,
    borderRadius: 18,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COR.borda,
  },
  miniFoto: { width: '100%', height: 95 },
  miniNome: { color: COR.texto, fontWeight: '700', fontSize: 13, marginTop: 8, paddingHorizontal: 10 },
  miniPreco: { color: COR.primaria, fontWeight: '800', fontSize: 14, padding: 10, paddingTop: 2 },

  combo: {
    backgroundColor: COR.superficie,
    marginHorizontal: 20,
    marginBottom: 18,
    borderRadius: 24,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COR.borda,
  },
  comboFoto: { width: '100%', height: 160 },
  desconto: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: COR.secundaria,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
  },
  descontoTexto: { color: '#04210F', fontWeight: '800', fontSize: 13 },
  comboCorpo: { padding: 16 },
  comboTitulo: { color: COR.texto, fontSize: 18, fontWeight: '800' },
  comboItens: { color: COR.textoSuave, fontSize: 13, marginTop: 6, lineHeight: 19 },
  comboRodape: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 14,
  },
  precoAntigo: { color: COR.textoSuave, fontSize: 12, textDecorationLine: 'line-through' },
  precoNovo: { color: COR.primaria, fontSize: 22, fontWeight: '800' },
  botao: {
    backgroundColor: COR.primaria,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 14,
  },
  botaoTexto: { color: COR.primariaTexto, fontWeight: '800', fontSize: 14 },
});