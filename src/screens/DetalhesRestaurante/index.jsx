import React from 'react';
import { View, Text, Image, ScrollView } from 'react-native';
import Button from '../../components/Button/index.jsx';
import { styles } from './style.jsx';

export default function DetalhesRestaurante({ route, navigation }) {
  const { restaurante } = route.params;

  const itemDestaque = {
    nome: 'Prato Especial da Casa',
    descricao: 'Deliciosa refeição preparada com ingredientes frescos, selecionados e acompanhamentos da estação.',
    preco: 45.90,
    imagem: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>{restaurante.nome}</Text>
        <Text style={styles.address}>📍 {restaurante.endereco}</Text>
      </View>

      <View style={styles.menuContainer}>
        <Text style={styles.sectionTitle}>Destaque do Cardápio</Text>
        <View style={styles.menuCard}>
          <Image source={{ uri: itemDestaque.imagem }} style={styles.menuImage} />
          <View style={styles.menuInfo}>
            <Text style={styles.menuName}>{itemDestaque.nome}</Text>
            <Text style={styles.menuDescription}>{itemDestaque.descricao}</Text>
            <Text style={styles.menuPrice}>R$ {itemDestaque.preco.toFixed(2)}</Text>
          </View>
        </View>
      </View>

      <View style={styles.footer}>
        <Button
          title="Ver Cardápio Completo"
          onPress={() => navigation.navigate('Home')}
        />
      </View>
    </ScrollView>
  );
}