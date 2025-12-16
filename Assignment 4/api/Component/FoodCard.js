import React from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";

export default function FoodCard({ item, onPress }) {
  return (
    <TouchableOpacity onPress={onPress} style={{ padding: 15 }}>
      <Image
        source={{ uri: item.image }}
        style={{ height: 140, width: "100%", borderRadius: 10 }}
      />
      <Text style={{ fontSize: 18, marginTop: 10 }}>{item.name}</Text>
    </TouchableOpacity>
  );
}
