import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Button,
  ActivityIndicator,
  Image,
  StyleSheet,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from './api';

const HomeScreen = ({ navigation }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  // Function to fetch current user data
  const fetchUserData = async () => {
    setLoading(true);
    try {
      // Ye call 'Access Token' use karegi.
      // Agar token expire hoga, to interceptor automatically refresh karega
      const response = await api.get('/auth/me');
      setUser(response.data);
    } catch (error) {
      console.log('Error fetching data:', error);
      // Agar sab fail ho jaye to Logout
      handleLogout();
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserData();
  }, []);

  const handleLogout = async () => {
    await AsyncStorage.clear();
    navigation.reset({
      index: 0,
      routes: [{ name: 'Login' }],
    });
  };

  return (
    <View style={styles.container}>
      {loading ? (
        <ActivityIndicator size="large" color="#0000ff" />
      ) : user ? (
        <>
          <Image source={{ uri: user.image }} style={styles.profileImg} />
          <Text style={styles.text}>
            Welcome, {user.firstName} {user.lastName}
          </Text>
          <Text>{user.gender}</Text>
          <Text style={styles.email}>{user.email}</Text>

          <View style={styles.btnContainer}>
            <Button
              title="Refresh Data (Check Token)"
              onPress={fetchUserData}
            />
          </View>

          <Button title="Logout" color="red" onPress={handleLogout} />
        </>
      ) : (
        <Text>No Data Found</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  profileImg: { width: 100, height: 100, borderRadius: 50, marginBottom: 20 },
  text: { fontSize: 20, fontWeight: 'bold' },
  email: { fontSize: 16, color: 'gray', marginBottom: 30 },
  btnContainer: { marginBottom: 15, width: '100%' },
});

export default HomeScreen;
