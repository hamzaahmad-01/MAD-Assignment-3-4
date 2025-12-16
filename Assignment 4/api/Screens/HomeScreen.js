import React from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import { FOOD } from "../Data/FoodData";  // <-- Correct import
import { useFavorites } from "../context/FavoritesContext"; // <-- IMPORTANT

export default function HomeScreen({ navigation }) {

  const { addFavorite, removeFavorite, isFavorite } = useFavorites(); // <-- PROPER HOOK

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Food Items</Text>

      <FlatList
        data={FOOD}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate("Details", { item })}
          >
            <Image source={item.image} style={styles.image} />

            <View style={styles.content}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.description}>{item.description}</Text>

              <TouchableOpacity
                style={styles.favButton}
                onPress={() =>
                  isFavorite(item.id)
                    ? removeFavorite(item.id)
                    : addFavorite(item)
                }
              >
                <Text style={{ color: "white" }}>
                  {isFavorite(item.id)
                    ? "Remove From Favorites"
                    : "Add to Favorites"}
                </Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: "#fff" },
  header: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 10,
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#f4f4f4",
    marginVertical: 8,
    padding: 10,
    borderRadius: 10,
    elevation: 3,
  },
  image: { width: 90, height: 90, borderRadius: 10 },
  content: { flex: 1, paddingLeft: 10, justifyContent: "center" },
  title: { fontSize: 18, fontWeight: "bold" },
  description: { fontSize: 14, color: "#666", marginBottom: 5 },
  favButton: {
    backgroundColor: "#ff5500",
    padding: 6,
    borderRadius: 6,
    alignItems: "center",
  },
});
