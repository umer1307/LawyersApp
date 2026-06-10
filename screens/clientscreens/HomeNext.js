import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Modal, Alert } from 'react-native';
import RNPickerSelect from 'react-native-picker-select';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';

const ConsultationFormScreen = () => {
  const navigation = useNavigation();
  const [modalVisible, setModalVisible] = useState(true);
  const [specialization, setSpecialization] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');

  const handleDiscussionConsultation = () => {
    setModalVisible(false);
  };

  const handleBookOrSearch = () => {
    navigation.navigate('SearchScreen');
  };

  const clearForm = () => {
    setSpecialization('');
    setDescription('');
    setLocation('');
  };

  return (
    <View style={styles.container}>
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          setModalVisible(!modalVisible);
        }}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalView}>
            <Text style={styles.modalText}>Welcome, are you confused about booking a lawyer or discussing your case?</Text>
            
            <TouchableOpacity onPress={handleDiscussionConsultation} style={styles.startButton}>
              <Text style={styles.startButtonText}>Consultion About Issue</Text>
            </TouchableOpacity>
            
            <TouchableOpacity onPress={handleBookOrSearch} style={styles.startButton}>
              <Text style={styles.startButtonText}>Book or Search Lawyer</Text>
            </TouchableOpacity>
            
            <Text style={styles.linkText}>
              New here? <Text style={styles.linkHighlight}>Click Here</Text>
            </Text>
          </View>
        </View>
      </Modal>

      <View style={styles.formView}>
        <Text style={styles.headerText}>How can we help you?</Text>
        <View style={styles.pickerContainer}>
          <RNPickerSelect
            onValueChange={(value) => setSpecialization(value)}
            items={[
              { label: 'Criminal Law', value: 'Criminal Law' },
              { label: 'Corporate Law', value: 'Corporate Law' },
              { label: 'Family Law', value: 'Family Law' },
              { label: 'Tax Law', value: 'Tax Law' },
              { label: 'Property Law', value: 'Property Law' },
              { label: 'Divorce Law', value: 'Divorce Law' },
            ]}
            placeholder={{ label: 'Select Specialization', value: null }}
            style={pickerSelectStyles}
            useNativeAndroidPickerStyle={false}
            Icon={() => <Icon name="chevron-down" size={24} color="gray" />}
          />
        </View>
        <TextInput
          style={styles.input}
          placeholder="Case Description"
          value={description}
          onChangeText={setDescription}
          multiline
        />
        <View style={styles.pickerContainer}>
          <RNPickerSelect
            onValueChange={(value) => setLocation(value)}
            items={[
              { label: 'Lahore', value: 'Lahore' },
              { label: 'Karachi', value: 'Karachi' },
              { label: 'Islamabad', value: 'Islamabad' },
            ]}
            placeholder={{ label: 'Select Location', value: null }}
            style={pickerSelectStyles}
            useNativeAndroidPickerStyle={false}
            Icon={() => <Icon name="chevron-down" size={24} color="gray" />}
          />
        </View>
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.button} onPress={() => { 
            Alert.alert('Feature Coming Soon', 'This feature will be implemented later.'); 
          }}>
            <Text style={styles.buttonText}>Search</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.button, styles.notificationButton]} onPress={() => { 
            Alert.alert('Notification', 'Notification sent to connected lawyers.'); 
          }}>
            <Text style={styles.buttonText}>Notify Connected Lawyers</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
    justifyContent: 'center',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalView: {
    width: 300,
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
  modalText: {
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 20,
  },
  startButton: {
    backgroundColor: '#ff6347',
    padding: 10,
    borderRadius: 5,
    marginBottom: 10,
  },
  startButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  linkText: {
    fontSize: 16,
    color: '#666',
  },
  linkHighlight: {
    color: '#ff6347',
    fontWeight: 'bold',
  },
  formView: {
    flex: 1,
    justifyContent: 'center',
  },
  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ff6347',
    marginBottom: 20,
    textAlign: 'center',
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    marginBottom: 20,
    justifyContent: 'center',
  },
  input: {
    height: 100,
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 20,
    textAlignVertical: 'top',
  },
  buttonContainer: {
    alignItems: 'center',
  },
  button: {
    backgroundColor: '#ff6347',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    width: '100%',
    marginBottom: 10,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  notificationButton: {
    backgroundColor: '#ffa07a',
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

export default ConsultationFormScreen;
