import React from "react";
import { View, StyleSheet } from "react-native";

export default function ProgressBar({ steps, current = 1 }) {
  return (
    <View style={styles.container}>
      {Array.from({ length: steps }).map((_, index) => (
        <View
          key={index}
          style={[
            styles.bar,
            index < current ? styles.active : styles.inactive,
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    height: 8,
    marginHorizontal: 20,
    marginTop: 20,
  },
  bar: {
    flex: 1,
    marginHorizontal: 3,
    borderRadius: 5,
  },
  active: { backgroundColor: "#4A4BFF" },
  inactive: { backgroundColor: "#D1D5DB" },
});
