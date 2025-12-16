import React, { useContext } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { FavoritesContext } from '../context/FavoritesContext';

const items = [
  { id: '1', title: 'Spicy Pizza', description: 'Delicious cheesy pizza', image: require('../assets/images/pizzaa.jpeg') },
  { id: '2', title: 'Veg Burger', description: 'Fresh vegetable burger', image: require('../assets/images/burger.jpeg') },
  { id: '3', title: 'Ice Cream', description: 'Cold and sweet dessert', image: require('../assets/images/ice-cream.jpg') },
];

export default function HomeScreen({ navigation }) {
  const { addFavorite, removeFavorite, isFavorite } = useContext(FavoritesContext);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Home Screen</Text>
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('Details', { item })}
          >
            <Image source={item.image} style={styles.image} />
            <View style={styles.content}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.description}>{item.description}</Text>
              <TouchableOpacity
                style={styles.favButton}
                onPress={() => isFavorite(item.id) ? removeFavorite(item.id) : addFavorite(item)}
              >
                <Text style={{ color: 'white' }}>{isFavorite(item.id) ? 'Remove from Favorites' : 'Add to Favorites'}</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: '#fff' },
  header: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', marginBottom: 10 },
  card: { flexDirection: 'row', backgroundColor: '#f8f8f8', marginVertical: 8, borderRadius: 12, overflow: 'hidden', elevation: 3 },
  image: { width: 100, height: 100 },
  content: { flex: 1, padding: 10, justifyContent: 'center' },
  title: { fontSize: 18, fontWeight: 'bold' },
  description: { fontSize: 14, color: '#555', marginBottom: 5 },
  favButton: { backgroundColor: '#ff6347', padding: 5, borderRadius: 6, alignItems: 'center' },
});
