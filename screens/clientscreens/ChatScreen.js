
import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const people = [
  { id: '1', name: 'John Doe', messages: ['Hello, how can I assist you?', 'Looking forward to our meeting.'] },
  { id: '2', name: 'Emily Johnson', messages: ['Please review the documents.', 'Sure, take your time.'] },
  { id: '3', name: 'Michael Brown', messages: ['Looking forward to our meeting.', 'Okay, let me know if you need anything else.'] },
];

const ChatScreen = () => {
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredPeople, setFilteredPeople] = useState(people);

  const handleSearch = (query) => {
    setSearchQuery(query);
    if (query === '') {
      setFilteredPeople(people);
    } else {
      setFilteredPeople(people.filter(person => person.name.toLowerCase().includes(query.toLowerCase())));
    }
  };

  const clearSearch = () => {
    setSearchQuery('');
    setFilteredPeople(people);
  };

  const getLastMessage = (messages) => {
    return messages[messages.length - 1];
  };

  const renderPerson = ({ item }) => (
    <TouchableOpacity style={styles.personCard} onPress={() => navigation.navigate('Textbox', { name: item.name })}>
      <View style={styles.personDetails}>
        <Text style={styles.personName}>{item.name}</Text>
        <Text style={styles.recentMessage}>{getLastMessage(item.messages)}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchBar}
          placeholder="Search..."
          value={searchQuery}
          onChangeText={handleSearch}
        />
        {searchQuery ? (
          <TouchableOpacity onPress={clearSearch} style={styles.clearButton}>
            <Text style={styles.clearButtonText}>X</Text>
          </TouchableOpacity>
        ) : null}
      </View>
      <FlatList
        data={filteredPeople}
        keyExtractor={item => item.id}
        renderItem={renderPerson}
        ListEmptyComponent={<Text style={styles.emptyMessage}>No people found.</Text>}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  searchBar: {
    flex: 1,
    height: 40,
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
  },
  clearButton: {
    marginLeft: 10,
  },
  clearButtonText: {
    fontSize: 18,
    color: '#ff6347',
  },
  personCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    marginVertical: 5,
    backgroundColor: '#fff',
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#ddd',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 2,
  },
  personDetails: {
    flex: 1,
  },
  personName: {
    fontSize: 18,
    color: '#ff6347',
  },
  recentMessage: {
    fontSize: 14,
    color: '#333',
    marginTop: 5,
  },
  emptyMessage: {
    textAlign: 'center',
    color: '#999',
    fontSize: 16,
  },
});

export default ChatScreen;
