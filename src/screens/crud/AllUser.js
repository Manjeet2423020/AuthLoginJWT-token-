import { View, Text, FlatList, StyleSheet } from 'react-native';
import React, { useEffect, useState } from 'react';
import { getAllUsers } from './api';

const AllUser = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);

    try {
      const usersData = await getAllUsers();
      if (Array.isArray(usersData)) {
        setUsers(usersData);
      } else {
        throw new Error('Server returned invalid data format.');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  // --- conditional rendering ka code

  if (loading) {
    return (
      <View style={styles.center}>
        <Text>Fetching Users...</Text>
      </View>
    );
  }
  if (error) {
    return (
      <View style={styles.center}>
        <Text style={{ color: 'red' }}>Error loading users:{error}</Text>
      </View>
    );
  }
  if (users.length === 0) {
    return (
      <View style={styles.center}>
        <Text>No users found. Start adding data!</Text>
      </View>
    );
  }
  return (
    <View style={styles.container}>
      <Text>All Registered Users</Text>
      <FlatList
        data={users}
        keyExtractor={item => item.email}
        renderItem={({ item }) => (
          <View style={StyleSheet.userItem}>
            <Text style={styles.name}>
              {item.firstName} {item.lastName}
            </Text>
            <Text style={styles.detail}>Email.{item.email}</Text>
            <Text style={styles.detail}>Age: {item.age}</Text>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 30,
    paddingHorizontal: 15,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  userItem: {
    padding: 15,
    borderBottomWith: 1,
    borderBottomcolor: '#f9f9f9',
    marginBottom: 8,
    borderRadius: 5,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
  },
});
export default AllUser;
