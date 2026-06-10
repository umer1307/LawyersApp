

import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const InformationScreen = ({ route }) => {
  const { lawyer } = route.params;
  
  const navigation = useNavigation();

  const handleBookLawyer = () => {
    navigation.navigate('BookingFormScreen', { lawyerId: lawyer._id });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={{ uri: 'https://via.placeholder.com/100' }} style={styles.profileImage} />
      <Text style={styles.lawyerName}>{lawyer.name}</Text>
      <Text style={styles.lawyerExpertise}>{lawyer.specialization}</Text>
      <Text style={styles.lawyerLocation}>Location: {lawyer.city}</Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About Lawyer</Text>
        <Text style={styles.sectionContent}>{lawyer.bio}</Text>
      </View>

      {/* <View style={styles.section}>
        <Text style={styles.sectionTitle}>Availability</Text>
        <Text style={styles.sectionContent}>Working Days: {lawyer.workingDays}</Text>
        <Text style={styles.sectionContent}>Working Hours: {lawyer.workingHours}</Text>
      </View> */}

      {/* <View style={styles.section}>
        <Text style={styles.sectionTitle}>Past Record</Text>
        <Text style={styles.sectionContent}>{lawyer.pastRecord}</Text>
      </View> */}

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Contact Information</Text>
        <Text style={styles.sectionContent}>Email: {lawyer.email}</Text>
        <Text style={styles.sectionContent}>Phone: {lawyer.phone}</Text>
      </View>

      <TouchableOpacity style={styles.bookButton} onPress={handleBookLawyer}>
        <Text style={styles.bookButtonText}>Book Lawyer</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#fff',
    alignItems: 'center', // Center items horizontally
  },
  profileImage: {
    width: 120,
    height: 120,
    marginTop: 20,
    borderRadius: 75,
    marginBottom: 20,

  },
  lawyerName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  lawyerExpertise: {
    fontSize: 20,
    color: '#666',
    marginBottom: 10,
    textAlign: 'center',
  },
  lawyerLocation: {
    fontSize: 18,
    color: '#666',
    marginBottom: 20,
    textAlign: 'center',
  },
  section: {
    width: '100%',
    marginBottom: 20,
    padding: 10,
    borderRadius: 10,
    backgroundColor: '#f9f9f9',
    borderColor: '#ff6347',
    borderWidth: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  sectionContent: {
    fontSize: 16,
    color: '#555',
  },
  bookButton: {
    backgroundColor: '#ff6347',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    marginTop: 20,
    width: '100%',
  },
  bookButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default InformationScreen;



