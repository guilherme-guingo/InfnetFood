import React from 'react';
import { TextInput } from 'react-native';
import { styles } from './style.jsx';

export default function Input({ style, ...props }) {
  return (
    <TextInput
      style={[styles.input, style]}
      placeholderTextColor="#7f8fa6"
      {...props}
    />
  );
}