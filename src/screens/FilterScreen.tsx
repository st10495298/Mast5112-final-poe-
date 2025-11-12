import React, { useState } from "react";
import { View, Text, TextInput, FlatList, StyleSheet } from "react-native";
import { filterByCourse } from "../functions/menuFunctions";
import MenuCard from "../components/MenuCard";

export default function FilterScreen() {
  const [course, setCourse] = useState("");
  const [filtered, setFiltered] = useState<any[]>([]);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Guest Filter — View by Course</Text>
      <TextInput
        placeholder="Enter course (Starters, Mains, Desserts, Beverages)"
        value={course}
        onChangeText={setCourse}
        style={styles.input}
      />
      <Text style={styles.filter} onPress={() => setFiltered(filterByCourse(course))}>
        Tap here to Filter
      </Text>

      <FlatList
        data={filtered}
        renderItem={({ item }) => <MenuCard item={item} />}
        keyExtractor={(item) => item.name}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  header: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },
  input: { borderWidth: 1, marginBottom: 10, padding: 8, borderRadius: 5 },
  filter: { color: "blue", fontWeight: "bold", marginBottom: 10 },
});