import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Modal, TextInput, Button, Alert, LogBox } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';

LogBox.ignoreAllLogs(); // Ignore all log notifications (optional, for cleaner debug logs)

const DocumentManagementScreen = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [currentDocument, setCurrentDocument] = useState(null);
  const [formData, setFormData] = useState({});
  const [documents, setDocuments] = useState([]);

  useEffect(() => {
    (async () => {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Sorry, we need camera roll permissions to make this work!');
      }
    })();
  }, []);

  const openModal = (document) => {
    setCurrentDocument(document);
    setFormData(document ? { ...document } : {});
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
    setCurrentDocument(null);
    setFormData({});
  };

  const handleInputChange = (field, value) => {
    setFormData((prevState) => ({
      ...prevState,
      [field]: value,
    }));
  };

  const handleSave = () => {
    if (!formData.title || !formData.content) {
      Alert.alert('Error', 'Title and Content are required fields.');
      return;
    }

    if (currentDocument) {
      setDocuments((prevDocuments) =>
        prevDocuments.map((doc) =>
          doc.id === currentDocument.id ? { ...formData, version: doc.version + 1 } : doc
        )
      );
    } else {
      const newDocumentId = documents.length > 0 ? Math.max(...documents.map(doc => doc.id)) + 1 : 1;
      setDocuments((prevDocuments) => [
        ...prevDocuments,
        { ...formData, id: newDocumentId, version: 1 },
      ]);
    }
    closeModal();
  };

  const handleUpload = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      console.log('Document URI:', result.uri);

      const formData = new FormData();
      formData.append('document', {
        uri: result.uri,
        type: 'image/jpeg',
        name: `document_${Date.now()}.jpg`,
      });

      try {
        console.log('Uploading document...');
        const response = await fetch('https://example.com/upload', {
          method: 'POST',
          body: formData,
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });

        if (!response.ok) {
          throw new Error(`Server error: ${response.statusText}`);
        }

        const data = await response.json();
        console.log('Upload successful:', data);
        // Handle server response as needed
      } catch (error) {
        console.error('Upload error:', error);
        Alert.alert('Upload Error', `There was an error uploading the document: ${error.message}`);
      }
    }
  };

  const handleDelete = (documentId) => {
    Alert.alert(
      'Delete Document',
      'Are you sure you want to delete this document?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => setDocuments(documents.filter(doc => doc.id !== documentId)) },
      ],
      { cancelable: false }
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <Text style={styles.header}>Document Management</Text>
      </View>
      <ScrollView contentContainerStyle={styles.contentContainer}>
        {documents.map((document) => (
          <View key={document.id} style={styles.documentItem}>
            <TouchableOpacity style={styles.documentInfo} onPress={() => openModal(document)}>
              <Ionicons name="document" size={20} color="black" />
              <Text style={styles.documentTitle}>{document.title}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => handleDelete(document.id)}>
              <Ionicons name="trash" size={20} color="red" />
            </TouchableOpacity>
          </View>
        ))}

        <Modal visible={modalVisible} transparent={true} animationType="slide">
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>{currentDocument ? 'Edit Document' : 'Add New Document'}</Text>
            <TextInput
              style={styles.modalInput}
              placeholder="Title"
              value={formData.title || ''}
              onChangeText={(text) => handleInputChange('title', text)}
            />
            <TextInput
              style={[styles.modalInput, styles.descriptionInput]}
              placeholder="Description"
              multiline
              numberOfLines={4}
              value={formData.content || ''}
              onChangeText={(text) => handleInputChange('content', text)}
            />
            <TextInput
              style={styles.modalInput}
              placeholder="Expiry Date"
              value={formData.expiryDate || ''}
              onChangeText={(text) => handleInputChange('expiryDate', text)}
            />
            <View style={styles.modalButtons}>
              <Button title="Save" color="#FF6347" onPress={handleSave} />
              <Button title="Cancel" color="grey" onPress={closeModal} />
            </View>
          </View>
        </Modal>
      </ScrollView>

      <View style={styles.bottomButtonContainer}>
        <TouchableOpacity style={styles.bottomButton} onPress={() => openModal(null)}>
          <Text style={styles.bottomButtonText}>Add New Document</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.bottomButton} onPress={handleUpload}>
          <Text style={styles.bottomButtonText}>Upload Document</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerContainer: {
    backgroundColor: '#FF6347',
    marginTop: '10%',
    borderRadius: 20,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    padding: 15,
    textAlign: 'center',
  },
  contentContainer: {
    padding: 20,
    paddingTop: 0,
  },
  documentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#f8f8f8',
    borderColor: '#FF6347',
    borderWidth: 1,
    borderRadius: 10,
    marginBottom: 10,
    justifyContent: 'space-between',
  },
  documentInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  documentTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  bottomButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 15,
    backgroundColor: '#FF6347',
  },
  bottomButton: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 5,
    padding: 10,
    margin: 5,
    alignItems: 'center',
  },
  bottomButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FF6347',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 255)',
  },
  modalTitle: {
    fontSize: 20,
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
    width: '80%',
  },
  descriptionInput: {
    height: 100,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '80%',
  },
});

export default DocumentManagementScreen;
