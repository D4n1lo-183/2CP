import React from 'react';
import { View, Text, Image, StyleSheet, FlatList, ImageBackground } from 'react-native';
import { CartaPokemon } from './CartaPokemon';

const pokemons = [
  {
    id: '1',
    nome: 'Bulbasaur',
    tipo: 'Pokémon Planta',
    foto: { uri: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png' },
  },
  {
    id: '2',
    nome: 'Ivysaur',
    tipo: 'Pokémon Planta',
    foto: { uri: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/2.png' },
  },
  {
    id: '3',
    nome: 'Venusaur',
    tipo: 'Pokémon Planta',
    foto: { uri: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/3.png' },
  },
  {
    id: '4',
    nome: 'Charmander',
    tipo: 'Pokémon Fogo',
    foto: { uri: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/4.png' },
  },
  {
    id: '5',
    nome: 'Charmeleon',
    tipo: 'Pokémon Fogo',
    foto: { uri: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/5.png' },
  },
  {
    id: '6',
    nome: 'Charizard',
    tipo: 'Pokémon Fogo',
    foto: { uri: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/6.png' },
  },
  {
    id: '7',
    nome: 'Squirtle',
    tipo: 'Pokémon Água',
    foto: { uri: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/7.png' },
  },
  {
    id: '8',
    nome: 'Wartortle',
    tipo: 'Pokémon Água',
    foto: { uri: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/8.png' },
  },
  {
    id: '9',
    nome: 'Blastoise',
    tipo: 'Pokémon Água',
    foto: { uri: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/9.png' },
  },
  {
    id: '10',
    nome: 'Caterpie',
    tipo: 'Pokémon Inseto',
    foto: { uri: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10.png' },
  },
  {
    id: '11',
    nome: 'Metapod',
    tipo: 'Pokémon Inseto',
    foto: { uri: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/11.png' },
  },
  {
    id: '12',
    nome: 'Butterfree',
    tipo: 'Pokémon Inseto',
    foto: { uri: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/12.png' },
  },
  {
    id: '13',
    nome: 'Weedle',
    tipo: 'Pokémon Inseto',
    foto: { uri: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/13.png' },
  },
  {
    id: '14',
    nome: 'Kakuna',
    tipo: 'Pokémon Inseto',
    foto: { uri: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/14.png' },
  },
  {
    id: '15',
    nome: 'Beedrill',
    tipo: 'Pokémon Inseto',
    foto: { uri: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/15.png' },
  },
  {
    id: '16',
    nome: 'Pidgey',
    tipo: 'Pokémon Voador',
    foto: { uri: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/16.png' },
  },
  {
    id: '17',
    nome: 'Pidgeotto',
    tipo: 'Pokémon Voador',
    foto: { uri: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/17.png' },
  },
  {
    id: '18',
    nome: 'Pidgeot',
    tipo: 'Pokémon Voador',
    foto: { uri: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/18.png' },
  },
  {
    id: '19',
    nome: 'Rattata',
    tipo: 'Pokémon Normal',
    foto: { uri: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/19.png' },
  },
  {
    id: '20',
    nome: 'Raticate',
    tipo: 'Pokémon Normal',
    foto: { uri: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/20.png' },
  },
  {
    id: '21',
    nome: 'Spearow',
    tipo: 'Pokémon Voador',
    foto: { uri: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/21.png' },
  },
  {
    id: '22',
    nome: 'Fearow',
    tipo: 'Pokémon Voador',
    foto: { uri: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/22.png' },
  },
  {
    id: '23',
    nome: 'Ekans',
    tipo: 'Pokémon Venenoso',
    foto: { uri: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/23.png' },
  },
  {
    id: '24',
    nome: 'Arbok',
    tipo: 'Pokémon Venenoso',
    foto: { uri: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/24.png' },
  },
  {
    id: '25',
    nome: 'Pikachu',
    tipo: 'Pokémon Elétrico',
    foto: { uri: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png' },
  },
  {
    id: '26',
    nome: 'Raichu',
    tipo: 'Pokémon Elétrico',
    foto: { uri: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/26.png' },
  },
  {
    id: '27',
    nome: 'Sandshrew',
    tipo: 'Pokémon Terrestre',
    foto: { uri: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/27.png' },
  },
  {
    id: '28',
    nome: 'Sandslash',
    tipo: 'Pokémon Terrestre',
    foto: { uri: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/28.png' },
  },
  {
    id: '29',
    nome: 'Nidoran Fêmea',
    tipo: 'Pokémon Venenoso',
    foto: { uri: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/29.png' },
  },
  {
    id: '30',
    nome: 'Nidorina',
    tipo: 'Pokémon Venenoso',
    foto: { uri: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/30.png' },
  },
];

export default function App() {
  return (

    <ImageBackground
      source={require('./mapa-pokemon.jpg')}
      resizeMode="cover"
      style={styles.background}
      imageStyle={styles.backgroundImage}
    >
      <FlatList
        data={pokemons}
        numColumns={2}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CartaPokemon
            nome={item.nome}
            tipo={item.tipo}
            foto={item.foto}
          />
        )}
        contentContainerStyle={styles.container}
        columnWrapperStyle={styles.row}
      />
    </ImageBackground>

  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    overflow: 'hidden',
  },
  backgroundImage: {
    width: '100%',
    height: '100%',
  },
  container: {
    flexGrow: 1,
    paddingVertical: 12,
    paddingHorizontal: 8,
    alignItems: 'center',
    backgroundColor: 'rgba(7, 48, 67, 0.35)',
  },
  row: {
    width: '100%',
    maxWidth: 720,
    justifyContent: 'space-between',
  },
});
