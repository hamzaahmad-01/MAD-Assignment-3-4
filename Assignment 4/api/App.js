import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import AppStack from "./Navigation/AppStack";
import { FavoritesProvider } from "./context/FavoritesContext";

export default function App() {
  return (
    <FavoritesProvider>
      <NavigationContainer>
        <AppStack />

      </NavigationContainer>
    </FavoritesProvider>
    
  );
}
  