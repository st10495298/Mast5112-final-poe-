import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function MenuCard({ item }: any) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{item.name}</Text>
      <Text>{item.description}</Text>
      <Text>Course: {item.course}</Text>
      <Text>Price: R{item.price}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 10,
    marginVertical: 5,
    backgroundColor: "#F8F8F8",
    borderRadius: 5,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  name: { fontWeight: "bold", fontSize: 16 },
});