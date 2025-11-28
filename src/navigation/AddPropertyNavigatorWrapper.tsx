import React from "react";
import { View } from "react-native";
import ProgressBar from "../components/property/progressBar";
import AddPropertyNavigator from "./AddPropertyNavigator";

export default function AddPropertyWrapper() {
  return (
    <View style={{ flex: 1 }}>
      <ProgressBar steps={5} />
      <AddPropertyNavigator />
    </View>
  );
}
