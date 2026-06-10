import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

const FAQ = () => {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const faqs = [
    {
      question: "What is Personal Assistant?",
      answer: "Personal Assistant is a digital companion designed to help you with legal knowledge, scheduling consultations, and managing your cases."
    },
    {
      question: "Is my information secure?",
      answer: "Yes, we take the security of your personal information very seriously and implement various measures to protect it."
    },
    {
      question: "How can I book a consultation?",
      answer: "You can book a consultation through the 'Schedule Consultation' feature in the app, where you can choose available experts and times."
    },
    {
      question: "Can I view my previous cases?",
      answer: "Yes, you can view your previous cases under the 'My Cases' section in the app."
    },
    {
      question: "Who can I contact for support?",
      answer: "You can contact our support team at support@personalassistant.com for any questions or issues."
    }
  ];

  const handlePress = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>FAQ</Text>
      </View>
      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        {faqs.map((faq, index) => (
          <TouchableOpacity key={index} style={styles.faqBox} onPress={() => handlePress(index)}>
            <Text style={styles.question}>{faq.question}</Text>
            {expandedIndex === index && <Text style={styles.answer}>{faq.answer}</Text>}
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
   // backgroundColor: '#ff6347',
   backgroundColor:'#ffffff',
    padding: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerText: {
    fontSize: 28,
    fontWeight: 'bold',
   // color: '#ffffff',
   color:'#ff6347',
   paddingTop: 50,
  },
  scrollViewContent: {
    padding: 20,
  },
  faqBox: {
    backgroundColor: '#e0e0e0',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    minHeight: 80, // Set minimum height for standard height
    justifyContent: 'center',
  },
  question: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  answer: {
    fontSize: 16,
    color: '#666',
    marginTop: 10,
  },
});

export default FAQ;


