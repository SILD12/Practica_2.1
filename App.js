import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert, StyleSheet } from 'react-native';
import HeaderFlex from './components/HeaderFlex';

export default function App() {
  console.log('Render App');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authenticated, setAuthenticated] = useState(false);

  const handleSignIn = () => {
    if (email.trim() === '' || password.trim() === '') {
      Alert.alert('Error', 'Por favor ingresa correo y contraseña');
      return;
    }
    setAuthenticated(true);
    Alert.alert('Autenticado', 'El usuario ha sido autenticado');
    console.log('Usuario autenticado:', email);
  };

  return (
    <View style={styles.container}>
      <HeaderFlex name="Sharon López" />
      <View style={styles.loginBox}>
        <Text style={styles.title}>
          {authenticated ? 'Hola!' : 'Inicia sesión'}
        </Text>
        <TextInput
          placeholder="Correo"
          value={email}
          onChangeText={setEmail}
          style={styles.input}
          keyboardType="email-address"
        />
        <TextInput
          placeholder="Contraseña"
          value={password}
          onChangeText={setPassword}
          style={styles.input}
          secureTextEntry
        />
        <Button title="Sign In" onPress={handleSignIn} disabled={authenticated} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  loginBox: { flex: 1, padding: 20 },
  title: { fontSize: 20, marginBottom: 12, textAlign: 'center' },
  input: {
    height: 48,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 10,
    marginBottom: 12,
  },
});
