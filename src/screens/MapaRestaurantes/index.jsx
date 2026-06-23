import React from 'react';
import { View, Text, Image, FlatList, TouchableOpacity } from 'react-native';
import { styles } from './style.jsx';

const restaurantesRJ = [
  { id: '1', nome: 'Confeitaria Colombo', endereco: 'R. Gonçalves Dias, 32 - Centro' },
  { id: '2', nome: 'Amarelinho da Cinelândia', endereco: 'Praça Floriano, 55 - Centro' },
  { id: '3', nome: 'Restaurante Nova Capela', endereco: 'Av. Mem de Sá, 96 - Lapa' },
  { id: '4', nome: 'Lapa Maki', endereco: 'R. Riachuelo, 67 - Centro' },
  { id: '5', nome: 'Bar Luiz', endereco: 'R. da Carioca, 39 - Centro' },
  { id: '6', nome: 'Casa do Alemão', endereco: 'Av. Rio Branco, 311 - Centro' },
  { id: '7', nome: 'Restaurante Mosteiro', endereco: 'R. São Bento, 13 - Centro' },
  { id: '8', nome: 'Café do Bom, Cachaça da Boa', endereco: 'R. da Carioca, 10 - Centro' },
  { id: '9', nome: 'Beco do Rato', endereco: 'R. Joaquim Silva, 11 - Centro' },
  { id: '10', nome: 'Spoleto', endereco: 'R. da Assembleia, 10 - Centro' },
];

export default function MapaRestaurantes({ navigation }) {
  const renderItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.card}
      onPress={() => navigation.navigate('DetalhesRestaurante', { restaurante: item })}
    >
      <Text style={styles.markerIcon}>📍</Text>
      <View style={styles.infoContainer}>
        <Text style={styles.restaurantName}>{item.nome}</Text>
        <Text style={styles.restaurantAddress}>{item.endereco}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Image 
        source={{ uri: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' }}
        style={styles.mapImage}
      />
      
      <View style={styles.titleContainer}>
        <Text style={styles.title}>Restaurantes no Centro do Rio</Text>
      </View>

      <FlatList
        data={restaurantesRJ}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}