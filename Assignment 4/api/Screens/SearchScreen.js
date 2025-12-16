import React, { useState } from "react";
import {
  View,
  TextInput,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
} from "react-native";

export default function SearchScreen({ navigation }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const searchAPI = async () => {
    if (!searchTerm.trim()) return;

    setLoading(true);

    try {
      const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${searchTerm}`
      );

      const data = await response.json();
      setResults(data.meals || []);
    } catch (err) {
      console.log(err);
    }

    setLoading(false);
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <TextInput
        placeholder="Search food..."
        value={searchTerm}
        onChangeText={setSearchTerm}
        onSubmitEditing={searchAPI}
        style={{
          borderWidth: 1,
          padding: 12,
          borderRadius: 10,
          marginBottom: 20,
        }}
      />

      {loading && <Text>Loading...</Text>}

      <FlatList
        data={results}
        keyExtractor={(item) => item.idMeal}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() =>
              navigation.navigate("Details", {
                id: item.idMeal,
                name: item.strMeal,
                description: item.strInstructions,
                image: item.strMealThumb,
              })
            }
            style={{ marginBottom: 20 }}
          >
            <Image
              source={{ uri: item.strMealThumb }}
              style={{ width: "100%", height: 150, borderRadius: 10 }}
            />
            <Text style={{ fontSize: 18, marginTop: 10 }}>{item.strMeal}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
