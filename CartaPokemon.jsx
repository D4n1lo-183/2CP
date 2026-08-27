import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export function CartaPokemon({nome, tipo, foto}) {
  return (

      <View style={styles.card}>
        <Image source={foto} style={styles.foto} />
        <Text style={styles.nome}>{nome}</Text>
        <Text style={styles.tipo}>{tipo}</Text>
      </View>

  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 16,
    borderColor: '#333',
    borderWidth: 1,
    flex: 1,
    maxWidth: 220,
    alignItems: 'center',
    margin: 6,
  },
  foto: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 12,
  },
  nome: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  tipo: {
    fontSize: 14,
    color: '#555',
    marginTop: 4,
  }
});