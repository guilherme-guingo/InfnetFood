import React, { useState, useContext } from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { CartContext } from '../../context/CartContext.jsx';
import Input from '../../components/Input/index.jsx';
import Button from '../../components/Button/index.jsx';
import { styles } from './style.jsx';

export default function Checkout({ navigation }) {
  const { total, limparCarrinho } = useContext(CartContext);
  
  const [cep, setCep] = useState('');
  const [rua, setRua] = useState('');
  const [numero, setNumero] = useState('');
  const [bairro, setBairro] = useState('');
  const [cidade, setCidade] = useState('');
  const [pagamento, setPagamento] = useState('');
  const [error, setError] = useState('');
  const [loadingCep, setLoadingCep] = useState(false);

  const buscarCEP = async (cepDigitado) => {
    setCep(cepDigitado);
    const cepLimpo = cepDigitado.replace(/\D/g, '');
    
    if (cepLimpo.length === 8) {
      setLoadingCep(true);
      setError('');
      
      try {
        const response = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);
        const data = await response.json();
        
        if (data.erro) {
          setError('CEP não encontrado na base de dados.');
        } else {
          setRua(data.logradouro || '');
          setBairro(data.bairro || '');
          setCidade(data.localidade || '');
        }
      } catch (err) {
        setError('Falha na comunicação com o servidor de CEP.');
      } finally {
        setLoadingCep(false);
      }
    }
  };

  const handleFinalizar = () => {
    if (!rua || !numero || !cep) {
      setError('Por favor, preencha os dados completos de entrega.');
      return;
    }
    if (!pagamento) {
      setError('Por favor, selecione uma forma de pagamento.');
      return;
    }

    setError('');
    limparCarrinho();
    navigation.navigate('Home', { pedidoConfirmado: true });
  };

  const OptionPagamento = ({ tipo, titulo }) => (
    <TouchableOpacity 
      style={[styles.paymentOption, pagamento === tipo && styles.paymentOptionSelected]}
      onPress={() => { setPagamento(tipo); setError(''); }}
    >
      <Text style={[styles.paymentText, pagamento === tipo && styles.paymentTextSelected]}>
        {titulo}
      </Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.content}>
        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        <Text style={styles.sectionTitle}>Endereço de Entrega</Text>
        
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <Input 
            placeholder="Digite o CEP" 
            value={cep} 
            onChangeText={buscarCEP} 
            keyboardType="numeric"
            maxLength={8}
            style={{ flex: 1 }} 
          />
          {loadingCep && <ActivityIndicator size="small" color="#e84118" style={{ marginBottom: 16 }} />}
        </View>

        <Input 
          placeholder="Rua / Avenida" 
          value={rua} 
          onChangeText={(t) => { setRua(t); setError(''); }} 
        />
        
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <Input 
            placeholder="Número" 
            value={numero} 
            onChangeText={(t) => { setNumero(t); setError(''); }} 
            keyboardType="numeric" 
            style={{ flex: 1 }} 
          />
          <Input 
            placeholder="Complemento" 
            style={{ flex: 1 }} 
          />
        </View>

        <View style={{ flexDirection: 'row', gap: 10 }}>
          <Input 
            placeholder="Bairro" 
            value={bairro} 
            onChangeText={setBairro} 
            style={{ flex: 1 }} 
          />
          <Input 
            placeholder="Cidade" 
            value={cidade} 
            onChangeText={setCidade} 
            style={{ flex: 1 }} 
          />
        </View>

        <Text style={styles.sectionTitle}>Forma de Pagamento</Text>
        <View style={styles.paymentContainer}>
          <OptionPagamento tipo="pix" titulo="Pix" />
          <OptionPagamento tipo="cartao" titulo="Cartão" />
          <OptionPagamento tipo="dinheiro" titulo="Dinheiro" />
        </View>

        <View style={styles.summaryContainer}>
          <Text style={styles.totalText}>Total a pagar:</Text>
          <Text style={styles.totalValue}>R$ {total.toFixed(2)}</Text>
        </View>

        <Button title="Confirmar Pedido" onPress={handleFinalizar} />
      </View>
    </ScrollView>
  );
}