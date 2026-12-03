/* ===== app/index.jsx  —  abre direto no cardápio ===== */
import { Redirect } from 'expo-router';

export default function Index() {
  return <Redirect href="/Pagina1" />;
}