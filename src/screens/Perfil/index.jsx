import React, { useContext } from 'react';
import { View, Text, Image } from 'react-native';
import { AuthContext } from '../../context/AuthContext.jsx';
import Button from '../../components/Button/index.jsx';
import { styles } from './style.jsx';

export default function Perfil({ navigation }) {
  const { user, logout } = useContext(AuthContext);

  const handleLogout = () => {
    logout();
  };

  return (
    <View style={styles.container}>
      <View style={styles.photoContainer}>
        <Image 
          source={{ uri: 'https://cdn-icons-png.flaticon.com/512/149/149071.png' }} 
          style={styles.photo} 
        />
      </View>

      <Text style={styles.name}>{user?.name || 'Usuário Mockado'}</Text>
      <Text style={styles.email}>{user?.email || 'usuario@mock.com'}</Text>

      <Button 
        title="Meus Pedidos" 
        onPress={() => navigation.navigate('Pedidos')} 
        style={styles.ordersButton}
        textStyle={styles.ordersButtonText}
      />

      <Button 
        title="Configurações (Tema)" 
        onPress={() => navigation.navigate('Configuracoes')} 
        style={styles.ordersButton}
        textStyle={styles.ordersButtonText}
      />

      <Button 
        title="Sair da Conta" 
        onPress={handleLogout} 
        style={styles.logoutButton} 
      />
    </View>
  );
}