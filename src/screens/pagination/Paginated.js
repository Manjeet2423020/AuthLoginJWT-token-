import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import { FlashList } from '@shopify/flash-list';
import axios from 'axios';

// api or pagination configuration
const BASE_URL = 'https://dummyjson.com/users';
const ITEMS_PER_PAGE = 10;

const Paginated = () => {
  const [users, setUsers] = useState([]); // list me jo users dikhane hai
  const [loading, setLoading] = useState(false); // api call chal rahi hai ya nhe
  const [skip, setSkip] = useState(0); // (skip) ka mtlb kitna data skip karke next data do (1st-> skip 0) (2nd-> skip 10)
  const [total, setTotal] = useState(0); // API say total no. of users count (finding the last page)
  const [isInitialLoad, setIsInitialLoad] = useState(true); // first time data loading control

  // API ko call kerne ka logic
  const fetchUsers = async currentSkip => {
    if (loading || (currentSkip > 0 && currentSkip >= total)) return; // agar loading already chal rahi ho ya data end tak pohnch gaya ho to return ker do.

    setLoading(true);

    try {
      const API_URL = `${BASE_URL}?limit=${ITEMS_PER_PAGE}&skip=${currentSkip}`; // ek baar me kitne users chahiye(limit 10) or kitne users ko skip karna hai (pagination ke liye)
      const response = await axios.get(API_URL); // axios hit API url --- or API json form me data bhejegi or yeh data response.data me store ho jaye ga

      const newUsers = response.data.users; // api ke 10 users(new list)
      const totalCount = response.data.total; // total users kitne available hain

      setTotal(totalCount); // pehle pata chle ga ki kitna pages aur ban sakte hai or kb data load kerna hai or kbb bnd kerna hai

      setUsers(prevUsers => [...prevUsers, ...newUsers]); // purane page or new page ko combine kerna

      setSkip(currentSkip + ITEMS_PER_PAGE); // skip value ko update kerna
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
      setIsInitialLoad(false);
    }
  };

  // yeh function flashlist call kerta hai jab app last tak scroll kar dete ho.
  const loadMoreUsers = useCallback(() => {
    if (loading || (skip > 0 && skip >= total)) return;
    fetchUsers(skip);
  }, [loading, skip, total]);

  // screen load hote hi directly 10 users fetch ho jayenge.
  useEffect(() => {
    fetchUsers(0);
  }, []);

  // har ek user ke card ko design kerna
  const renderItem = ({ item }) => (
    <View style={styles.userCard}>
      <Text style={styles.titleText}>
        {item.firstName} {item.lastName}
      </Text>
      <Text style={styles.bodyText}>
        Age: {item.age} | Email: {item.email}
      </Text>
      <Text styles={styles.bodyText}>Username: {item.username}</Text>
    </View>
  );

  // yeh function list ke niche kya show kerna hai.
  const renderFooter = () => {
    const isLastPage = users.length >= total && total > 0; // check agar last page aagaya ho to...

    if (loading && !isLastPage) {
      // agar loading chal rahi hai or last page nahi hai tbb spinner show kargea..(loading icon)
      return (
        <View style={styles.footer}>
          <ActivityIndicator size="large" color="#0d142dff" />
        </View>
      );
    }
    if (isLastPage) {
      // agar data khatam ho gaya (last page)
      return (
        <View style={styles.footer}>
          <Text style={styles.footerText}>{total}</Text>
        </View>
      );
    }
    return null;
  };

  // Initial loading screen ( jab app first time open hoti hai)

  if (isInitialLoad && loading) {
    return (
      <View style={styles.initialLoading}>
        <ActivityIndicator size="large" color="#0e0f0eff" />
        <Text> Loading data...</Text>
      </View>
    );
  }
  return (
    <View style={styles.container}>
      <Text style={styles.header}> Total users {users.length}</Text>
      <FlashList
        data={users} // user ka aray pass kerta hai
        renderItem={renderItem} // flashlist har ek item ko show karne ke liye ye function call karega.
        keyExtractor={item => item.id.toString()} // har ek item ka unique key (string format me)
        onEndReached={loadMoreUsers} // yeh function triger hota hai jbb next 10 users load hote hai
        onEndReachedThreshold={0.5} // 50% scroll pay next page loading
        ListEmptyComponent={renderFooter}
        estimatedItemSize={100}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
    backgroundColor: '#f0f0f0',
  },
  header: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 10,
    color: '#333',
  },
  userCard: {
    backgroundColor: '#fff',
    padding: 15,
    marginHorizontal: 10,
    marginVertical: 6,
    borderRadius: 8,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    minHeight: 80,
  },
  titleText: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#8b0000',
  },
  bodyText: {
    fontSize: 14,
    color: '#555',
  },
  footer: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#777',
    fontStyle: 'italic',
  },
  initialLoading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 50,
  },
});

export default Paginated;
