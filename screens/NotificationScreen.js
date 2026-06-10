import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal, Animated, TouchableWithoutFeedback } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const notifications = [
  {
    id: 1,
    title: "New Case Update",
    description: "You have received a new case update from client Umer.",
  },
  {
    id: 2,
    title: "New Appointment",
    description: "You have a new appointment scheduled for tomorrow at 10:00 AM.",
  },
  {
    id: 3,
    title: "Payment Received",
    description: "Payment of $100 received for the legal service provided.",
  },
  // Add more dummy notification data as needed
];

const NotificationScreen = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedNotification, setSelectedNotification] = useState(null);

  const handleNotificationPress = (notification) => {
    setSelectedNotification(notification);
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
    setSelectedNotification(null);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Notifications</Text>
      </View>
      <ScrollView style={styles.notificationContainer}>
        {notifications.map(notification => (
          <TouchableOpacity key={notification.id} style={styles.notificationBox} onPress={() => handleNotificationPress(notification)}>
            <View style={styles.iconContainer}>
              <Ionicons name="notifications" size={24} color="#ff6347" />
            </View>
            <View style={styles.textContainer}>
              <Text style={styles.notificationTitle}>{notification.title}</Text>
              <Text style={styles.notificationDescription}>{notification.description}</Text>
            </View>
            <Ionicons name="chevron-forward-outline" size={24} color="#666" style={styles.icon} />
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Notification Modal */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={closeModal}
      >
        <TouchableWithoutFeedback onPress={closeModal}>
          <View style={styles.modalOverlay}>
            <Animated.View style={styles.modalContent}>
              {selectedNotification && (
                <>
                  <Text style={styles.modalTitle}>{selectedNotification.title}</Text>
                  <Text style={styles.modalDescription}>{selectedNotification.description}</Text>
                  <TouchableOpacity style={styles.okButton} onPress={closeModal}>
                    <Text style={styles.okButtonText}>OK</Text>
                  </TouchableOpacity>
                </>
              )}
            </Animated.View>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    backgroundColor: '#ff6347',
    paddingTop: 40,
    paddingBottom: 20,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: '#fff',
  },
  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  notificationContainer: {
    flex: 1,
    paddingVertical: 20,
    paddingHorizontal: 15,
  },
  notificationBox: {
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    padding: 15, // Decreased padding
    marginBottom: 10, // Decreased margin
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: '#ff6347',
    borderWidth: 2,
  },
  iconContainer: {
    backgroundColor: '#ffe5d0',
    borderRadius: 15,
    padding: 8, // Decreased padding
    marginRight: 12, // Decreased margin
  },
  textContainer: {
    flex: 1,
  },
  notificationTitle: {
    fontSize: 16, // Decreased font size
    fontWeight: 'bold',
    marginBottom: 3, // Decreased margin
  },
  notificationDescription: {
    fontSize: 14, // Decreased font size
    color: '#666',
  },
  icon: {
    marginLeft: 8, // Decreased margin
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    width: '80%',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#ff6347',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  modalDescription: {
    fontSize: 16,
    marginBottom: 20,
    textAlign: 'center',
  },
  okButton: {
    backgroundColor: '#ff6347',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
  },
  okButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
});

export default NotificationScreen;
