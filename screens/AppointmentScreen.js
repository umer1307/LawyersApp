import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Modal, TextInput, Button } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { useFocusEffect } from '@react-navigation/native';

const AppointmentManagementScreen = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [detailModalVisible, setDetailModalVisible] = useState(false);
  const [currentAppointment, setCurrentAppointment] = useState(null);
  const [appointments, setAppointments] = useState([
    { 
      _id: 1,
      name: 'Hassan Raza',
      createdAt: '2024-06-15',
      status: 'Pending',
      email: 'hassan@example.com',
      whatsapp: '1234567890',
      caseType: 'Legal Consultation',
      caseDetails: 'Discuss legal options for a civil case.',
      expectedDate: '2024-07-01',
      budget: '$500'
     },
  ]);
  const [showScheduleModal, setShowScheduleModal] = useState(false);

  const getData = async ()=>{
    let token = await AsyncStorage.getItem('token');
    let role = await AsyncStorage.getItem('role');
    let res = await axios.post('https://lawyers-api-e3c5345b435f.herokuapp.com/api/bookings/get', {token, role});
    setAppointments(res.data);
  }

  useFocusEffect(()=>{
    getData();
  })

  const openModal = (appointment) => {
    setCurrentAppointment(appointment);
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
    setCurrentAppointment(null);
  };

  const openDetailModal = (appointment) => {
    setCurrentAppointment(appointment);
    setDetailModalVisible(true);
  };

  const closeDetailModal = () => {
    setDetailModalVisible(false);
    setCurrentAppointment(null);
  };

  const handleInputChange = (field, value) => {
    setCurrentAppointment(prevState => ({
      ...prevState,
      [field]: value
    }));
  };

  const handleReschedule = () => {
    setShowScheduleModal(true);
  };

  const handleControls = (stat)=>{          
      axios.post('https://lawyers-api-e3c5345b435f.herokuapp.com/api/bookings/controls', {id: currentAppointment._id, status: stat})
      closeModal();
  }

  const handleAccept = () => {
    setAppointments(prevAppointments =>
      prevAppointments.map(appointment =>
        appointment.id === currentAppointment.id ? { ...appointment, status: 'Accepted' } : appointment
      )
    );
    closeModal();
  };

  const handleReject = () => {
    setAppointments(prevAppointments =>
      prevAppointments.map(appointment =>
        appointment.id === currentAppointment.id ? { ...appointment, status: 'Rejected' } : appointment
      )
    );
    closeModal();
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.screenTitle}>Scheduled Appointments</Text>
      {appointments.map((appointment, index) => (
        <View key={index} style={styles.appointmentItem}>
          <TouchableOpacity onPress={() => openModal(appointment)}>
            <Text style={styles.appointmentText}>Client: {appointment.name}</Text>
            <Text style={styles.appointmentText}>Date: {appointment.createdAt.slice(0,10)}</Text>
            <Text style={styles.appointmentText}>Status: {appointment.status}</Text>
          </TouchableOpacity>
          <View style={styles.buttonContainer}>
            <Button title="See More Detail" onPress={() => openDetailModal(appointment)} color="#FF6347" />
          </View>
        </View>
      ))}

      {/* Accept/Reject Modal */}
      <Modal visible={modalVisible} transparent={true} animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Appointment Details</Text>
            {currentAppointment && (
              <>
                <TextInput
                  style={styles.modalInput}
                  placeholder="Client"
                  value={currentAppointment.name}
                  onChangeText={(text) => handleInputChange('client', text)}
                  editable={false} // Make the input read-only
                />
                <TextInput
                  style={styles.modalInput}
                  placeholder="Date"
                  value={currentAppointment.createdAt.slice(0,10)}
                  onChangeText={(text) => handleInputChange('date', text)}
                  editable={false} // Make the input read-only
                />
                <TextInput
                  style={styles.modalInput}
                  placeholder="Notes"
                  value={currentAppointment.caseDetails}
                  onChangeText={(text) => handleInputChange('notes', text)}
                  editable={false} // Make the input read-only
                />
                <View style={styles.modalButtons}>
                  <Button title="Accept" color="#FF6347" onPress={()=>{handleControls('Accepted')}} />
                  <Button title="Reject" color="red" onPress={()=>{handleControls('Rejected')}} />
                  <Button title="Cancel" color="grey" onPress={closeModal} />
                </View>
              </>
            )}
          </View>
        </View>
      </Modal>

      {/* Detail Modal */}
      <Modal visible={detailModalVisible} transparent={true} animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>More Details</Text>
            {currentAppointment && (
              <>
                <Text style={styles.modalFieldTitle}>Email:</Text>
                <TextInput
                  style={styles.modalInput}
                  placeholder="Email"
                  value={currentAppointment.email}
                  editable={false}
                />

                <Text style={styles.modalFieldTitle}>WhatsApp Number:</Text>
                <TextInput
                  style={styles.modalInput}
                  placeholder="WhatsApp Number"
                  value={currentAppointment.whatsapp}
                  editable={false}
                />

                <Text style={styles.modalFieldTitle}>Case Type:</Text>
                <TextInput
                  style={styles.modalInput}
                  placeholder="Case Type"
                  value={currentAppointment.caseType}
                  editable={false}
                />

                <Text style={styles.modalFieldTitle}>Case Description:</Text>
                <TextInput
                  style={styles.modalInput}
                  placeholder="Case Description"
                  value={currentAppointment.caseDetails}
                  editable={false}
                />

                <Text style={styles.modalFieldTitle}>Expected Date:</Text>
                <TextInput
                  style={styles.modalInput}
                  placeholder="Expected Date"
                  value={currentAppointment.expectedDate}
                  editable={false}
                />

                <Text style={styles.modalFieldTitle}>Budget:</Text>
                <TextInput
                  style={styles.modalInput}
                  placeholder="Budget"
                  value={currentAppointment.budget}
                  editable={false}
                />

                <Button title="Close" color="#FF6347" onPress={closeDetailModal} />
              </>
            )}
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    marginTop: '10%',
  },
  screenTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  appointmentItem: {
    backgroundColor: '#f8f8f8',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    borderColor: '#FF6347',
    borderWidth: 2,
  },
  appointmentText: {    fontSize: 16,
    color: '#000000', // Darker color for text
    marginBottom: 5,
  },
  buttonContainer: {
    marginTop: 10,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContainer: {
    width: '90%',
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  modalInput: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 15,
    paddingLeft: 10,
    borderRadius: 5,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  modalFieldTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
});

export default AppointmentManagementScreen;

