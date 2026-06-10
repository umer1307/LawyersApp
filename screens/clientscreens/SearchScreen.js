
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TextInput, FlatList, TouchableOpacity, Image, Keyboard, Alert } from 'react-native';
import RNPickerSelect from 'react-native-picker-select';
import { Button } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import axios from 'axios';

// Sample data
const lawyersData = [
  {
    id: '1',
    name: 'Hassan Raza',
    expertise: 'Criminal Law',
    location: 'New York',
    description: 'Expert in criminal law with 10 years of experience.',
    imageUrl: 'https://via.placeholder.com/100',
  },
  {
    id: '2',
    name: 'Umer Mahmood',
    expertise: 'Corporate Law',
    location: 'Los Angeles',
    description: 'Specialist in corporate law and business contracts.',
    imageUrl: 'https://via.placeholder.com/100',
  },
  {
    id: '3',
    name: 'Anas Ashafaq',
    expertise: 'Family Law',
    location: 'Chicago',
    description: 'Experienced in family law and divorce cases.',
    imageUrl: 'https://via.placeholder.com/100',
  },
  {
    id: '4',
    name: 'Ahmad Kocha',
    expertise: 'Tax Law',
    location: 'San Francisco',
    description: 'Expert in tax law and financial regulations.',
    imageUrl: 'https://via.placeholder.com/100',
  },
  // Add more lawyers as needed
];

const SearchScreen = ({ navigation }) => {
  const [lData, setLData] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [specialization, setSpecialization] = useState('');
  const [location, setLocation] = useState('');
  const [filteredLawyers, setFilteredLawyers] = useState(lData);
  

  const getLawyerData = async ()=>{
      let res = await axios.get('https://lawyers-api-e3c5345b435f.herokuapp.com/api/lawyer/lawyers');
      let data = await res.data;
      setFilteredLawyers(data);
      setLData(data);
  }

  useEffect(()=>{
    getLawyerData();
  },[]);

  
  
  const handleSearch = (text) => {
    setSearchQuery(text);
    filterLawyers(text, specialization, location);
  };

  const handleSpecializationChange = (value) => {
    setSpecialization(value);
    filterLawyers(searchQuery, value, location);
  };

  const handleLocationChange = (value) => {
    setLocation(value);
    filterLawyers(searchQuery, specialization, value);
  };

  const filterLawyers = (text, specialization, location) => {
    let filtered = lData;
    if (text) {
      filtered = filtered.filter(lawyer =>
        lawyer.name.toLowerCase().includes(text.toLowerCase())
      );
    }
    if (specialization) {
      filtered = filtered.filter(lawyer =>
        lawyer.specialization.toLowerCase() === specialization.toLowerCase()
      );
    }
    if (location) {
      filtered = filtered.filter(lawyer =>
        lawyer.city.toLowerCase() === location.toLowerCase()
      );
    }
    setFilteredLawyers(filtered);
  };

  const clearSearch = () => {
    setSearchQuery('');
    setSpecialization('');
    setLocation('');
    setFilteredLawyers(lData);
  };

  const handleBookNow = () => {
    Alert.alert("Booking", "Your booking request has been sent!", [{ text: "OK" }]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.searchBarContainer}>
        <Icon name="magnify" size={20} color="#666" />
        <TextInput
          style={styles.searchBar}
          placeholder="Search for a lawyer by name"
          value={searchQuery}
          onChangeText={handleSearch}
          onSubmitEditing={() => Keyboard.dismiss()}
          returnKeyType="done"
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={clearSearch}>
            <Icon name="close" size={20} color="#666" />
          </TouchableOpacity>
        )}
      </View>
      <View style={styles.filterContainer}>
        <View style={styles.pickerWrapper}>
          <RNPickerSelect
            onValueChange={handleSpecializationChange}
            items={[
              { label: 'Criminal Law', value: 'Criminal Law' },
              { label: 'Corporate Law', value: 'Corporate Law' },
              { label: 'Family Law', value: 'Family Law' },
              { label: 'Tax Law', value: 'Tax Law' },
            ]}
            placeholder={{ label: "Specialization", value: null }}
            style={pickerSelectStyles}
          />
        </View>
        <View style={styles.pickerWrapper}>
          <RNPickerSelect
            onValueChange={handleLocationChange}
            items={[
              { label: 'Lahore', value: 'Lahore' },
              { label: 'Karachi', value: 'Karachi' },
              { label: 'Islamabad', value: 'Islamabad' },
            ]}
            placeholder={{ label: "Location", value: null }}
            style={pickerSelectStyles}
          />
        </View>
      </View>
      <Text style={styles.recommendedTitle}>Recommended Lawyers</Text>
      <FlatList
        data={filteredLawyers}
        keyExtractor={item => item._id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.lawyerCard} onPress={() => navigation.navigate('Information', { lawyer: item })}>
            <Image source={{uri: 'https://via.placeholder.com/100'}} style={styles.profileImage} />
            <View style={styles.lawyerInfo}>
              <Text style={styles.lawyerName}>{item.name}</Text>
              <Text style={styles.lawyerExpertise}>{item?.specialization}</Text>
              <Text style={styles.lawyerLocation}>Location: {item.city}</Text>
              <Text style={styles.lawyerDescription}>{item?.bio}</Text>
              <Button mode="contained" onPress={() => navigation.navigate('Information', { lawyer: item })} style={styles.bookButton}>
                Book Now
              </Button>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  searchBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 20,
  },
  searchBar: {
    flex: 1,
    height: 40,
    marginLeft: 10,
  },
  filterContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  pickerWrapper: {
    flex: 1,
    marginHorizontal: 5,
  },
  recommendedTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  lawyerCard: {
    flexDirection: 'row',
    backgroundColor: '#f9f9f9',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
    alignItems: 'center',
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginRight: 15,
  },
  lawyerInfo: {
    flex: 1,
  },
  lawyerName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  lawyerExpertise: {
    fontSize: 16,
    color: '#666',
    marginBottom: 5,
  },
  lawyerLocation: {
    fontSize: 16,
    color: '#666',
    marginBottom: 5,
  },
  lawyerDescription: {
    fontSize: 14,
    color: '#999',
  },
  bookButton: {
    marginTop: 10,
    backgroundColor: '#FF6347',
  },
});

const pickerSelectStyles = StyleSheet.create({
  inputIOS: {
    fontSize: 16,
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    color: 'black',
    paddingRight: 30, // to ensure the text is never behind the icon
    backgroundColor: '#fff',
    marginBottom: 10,
    marginHorizontal: 5,
  },
  inputAndroid: {
    fontSize: 16,
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderWidth: 0.5,
    borderColor: '#ddd',
    borderRadius: 8,
    color: 'black',
    paddingRight: 30, // to ensure the text is never behind the icon
    backgroundColor: '#fff',
    marginBottom: 10,
    marginHorizontal: 5,
  },
});

export default SearchScreen;
