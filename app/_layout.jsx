/* ===== app/_layout.jsx  —  menu do rodapé ===== */
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { COR } from '@/constants/cardapio';

const icone = (ativo, inativo) =>
  function Icone({ color, focused }) {
    return <Ionicons name={focused ? ativo : inativo} size={24} color={color} />;
  };

export default function TabLayout() {
  return (
    <Tabs
      initialRouteName="Pagina1"
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: COR.primaria,
        tabBarInactiveTintColor: COR.textoSuave,
        tabBarStyle: {
          backgroundColor: COR.superficie,
          borderTopColor: COR.borda,
          height: 66,
          paddingTop: 6,
          paddingBottom: 8,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '700' },
      }}
    >
      {/* o index só redireciona para o cardápio, não aparece no menu */}
      <Tabs.Screen name="index" options={{ href: null }} />

      <Tabs.Screen
        name="Pagina1"
        options={{ title: 'Cardápio', tabBarIcon: icone('restaurant', 'restaurant-outline') }}
      />
      <Tabs.Screen
        name="Pagina2"
        options={{ title: 'Ofertas', tabBarIcon: icone('pricetags', 'pricetags-outline') }}
      />
      <Tabs.Screen
        name="perfil"
        options={{ title: 'Perfil', tabBarIcon: icone('person', 'person-outline') }}
      />
    </Tabs>
  );
}