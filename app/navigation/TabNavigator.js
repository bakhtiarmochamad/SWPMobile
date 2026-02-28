import * as React from 'react';
import { View, Text, Image } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Home from '../screens/home/Home';
import Profile from '../screens/profile/Profile';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function TabNavigator() {
  return (
    <Tab.Navigator
    initialRouteName="Home"
    
    screenOptions={{
      headerShown:false,
      tabBarActiveTintColor: '#007FE0',
      tabBarInactiveTintColor: '#878A99',
      tabBarStyle:{
        backgroundColor:'#F3F3F9',
        paddingHorizontal:20,
        paddingBottom:16,
        paddingTop:8,
        height:80,
        
      },
      tabBarLabelStyle:{
        fontSize:14,
        fontWeight:'500',
        lineHeight:20,
        // color:'#007FE0'
      },
    }}
  >
    <Tab.Screen
      name="Home"
      component={Home}
      options={{
        tabBarLabel: 'Home',
        tabBarIcon: ({ color, size }) => (
            <Image source={require('../../assets/icons/home-icon.png')} style={{ width: 24, height: 24 }} />
        ),
      }}
    />
    <Tab.Screen
      name="Profile"
      component={Profile}
      options={{
        tabBarLabel: 'Profil',
        tabBarIcon: ({ color, size }) => (
            <Image source={require('../../assets/icons/account-circle-line.png')} style={{ width: 24, height: 24 }} />
        ),
      }}
    />


  </Tab.Navigator>
  );
}

export default TabNavigator;