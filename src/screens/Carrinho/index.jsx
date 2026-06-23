import React, { useContext } from 'react';
import { View, Text, FlatList } from 'react-native';
import { CartContext } from '../../context/CartContext.jsx';
import Button from '../../components/Button/index.jsx';
import { styles } from './style.jsx';

export default function Carrinho({ navigation }) {
  const { itens, total } = useContext(CartContext);

  const renderItem = ({ item }) => (
    <View style={styles.itemCard}>
      <View>
        <Text style={styles.itemName}>{item.produto.nome}</Text>
        <Text style={styles.itemQty}>Qtd: {item.quantidade}</Text>
      </View>
      <Text style={styles.itemPrice}>
        R$ {(item.produto.preco * item.quantidade).toFixed(2)}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {itens.length === 0 ? (
        <Text style={styles.emptyText}>Seu carrinho está vazio.</Text>
      ) : (
        <>
          <FlatList
            data={itens}
            keyExtractor={(item) => item.produto.id}
            renderItem={renderItem}
            contentContainerStyle={styles.listContainer}
            showsVerticalScrollIndicator={false}
          />

          <View style={styles.footer}>
            <View style={styles.totalContainer}>
              <Text style={styles.totalText}>Total:</Text>
              <Text style={styles.totalValue}>R$ {total.toFixed(2)}</Text>
            </View>
            <Button 
              title="Ir para o Checkout" 
              onPress={() => navigation.navigate('Checkout')} 
            />
          </View>
        </>
      )}
    </View>
  );
}