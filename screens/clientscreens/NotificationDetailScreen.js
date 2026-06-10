// NotificationDetailScreen.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const NotificationDetailScreen = ({ route }) => {
  const { title, description, time } = route.params.notification;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
      <Text style={styles.time}>{time}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  description: {
    fontSize: 18,
    marginBottom: 10,
  },
  time: {
    fontSize: 16,
    color: 'gray',
  },
});

export default NotificationDetailScreen;
