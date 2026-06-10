// import React from 'react';
// import {Text, View,StyleSheet, TouchableOpacity} from 'react-native';
// import { AntDesign } from '@expo/vector-icons';

// function Textbox(){
//     return(
//         <>
//         <View>
//         <Text style={{padding:50}}>
//                 hey this is Text 
//         </Text>
//         </View>
//         </>
//     );
// }
// const styles = StyleSheet.create({});

// export default Textbox;
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet } from 'react-native';

const Textbox = ({ route }) => {
  const { name } = route.params;
  const [messages, setMessages] = useState([
    { id: '1', text: 'Hello, how can I assist you?', sender: 'other' },
    { id: '2', text: 'Please review the documents.', sender: 'other' },
    { id: '3', text: 'Looking forward to our meeting.', sender: 'other' },
  ]);
  const [messageText, setMessageText] = useState('');

  const sendMessage = () => {
    if (messageText.trim()) {
      setMessages([
        ...messages,
        { id: (messages.length + 1).toString(), text: messageText, sender: 'me' },
      ]);
      setMessageText('');
    }
  };

  const renderMessage = ({ item }) => (
    <View style={[styles.messageContainer, item.sender === 'me' ? styles.myMessage : styles.otherMessage]}>
      <Text style={styles.messageText}>{item.text}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>{name}</Text>
      <FlatList
        data={messages}
        renderItem={renderMessage}
        keyExtractor={item => item.id}
        style={styles.messagesList}
        contentContainerStyle={styles.messagesListContainer}
      />
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={messageText}
          onChangeText={setMessageText}
          placeholder="Type a message..."
          onSubmitEditing={sendMessage}
        />
        <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
          <Text style={styles.sendButtonText}>Send</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    fontSize: 20,
    fontWeight: 'bold',
    padding: 15,
    backgroundColor: '#ff6347',
    color: '#fff',
    textAlign: 'center',
  },
  messagesList: {
    flex: 1,
    padding: 10,
  },
  messagesListContainer: {
    flexGrow: 1,
    justifyContent: 'flex-end',
  },
  messageContainer: {
    padding: 10,
    borderRadius: 5,
    marginBottom: 10,
    maxWidth: '70%',
  },
  myMessage: {
    alignSelf: 'flex-end',
    backgroundColor: '#ff6347',
  },
  otherMessage: {
    alignSelf: 'flex-start',
    backgroundColor: '#454545', // Darker background color for messages received from other side
  },
  messageText: {
    color: '#fff',
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 10,
    borderTopWidth: 1,
    borderColor: '#ddd',
    backgroundColor: '#fff',
  },
  input: {
    flex: 1,
    padding: 10,
    borderRadius: 5,
    borderColor: '#ddd',
    borderWidth: 1,
    marginRight: 10,
  },
  sendButton: {
    backgroundColor: '#ff6347',
    borderRadius: 5,
    padding: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default Textbox;
