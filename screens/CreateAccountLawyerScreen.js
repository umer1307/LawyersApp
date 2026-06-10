import React, { useState, useCallback, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Modal, Animated, Alert, ScrollView } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import { Picker } from '@react-native-picker/picker';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation, useFocusEffect } from '@react-navigation/native';

const CreateAccountLawyerScreen = ({ navigation }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [phone, setPhone] = useState('+92');
  const [dob, setDob] = useState('');
  const [specialization, setSpecialization] = useState('');
  const [city, setCity] = useState('');
  // const [role, setRole] = useState('');
  const [error, setError] = useState(null);
  const [modalAnimation] = useState(new Animated.Value(0));
  const [privacyType, setPrivacyType] = useState(false);
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [focusedInput, setFocusedInput] = useState(null);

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
      setError('Name is required.');
      return;
    }
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) {
      setError('A valid email is required.');
      return;
    }
    if (!password.trim() || password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }
    if (!phone.trim() || phone.length < 13) {
      setError('A valid phone number is required.');
      return;
    }
    if (!dob.trim()) {
      setError('Date of birth is required.');
      return;
    }
    if (!specialization.trim()) {
      setError('Specialization is required.');
      return;
    }
    if (!city.trim()) {
      setError('City is required.');
      return;
    }
    if (!privacyType) {
      setError('You must agree to the Privacy Policy and Terms of Service.');
      return;
    }

    let userData = {
      name,
      email,
      password,
      phone,
      dob,
      specialization,
      city
    }

    try {
      let res = await axios.post('https://lawyers-api-e3c5345b435f.herokuapp.com/api/lawyer/signup', userData);
      Alert.alert('Success', `Account Created Successfully`, [
        { text: 'Login', onPress: () => navigation.navigate('LoginLawyer') },
      ]);
    } catch (error) {
      console.log(error);
    }

    
    // Alert.alert('Success', 'Account created successfully!', [
    //   { text: 'OK', onPress: () => navigation.navigate('LawyerHomeScreen') },
    // ]);
  }, [name, email, password, phone, dob, specialization, city, privacyType, navigation]);

  const handleInputFocus = (fieldName) => {
    setFocusedInput(fieldName);
  };

  useEffect(() => {
    if (focusedInput) {
      setError(null);
    }
  }, [focusedInput]);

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
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.container}>
        <MaterialCommunityIcons name="account-plus" size={100} color="#ff6347" style={styles.icon} />
        <Text style={styles.title}>Create Account</Text>

        <View style={[styles.inputContainer, { borderColor: focusedInput === 'name' || name ? '#ff6347' : '#ccc' }]}>
          <MaterialCommunityIcons name="account" size={20} color="#777" style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="Name"
            value={name}
            onChangeText={setName}
            onFocus={() => handleInputFocus('name')}
          />
        </View>

        <View style={[styles.inputContainer, { borderColor: focusedInput === 'email' || email ? '#ff6347' : '#ccc' }]}>
          <MaterialCommunityIcons name="email" size={20} color="#777" style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            onFocus={() => handleInputFocus('email')}
          />
        </View>

        <View style={[styles.inputContainer, { borderColor: focusedInput === 'password' || password ? '#ff6347' : '#ccc' }]}>
          <MaterialCommunityIcons name="lock" size={20} color="#777" style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!isPasswordVisible}
            onFocus={() => handleInputFocus('password')}
          />
          <TouchableOpacity onPress={() => setIsPasswordVisible(!isPasswordVisible)}>
            <MaterialCommunityIcons
              name={isPasswordVisible ? 'eye-off' : 'eye'}
              size={20}
              color="#777"
            />
          </TouchableOpacity>
        </View>

        <View style={[styles.inputContainer, { borderColor: focusedInput === 'phone' || phone ? '#ff6347' : '#ccc' }]}>
          <MaterialCommunityIcons name="phone" size={20} color="#777" style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            value={phone}
            onChangeText={(text) => setPhone('+92' + text.slice(3))}
            keyboardType="phone-pad"
            onFocus={() => handleInputFocus('phone')}
          />
        </View>

        <TouchableOpacity style={[styles.inputContainer, { borderColor: focusedInput === 'dob' || dob ? '#ff6347' : '#ccc' }]} onPress={showDatePicker}>
          <MaterialCommunityIcons name="calendar" size={20} color="#777" style={styles.inputIcon} />
          <Text style={styles.input}>{dob || 'Date of Birth'}</Text>
        </TouchableOpacity>

        <View style={[styles.inputContainer, { borderColor: focusedInput === 'specialization' || specialization ? '#ff6347' : '#ccc' }]}>
          <MaterialCommunityIcons name="briefcase" size={20} color="#777" style={styles.inputIcon} />
          <Picker
            style={styles.dropdown}
            selectedValue={specialization}
            onValueChange={(itemValue) => setSpecialization(itemValue)}
            onFocus={() => handleInputFocus('specialization')}
          >
            <Picker.Item label="Select Specialization" value="" style={{ color: '#ff6347' }} />
            <Picker.Item label="Criminal Law" value="Criminal Law" />
            <Picker.Item label="Corporate Law" value="Corporate Law" />
            <Picker.Item label="Family Law" value="Family Law" />
            <Picker.Item label="Intellectual Property Law" value="Intellectual Property Law" />
            <Picker.Item label="Real Estate Law" value="Real Estate Law" />
            {/* Add more specialization options here */}
          </Picker>
        </View>

        <View style={[styles.inputContainer, { borderColor: focusedInput === 'city' || city ? '#ff6347' : '#ccc' }]}>
          <MaterialCommunityIcons name="city" size={20} color="#777" style={styles.inputIcon} />
          <Picker
            style={styles.dropdown}
            selectedValue={city}
            onValueChange={(itemValue) => setCity(itemValue)}
            onFocus={() => handleInputFocus('city')}
          >
            <Picker.Item label="Select City" value="" />
            <Picker.Item label="Lahore" value="Lahore" />
            <Picker.Item label="Karachi" value="Karachi" />
            <Picker.Item label="Islamabad" value="Islamabad" />
            {/* Add more city options here */}
          </Picker>
        </View>

        {/* <View style={[styles.inputContainer, { borderColor: focusedInput === 'role' || role ? '#ff6347' : '#ccc' }]}>
          <MaterialCommunityIcons name="account-group" size={20} color="#777" style={styles.inputIcon} />
          <Picker
            style={styles.dropdown}
            selectedValue={role}
            onValueChange={(itemValue) => setRole(itemValue)}
            onFocus={() => handleInputFocus('role')}
          >
            <Picker.Item label="Select Role" value="" />
            <Picker.Item label="Lawyer" value="Lawyer" />
            <Picker.Item label="Client" value="Client" />
          </Picker>
        </View> */}

        <View style={styles.privacyContainer}>
          <TouchableOpacity onPress={() => setPrivacyType(!privacyType)} style={styles.checkbox}>
            <MaterialCommunityIcons name={privacyType ? "checkbox-marked" : "checkbox-blank-outline"} size={24} color="#ff6347" />
          </TouchableOpacity>
          <Text style={styles.privacyText}>
            I agree to the <Text style={styles.linkText}>Privacy Policy</Text> and <Text style={styles.linkText}>Terms of Service</Text>
          </Text>
        </View>

        <TouchableOpacity style={styles.button} onPress={handleCreateAccount}>
          <Text style={styles.buttonText}>Create Account</Text>
        </TouchableOpacity>

        {/* Error Modal */}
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

        {/* Date Time Picker */}
        <DateTimePickerModal
          isVisible={isDatePickerVisible}
          mode="date"
          onConfirm={handleConfirm}
          onCancel={hideDatePicker}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,  // Added for better scrolling behavior
  },
  container: {
    backgroundColor: '#fff',
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  icon: {
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ff6347',
    marginBottom: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 10,
    marginBottom: 15,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
    padding: 10,
  },
  privacyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10,
  },
  checkbox: {
    marginRight: 10,
  },
  privacyText: {
    flex: 1,
    flexWrap: 'wrap',
  },
  linkText: {
    color: '#ff6347',
    textDecorationLine: 'underline',
  },
  button: {
    backgroundColor: '#ff6347',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 20,
    alignItems: 'center',
    marginTop: 20,  // Added for better spacing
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
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    width: '80%',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ff6347',
    marginBottom: 10,
  },
  errorMessage: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
    marginBottom: 20,
  },
  modalButton: {
    backgroundColor: '#ff6347',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  modalButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  dropdown: {
    flex: 1,
    height: 50,
    color: '#333',
    paddingVertical: 10,
  },
});

export default CreateAccountLawyerScreen;
