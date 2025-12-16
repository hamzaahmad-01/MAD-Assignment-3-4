import React, { useContext } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { FavoritesContext } from '../context/FavoritesContext';

export default function DetailsScreen({ route }) {
  const { item } = route.params;
  const { addFavorite, removeFavorite, isFavorite } = useContext(FavoritesContext);

  return (
    <ScrollView style={styles.container}>
      {/* Image */}
      <Image source={item.image} style={styles.image} />

      {/* Title */}
      <Text style={styles.title}>{item.title}</Text>

      {/* About / Description Section */}
      <Text style={styles.header}>About</Text>
      <Text style={styles.description}>{item.description}</Text>

      {/* Extra details (optional static info) */}
      <Text style={styles.header}>Details</Text>
      <Text style={styles.description}>
        {item.title} is one of our most popular items. Prepared fresh and served with love.
        Perfect for your cravings anytime!
      </Text>

      {/* Add / Remove Favorite */}
      <TouchableOpacity
        style={styles.favButton}
        onPress={() => isFavorite(item.id) ? removeFavorite(item.id) : addFavorite(item)}
      >
        <Text style={{ color: 'white', fontWeight: 'bold', fontSize: 16 }}>
          {isFavorite(item.id) ? 'Remove from Favorites' : 'Add to Favorites'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20 },
  image: { width: '100%', height: 250, borderRadius: 12, marginBottom: 20 },
  title: { fontSize: 26, fontWeight: 'bold', marginBottom: 15, textAlign: 'center' },
  header: { fontSize: 20, fontWeight: 'bold', marginTop: 15, marginBottom: 5 },
  description: { fontSize: 16, color: '#555', lineHeight: 22 },
  favButton: {
    backgroundColor: '#ff6347',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 25,
  },
});
