import React, { useState, useContext } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { CartContext } from '../../context/CartContext.jsx';
import Button from '../../components/Button/index.jsx';
import { styles } from './style.jsx';

export default function DetalhesProduto({ route, navigation }) {
  const { produto } = route.params;
  const [quantidade, setQuantidade] = useState(1);
  const [adicionado, setAdicionado] = useState(false);
  const { adicionarItem } = useContext(CartContext);

  const decrementar = () => {
    if (quantidade > 1) setQuantidade(quantidade - 1);
  };

  const incrementar = () => {
    setQuantidade(quantidade + 1);
  };

  const handleAdicionar = () => {
    if (adicionado) return;
    
    setAdicionado(true);
    
    adicionarItem(produto, quantidade);

    setTimeout(() => {
      navigation.navigate('Carrinho');
      setAdicionado(false); 
    }, 2000);
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>{produto.nome}</Text>
        <Text style={styles.description}>{produto.descricao}</Text>
        <Text style={styles.price}>R$ {(produto.preco * quantidade).toFixed(2)}</Text>

        <View style={styles.quantityContainer}>
          <TouchableOpacity style={styles.quantityButton} onPress={decrementar}>
            <Text style={styles.quantityButtonText}>-</Text>
          </TouchableOpacity>
          <Text style={styles.quantityValue}>{quantidade}</Text>
          <TouchableOpacity style={styles.quantityButton} onPress={incrementar}>
            <Text style={styles.quantityButtonText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>

      {adicionado && (
        <View style={styles.feedbackContainer}>
          <Text style={styles.feedbackText}>✅ Adicionado com sucesso!</Text>
        </View>
      )}

      <Button 
        title={adicionado ? "Processando..." : "Adicionar ao Carrinho"} 
        onPress={handleAdicionar} 
        style={{ backgroundColor: adicionado ? '#2ecc71' : '#e84118' }} 
      />
    </View>
  );
}