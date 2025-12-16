import React from "react";
import { View, Text } from "react-native";

export default function AboutScreen() {
  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 26, fontWeight: "bold" }}>About This App</Text>

      <Text style={{ marginTop: 15, fontSize: 16, lineHeight: 22 }}>
        This is a Food Explorer App created as a semester project.
        It includes navigation, static UI screens, favorites management,
        and API integration using RapidAPI (TheMealDB API).
      </Text>

      <Text style={{ marginTop: 20, fontSize: 16, lineHeight: 22 }}>
        Users can:
        {"\n"}• Browse foods
        {"\n"}• View detailed recipe info
        {"\n"}• Search foods from an online API
        {"\n"}• Add items to favorites
      </Text>
    </View>
  );
}
