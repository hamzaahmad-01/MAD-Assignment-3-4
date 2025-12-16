import React, { useContext } from "react";
import { View, Text, Image, TouchableOpacity, ScrollView } from "react-native";
import { FavoritesContext } from "../context/FavoritesContext";

export default function DetailsScreen({ route }) {
  const { id, name, description, image } = route.params;

  const { favorites, addFavorite, removeFavorite } = useContext(FavoritesContext);

  const isFav = favorites.some((item) => item.id === id);

  return (
    <ScrollView style={{ flex: 1, padding: 20 }}>
      <Image
        source={{ uri: image }}
        style={{
          width: "100%",
          height: 250,
          borderRadius: 12,
          marginBottom: 15,
        }}
      />

      <Text style={{ fontSize: 28, fontWeight: "bold" }}>{name}</Text>

      <Text style={{ fontSize: 16, marginTop: 15, lineHeight: 24 }}>
        {description}
      </Text>

      <TouchableOpacity
        onPress={() => {
          isFav
            ? removeFavorite(id)
            : addFavorite({ id, name, description, image });
        }}
        style={{
          marginTop: 25,
          padding: 15,
          backgroundColor: isFav ? "#c70000" : "#000",
          borderRadius: 10,
          alignItems: "center",
        }}
      >
        <Text style={{ color: "#fff", fontSize: 18 }}>
          {isFav ? "Remove from Favorites" : "Add to Favorites"}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
