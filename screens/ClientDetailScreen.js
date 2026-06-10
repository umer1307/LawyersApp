// ClientDetailScreen.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const ClientDetailScreen = ({ route }) => {
  const { client } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Client Detail</Text>
      <Text style={styles.text}>Name: {client.name}</Text>
      <Text style={styles.text}>Description: {client.description}</Text>
      {/* Add more details here */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  text: {
    fontSize: 18,
    marginBottom: 10,
  },
});

export default ClientDetailScreen;
