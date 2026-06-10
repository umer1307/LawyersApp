import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Linking } from 'react-native';



const MyCases= () => {
  const [data, setData] = useState(null);
  const [selectedTab, setSelectedTab] = useState('accepted');

  const getData = async()=>{
    let token = await AsyncStorage.getItem('token');
    let role = await AsyncStorage.getItem('role');

    let res = await axios.post('https://lawyers-api-e3c5345b435f.herokuapp.com/api/bookings/get', {token, role});
         
    setData(res.data);
  }

  

  useEffect(()=>{
    getData()
  },[]);

  const deleteHandler = (id)=>{
      axios.post('https://lawyers-api-e3c5345b435f.herokuapp.com/api/bookings/delete', {id}).then(res => {
        getData();
      })
  }
  
  
  
  

  const renderCaseCard = (item) => (
    <View style={styles.caseCard}>
      <Text style={styles.caseTitle}>{item.caseType}</Text>
      <Text style={styles.caseDescription}>{item.caseDetails}</Text>
      <Text style={styles.caseDate}>Date: {item.createdAt.slice(0,10)}</Text>
      <Text style={styles.caseStatus}>Status: {item.status}</Text>
      {item.status == "Accepted" && <TouchableOpacity style={styles.button} onPress={()=>{Linking.openURL(`https://wa.me/${item.lawyerWhatsapp.slice(1)}`)}}>
        <Text style={styles.buttonText}>Chat With Lawyer</Text>
      </TouchableOpacity>}
      {item.status == "Rejected" && <TouchableOpacity style={styles.button} onPress={()=>{deleteHandler(item._id)}}>
        <Text style={styles.buttonText}>Delete Record</Text>
      </TouchableOpacity>}
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>My Cases</Text>
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[
            styles.tab,
            selectedTab === 'accepted' && styles.selectedTab,
          ]}
          onPress={() => setSelectedTab('accepted')}
        >
          <Text style={styles.tabText}>Accepted Cases</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.tab,
            selectedTab === 'rejected' && styles.selectedTab,
          ]}
          onPress={() => setSelectedTab('rejected')}
        >
          <Text style={styles.tabText}>Rejected Cases</Text>
        </TouchableOpacity>
      </View>

      {selectedTab === 'accepted' ? (
        <FlatList
          data={data && data.filter(item => item.status == "Accepted")}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => renderCaseCard(item)}
          ListEmptyComponent={<Text style={styles.emptyMessage}>No ongoing cases.</Text>}
        />
      ) : (
        <FlatList
          data={data && data.filter(item => item.status == "Rejected")}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => renderCaseCard(item)}
          ListEmptyComponent={<Text style={styles.emptyMessage}>No previous cases.</Text>}
        />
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
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  tab: {
    flex: 1,
    padding: 10,
    marginHorizontal: 5,
    backgroundColor: '#fff',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
  },
  selectedTab: {
    borderColor: '#ff6347',
  },
  tabText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  caseCard: {
    padding: 15,
    marginVertical: 10,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ff6347',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 2,
  },
  caseTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  caseDescription: {
    fontSize: 14,
    color: '#666',
    marginVertical: 5,
  },
  caseDate: {
    fontSize: 12,
    color: '#999',
  },
  caseStatus: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#007BFF',
    marginTop: 10,
  },
  caseDecision: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#28a745',
    marginTop: 10,
  },
  emptyMessage: {
    textAlign: 'center',
    color: '#999',
    fontSize: 16,
    marginVertical: 20,
  },
  button: {
    flex: 1,
    padding: 8,
    marginHorizontal: 5,
    backgroundColor: '#ff6347',
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default MyCases;
