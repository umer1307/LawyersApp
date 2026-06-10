import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome from 'react-native-vector-icons/FontAwesome'; // Import FontAwesome
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation, useFocusEffect } from '@react-navigation/native';

const LoginLawyerScreen = ({ navigation }) => {
  const navigator = useNavigation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailBorderColor, setEmailBorderColor] = useState('#ccc');
  const [passwordBorderColor, setPasswordBorderColor] = useState('#ccc');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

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

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePassword = (password) => {
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/;
    return passwordRegex.test(password);
  };

  const handleLogin = () => {
    let valid = true;

    if (!email.trim()) {
      setEmailError('Please enter your email.');
      setEmailBorderColor('red');
      valid = false;
    } else if (!validateEmail(email)) {
      setEmailError('Incorrect email format.');
      setEmailBorderColor('red');
      valid = false;
    } else {
      setEmailError('');
      setEmailBorderColor('#ccc');
    }

    if (!password.trim()) {
      setPasswordError('Please enter your password.');
      setPasswordBorderColor('red');
      valid = false;
    } else if (!validatePassword(password)) {
      setPasswordError('Password must be at least 8 characters, include a number, and a special character.');
      setPasswordBorderColor('red');
      valid = false;
    } else {
      setPasswordError('');
      setPasswordBorderColor('#ccc');
    }

    if (valid) {
      // Display success alert (optional)
         axios.post('https://lawyers-api-e3c5345b435f.herokuapp.com/api/lawyer/login', {email, password})
         .then(res => {
           Alert.alert('Success', "Logged In Successfully");
           AsyncStorage.setItem("token", res.data.token);
           AsyncStorage.setItem("role", res.data.role);
          navigator.navigate('LawyerHomeScreen');
          
         })
         .catch(e => {
          Alert.alert('Login Failed', `${e.response.data.msg}`)          
         });
      // Alert.alert('Success', 'Logged in successfully!');
      // Navigate to the LawyerHomeScreen
      // navigation.navigate('LawyerHomeScreen');
    }
  };

  return (
    <View style={styles.container}>
      <FontAwesome name="balance-scale" size={100} color="#ff6347" style={styles.lawIcon} />
      <Text style={styles.title}>Lawyer Login</Text>
      <View style={[styles.inputContainer, { borderColor: emailBorderColor }]}>
        <Ionicons name="mail-outline" size={20} color="#777" style={styles.icon} />
        <TextInput
          style={styles.input}
          placeholder="Email"
          value={email}
          onChangeText={(text) => {
            setEmail(text);
            setEmailBorderColor(text.trim() ? '#ff6347' : '#ccc');
          }}
          onFocus={() => setEmailBorderColor('#ff6347')}
          onBlur={() => setEmailBorderColor(email.trim() ? '#ff6347' : '#ccc')}
          keyboardType="email-address"
          autoCapitalize="none"
        />
      </View>
      {emailError ? <Text style={styles.errorText}>{emailError}</Text> : null}
      <View style={[styles.inputContainer, { borderColor: passwordBorderColor }]}>
        <Ionicons name="lock-closed-outline" size={20} color="#777" style={styles.icon} />
        <TextInput
          style={styles.input}
          placeholder="Password"
          value={password}
          onChangeText={(text) => {
            setPassword(text);
            setPasswordBorderColor(text.trim() ? '#ff6347' : '#ccc');
          }}
          onFocus={() => setPasswordBorderColor('#ff6347')}
          onBlur={() => setPasswordBorderColor(password.trim() ? '#ff6347' : '#ccc')}
          secureTextEntry={!isPasswordVisible}
        />
        <TouchableOpacity onPress={() => setIsPasswordVisible(!isPasswordVisible)} style={styles.eyeIcon}>
          <Ionicons name={isPasswordVisible ? 'eye-outline' : 'eye-off-outline'} size={20} color="#777" />
        </TouchableOpacity>
      </View>
      {passwordError ? <Text style={styles.errorText}>{passwordError}</Text> : null}
      {password && !passwordError && (
        <Text style={styles.passwordRequirement}>
          Password must be at least 8 characters long and include a number and a special character.
        </Text>
      )}
      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>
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
  lawIcon: {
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
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginBottom: 5,
  },
  icon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#ff6347',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 10,
    marginTop: 10,
    width: '100%',
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  errorText: {
    color: 'red',
    fontSize: 14,
    marginBottom: 5,
    textAlign: 'left',
    width: '100%',
    paddingHorizontal: 15,
  },
  passwordRequirement: {
    color: '#777',
    fontSize: 12,
    marginBottom: 20,
    textAlign: 'left',
    width: '100%',
    paddingHorizontal: 15,
  },
  eyeIcon: {
    position: 'absolute',
    right: 10,
  },
});

export default LoginLawyerScreen;
