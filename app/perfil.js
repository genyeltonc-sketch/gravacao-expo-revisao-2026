/* ===== app/(tabs)/perfil.js  —  Perfil do usuário ===== */
import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { GluestackUIProvider } from '@/components/ui/gluestack-ui-provider';
import '@/global.css';

import { COR } from '@/constants/cardapio';

const OPCOES = [
  { icone: 'location-outline', titulo: 'Meus endereços' },
  { icone: 'card-outline', titulo: 'Formas de pagamento' },
  { icone: 'heart-outline', titulo: 'Favoritos' },
  { icone: 'notifications-outline', titulo: 'Notificações' },
  { icone: 'help-circle-outline', titulo: 'Ajuda e suporte' },
];

const iniciais = (nome) =>
  nome
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('') || '?';

export default function Perfil() {
  const [editando, setEditando] = useState(false);
  const [nome, setNome] = useState('Seu Nome');
  const [email, setEmail] = useState('seuemail@exemplo.com');
  const [telefone, setTelefone] = useState('(00) 00000-0000');
  const [endereco, setEndereco] = useState('Rua, número e bairro');

  const salvar = () => {
    if (!nome.trim()) {
      Alert.alert('Atenção', 'O nome não pode ficar vazio.');
      return;
    }
    setEditando(false);
    Alert.alert('Perfil atualizado ✅');
  };

  const campo = (rotulo, valor, setValor, props = {}) => (
    <View style={styles.campo}>
      <Text style={styles.rotulo}>{rotulo}</Text>
      {editando ? (
        <TextInput
          style={styles.input}
          value={valor}
          onChangeText={setValor}
          placeholderTextColor={COR.textoSuave}
          {...props}
        />
      ) : (
        <Text style={styles.valor}>{valor}</Text>
      )}
    </View>
  );

  return (
    <GluestackUIProvider mode="dark">
      <StatusBar barStyle="light-content" />
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ paddingBottom: 30 }}
        >
          <View style={styles.topo}>
            <View style={styles.avatar}>
              <Text style={styles.avatarTexto}>{iniciais(nome)}</Text>
            </View>
            <Text style={styles.nome}>{nome}</Text>
            <Text style={styles.email}>{email}</Text>
          </View>

          <View style={styles.stats}>
            {[
              ['12', 'Pedidos'],
              ['5', 'Favoritos'],
              ['3', 'Cupons'],
            ].map(([n, l]) => (
              <View key={l} style={styles.stat}>
                <Text style={styles.statNumero}>{n}</Text>
                <Text style={styles.statRotulo}>{l}</Text>
              </View>
            ))}
          </View>

          <View style={styles.bloco}>
            <View style={styles.blocoTopo}>
              <Text style={styles.blocoTitulo}>Dados pessoais</Text>
              <TouchableOpacity onPress={editando ? salvar : () => setEditando(true)}>
                <Text style={styles.editar}>{editando ? 'Salvar' : 'Editar'}</Text>
              </TouchableOpacity>
            </View>

            {campo('Nome', nome, setNome)}
            {campo('E-mail', email, setEmail, { keyboardType: 'email-address', autoCapitalize: 'none' })}
            {campo('Telefone', telefone, setTelefone, { keyboardType: 'phone-pad' })}
            {campo('Endereço padrão', endereco, setEndereco)}
          </View>

          <View style={styles.bloco}>
            {OPCOES.map((o, i) => (
              <TouchableOpacity
                key={o.titulo}
                style={[styles.opcao, i === OPCOES.length - 1 && { borderBottomWidth: 0 }]}
                activeOpacity={0.7}
                onPress={() => Alert.alert(o.titulo, 'Em breve! 🚧')}
              >
                <View style={styles.opcaoIcone}>
                  <Ionicons name={o.icone} size={20} color={COR.primaria} />
                </View>
                <Text style={styles.opcaoTexto}>{o.titulo}</Text>
                <Ionicons name="chevron-forward" size={18} color={COR.textoSuave} />
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity
            style={styles.sair}
            activeOpacity={0.85}
            onPress={() =>
              Alert.alert('Sair', 'Deseja sair da sua conta?', [
                { text: 'Cancelar', style: 'cancel' },
                { text: 'Sair', style: 'destructive' },
              ])
            }
          >
            <Ionicons name="log-out-outline" size={20} color={COR.perigo} />
            <Text style={styles.sairTexto}>Sair da conta</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </GluestackUIProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COR.fundo, paddingTop: 48 },
  topo: { alignItems: 'center', marginBottom: 20 },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: COR.primaria,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: COR.secundaria,
  },
  avatarTexto: { color: COR.primariaTexto, fontSize: 34, fontWeight: '800' },
  nome: { color: COR.texto, fontSize: 22, fontWeight: '800', marginTop: 12 },
  email: { color: COR.textoSuave, fontSize: 14, marginTop: 2 },

  stats: { flexDirection: 'row', gap: 12, paddingHorizontal: 20, marginBottom: 20 },
  stat: {
    flex: 1,
    backgroundColor: COR.superficie,
    borderRadius: 18,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COR.borda,
  },
  statNumero: { color: COR.primaria, fontSize: 22, fontWeight: '800' },
  statRotulo: { color: COR.textoSuave, fontSize: 12, marginTop: 2 },

  bloco: {
    backgroundColor: COR.superficie,
    marginHorizontal: 20,
    marginBottom: 18,
    borderRadius: 22,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: COR.borda,
  },
  blocoTopo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 8,
    paddingBottom: 4,
  },
  blocoTitulo: { color: COR.texto, fontSize: 16, fontWeight: '800' },
  editar: { color: COR.primaria, fontWeight: '800', fontSize: 14 },

  campo: { paddingVertical: 10 },
  rotulo: { color: COR.textoSuave, fontSize: 12, fontWeight: '700', marginBottom: 4 },
  valor: { color: COR.texto, fontSize: 15 },
  input: {
    backgroundColor: COR.fundo,
    borderWidth: 1,
    borderColor: COR.borda,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: COR.texto,
    fontSize: 15,
  },

  opcao: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: COR.borda,
  },
  opcaoIcone: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: COR.superficie2,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  opcaoTexto: { flex: 1, color: COR.texto, fontSize: 15, fontWeight: '600' },

  sair: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginHorizontal: 20,
    paddingVertical: 15,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(248,113,113,0.4)',
    backgroundColor: 'rgba(248,113,113,0.08)',
  },
  sairTexto: { color: COR.perigo, fontWeight: '800', fontSize: 15 },
});