import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

const Policy = () => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Privacy Policy</Text>
      
      <Text style={styles.sectionTitle}>Introduction</Text>
      <Text style={styles.text}>
        Welcome to Personal Assistant. We are committed to protecting your privacy and ensuring the safety of your personal information.
      </Text>
      
      <Text style={styles.sectionTitle}>Information Collection</Text>
      <Text style={styles.text}>
        We collect personal information that you provide to us directly, such as when you create an account, book an appointment, or communicate with us. This information may include your name, email address, phone number, and any other details you choose to provide.
      </Text>
      
      <Text style={styles.sectionTitle}>Information Use</Text>
      <Text style={styles.text}>
        The information we collect is used to provide and improve our services, communicate with you, and ensure a personalized experience. We may also use your information for research and analytical purposes.
      </Text>
      
      <Text style={styles.sectionTitle}>Information Sharing</Text>
      <Text style={styles.text}>
        We do not share your personal information with third parties without your consent, except as required by law or to protect our rights.
      </Text>
      
      <Text style={styles.sectionTitle}>Security</Text>
      <Text style={styles.text}>
        We implement a variety of security measures to maintain the safety of your personal information. However, no method of transmission over the Internet or electronic storage is 100% secure.
      </Text>
      
      <Text style={styles.sectionTitle}>Changes to This Policy</Text>
      <Text style={styles.text}>
        We may update this privacy policy from time to time. We will notify you of any changes by posting the new policy on our website.
      </Text>
      
      <Text style={styles.sectionTitle}>Contact Us</Text>
      <Text style={styles.text}>
        If you have any questions about this privacy policy, please contact us at support@personalassistant.com.
      </Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#f5f5f5', // Light background color
    marginTop: 30,
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333', // Darker text color
    marginBottom: 20,
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 20,
    marginBottom: 10,
  },
  text: {
    fontSize: 16,
    color: '#666', // Lighter text color
    lineHeight: 24,
  },
});

export default Policy;
