import React, { useEffect, useState, useReducer } from 'react';
import { createMaterialBottomTabNavigator } from '@react-navigation/material-bottom-tabs';
import { Provider as PaperProvider } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import WelcomeScreen from './WelcomeScreen';
import AppointmentScreen from './AppointmentScreen';
import NotificationScreen from './NotificationScreen'; // Import the new screen
import ProfileScreen from './ProfileScreen';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

const Tab = createMaterialBottomTabNavigator();

function MyTabs() {
  let [userData, setUserData] = useState({});
  const getUserData = async ()=>{
    const token = await AsyncStorage.getItem('token');
    axios.post('https://lawyers-api-e3c5345b435f.herokuapp.com/api/lawyer', {token}).then(res =>{
      setUserData(res.data);
      console.log('heh');
      
    })
  }
  useEffect(()=>{
    getUserData();
  },[]);
  
  
  
  return (
    <Tab.Navigator
      initialRouteName="Welcome"
      activeColor="#f0edf6"
      inactiveColor="#3e2465"
      barStyle={{ backgroundColor: '#ff6347' }}
    >
      <Tab.Screen
        name="Welcome"
        children={()=> <WelcomeScreen user={{ name: userData?.name, specialization: userData?.specialization, profilePic: null }} />}
        options={{
          tabBarLabel: 'Welcome',
          tabBarIcon: ({ color }) => (
            <Icon name="home" color={color} size={24} />
          ),
        }}
      />
      <Tab.Screen
        name="Appointment"
        component={AppointmentScreen}
        options={{
          tabBarLabel: 'Appointment',
          tabBarIcon: ({ color }) => (
            <Icon name="calendar-check" color={color} size={24} />
          ),
        }}
      />
      <Tab.Screen
        name="Notification" // Changed the name to Notification
        component={NotificationScreen} // Assigned the new screen component
        options={{
          tabBarLabel: 'Notification',
          tabBarIcon: ({ color }) => (
            <Icon name="bell" color={color} size={24} /> // Changed the icon to bell
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: ({ color }) => (
            <Icon name="account" color={color} size={24} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export default function MainScreen() {
  return (
    <PaperProvider>
      <MyTabs />
    </PaperProvider>
  );
}
