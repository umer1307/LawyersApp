import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Modal, FlatList, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons'; 
const CaseManagementScreen = () => {
  const [cases, setCases] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [caseDetails, setCaseDetails] = useState({
    id: '',
    caseNumber: '',
    clientName: '',
    caseType: '',
    status: '',
    deadline: ''
  });

  const handleEdit = () => {
    setCaseDetails({
      id: '',
      caseNumber: '',
      clientName: '',
      caseType: '',
      status: '',
      deadline: ''
    });
    setIsEditing(true);
  };

  const handleSave = () => {
    // Validation check
    if (!caseDetails.caseNumber || !caseDetails.clientName || !caseDetails.caseType || !caseDetails.status || !caseDetails.deadline) {
      Alert.alert("Validation Error", "Please fill all the fields before saving.");
      return;
    }

    if (caseDetails.id) {
      // Update existing case
      setCases(cases.map(c => (c.id === caseDetails.id ? caseDetails : c)));
    } else {
      // Add new case
      setCases([...cases, { ...caseDetails, id: String(cases.length + 1).padStart(3, '0') }]);
    }
    setIsEditing(false);
  };

  const handleChange = (name, value) => {
    setCaseDetails({ ...caseDetails, [name]: value });
  };

  const handleDelete = (caseId) => {
    Alert.alert(
      "Delete Case",
      "Are you sure you want to delete this case?",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Delete", onPress: () => setCases(cases.filter(c => c.id !== caseId)) }
      ],
      { cancelable: true }
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Case Management System</Text>
      </View>
      {cases.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Ionicons name="folder-open" size={100} color="gray" />
          <Text style={styles.emptyText}>No cases found</Text>
        </View>
      ) : (
        <FlatList
          data={cases}
          renderItem={({ item }) => (
            <TouchableOpacity
              onLongPress={() => handleDelete(item.id)}
              style={styles.caseItem}
            >
              <Text style={styles.caseNumber}>Case Number: {item.caseNumber}</Text>
              <Text style={styles.caseInfo}><Text style={styles.boldText}>Client:</Text> {item.clientName}</Text>
              <Text style={styles.caseInfo}><Text style={styles.boldText}>Type:</Text> {item.caseType}</Text>
              <Text style={styles.caseInfo}><Text style={styles.boldText}>Status:</Text> {item.status}</Text>
              <Text style={styles.caseInfo}><Text style={styles.boldText}>Deadline:</Text> {item.deadline}</Text>
            </TouchableOpacity>
          )}
          keyExtractor={item => item.id}
        />
      )}
      <TouchableOpacity style={styles.addButton} onPress={handleEdit}>
        <Text style={styles.addButtonText}>Add a New Case</Text>
      </TouchableOpacity>
      <Modal visible={isEditing} animationType="slide">
        <View style={styles.modalContainer}>
          <Text style={styles.modalHeaderText}>Add New Case</Text>
          <View style={styles.modalContent}>
            <TextInput
              style={styles.input}
              value={caseDetails.caseNumber}
              onChangeText={(text) => handleChange('caseNumber', text)}
              placeholder="Case Number"
            />
            <TextInput
              style={styles.input}
              value={caseDetails.clientName}
              onChangeText={(text) => handleChange('clientName', text)}
              placeholder="Client Name"
            />
            <TextInput
              style={styles.input}
              value={caseDetails.caseType}
              onChangeText={(text) => handleChange('caseType', text)}
              placeholder="Case Type"
            />
            <TextInput
              style={styles.input}
              value={caseDetails.status}
              onChangeText={(text) => handleChange('status', text)}
              placeholder="Status"
            />
            <TextInput
              style={styles.input}
              value={caseDetails.deadline}
              onChangeText={(text) => handleChange('deadline', text)}
              placeholder="Deadline"
            />
            <View style={styles.buttonContainer}>
              <TouchableOpacity style={[styles.modalButton, styles.saveButton]} onPress={handleSave}>
                <Text style={styles.modalButtonText}>Save</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.modalButton, styles.closeButton]} onPress={() => setIsEditing(false)}>
                <Text style={styles.modalButtonText}>Close</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  header: {
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    marginTop: '10%',
    backgroundColor: '#ff6347',
  },
  headerText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  addButton: {
    backgroundColor: '#ff6347',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginVertical: 20,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 18,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 20,
    color: 'gray',
    marginTop: 10,
  },
  caseItem: {
    padding: 15,
    backgroundColor: '#f0f0f0',
    borderWidth: 1,
    borderColor: '#ff6347',
    borderRadius: 10,
    marginTop: 20,
  },
  caseNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  caseInfo: {
    marginBottom: 3,
  },
  boldText: {
    fontWeight: 'bold',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    borderWidth: 1,
    borderColor: '#ff6347',
    borderRadius: 10,
  },
  modalHeaderText: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  modalContent: {
    width: '100%',
  },
  input: {
    height: 50,
    borderColor: '#ff6347',
    borderWidth: 2,
    padding: 10,
    marginBottom: 10    ,
    borderRadius: 10,
    fontSize: 16,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  modalButton: {
    flex: 1,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  saveButton: {
    backgroundColor: '#ff6347',
  },
  closeButton: {
    backgroundColor: '#808080',
    borderWidth: 1,
    borderColor: '',

  },
  modalButtonText: {
    color: '#fff',
    fontSize: 16,
  },
});

export default CaseManagementScreen;

