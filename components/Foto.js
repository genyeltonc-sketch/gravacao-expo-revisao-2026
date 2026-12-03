/* ===== components/Foto.js ===== */
import { useEffect, useMemo, useState } from 'react';
import { Image, Text, View } from 'react-native';
import { COR, candidatasDeFoto } from '@/constants/cardapio';

// Mostra a foto do prato. Se uma fonte falhar, tenta a próxima.
// Se todas falharem, mostra o emoji.
export default function Foto({ item, url, esperando = false, style, emojiSize = 44 }) {
  const fontes = useMemo(() => candidatasDeFoto(item, url), [item, url]);
  const [indice, setIndice] = useState(0);

  useEffect(() => setIndice(0), [fontes]);

  if (esperando || indice >= fontes.length) {
    return (
      <View
        style={[
          { backgroundColor: COR.superficie2, alignItems: 'center', justifyContent: 'center' },
          style,
        ]}
      >
        <Text style={{ fontSize: emojiSize }}>{item.emoji}</Text>
      </View>
    );
  }

  return (
    <Image
      source={{ uri: fontes[indice], headers: { 'User-Agent': 'SaboresDoBrasil/1.0 (app escolar)' } }}
      style={style}
      resizeMode="cover"
      onError={() => setIndice((i) => i + 1)}
    />
  );
}