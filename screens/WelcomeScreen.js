import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, Modal } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { launchImageLibrary } from 'react-native-image-picker';
import { useNavigation } from '@react-navigation/native';

const WelcomeScreen = ({user}) => {
  const navigation = useNavigation();
  const [modalVisible, setModalVisible] = useState(false);
  const [profilePic, setProfilePic] = useState(user.profilePic);

  useEffect(() => {
    setModalVisible(true);
  }, []);

  const features = [
    { id: 1, name: "Case Management", description: "Organize and track cases" },
    { id: 2, name: "Client Communication", description: "Communicate with clients" },
    { id: 3, name: "Legal Research", description: "Research legal precedents" },
    { id: 4, name: "Document Management", description: "Manage legal documents" },
  ];

  const renderFeature = ({ item }) => (
    <TouchableOpacity 
      key={item.id} 
      style={styles.featureBox}
      onPress={() => navigation.navigate(item.name.replace(' ', ''))}
    >
      <Icon name={getFeatureIcon(item.id)} size={30} color="#FF6347" style={styles.featureIcon} />
      <Text style={styles.featureName}>{item.name}</Text>
      <Text style={styles.featureDescription}>{item.description}</Text>
    </TouchableOpacity>
  );

  const getFeatureIcon = (id) => {
    switch (id) {
      case 1:
        return "briefcase-outline";
      case 2:
        return "chatbubbles-outline";
      case 3:
        return "book-outline";
      case 4:
        return "document-text-outline";
      default:
        return "help-circle-outline";
    }
  };

  const handleProfilePicUpload = () => {
    launchImageLibrary({ mediaType: 'photo' }, response => {
      if (response.assets && response.assets.length > 0) {
        const selectedImage = response.assets[0].uri;
        setProfilePic({ uri: selectedImage });
        setModalVisible(false);
      }
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.profileContainer}>
        {profilePic ? (
          <Image source={profilePic} style={styles.profilePic} />
        ) : (
          <TouchableOpacity style={styles.profilePicPlaceholder} onPress={() => setModalVisible(true)}>
            <Icon name="camera-outline" size={40} color="#666666" />
          </TouchableOpacity>
        )}
        <View style={styles.profileInfo}>
          <Text style={styles.profileName}>Hi, {user.name}!</Text>
          <Text style={styles.profileSpecialization}>{user.specialization}</Text>
        </View>
      </View>

      <View style={styles.infoBox}>
        <TouchableOpacity style={styles.infoTextContainer} onPress={() => navigation.navigate('Appointment')}>
          <Text style={styles.infoText}>Welcome!</Text>
          <View style={styles.scheduleContainer}>
            <Icon name="calendar-outline" size={30} color="#FF6347" />
            <Text style={styles.scheduleText}>Let's schedule your appointment</Text>
          </View>
        </TouchableOpacity>
      </View>

      <Text style={styles.dashboardHeader}>Dashboard:</Text>
      <View style={styles.featuresContainer}>
        {features.map((item) => renderFeature({ item }))}
      </View>

      <TouchableOpacity 
        style={styles.uniqueFeatureBox}
        onPress={() => navigation.navigate('PerformanceAnalytics')}
      >
        <Icon name="stats-chart-outline" size={30} color="#FF6347" style={styles.uniqueFeatureIcon} />
        <View style={styles.uniqueFeatureTextContainer}>
          <Text style={styles.uniqueFeatureName}>Performance Analytics</Text>
          <Text style={styles.uniqueFeatureDescription}>Analyze your case performance</Text>
        </View>
      </TouchableOpacity>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalText}>Please upload your profile picture</Text>
            <TouchableOpacity 
              style={styles.uploadButton}
              onPress={handleProfilePicUpload}
            >
              <Text style={styles.uploadButtonText}>Upload Picture</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.closeButton} onPress={() => setModalVisible(false)}>
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    paddingHorizontal: 20,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    paddingBottom: 20,
  },
  profileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 40,
    width: '100%',
  },
  profilePic: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: 20,
  },
  profilePicPlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#F0F0F0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 20,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  profileSpecialization: {
    fontSize: 18,
    color: '#666666',
  },
  infoBox: {
    backgroundColor: '#F3F3F3',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FF6347', 
    width: '100%',
  },
  infoTextContainer: {
    alignItems: 'center',
  },
  infoText: {
    fontSize: 18,
    color: '#333333',
    marginBottom: 10,
  },
  scheduleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  scheduleText: {
    fontSize: 18,
    color: '#FF6347',
    marginLeft: 10,
  },
  dashboardHeader: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 8,
    marginBottom: 10,
    color: '#333333',
    textTransform: 'uppercase',
  },
  featuresContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    width: '100%',
  },
  featureBox: {
    backgroundColor: '#F3F3F3',
    padding: 12,
    borderRadius: 15,
    marginBottom: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FF6347',
    width: '46%',
  },
  featureIcon: {
    marginBottom: 10,
  },
  featureName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333333',
    textAlign: 'center',
  },
  featureDescription: {
    fontSize: 12,
    color: '#666666',
    textAlign: 'center',
    marginTop: 5,
  },
  uniqueFeatureBox: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderRadius: 10,
    marginTop: 5,
    backgroundColor: '#F3F3F3',
    borderWidth: 2,
    borderColor: '#FF6347',
    width: '100%',
  },
  uniqueFeatureIcon: {
    marginRight: 20,
  },
  uniqueFeatureTextContainer: {
    flex: 1,
  },
  uniqueFeatureName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
  },
  uniqueFeatureDescription: {
    fontSize: 14,
    color: '#666666',
    marginTop: 5,
  },
  modalBackground: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContainer: {
    backgroundColor: 'white',
    padding: 20,
    marginHorizontal: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
  modalText: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  uploadButton: {
    backgroundColor: '#FF6347',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  uploadButtonText: {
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

export default WelcomeScreen;
