import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Modal, Image } from 'react-native';
import { Avatar, Divider, Button } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import * as ImagePicker from 'expo-image-picker';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';

const ProfileScreen = () => {
  const navigator = useNavigation();
  const [profileImage, setProfileImage] = useState('https://via.placeholder.com/120'); // Placeholder image URL
  const [newPost, setNewPost] = useState('');
  const [userData, setUserData] = useState({});
  const [profileData, setProfileData] = useState({
    connections: 300
  });

  const [modalVisible, setModalVisible] = useState(false);
  const [tempImage, setTempImage] = useState(null);

  // Request media library permissions
  const requestPermission = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      alert('Sorry, we need camera roll permissions to make this work!');
    }
  };
     
  const getUserData = async ()=>{
    const token = await AsyncStorage.getItem('token');
    axios.post('https://lawyers-api-e3c5345b435f.herokuapp.com/api/client', {token}).then(res =>{
      setUserData(res.data);
    })
  }
  useEffect(()=>{
    getUserData();
  }, []);

  

  useEffect(() => {
    requestPermission();
  }, []);

  // Function to handle image selection
  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 4],
      quality: 1,
    });


    if (!result.canceled && result.assets && result.assets.length > 0) {
      const selectedImage = result.assets[0].uri;
      console.log('Selected Image URI:', selectedImage);
      setTempImage(selectedImage);
      setModalVisible(true); // Show the modal with the selected image
    } else {
      console.log('Image selection canceled or no assets found');
    }
  };

  // Function to confirm the image selection
  const confirmImage = () => {
    console.log('Confirming Image:', tempImage);
    if (tempImage) {
      setProfileImage(tempImage);
      setModalVisible(false); // Hide the modal
    }
  };
  const logoutHandler = async ()=>{
       AsyncStorage.clear();
       navigator.navigate('MainHomeScreen')
  }

  // Function to handle adding a new post
  const addPost = () => {
    if (newPost.trim()) {
      setProfileData({
        ...profileData,
        posts: [{ id: Date.now(), content: newPost }, ...profileData.posts],
      });
      setNewPost('');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.profileHeader}>
        <TouchableOpacity onPress={pickImage} style={styles.imageContainer}>
          <Avatar.Image
            size={120}
            source={{ uri: profileImage }}
            style={styles.avatar}
          />
          <View style={styles.editIconContainer}>
            <Icon name="camera" size={24} color="#fff" />
          </View>
        </TouchableOpacity>
        <Text style={styles.profileName}>{userData.name}</Text>
        <View style={styles.connectionContainer}>
          <Text style={styles.connectionCount}>{profileData.connections}</Text>
          <Text style={styles.connectionLabel}>Connections</Text>
          <Button
            mode="contained"
            icon="account-plus"
            onPress={() => console.log('Add Connection Pressed')}
            style={styles.addConnectionButton}
          >
            Add Connection
          </Button>
        </View>
      </View>

      <Divider style={styles.divider} />

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button}>
          <Icon name="account-edit" size={24} color="#fff" />
          <Text style={styles.buttonText}>Edit Profile</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button}>
          <Icon name="information-outline" size={24} color="#fff" />
          <Text style={styles.buttonText}>More Info</Text>
        </TouchableOpacity>
      </View>

      <Divider style={styles.divider} />

      {/* <View style={styles.postsContainer}>
        <Text style={styles.postsHeader}>Posts</Text>
        <View style={styles.newPostContainer}>
          <TextInput
            style={styles.newPostInput}
            placeholder="What's on your mind?"
            value={newPost}
            onChangeText={setNewPost}
          />
          <Button
            mode="contained"
            icon="plus"
            onPress={addPost}
            style={styles.addPostButton}
          >
            Add Post
          </Button>
        </View>
        {profileData.posts.map((post) => (
          <View key={post.id} style={styles.postBox}>
            <Text style={styles.postContent}>{post.content}</Text>
          </View>
        ))}
      </View> */}

      {/* <Divider style={styles.divider} /> */}

      <View style={styles.bottomButtonContainer}>
        <Button
          mode="contained"
          icon="logout"
          onPress={logoutHandler}
          style={styles.bottomButton}
        >
          Sign Out
        </Button>
        {/* <Button
          mode="contained"
          icon="cog"
          onPress={() => console.log('Settings Pressed')}
          style={styles.bottomButton}
        >
          Settings
        </Button> */}
      </View>

      {/* Modal for confirming image selection */}
      <Modal
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            {tempImage ? (
              <Image source={{ uri: tempImage }} style={styles.previewImage} />
            ) : (
              <Text>No image selected</Text>
            )}
            <View style={styles.modalButtons}>
              <Button
                mode="contained"
                onPress={confirmImage}
                style={styles.confirmButton}
              >
                Add
              </Button>
              <Button
                mode="outlined"
                onPress={() => setModalVisible(false)}
                style={styles.cancelButton}
              >
                Cancel
              </Button>
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: 20,
  },
  imageContainer: {
    position: 'relative',
    alignItems: 'center',
  },
  avatar: {
    marginBottom: 10,
  },
  editIconContainer: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#FF6347',
    borderRadius: 50,
    padding: 8,
  },
  profileName: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  connectionContainer: {
    alignItems: 'center',
    marginTop: 20,
  },
  connectionCount: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  connectionLabel: {
    fontSize: 16,
    color: '#888',
  },
  addConnectionButton: {
    marginTop: 10,
    backgroundColor: '#FF6347',
  },
  divider: {
    width: '80%',
    marginVertical: 20,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FF6347',
    padding: 10,
    borderRadius: 5,
    width: '40%',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#fff',
    marginLeft: 10,
  },
  postsContainer: {
    width: '100%',
    paddingHorizontal: 20,
  },
  postsHeader: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  newPostContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  newPostInput: {
    flex: 1,
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 5,
    padding: 10,
    marginRight: 10,
    fontSize: 16,
  },
  addPostButton: {
    backgroundColor: '#FF6347',
  },
  postBox: {
    backgroundColor: '#f8f8f8',
    padding: 15,
    borderRadius: 5,
    marginBottom: 10,
  },
  postContent: {
    fontSize: 16,
  },
  bottomButtonContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: 20,
  },
  bottomButton: {
    flex: 1,
    marginHorizontal: 5,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    width: '80%',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
  },
  previewImage: {
    width: '100%',
    height: 200,
    borderRadius: 10,
    marginBottom: 20,
  },
  modalButtons: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
  },
  confirmButton: {
    flex: 1,
    marginRight: 10,
    backgroundColor: '#FF6347',
  },
  cancelButton: {
    flex: 1,
    borderColor: '#FF6347',
    borderWidth: 1,
  },
});

export default ProfileScreen;
