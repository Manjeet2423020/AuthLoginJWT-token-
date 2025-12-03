import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from './api'; // Hamari banayi hui api file

const LoginScreen = ({ navigation }) => {
  const [username, setUsername] = useState('emilys'); // DummyJSON ka default user
  const [password, setPassword] = useState('emilyspass');

  const handleLogin = async () => {
    try {
      // API call direct api file se
      const response = await api.post('/auth/login', {
        username: username,
        password: password,
        expiresInMins: 1, // Testing ke liye 1 min set kar rahe hain taaki jaldi expire ho
      });

      const { accessToken, refreshToken, ...userData } = response.data;

      // Tokens aur User data storage mein save karo
      await AsyncStorage.setItem('accessToken', accessToken);
      await AsyncStorage.setItem('refreshToken', refreshToken);
      await AsyncStorage.setItem('userData', JSON.stringify(userData));

      Alert.alert('Success', 'Login successfully!');

      // Home Screen par bhej do aur purani screens hata do (Reset)
      navigation.reset({
        index: 0,
        routes: [{ name: 'Home' }],
      });
    } catch (error) {
      console.log(error);
      Alert.alert('Error', 'Login Failed! Username check karo.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome Login Page</Text>
      <TextInput
        style={styles.input}
        placeholder="Username"
        value={username}
        onChangeText={setUsername}
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        value={password}
        secureTextEntry
        onChangeText={setPassword}
      />
      <Button title="Login" onPress={handleLogin} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: 'gray',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 15,
    borderRadius: 5,
  },
});

export default LoginScreen;
