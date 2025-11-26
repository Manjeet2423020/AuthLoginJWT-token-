import { View, Text, ScrollView } from 'react-native';
import React, { useState, useEffect } from 'react';
// import { ScrollView } from 'react-native-gesture-handler';
import { SafeAreaView } from 'react-native-safe-area-context';

const ListWithApiData = () => {
  const [data, setData] = useState([]);

  const getAPIData = async () => {
    const url = 'https://fakestoreapi.com/products';
    let result = await fetch(url);
    result = await result.json();
    setData(result);
  };

  useEffect(() => {
    getAPIData();
  }, []);

  // main change now --- multiple data call in scrollView

  return (
    <SafeAreaView>
      <ScrollView>
        <View>
          <Text style={{ fontSize: 20, color: 'white', padding: 10 }}>
            ListWithApiData
          </Text>
          {data.length
            ? data.map(item => (
                <View>
                  <Text
                    style={{
                      fontSize: 20,
                      color: 'white',
                      padding: 20,
                      backgroundColor: 'grey',
                    }}
                  >
                    Id:{item.id}
                  </Text>
                  <Text style={{ fontSize: 20, color: 'white' }}>
                    Title:{item.title}
                  </Text>
                  <Text
                    style={{
                      fontSize: 20,
                      color: 'white',
                      backgroundColor: 'red',
                    }}
                  >
                    Prize:{item.price}
                  </Text>
                  <Text
                    style={{
                      fontSize: 20,
                      color: 'white',
                      paddingBlock: 20,
                      backgroundColor: '#a86832',
                    }}
                  >
                    Description:{item.description}
                  </Text>
                </View>
              ))
            : null}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ListWithApiData;
