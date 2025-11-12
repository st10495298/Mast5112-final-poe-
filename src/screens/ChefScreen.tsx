import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";
import { addMenuItem, removeMenuItem } from "../functions/menuFunctions";

export default function ChefScreen() {
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [price, setPrice] = useState("");
  const [course, setCourse] = useState("");

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Chef Panel — Manage Menu Items</Text>

      <TextInput placeholder="Dish Name" value={name} onChangeText={setName} style={styles.input} />
      <TextInput placeholder="Description" value={desc} onChangeText={setDesc} style={styles.input} />
      <TextInput placeholder="Price" value={price} onChangeText={setPrice} style={styles.input} keyboardType="numeric" />
      <TextInput placeholder="Course Type (Starters, Mains, Desserts, Beverages)" value={course} onChangeText={setCourse} style={styles.input} />

      <Button
        title="Add Menu Item"
        onPress={() => {
          addMenuItem({ name, description: desc, price: parseFloat(price), course });
          alert(`${name} added successfully!`);
        }}
      />

      <View style={{ marginVertical: 10 }} />

      <Button
        title="Remove Menu Item"
        onPress={() => {
          removeMenuItem(name);
          alert(`${name} removed successfully!`);
        }}
        color="red"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  header: { fontSize: 18, fontWeight: "bold", marginBottom: 15 },
  input: { borderWidth: 1, marginBottom: 10, padding: 8, borderRadius: 5 },
});