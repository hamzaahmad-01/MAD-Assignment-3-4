import React from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";

export default function SignupScreen({ navigation }) {
  return (
    <View style={{ flex: 1, padding: 30, justifyContent: "center" }}>
      <Text style={{ fontSize: 28, fontWeight: "bold", marginBottom: 30 }}>
        Signup
      </Text>

      <TextInput placeholder="Name" style={styles.input} />
      <TextInput placeholder="Email" style={styles.input} />
      <TextInput placeholder="Password" secureTextEntry style={styles.input} />

      <TouchableOpacity
        onPress={() => navigation.navigate("HomeTabs")}
        style={styles.btn}
      >
        <Text style={{ color: "#fff", fontSize: 18 }}>Create Account</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = {
  input: {
    borderWidth: 1,
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
  },
  btn: {
    backgroundColor: "black",
    padding: 15,
    alignItems: "center",
    borderRadius: 10,
    marginTop: 10,
  },
};
