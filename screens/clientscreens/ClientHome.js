import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { BackHandler } from 'react-native';

const ClientHome = () => {

  const navigation = useNavigation();
  const [modalVisible, setModalVisible] = useState(false);

  // useFocusEffect(()=>{
  //   BackHandler.addEventListener('hardwareBackPress', ()=>{
  //     BackHandler.exitApp();
  //   })
  // }, []);
  

  const navigateToNext = () => {
    navigation.navigate('HomeNext');
  };

  const navigateToOnboarding = () => {
    navigation.navigate('OnboardingScreen1');
  };

  const navigateToFAQ = () => {
    navigation.navigate('FAQ');
  };

  const navigateToMyCases=()=>{
    navigation.navigate('MyCases');
  };

  const navigateToCurrentAppointments=()=>{
    navigation.navigate('CurrentAppointments');
  };

  const navigateToPolicy = () => {
    navigation.navigate('Policy');
  };

  const handleAIBotClick = () => {
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
  };

  const NavigateToLegal = ()=>{
    navigation.navigate('Legal');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <TouchableOpacity style={styles.mainBox} onPress={NavigateToLegal}>
        <Icon name="book-open-variant" size={40} color="#ff6347" />
        <Text style={styles.mainBoxText}>Personal Assistan</Text>
        <Text style={styles.mainBoxDescription}>Let's Connect with the Lawyer: Your Guide to Expert Legal Advice</Text>
      </TouchableOpacity>

      <View style={styles.row}>
        <TouchableOpacity style={styles.box} onPress={navigateToNext}>
          <Icon name="calendar-clock" size={30} color="#ff6347" />
          <Text style={styles.boxText}>Consultation</Text>
          <Text style={styles.boxDescription}>Book appointments with connected experts</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.box} onPress={navigateToMyCases}>
          <Icon name="briefcase-outline" size={30} color="#ff6347" />
          <Text style={styles.boxText}>My Cases</Text>
          <Text style={styles.boxDescription}>View your previous and ongoing cases</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.row}>
        <TouchableOpacity style={styles.box} onPress={navigateToCurrentAppointments}>
          <Icon name="clock-outline" size={30} color="#ff6347" />
          <Text style={styles.boxText}>Current Appointments</Text>
          <Text style={styles.boxDescription}>View upcoming appointments</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.box} onPress={navigateToFAQ}>
          <Icon name="comment-question-outline" size={30} color="#ff6347" />
          <Text style={styles.boxText}>FAQ</Text>
          <Text style={styles.boxDescription}>Find answers to common questions</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.row}>
        <TouchableOpacity style={styles.box} onPress={navigateToPolicy}>
          <Icon name="account-group-outline" size={30} color="#ff6347" />
          <Text style={styles.boxText}>Privacy Policy</Text>
          <Text style={styles.boxDescription}>Read our privacy policy</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.box} onPress={handleAIBotClick}>
          <Icon name="robot-outline" size={30} color="#ff6347" />
          <Text style={styles.boxText}>AI Bot Coming Soon</Text>
          <Text style={styles.boxDescription}>Stay tuned for updates</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Personal Assistant - Your Digital Companion</Text>
      </View>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={closeModal}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalText}>This feature will launch later</Text>
            <TouchableOpacity style={styles.modalButton} onPress={closeModal}>
              <Icon name="arrow-left" size={24} color="#fff" />
              <Text style={styles.modalButtonText}>Go Back</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center',
    backgroundColor: '#f5f5f5', // Light background color
  },
  mainBox: {
    width: '100%',
    height: 200,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    borderRadius: 10,
    borderColor: '#ff6347',
    borderWidth: 2,
    paddingHorizontal: 20,
  },
  mainBoxText: {
    color: '#333', // Darker text color
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 5,
  },
  mainBoxDescription: {
    color: '#666', // Lighter text color
    fontSize: 16,
    textAlign: 'center',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 20,
  },
  box: {
    width: '48%',
    height: 150,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    borderColor: '#ff6347',
    borderWidth: 2,
    paddingHorizontal: 20,
  },
  boxText: {
    color: '#333', // Darker text color
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 5,
  },
  boxDescription: {
    color: '#666', // Lighter text color
    fontSize: 14,
    textAlign: 'center',
  },
  footer: {
    width: '100%',
    padding: 20,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    borderColor: '#ff6347',
    borderWidth: 2,
    marginTop: 20,
  },
  footerText: {
    color: '#333', // Darker text color
    fontSize: 18,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)', // Semi-transparent background
  },
  modalContent: {
    width: '80%',
    padding: 20,
    backgroundColor: '#ffffff',
    borderRadius: 10,
    alignItems: 'center',
  },
  modalText: {
    fontSize: 18,
    color: '#333',
    textAlign: 'center',
    marginBottom: 20,
  },
  modalButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ff6347',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  modalButtonText: {
    fontSize: 16,
    color: '#fff',
    marginLeft: 10,
  },
});

export default ClientHome;

