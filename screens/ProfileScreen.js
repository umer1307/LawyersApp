import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, ImageBackground, Image, Modal, TextInput } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import Animated from 'react-native-reanimated';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';

const LawyerProfileScreen = () => {
  const navigator = useNavigation();
  const [profileInfo, setProfileInfo] = useState({
    profilePic: require('../assets/hassan.jpeg'),
    connectionsCount: 100,
    experience: "",
    bioData: "",
    // Added location field
  });
  const [isEditProfileModalVisible, setEditProfileModalVisible] = useState(false);
  let [userData, setUserData] = useState({});
  const getUserData = async ()=>{
    const token = await AsyncStorage.getItem('token');
    axios.post('https://lawyers-api-e3c5345b435f.herokuapp.com/api/lawyer', {token}).then(res =>{
      setUserData(res.data);      
    })
  }
  useEffect(()=>{
    getUserData();
  },[]);

  const handleEditProfile = () => {
    setEditProfileModalVisible(true);
  };

  const handleLogout = () => {
    AsyncStorage.clear().then(()=> {
      navigator.navigate("MainHomeScreen");
    });
    // Implement logout functionality
  };

  const handleSaveProfile = async () => {
    setEditProfileModalVisible(false);
    const token = await AsyncStorage.getItem('token');
    axios.post('https://lawyers-api-e3c5345b435f.herokuapp.com/api/lawyer/edit', {token, exp: profileInfo.experience, bio: profileInfo.bioData})
    .then(res =>{
      setUserData(res.data);      
    })
    // setProfileInfo({ ...profileInfo, name: newName });
  };

  const renderInfoSection = (heading, info, placeholder) => {
    return (
      <View style={styles.profileInfoContainer}>
        <Text style={styles.infoHeading}>{heading}</Text>
        {info ? (
          <Text style={styles.infoText}>{info}</Text>
        ) : (
          <Animated.View style={styles.iconContainer}>
            <Icon name="alert-circle-outline" size={24} color="#FF6347" />
            <Text style={styles.placeholderText}>{placeholder}</Text>
          </Animated.View>
        )}
      </View>
    );
  };

  return (
    <ScrollView style={styles.container}>
      <ImageBackground source={require('../assets/pbg.jpeg')} style={styles.backgroundImage}>
        <View style={styles.overlay}>
          <Image source={profileInfo.profilePic} style={styles.profilePic} />
          <TouchableOpacity onPress={handleEditProfile} style={styles.editProfileButton}>
            <Icon name="pencil" size={20} color="#666" />
          </TouchableOpacity>
          <Text style={styles.profileName}>{userData.name}</Text>
          <Text style={styles.statLabel}>Connections: {profileInfo.connectionsCount}</Text>
        </View>
      </ImageBackground>

      <TouchableOpacity style={styles.editProfileButtonContainer} onPress={handleEditProfile}>
        <Text style={styles.editProfileButtonText}>Edit Profile</Text>
      </TouchableOpacity>

      {renderInfoSection("Experience", userData.exp, "Add your experience 'Click Edit Profile'")}
      {renderInfoSection("Bio Data", userData.bio, "Add your bio data 'Click Edit Profile'")}
      {renderInfoSection("Expertise", userData.specialization, "Add your expertise 'Click Edit Profile' ")}
      {renderInfoSection("Location", userData.city, "Add your location 'Click Edit Profile'")}

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Icon name="log-out-outline" size={24} color="#fff" />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>

      {/* Edit Profile Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={isEditProfileModalVisible}
        onRequestClose={() => setEditProfileModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Edit Profile</Text>
            {/* <TextInput
              style={styles.inputField}
              placeholder="Enter Name"
              onChangeText={text => setNewName(text)}
            /> */}
            <TextInput
              style={styles.inputField}
              placeholder="Enter Experience"
              onChangeText={text => setProfileInfo({ ...profileInfo, experience: text })}
            />
            <TextInput
              style={styles.inputField}
              placeholder="Enter Bio Data"
              onChangeText={text => setProfileInfo({ ...profileInfo, bioData: text })}
            />
            {/* <TextInput
              style={styles.inputField}
              placeholder="Enter Expertise"
              onChangeText={text => setProfileInfo({ ...profileInfo, expertise: text })}
            /> */}
            {/* <TextInput
              style={styles.inputField}
              placeholder="Enter Location"
              onChangeText={text => setProfileInfo({ ...profileInfo, location: text })} // Added location input
            /> */}
            <TouchableOpacity onPress={handleSaveProfile} style={styles.saveButton}>
              <Text style={styles.saveButtonText}>Save</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setEditProfileModalVisible(false)} style={styles.modalCloseButton}>
              <Text style={styles.modalCloseButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundImage: {
    flex: 1,
    resizeMode: "cover",
    justifyContent: "center",
  },
  overlay: {
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 20,
    alignItems: 'center',
  },
  profilePic: {
    width: 100,
    height: 100,
    marginTop: 20,
    borderRadius: 60,
    marginBottom: 10,
    
  },
  editProfileButton: {
    position: 'absolute',
    top: 20,
    right: 20,
    zIndex: 1,
  },
  profileName: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  statLabel: {
    fontSize: 16,
    color: '#fff',
    marginBottom: 5,
  },
  editProfileButtonContainer: {
    backgroundColor: '#FF6347',
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 20,
    alignSelf: 'center',
    marginVertical: 20,
  },
  editProfileButtonText: {
    color: '#fff',
    fontSize: 18,
  },
  profileInfoContainer: {
    backgroundColor: '#f9f9f9',
    padding: 20,
    marginVertical: 10,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#FF6347',
    width: '96%',
    alignSelf: 'center',
  },
  infoHeading: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  infoText: {
    fontSize: 16,
    marginBottom: 5,
  },
  iconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  placeholderText: {
    fontSize: 16,
    color: '#FF6347',
    marginLeft: 10,
  },
  logoutButton: {
    backgroundColor: '#f44336',
    borderRadius: 20,
    width: 200,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    flexDirection: 'row',
    marginBottom: 20,
    marginTop: '10%',
  },
  logoutText: {
    color: '#fff',
    marginLeft: 5,
    fontSize: 20,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    width: '80%',
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  inputField: {
    borderWidth: 2,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
  },
  saveButton: {
    backgroundColor: '#FF6347',
    borderRadius: 10,
    padding: 10,
    alignSelf: 'center',
    marginTop: 10,
    width: '100%',
    margin: 10,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  modalCloseButton: {
    backgroundColor: '#808080',
    borderRadius: 10,
    padding: 10,
    alignSelf: 'center',
    marginTop: 10,
    width: '100%',
  },
  modalCloseButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  bottomContainer: {
    backgroundColor: '#FF6347',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingVertical: 20,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  bottomContainerText: {
    color: '#fff',
    fontSize: 18,
  },
});

export default LawyerProfileScreen;

