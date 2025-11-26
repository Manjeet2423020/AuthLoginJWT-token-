import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import React, { useState } from 'react';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { createUser } from './api';

const CrudCreate = () => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [age, setAge] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!firstName || !lastName || !age || !email) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }
    try {
      setLoading(true);

      const data = await createUser({
        firstName,
        lastName,
        age: Number(age),
        email,
      });

      console.log('API response:', data);
      Alert.alert('Success', 'User created successfully');

      setFirstName('');
      setLastName('');
      setAge('');
      setEmail('');
    } catch (err) {
      console.log('API error:', err);
      Alert.alert('Error', err.message);
    } finally {
      setLoading(false);
    }

    // console.log('Submitted details:', email, firstName, lastName, age);
    // alert(`submit details- ${firstName}`);
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: 'gray' }}>
        <View style={styles.container}>
          <Text style={styles.title}>Form page</Text>
          <Text style={styles.title}>Enter First Name</Text>
          <TextInput
            style={styles.input}
            placeholder="First Name"
            value={firstName}
            onChangeText={setFirstName}
          ></TextInput>
          <Text style={styles.title}>Enter last name</Text>
          <TextInput
            style={styles.input}
            placeholder="Last Name"
            value={lastName}
            onChangeText={setLastName}
          ></TextInput>
          <Text style={styles.title}>Enter age</Text>
          <TextInput
            style={styles.input}
            placeholder="age"
            keyboardType="numeric"
            value={age}
            onChangeText={setAge}
          ></TextInput>
          <Text style={styles.title}>Enter email</Text>
          <TextInput
            style={styles.input}
            placeholder="email@gmail.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          ></TextInput>
          <Button title="Save" onPress={handleSubmit} />
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};
const styles = StyleSheet.create({
  input: {
    padding: 10,
    height: 40,
    borderColor: 'black',
    borderWidth: 1,
    marginBottom: 10,
    paddingHorizontal: 10,
    borderRadius: 5,
  },
  title: {
    fontSize: 20,
    color: 'white',
    padding: 10,
  },
});

export default CrudCreate;
