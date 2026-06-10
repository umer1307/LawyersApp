// AppNavigator.js

import * as React from 'react';
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import OnboardingScreen1 from '../screens/OnboardingScreen1';
import OnboardingScreen2 from '../screens/OnboardingScreen2';
import HomeScreen from '../screens/HomeScreen';
import CreateAccountClientScreen from '../screens/CreateAccountClientScreen';
import CreateAccountLawyerScreen from '../screens/CreateAccountLawyerScreen';
import LoginClientScreen from '../screens/LoginClientScreen';
import LoginLawyerScreen from '../screens/LoginLawyerScreen';
import LawyerHomeScreen from '../screens/LawyerHomeScreen';
import CaseManagementScreen from '../screens/CaseManagementScreen';
import ClientCommunicationScreen from '../screens/ClientCommunicationScreen';
import LegalResearchScreen from '../screens/LegalResearchScreen';
import DocumentManagementScreen from '../screens/DocumentManagementScreen';
import PerformanceAnalyticsScreen from '../screens/PerformanceAnalyticsScreen';
import WelcomeScreen from '../screens/WelcomeScreen';
import ChatScreen from '../screens/ChatScreen'; 
import ClientMainScreen from '../screens/ClientMainScreen';
import Legal from '../screens/clientscreens/Legal';
import HomeNext from '../screens/clientscreens/HomeNext';
import SearchScreen from '../screens/clientscreens/SearchScreen';
import MyCases from '../screens/clientscreens/MyCases';
import CurrentAppointments from '../screens/clientscreens/CurrentAppointments';
import FAQ from '../screens/clientscreens/FAQ';
import Policy from '../screens/clientscreens/Policy';
import Information from '../screens/clientscreens/Information';
import BookingFormScreen from '../screens/clientscreens/BookingFormScreen';
import AsyncStorage from '@react-native-async-storage/async-storage';
import MainHomeScreen from '../screens/HomeScreen';

const Stack = createNativeStackNavigator();


function AppNavigator() {
  const navigator = useNavigation();
  const [loginCheck, setLoginCheck] = React.useState(null);

  const checkLoginNav = async ()=>{

   let token = await AsyncStorage.getItem('token');
   setLoginCheck(token);
    if(token){
       AsyncStorage.getItem('role').then(res => {
      if(res == 'c'){
         navigator.navigate('ClientMainScreen')
      }
      if(res == 'l'){
         navigator.navigate('LawyerHomeScreen')
      }
    });
   }
  }

  AsyncStorage.getItem('role').then(res => {
    if(res == 'c'){
       navigator.navigate('ClientMainScreen')
    }
    if(res == 'l'){
       navigator.navigate('LawyerHomeScreen')
    }
  });


  React.useEffect(()=>{
      checkLoginNav();
  }, [loginCheck]);

  return (
    <>
      <Stack.Navigator
        initialRouteName="Onboarding1"
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
        }}
      >
        {<Stack.Screen name="Onboarding1" component={OnboardingScreen1} />}
        {<Stack.Screen name="Onboarding2" component={OnboardingScreen2} />}
        {<Stack.Screen name="Home" component={HomeScreen} />}
        {<Stack.Screen name="MainHomeScreen" component={MainHomeScreen} />}
        {<Stack.Screen name="CreateAccountClient" component={CreateAccountClientScreen} />}
        {<Stack.Screen name="CreateAccountLawyer" component={CreateAccountLawyerScreen} />}
        {<Stack.Screen name="LoginClient" component={LoginClientScreen} />}
        {<Stack.Screen name="LoginLawyer" component={LoginLawyerScreen} />}
        <Stack.Screen name="LawyerHomeScreen" component={LawyerHomeScreen} />
        <Stack.Screen name="CaseManagement" component={CaseManagementScreen} />
        <Stack.Screen name="ClientCommunication" component={ClientCommunicationScreen} />
        <Stack.Screen name="LegalResearch" component={LegalResearchScreen} />
        <Stack.Screen name="DocumentManagement" component={DocumentManagementScreen} />
        <Stack.Screen name="PerformanceAnalytics" component={PerformanceAnalyticsScreen} />
        <Stack.Screen name="WelcomeScreen" component={WelcomeScreen} />
        <Stack.Screen name="ChatScreen" component={ChatScreen} />
        <Stack.Screen name="ClientMainScreen" component={ClientMainScreen} />
        <Stack.Screen name="Legal" component={Legal} />
        <Stack.Screen name="HomeNext" component={HomeNext} />
        <Stack.Screen name="SearchScreen" component={SearchScreen} />
        <Stack.Screen name="MyCases" component={MyCases} />
        <Stack.Screen name="CurrentAppointments" component={CurrentAppointments} />
        <Stack.Screen name="FAQ" component={FAQ} />
        <Stack.Screen name="Policy" component={Policy} />
        <Stack.Screen name="Information" component={Information} />
        <Stack.Screen name="BookingFormScreen" component={BookingFormScreen} />
      </Stack.Navigator>
    </>
  );
}

export default AppNavigator;
