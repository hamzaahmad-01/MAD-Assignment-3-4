import React from "react";
import { View, Text, TouchableOpacity } from "react-native";

export default function ProfileScreen({ navigation }) {
  return (
    <View style={{ flex: 1, padding: 30 }}>
      <Text style={{ fontSize: 25, fontWeight: "bold" }}>Profile</Text>
      <Text style={{ marginTop: 20 }}>Name: Demo User</Text>
      <Text>Email: demo@gmail.com</Text>

      <TouchableOpacity
        onPress={() => navigation.navigate("Login")}
        style={{
          padding: 15,
          backgroundColor: "black",
          marginTop: 30,
          borderRadius: 10,
          alignItems: "center",
        }}
      >
        <Text style={{ color: "#fff" }}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}
