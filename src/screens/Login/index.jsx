import React, { useState, useContext } from 'react';
import { View, Text } from 'react-native';
import Input from '../../components/Input/index.jsx';
import Button from '../../components/Button/index.jsx';
import { AuthContext } from '../../context/AuthContext.jsx';
import { styles } from './style.jsx';

export default function Login({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { loginContext } = useContext(AuthContext);

  const handleLogin = () => {
    if (!email || !password) {
      setError('Por favor, preencha e-mail e senha.');
      return;
    }

    if (email === 'admin@admin.com' && password === 'admin123') {
      setError('');
      loginContext(email);
      navigation.replace('Home');
    } else if (email && password) {
      setError('');
      loginContext(email);
      navigation.replace('Home');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>🍔 InfnetFood</Text>
      <Text style={styles.subtitle}>Faça login para pedir seu lanche</Text>

      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      <Input
        placeholder="E-mail"
        value={email}
        onChangeText={(text) => { setEmail(text); setError(''); }}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <Input
        placeholder="Senha"
        value={password}
        onChangeText={(text) => { setPassword(text); setError(''); }}
        secureTextEntry
      />

      <Button title="Entrar" onPress={handleLogin} />
    </View>
  );
}