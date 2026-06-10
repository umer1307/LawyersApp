import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ImageBackground, Modal, Pressable, Animated, Easing } from 'react-native';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation, useFocusEffect } from '@react-navigation/native';

const MainHomeScreen = ({ navigation }) => {
  
  const [modalVisible, setModalVisible] = React.useState(false);
  const [action, setAction] = React.useState('');
  const scaleValue = React.useRef(new Animated.Value(0.8)).current;
  const fadeInValue = React.useRef(new Animated.Value(0)).current;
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

  // AsyncStorage.getItem('token').then(res => {
  //   if(res){
  //     console.log(res);
      
  //   }
  // })

  const handleButtonPress = (actionType) => {
    setAction(actionType);
    setModalVisible(true);
    Animated.parallel([
      Animated.spring(scaleValue, {
        toValue: 1,
        friction: 8,
        useNativeDriver: true,
      }),
      Animated.timing(fadeInValue, {
        toValue: 1,
        duration: 500,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleCloseModal = () => {
    Animated.timing(scaleValue, {
      toValue: 0.8,
      duration: 300,
      useNativeDriver: true,
    }).start(() => setModalVisible(false));
  };

  const handleNavigate = (type) => {
    handleCloseModal();
    if (action === 'Create Account') {
      if (type === 'Client') {
        navigation.navigate('CreateAccountClient');
      } else if (type === 'Lawyer') {
        navigation.navigate('CreateAccountLawyer');
      }
    } else if (action === 'Login') {
      if (type === 'Client') {
        navigation.navigate('LoginClient');
      } else if (type === 'Lawyer') {
        navigation.navigate('LoginLawyer');
      }
    }
  };

  return (
    <BlurView intensity={60} style={styles.background}>
      <ImageBackground
        source={require('../assets/hbg.jpg')}
        style={styles.imageBackground}
      >
        <View style={styles.container}>
          <Text style={styles.title}>Welcome to Lawyer Service</Text>
          <TouchableOpacity
            style={styles.button}
            onPress={() => handleButtonPress('Create Account')}
          >
            <Text style={styles.buttonText}>Create Account</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.button}
            onPress={() => handleButtonPress('Login')}
          >
            <Text style={styles.buttonText}>Login</Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>
      {modalVisible && (
        <Modal
          animationType="none"
          transparent={true}
          visible={modalVisible}
          onRequestClose={handleCloseModal}
        >
          <BlurView intensity={60} style={styles.modalBackground}>
            <Animated.View style={[styles.modalView, { transform: [{ scale: scaleValue }], opacity: fadeInValue }]}>
              <TouchableOpacity style={styles.closeButton} onPress={handleCloseModal}>
                <Ionicons name="close-circle-outline" size={36} color="#333" />
              </TouchableOpacity>
              <Text style={styles.modalText}>
                Select your role to proceed:
                {"\n\n"}
                As a Client, you can find and hire lawyers for your legal needs.
                {"\n\n"}
                As a Lawyer, you can offer your legal services to clients in need.
              </Text>
              <Pressable
                style={styles.modalButton}
                onPress={() => handleNavigate('Client')}
              >
                <Text style={styles.textStyle}>Client</Text>
              </Pressable>
              <Pressable
                style={styles.modalButton}
                onPress={() => handleNavigate('Lawyer')}
              >
                <Text style={styles.textStyle}>Lawyer</Text>
              </Pressable>
            </Animated.View>
          </BlurView>
        </Modal>
      )}
    </BlurView>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  imageBackground: {
    flex: 1,
    resizeMode: 'cover',
    justifyContent: 'center',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 40,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    borderRadius: 20,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
    textAlign: 'center',
    fontFamily: 'sans-serif-medium',
    marginBottom: '100%',
  },
  
  button: {
    backgroundColor: '#ff6347',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 30,
    marginTop:  '5%',
    width: '80%',
    elevation: 5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    fontFamily: 'sans-serif-medium',
  },
  modalBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalView: {
    width: '80%',
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 35,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalButton: {
    backgroundColor: '#ff6347',
    borderRadius: 20,
    padding: 10,
    elevation: 2,
    marginTop: 10,
    width: '100%',
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
    fontFamily: 'sans-serif-medium',
  },
  modalText: {
    marginBottom: 20,
    textAlign: 'center',
    fontFamily: 'sans-serif-medium',
  },
  closeButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: 'transparent',
    zIndex: 999,
  },
});

export default MainHomeScreen;
