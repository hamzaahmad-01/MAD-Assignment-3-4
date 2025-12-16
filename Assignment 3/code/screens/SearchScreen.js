import React, { useState } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet } from 'react-native';

const items = [
  { id: '1', title: 'Spicy Pizza', description: 'Delicious cheesy pizza' },
  { id: '2', title: 'Veg Burger', description: 'Fresh vegetable burger' },
  { id: '3', title: 'Ice Cream', description: 'Cold and sweet dessert' },
];

export default function SearchScreen({ navigation }) {
  const [query, setQuery] = useState('');
  const filtered = items.filter(item => item.title.toLowerCase().includes(query.toLowerCase()));

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Search Screen</Text>
      <TextInput
        placeholder="Search items..."
        style={styles.input}
        value={query}
        onChangeText={setQuery}
      />
      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.item}
            onPress={() => navigation.navigate('Details', { item })}
          >
            <Text style={styles.title}>{item.title}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: '#fff' },
  header: { fontSize: 28, fontWeight: 'bold', marginBottom: 10, textAlign: 'center' },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10, marginBottom: 15 },
  item: { padding: 15, borderBottomWidth: 1, borderColor: '#eee' },
  title: { fontSize: 16 },
});
