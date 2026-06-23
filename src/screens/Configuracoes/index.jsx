import React, { useContext } from 'react';
import { View, Text, Switch } from 'react-native';
import { ThemeContext } from '../../context/ThemeContext.jsx';
import { styles } from './style.jsx';

export default function Configuracoes() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={[styles.settingRow, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
        <Text style={[styles.settingText, { color: theme.colors.text }]}>
          Modo Escuro (Dark Mode)
        </Text>
        <Switch
          trackColor={{ false: '#7f8fa6', true: '#e84118' }}
          thumbColor={theme.isDarkMode ? '#ffffff' : '#f4f3f4'}
          onValueChange={toggleTheme}
          value={theme.isDarkMode}
        />
      </View>

      <Text style={[styles.description, { color: theme.colors.text }]}>
        Ative o switch acima para testar o estado local gerenciando as cores da tela.
      </Text>
    </View>
  );
}