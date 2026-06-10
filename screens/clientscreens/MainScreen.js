import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createMaterialBottomTabNavigator } from '@react-navigation/material-bottom-tabs';
import { Provider as PaperProvider } from 'react-native-paper';
import { IconButton } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import ClientHome from '../Screens/ClientHome';
import SearchScreen from '../Screens/SearchScreen';
import NotificationScreen from '../Screens/NotificationScreen';
import ProfileScreen from '../Screens/ProfileScreen';
import { StyleSheet } from 'react-native';
import HomeNext from '../Screens/HomeNext';
import ChatScreen from '../Screens/ChatScreen';


// Create stack and bottom tab navigators
const Tab = createMaterialBottomTabNavigator();
const Stack = createNativeStackNavigator();



function HomeStack({ navigation }) {
 
  const navigateToNext = () => {
    navigation.navigate('ChatScreen');
  };

  return (
    <Stack.Navigator>
      <Stack.Screen
        name="HomeClient"  component={ClientHome}  options={{
          headerTitle: 'Home',
          headerRight: () => (
            <IconButton
            icon="message-outline"
            color="#fff"
            onPress={navigateToNext}
          />
          ),
          headerStyle: {
          //  backgroundColor: '#4c669f',(here i can add hear background and all editing)
          },
         // headerTintColor: '#fff',
        }}
      />
      <Stack.Screen
        name="ChatScreen"
        component={ChatScreen}
       
        options={{
          headerShown:true,
          headerTitle: 'ChatScreen' }}// its header not displaying any problem maybe 
      />
    </Stack.Navigator>
  );
}



function SearchStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="HomeSearch" component={SearchScreen} options={{ headerShown: true, title: 'Search' }} />
    </Stack.Navigator>
  );
}

function NotificationStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="HomeNotification" component={NotificationScreen} options={{ headerShown: true, title: 'Notifications' }} />
    </Stack.Navigator>
  );
}

function ProfileStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="HomeProfile" component={ProfileScreen} options={{ headerShown: true, title: 'Profile' }} />
    </Stack.Navigator>
  );
}

function BottomTabNavigator() {
  return (
    <Tab.Navigator
      initialRouteName="ClientHome"
      activeColor="#f0edf6"
      inactiveColor="#3e2465"
      barStyle={{ backgroundColor: '#ff6347' }}
    >
      <Tab.Screen 
        name="ClientHome" 
        component={HomeStack} 
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ color }) => (
            <Icon name="home" color={color} size={26} />
          ),
  
        }}
      />
      <Tab.Screen 
        name="SearchScreen" 
        component={SearchStack} 
        options={{
          tabBarLabel: 'Search',
          tabBarIcon: ({ color }) => (
            <Icon name="magnify" color={color} size={26} />
          ),
        
          tabBarColor: '#4c669f', // Active color
        }}
      />
      <Tab.Screen 
        name="NotificationScreen" 
        component={NotificationStack} 
        options={{
          tabBarLabel: 'Notifications',
          tabBarIcon: ({ color }) => (
            <Icon name="bell" color={color} size={26} />
          ),
        }}
      />
      <Tab.Screen 
        name="ProfileScreen" 
        component={ProfileStack} 
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: ({ color }) => (
            <Icon name="account" color={color} size={26} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export default function MainScreen() {
  return (
    <PaperProvider>
      <BottomTabNavigator />
    </PaperProvider>
  );
}

// Style your screen components
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 24,
  },
});


