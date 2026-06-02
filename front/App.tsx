import React from "react";
import { PaperProvider, MD3LightTheme, } from "react-native-paper";

import AppNavigator from "./src/navigation/AppNavigator";

const theme = {
  ...MD3LightTheme,
};

export default function App() {
  return (
    <PaperProvider theme={theme}>
      <AppNavigator />
    </PaperProvider>
  );
}