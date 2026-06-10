import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Svg, Path } from 'react-native-svg';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Import your icon image
import IconImage from '../assets/onb2.png';

const OnboardingScreen1 = ({ navigation }) => {
  const navigator = useNavigation();
  useFocusEffect(()=>{
    AsyncStorage.getItem('token').then(res => {
      if(res){
          navigator.navigate('ClientMainScreen')
      }
    })
    AsyncStorage.getItem('role').then(res => {
      if(res == 'c'){
         navigator.navigate('ClientMainScreen')
      }
      if(res == 'l'){
         navigator.navigate('LawyerHomeScreen')
      }
    }, []);
  })
  
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#D3D3D3', '#FF7F50']} 
        style={styles.topContainer}
      >
        {/* Add the icon image here */}
        <Image source={IconImage} style={styles.icon} />
      </LinearGradient>
      <Svg height="70%" width="100%" viewBox="0 0 1440 320" style={styles.curve}>
        <Path fill="#ffffff" d="M0,160L1440,224L1440,320L0,320Z" />
      </Svg>
      <View style={styles.bottomContainer}>
        <Text style={styles.title}>Effortless Appointment Scheduling!</Text>
        <Text style={styles.description}>
        Seamlessly book appointments with skilled attorneys. Simplify your legal journey with our App.
        </Text>
        <View style={styles.dotContainer}>
          <View style={styles.dot} />
          <View style={[styles.dot, styles.activeDot]} />
        </View>
      </View>
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.skipButton}
          onPress={() => navigation.navigate('Home')}
        >
          <Text style={styles.skipButtonText}>Skip</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Home')}
        >
          <Text style={styles.buttonText}>Next</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bottomContainer: {
    flex: 1,
    backgroundColor: '#fff',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingHorizontal: 20,
    alignItems: 'center',
    paddingTop: 50,
    marginTop: -30, // Adjust to fit the curve better
  },
  curve: {
    position: 'absolute',
    top: '40%', // Adjusted to move the curve lower
    width: '100%',
  },
  icon: {
    width: 300, 
    height: 300, 
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#192f6a',
    marginBottom: 20,
    alignSelf: 'center',
    justifyContent: 'center',
  },
  description: {
    fontSize: 16,
    color: '#192f6a',
    textAlign: 'center',
    marginBottom: 40,
  },
  dotContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#ccc',
    marginHorizontal: 5,
  },
  activeDot: {
    backgroundColor: '#FF6347',
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 20,
  },
  button: {
    backgroundColor: '#ff6347',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 25,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  skipButton: {
    backgroundColor: 'transparent',
    borderColor: '#ff6347',
    borderWidth: 2,
    paddingVertical: 8,
    paddingHorizontal: 18,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  skipButtonText: {
    color: '#ff6347',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default OnboardingScreen1;
