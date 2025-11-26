import { View, Text, StyleSheet, ImageBackgroundComponent } from 'react-native';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import CrudCreate from './CrudCreate';
import AllUser from './AllUser';
import { sortAndDeduplicateDiagnostics } from 'typescript';

function UserManagement() {
  return (
    <View>
      <Text>
        User Management
        <Text>user management hoga</Text>
      </Text>
    </View>
  );
}

function AllUsers() {
  return (
    <View>
      <Text>
        All users
        <Text>all users details hoga</Text>
      </Text>
    </View>
  );
}

const Tab = createBottomTabNavigator();

function MyTabs() {
  return (
    <Tab.Navigator

    // initialRouteName='CrudCreate'
    // screenOptions={({route}) =>({

    // })}
    >
      <Tab.Screen name="User Management" component={CrudCreate} />
      <Tab.Screen name="All User" component={AllUser} />
    </Tab.Navigator>
  );
}

const CrudNavigator = () => {
  return (
    <NavigationContainer>
      <MyTabs />
    </NavigationContainer>
  );
};

export default CrudNavigator;

const styles = StyleSheet.create({
  screen: {
    fles: 1,
    justifyContent: 'cneter',
    alignItems: 'cneter',
    backgroundColor: '#f0f0f0',
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  subText: {
    fontSize: 16,
    color: 'gray',
    marginTop: 8,
  },
});
