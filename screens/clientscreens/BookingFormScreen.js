import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import RNPickerSelect from 'react-native-picker-select';

const BookingFormScreen = ({ route }) => {
  const { lawyerId } = route.params; // We only use the lawyer's ID
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [caseType, setCaseType] = useState('');
  const [location, setLocation] = useState('');
  const [caseDetails, setCaseDetails] = useState('');
  const [expectedDate, setExpectedDate] = useState('');
  const [budget, setBudget] = useState('');

  const handleSubmit = () => {
    // Handle form submission, e.g., send data to server or navigate to another screen
    // console.log('Form submitted:', { lawyerId, name, email, whatsapp, caseType, location, caseDetails, expectedDate, budget });
    AsyncStorage.getItem('token')
    .then(res => {
      axios.post('https://lawyers-api-e3c5345b435f.herokuapp.com/api/bookings',  {to: lawyerId, from: res, name, email, whatsapp, caseType, location, caseDetails, expectedDate, budget })
      .then(res => console.log(res))
      .catch(e => console.log(e));      
    })
    Alert.alert('Booking Submitted', 'Your booking request has been submitted.');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Book Lawyer</Text>
      <TextInput
        style={styles.input}
        placeholder="Name"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.input}
        placeholder="WhatsApp Number"
        value={whatsapp}
        onChangeText={setWhatsapp}
        keyboardType="phone-pad"
      />
      <View style={styles.pickerContainer}>
        <RNPickerSelect
          onValueChange={(value) => setCaseType(value)}
          items={[
            { label: 'Criminal Law', value: 'Criminal Law' },
            { label: 'Corporate Law', value: 'Corporate Law' },
            { label: 'Family Law', value: 'Family Law' },
            { label: 'Tax Law', value: 'Tax Law' },
            { label: 'Property Law', value: 'Property Law' },
            { label: 'Divorce Law', value: 'Divorce Law' },
          ]}
          placeholder={{ label: 'Select Case Type', value: null }}
          style={pickerSelectStyles}
          useNativeAndroidPickerStyle={false}
        />
      </View>
      <View style={styles.pickerContainer}>
        <RNPickerSelect
          onValueChange={(value) => setLocation(value)}
          items={[
            { label: 'Lahore', value: 'Lahore' },
            { label: 'Karachi', value: 'Karachi' },
            { label: 'Islamabad', value: 'Islamabad' },
            { label: 'Others', value: 'Others' },
          ]}
          placeholder={{ label: 'Select Location', value: null }}
          style={pickerSelectStyles}
          useNativeAndroidPickerStyle={false}
        />
      </View>
      <TextInput
        style={[styles.input, { height: 100 }]}
        placeholder="Case Details"
        value={caseDetails}
        onChangeText={setCaseDetails}
        multiline
      />
      <TextInput
        style={styles.input}
        placeholder="Expected Date (e.g., 2024-06-15)"
        value={expectedDate}
        onChangeText={setExpectedDate}
      />
      <TextInput
        style={styles.input}
        placeholder="Budget for Lawyer"
        value={budget}
        onChangeText={setBudget}
        keyboardType="numeric"
      />
      <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
        <Text style={styles.submitButtonText}>Submit</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
    marginTop: '10%',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    height: 40,
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 20,
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    marginBottom: 20,
    paddingHorizontal: 10,
    justifyContent: 'center',
  },
  submitButton: {
    backgroundColor: '#ff6347',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
  },
  submitButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

const pickerSelectStyles = StyleSheet.create({
  inputIOS: {
    fontSize: 16,
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: 'gray',
    borderRadius: 4,
    color: 'black',
    paddingRight: 30, // to ensure the text is never behind the icon
  },
  inputAndroid: {
    fontSize: 16,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderWidth: 0.5,
    borderColor: 'purple',
    borderRadius: 8,
    color: 'black',
    paddingRight: 30, // to ensure the text is never behind the icon
  },
});

export default BookingFormScreen;
