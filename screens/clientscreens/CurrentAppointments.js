import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const CurrentAppointments = () => {
  const navigation = useNavigation();

  const [selectedTab, setSelectedTab] = useState('ongoing');

  const ongoingAppointment = {
    title: 'Contract Dispute',
    lawyer: 'John Doe',
    dateStarted: '2024-05-01',
    nextMeeting: '2024-06-01 10:00 AM',
  };

  const upcomingAppointment = {
    title: 'New Employment Issue',
    lawyer: 'Emily Johnson',
    date: '2024-06-05',
    time: '11:00 AM',
  };

  const handleOnlineMeetingLink = () => {
    Alert.alert('Online Meeting', 'Link to the online meeting will be provided here.');
  };

  const handleChat = () => {
    navigation.navigate('Legal');
  };

  const handleViewDetails = () => {
    Alert.alert('View Details', 'View Details functionality will be implemented here.');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Current Appointments</Text>
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, selectedTab === 'ongoing' && styles.selectedTab]}
          onPress={() => setSelectedTab('ongoing')}
        >
          <Text style={styles.tabText}>Ongoing Cases</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, selectedTab === 'upcoming' && styles.selectedTab]}
          onPress={() => setSelectedTab('upcoming')}
        >
          <Text style={styles.tabText}>Previous Cases</Text>
        </TouchableOpacity>
      </View>

      {selectedTab === 'ongoing' ? (
        <View>
          <View style={styles.appointmentCard}>
            <Text style={styles.title}>{ongoingAppointment.title}</Text>
            <Text style={styles.lawyer}>Lawyer: {ongoingAppointment.lawyer}</Text>
            <Text style={styles.datetime}>Started: {ongoingAppointment.dateStarted}</Text>
            <Text style={styles.nextMeeting}>Next Meeting: {ongoingAppointment.nextMeeting}</Text>
            <View style={styles.buttonContainer}>
              <TouchableOpacity style={styles.button} onPress={handleOnlineMeetingLink}>
                <Text style={styles.buttonText}>Join Online Meeting</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.button} onPress={handleChat}>
                <Text style={styles.buttonText}>Chat with Lawyer</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.button} onPress={handleViewDetails}>
                <Text style={styles.buttonText}>View Details</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      ) : (
        <View>
          <View style={styles.appointmentCard}>
            <Text style={styles.title}>{upcomingAppointment.title}</Text>
            <Text style={styles.lawyer}>Lawyer: {upcomingAppointment.lawyer}</Text>
            <Text style={styles.datetime}>Date: {upcomingAppointment.date} | Time: {upcomingAppointment.time}</Text>
            <View style={styles.buttonContainer}>
              <TouchableOpacity style={styles.button} onPress={handleChat}>
                <Text style={styles.buttonText}>Chat with Client</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
    marginTop: 30,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  tab: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: '#fff',
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  selectedTab: {
    borderColor: '#ff6347',
  },
  tabText: {
    fontSize: 16,
    color: '#333',
    fontWeight: 'bold',
  },
  appointmentCard: {
    padding: 15,
    marginBottom: 10,
    backgroundColor: '#fff',
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#ff6347',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 2,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  lawyer: {
    fontSize: 16,
    color: '#666',
    marginVertical: 5,
  },
  datetime: {
    fontSize: 14,
    color: '#999',
  },
  nextMeeting: {
    fontSize: 14,
    color: '#999',
    marginTop: 10,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
  },
  button: {
    flex: 1,
    padding: 10,
    marginHorizontal: 5,
    backgroundColor: '#ff6347',
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default CurrentAppointments;
