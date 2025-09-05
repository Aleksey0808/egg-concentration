import { AppState, View, Image, StatusBar } from "react-native"; 
import React, { useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { FontProvider } from "./src/context/FontContext";
import { EggFocusProvider } from "./src/context/EggFocusContext";
import PreviewScreen from "./src/screens/PreviewScreen";
import AboutScreen from "./src/screens/AboutScreen";
import HomeScreen from "./src/screens/HomeScreen";
import CustomTimerScreen from "./src/screens/CustomTimerScreen";
import CustomSettingsScreen from "./src/screens/CustomSettingsScreen";
import GameScreen from "./src/screens/GameScreen";
import ResultScreen from "./src/screens/ResultScreen";
import SettingsScreen from "./src/screens/SettingsScreen";

const Stack = createStackNavigator();

export default function App() {

  return (
    <EggFocusProvider>
    <FontProvider>
        <NavigationContainer>
          <StatusBar 
            barStyle="light-content" 
            backgroundColor="transparent" 
            translucent 
          />
          <Stack.Navigator initialRouteName="Preview">
            <Stack.Screen name="Preview" component={PreviewScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
            <Stack.Screen name="About" component={AboutScreen} options={{ headerShown: false }} />
            <Stack.Screen name="CustomTimer" component={CustomTimerScreen} options={{ headerShown: false }} />
            <Stack.Screen name="CustomSettings" component={CustomSettingsScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Game" component={GameScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Result" component={ResultScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Settings" component={SettingsScreen} options={{ headerShown: false }} />
          </Stack.Navigator>
        </NavigationContainer>
        </FontProvider>
        </EggFocusProvider>
  );
}
