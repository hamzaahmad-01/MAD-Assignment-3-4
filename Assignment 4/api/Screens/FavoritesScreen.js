import React, { useContext } from "react";
import { View, FlatList, Text } from "react-native";
import { FavoritesContext } from "../context/FavoritesContext";
import FoodCard from "../Component/FoodCard";

export default function FavoritesScreen({ navigation }) {
  const { favorites } = useContext(FavoritesContext);

  return (
    <View style={{ flex: 1, padding: 15 }}>
      {favorites.length === 0 ? (
        <Text>No favorites yet.</Text>
      ) : (
        <FlatList
          data={favorites}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <FoodCard
              item={item}
              onPress={() =>
                navigation.navigate("Details", {
                  id: item.id,
                  name: item.name,
                  description: item.description,
                  image: item.image,
                })
              }
            />
          )}
        />
      )}
    </View>
  );
}
