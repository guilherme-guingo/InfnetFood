import React, { useState } from 'react';
import { View, Text, FlatList } from 'react-native';
import { styles } from './style.jsx';

const mockPedidos = [
  { id: '101', restaurante: 'Burger King', data: '2026-06-20', status: 'Entregue', total: 45.90 },
  { id: '102', restaurante: 'Pizza hut', data: '2026-06-18', status: 'Entregue', total: 78.50 },
  { id: '103', restaurante: 'Sushi Express', data: '2026-06-22', status: 'Em preparo', total: 112.00 },
];

export default function Pedidos() {
  const [pedidos] = useState(mockPedidos);

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.restaurant}>{item.restaurante}</Text>
        <Text style={styles.date}>{item.data}</Text>
      </View>
      <View style={styles.footer}>
        <Text style={styles.status}>{item.status}</Text>
        <Text style={styles.total}>R$ {item.total.toFixed(2)}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={pedidos}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Você ainda não fez nenhum pedido.</Text>
        }
      />
    </View>
  );
}