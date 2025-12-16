import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import SignupScreen from "../Screens/SignupScreen";
import HomeTabs from "./HomeTabs";

const Stack = createNativeStackNavigator();

export default function AppStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      
      {/* App start me Signup */}
      <Stack.Screen name="Signup" component={SignupScreen} />

      {/* Signup ke baad HomeTabs */}
      <Stack.Screen name="HomeTabs" component={HomeTabs} />

    </Stack.Navigator>
  );
}
