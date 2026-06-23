import React, { useState, useEffect, useContext } from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { useRoute } from '@react-navigation/native';
import Button from '../../components/Button/index.jsx';
import { ThemeContext } from '../../context/ThemeContext.jsx';
import { styles } from './style.jsx';

const categoriasMock = [
  { id: '1', nome: 'Lanches', icone: '🍔' },
  { id: '2', nome: 'Bebidas', icone: '🥤' },
  { id: '3', nome: 'Sobremesas', icone: '🍰' },
  { id: '4', nome: 'Saudável', icone: '🥗' },
  { id: '5', nome: 'Pizzas', icone: '🍕' },
  { id: '6', nome: 'Japonesa', icone: '🍣' },
];

export default function Home({ navigation }) {
  const { theme } = useContext(ThemeContext);
  const route = useRoute();
  const [notificacao, setNotificacao] = useState('');

  useEffect(() => {
    if (route.params?.pedidoConfirmado) {
      const timer = setTimeout(() => {
        setNotificacao('🛵 InfnetFood: O teu pedido já saiu para entrega!');
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [route.params]);

  const renderItem = ({ item }) => (
    <TouchableOpacity 
      style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
      onPress={() => navigation.navigate('Produtos', { categoria: item.nome })}
    >
      <Text style={styles.cardIcon}>{item.icone}</Text>
      <Text style={[styles.cardText, { color: theme.colors.text }]}>{item.nome}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {notificacao ? (
        <View style={{ backgroundColor: '#2ecc71', padding: 16, borderRadius: 8, marginTop: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderWidth: 1, borderColor: '#27ae60' }}>
          <Text style={{ color: '#ffffff', fontWeight: 'bold', fontSize: 14 }}>{notificacao}</Text>
          <TouchableOpacity onPress={() => setNotificacao('')}>
            <Text style={{ color: '#ffffff', fontWeight: 'bold', fontSize: 16, marginLeft: 10 }}>✕</Text>
          </TouchableOpacity>
        </View>
      ) : null}

      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 20, marginBottom: 20 }}>
        <Text style={[styles.headerTitle, { color: theme.colors.text, marginTop: 0, marginBottom: 0 }]}>Categorias</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Perfil')}>
          <Text style={{ color: '#e84118', fontWeight: 'bold', fontSize: 16 }}>Meu Perfil</Text>
        </TouchableOpacity>
      </View>

      <Button 
        title="Ver Mapa de Restaurantes" 
        onPress={() => navigation.navigate('MapaRestaurantes')} 
        style={{ marginBottom: 20, backgroundColor: '#2f3640' }}
      />
      
      <FlatList
        data={categoriasMock}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}