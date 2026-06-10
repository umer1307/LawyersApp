import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, Modal, Linking, ImageBackground } from 'react-native';

const clients = [
  { id: 1, name: 'Hassan Raza', phone: '+92 3020533331', email: 'hassan.gmail@example.com' },
  { id: 2, name: 'Umer Mahmood', phone: '+92 3256541695', email: 'umer.mahmood@example.com' },
  { id: 3, name: 'Fahad Hassan', phone: '+92 3124896819', email: 'fahad.hassan@example.com' },
  // Add more clients here
];

const ClientCommunicationScreen = ({ navigation }) => { // Receive navigation prop
  const [selectedClient, setSelectedClient] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  const openWhatsApp = (phone) => {
    Linking.openURL(`https://wa.me/${phone.replace(/\D/g, '')}`);
  };

  const openChatScreen = () => {
    // Navigate to the ChatScreen
    navigation.navigate('ChatScreen');
  };

  return (
    <ImageBackground
      source={require('../assets/communi.jpg')} 
      style={styles.container}
    >
      <View style={styles.headerContainer}>
        <Text style={styles.headerText}>Client Communication</Text>
      </View>

      <ScrollView style={styles.clientsList}>
        {clients.map((client) => (
          <TouchableOpacity
            key={client.id}
            style={styles.clientItem}
            onPress={() => {
              setSelectedClient(client);
              setModalVisible(true);
            }}
          >
            <View style={styles.clientDetailsContainer}>
              <Text style={styles.clientName}>{client.name}</Text>
              <Text>{client.phone}</Text>
              <Text>{client.email}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
      
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalText}>Chat with Client</Text>
            <TouchableOpacity 
              style={styles.optionButton}
              onPress={() => {
                openWhatsApp(selectedClient.phone);
                setModalVisible(false);
              }}
            >
              <Text style={styles.optionButtonText}>Direct WhatsApp Link</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.optionButton}
              onPress={() => {
                openChatScreen();
                setModalVisible(false);
              }}
            >
              <Text style={styles.optionButtonText}>Chat here</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.closeButton} onPress={() => setModalVisible(false)}>
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    resizeMode: 'cover', 
  },
  headerContainer: {
    backgroundColor: '#D3D3D3',
    paddingVertical: 20,
    paddingHorizontal: 10,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
    marginTop: '10%',
    marginBottom: 20,
  },
  headerText: {
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#FF5733',
  },
  clientsList: {
    marginBottom: 20,
  },
  clientItem: {
    backgroundColor: '#D3D3D3',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    borderColor: '#FF8D1A',
    borderWidth: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
    width: '96%',
    alignSelf: 'center',
  },
  clientDetailsContainer: {
    alignItems: 'center',
  },
  clientName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#FF5733',
    textDecorationStyle: 'bold',
  },
  modalBackground: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContainer: {
    backgroundColor: 'white',
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
  },
  modalText: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#FF5733',
  },
  optionButton: {
    backgroundColor: '#FF6347',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  optionButtonText: {
    color: 'white',
    fontSize: 16,
    textAlign: 'center',
  },
  closeButton: {
    backgroundColor: '#ccc',
    padding: 15,
    borderRadius: 10,
  },
  closeButtonText: {
    fontSize: 16,
    textAlign: 'center',
  },
});

export default ClientCommunicationScreen;
