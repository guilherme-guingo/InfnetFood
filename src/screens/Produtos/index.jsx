import React from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { styles } from './style.jsx';

const produtosMock = {
  'Lanches': [
    { id: '1', nome: 'X-Burger Duplo', descricao: 'Pão brioche, 2x carne 150g, queijo cheddar, bacon e molho especial.', preco: 35.90 },
    { id: '2', nome: 'X-Salada Tradicional', descricao: 'Pão gergelim, carne 150g, queijo, alface, tomate e maionese.', preco: 25.50 },
  ],
  'Bebidas': [
    { id: '3', nome: 'Refrigerante Cola 350ml', descricao: 'Lata gelada.', preco: 6.00 },
    { id: '4', nome: 'Suco Natural de Laranja', descricao: 'Copo 500ml feito na hora.', preco: 9.00 },
  ],
};

export default function Produtos({ route, navigation }) {
  const { categoria } = route.params;
  const lista = produtosMock[categoria] || [{ id: '99', nome: 'Item Genérico', descricao: 'Descrição do item.', preco: 15.00 }];

  const renderItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.card}
      onPress={() => navigation.navigate('DetalhesProduto', { produto: item })}
    >
      <Text style={styles.title}>{item.nome}</Text>
      <Text style={styles.description} numberOfLines={2}>{item.descricao}</Text>
      <Text style={styles.price}>R$ {item.preco.toFixed(2)}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={lista}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}