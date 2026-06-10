import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

const LegalResearch = () => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Legal Research</Text>
      
      <Text style={styles.sectionTitle}>Introduction</Text>
      <Text style={styles.text}>
        Welcome to Legal Research Assistant. Our platform is designed to assist legal practitioners in conducting thorough and accurate legal research across various practice areas. Whether you're a seasoned attorney or a law student, our goal is to provide you with the tools and resources you need to succeed in your research endeavors.
      </Text>
      
      <Text style={styles.sectionTitle}>Sources of Law</Text>
      <Text style={styles.text}>
        Our legal research covers a wide range of sources, including statutes, case law, regulations, and legal commentary. We aggregate information from reputable sources such as government databases, court records, and academic publications to ensure comprehensive coverage of legal principles and precedents. By accessing a diverse array of legal materials, you can gain valuable insights into the interpretation and application of the law.
      </Text>
      
      <Text style={styles.sectionTitle}>Research Methodology</Text>
      <Text style={styles.text}>
        Our research methodology involves rigorous analysis and evaluation of legal sources to ensure accuracy and reliability. We employ both traditional and innovative research techniques, including keyword searches, citation analysis, and cross-referencing, to uncover relevant legal information. Additionally, we provide advanced search filters and customization options to tailor your research approach to your specific needs and preferences.
      </Text>
      
      <Text style={styles.sectionTitle}>Practice Areas</Text>
      <Text style={styles.text}>
        Our legal research covers a broad spectrum of practice areas, including contract law, tort law, criminal law, intellectual property law, and more. Whether you're working on a complex litigation case or drafting a legal memorandum, our platform offers specialized research tools and resources to support your work. We understand that each practice area has its unique challenges and requirements, and we strive to deliver targeted solutions to address your research needs effectively.
      </Text>
      
      <Text style={styles.sectionTitle}>Legal Updates</Text>
      <Text style={styles.text}>
        Stay informed about the latest legal developments with our regular updates and alerts. We monitor changes in legislation, case law, and regulatory frameworks to keep you abreast of important developments that may impact your practice. Our team of legal experts curates relevant news articles, court decisions, and statutory amendments to provide you with timely and actionable information. By staying ahead of the curve, you can anticipate potential legal issues and proactively advise your clients on the best course of action.
      </Text>
      
      <Text style={styles.sectionTitle}>Feedback</Text>
      <Text style={styles.text}>
        We value your feedback and suggestions for improving our legal research services. If you have any questions, comments, or feature requests, please don't hesitate to reach out to us at research@legalassistant.com. Your input helps us enhance our platform and better serve the needs of the legal community. Thank you for choosing Legal Research Assistant as your trusted partner in legal research.
      </Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#f5f5f5', // Light background color
    marginTop: '10%',
    paddingBottom: '20%',
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333', // Darker text color
    marginBottom: 20,
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 20,
    marginBottom: 10,
  },
  text: {
    fontSize: 16,
    color: '#666', // Lighter text color
    lineHeight: 24,
  },
});

export default LegalResearch;
