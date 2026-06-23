import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Home from '../screens/Home/index.jsx';
import Produtos from '../screens/Produtos/index.jsx';
import DetalhesProduto from '../screens/DetalhesProduto/index.jsx';
import Carrinho from '../screens/Carrinho/index.jsx';
import Perfil from '../screens/Perfil/index.jsx';
import Pedidos from '../screens/Pedidos/index.jsx';
import MapaRestaurantes from '../screens/MapaRestaurantes/index.jsx';
import DetalhesRestaurante from '../screens/DetalhesRestaurante/index.jsx';
import Checkout from '../screens/Checkout/index.jsx';
import Configuracoes from '../screens/Configuracoes/index.jsx';

const Stack = createNativeStackNavigator();

export default function AppRoutes() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Home" component={Home} options={{ title: 'InfnetFood', headerBackVisible: false }} />
      <Stack.Screen name="Produtos" component={Produtos} options={({ route }) => ({ title: route.params.categoria })} />
      <Stack.Screen name="DetalhesProduto" component={DetalhesProduto} options={{ title: 'Detalhes' }} />
      <Stack.Screen name="Carrinho" component={Carrinho} options={{ title: 'Seu Carrinho' }} />
      <Stack.Screen name="Perfil" component={Perfil} options={{ title: 'Meu Perfil' }} />
      <Stack.Screen name="Pedidos" component={Pedidos} options={{ title: 'Meus Pedidos' }} />
      <Stack.Screen name="MapaRestaurantes" component={MapaRestaurantes} options={{ title: 'Restaurantes Próximos' }} />
      <Stack.Screen name="DetalhesRestaurante" component={DetalhesRestaurante} options={{ title: 'Sobre o Restaurante' }} />
      <Stack.Screen name="Checkout" component={Checkout} options={{ title: 'Finalizar Pedido' }} />
      <Stack.Screen name="Configuracoes" component={Configuracoes} options={{ title: 'Configurações' }} />
    </Stack.Navigator>
  );
}