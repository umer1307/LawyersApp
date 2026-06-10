import React, { useState, useCallback, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Modal, Animated, Alert } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import { Picker } from '@react-native-picker/picker';
import axios from 'axios';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const CreateAccountClientScreen = ({ navigation }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [dob, setDob] = useState('');
  // const [role, setRole] = useState('');
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [error, setError] = useState(null);
  const [modalAnimation] = useState(new Animated.Value(0));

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

  

  const handleCreateAccount = useCallback(async () => {
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!validateEmail(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!validatePassword(password.trim())) {
      setError('Password must contain at least one special character and one numeric digit.');
      return;
    }
    if (!validatePhoneNumber(phone.trim())) {
      setError('Please enter a valid phone number (e.g., +92xxxxxxxxxx).');
      return;
    }
    if (!dob.trim()) {
      setError('Please select your date of birth.');
      return;
    }
    const userData = {
      name,
      email,
      password,
      phone,
      dob
    };
    
    try {
      let res = await axios.post('https://lawyers-api-e3c5345b435f.herokuapp.com/api/client/signup', userData);
      Alert.alert('Success', 'Account created successfully!', [
      { text: 'Login Now!', onPress: () => navigation.navigate('LoginClient') }, // Navigate to ClientMainScreen
       ]);
      
    } catch (error) {
      console.log(error);
    }
    
  }, [name, email, password, phone, dob, navigation]);

  const showDatePicker = () => {
    setDatePickerVisibility(true);
  };

  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };

  const handleConfirm = (date) => {
    setDob(date.toDateString());
    hideDatePicker();
  };

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePassword = (password) => {
    const passwordRegex = /^(?=.*[!@#$%^&*])(?=.*\d)[a-zA-Z\d!@#$%^&*]{8,}$/;
    return passwordRegex.test(password);
  };

  const validatePhoneNumber = (phoneNumber) => {
    const phoneRegex = /^\+92[0-9]{10}$/;
    return phoneRegex.test(phoneNumber);
  };

  useEffect(() => {
    if (error) {
      Animated.timing(modalAnimation, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(modalAnimation, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
    }
  }, [error, modalAnimation]);

  const modalOpacity = modalAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
  });

  const modalScale = modalAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: [0.8, 1],
  });

  return (
    <View style={styles.container}>
      <MaterialCommunityIcons name="account-plus" size={100} color="#ff6347" style={styles.icon} />
      <Text style={styles.title}>Create Account</Text>
      
      <View style={[styles.inputContainer, { borderColor: name ? '#ff6347' : '#ccc' }]}>
        <MaterialCommunityIcons name="account" size={20} color="#777" style={styles.inputIcon} />
        <TextInput
          style={styles.input}
          placeholder="Name"
          value={name}
          onChangeText={setName}
        />
      </View>
      
      <View style={[styles.inputContainer, { borderColor: email ? '#ff6347' : '#ccc' }]}>
        <MaterialCommunityIcons name="email" size={20} color="#777" style={styles.inputIcon} />
        <TextInput
          style={styles.input}
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
      </View>
      
      <View style={[styles.inputContainer, { borderColor: password ? '#ff6347' : '#ccc' }]}>
        <MaterialCommunityIcons name="lock" size={20} color="#777" style={styles.inputIcon} />
        <TextInput
          style={styles.input}
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
      </View>

      <View style={[styles.inputContainer, { borderColor: phone ? '#ff6347' : '#ccc' }]}>
        <MaterialCommunityIcons name="phone" size={20} color="#777" style={styles.inputIcon} />
        <TextInput
          style={styles.input}
          placeholder="Phone Number"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
        />
      </View>

      <TouchableOpacity style={[styles.inputContainer, { borderColor: dob ? '#ff6347' : '#ccc' }]} onPress={showDatePicker}>
        <MaterialCommunityIcons name="calendar" size={20} color="#777" style={styles.inputIcon} />
        <Text style={styles.input}>{dob || 'Date of Birth'}</Text>
      </TouchableOpacity>
      <DateTimePickerModal
        isVisible={isDatePickerVisible}
        mode="date"
        onConfirm={handleConfirm}
        onCancel={hideDatePicker}
      />
      
      {/* <View style={[styles.inputContainer, { borderColor: role ? '#ff6347' : '#ccc' }]}>
        <MaterialCommunityIcons name="account-check" size={20} color="#777" style={styles.inputIcon} />
        <Picker
          selectedValue={role}
          style={styles.picker}
          onValueChange={(itemValue) => setRole(itemValue)}
        >
          <Picker.Item label="Select Role" value="" />
          <Picker.Item label="Lawyer" value="Lawyer" />
          <Picker.Item label="Client" value="Client" />
        </Picker>
      </View> */}
      
      <TouchableOpacity style={styles.button} onPress={handleCreateAccount}>
        <Text style={styles.buttonText}>Create Account</Text>
      </TouchableOpacity>

      <Modal
        transparent={true}
        animationType="none"
        visible={!!error}
        onRequestClose={() => setError(null)}
      >
        <View style={styles.modalContainer}>
          <Animated.View style={[styles.modalContent, { opacity: modalOpacity, transform: [{ scale: modalScale }] }]}>
            <Text style={styles.errorTitle}>Error</Text>
            <Text style={styles.errorMessage}>{error}</Text>
            <TouchableOpacity style={styles.modalButton} onPress={() => setError(null)}>
              <Text style={styles.modalButtonText}>OK</Text>
            </TouchableOpacity>
          </Animated.View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    backgroundColor: '#f2f2f2',
  },
  icon: {
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginBottom: 15,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    height: 40,
    color: '#333',
  },
  picker: {
    flex: 1,
    height: 40,
    color: '#333',
  },
  button: {
    width: '100%',
    backgroundColor: '#ff6347',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    width: '80%',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
  errorTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#ff6347',
  },
  errorMessage: {
    fontSize: 16,
    color: '#333',
    marginBottom: 20,
    textAlign: 'center',
  },
  modalButton: {
    backgroundColor: '#ff6347',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
  },
  modalButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default CreateAccountClientScreen;
