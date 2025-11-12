import { View, Text, FlatList, StyleSheet } from "react-native";
import { menuItems } from "../data/menuData";
import { calculateAverageByCourse, countMenuItems } from "../functions/menuFunctions";
import MenuCard from "../components/MenuCard";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Chef Christoffels Menu</Text>
      <Text>Total Menu Items: {countMenuItems()}</Text>

      <View style={styles.averageBox}>
        <Text style={styles.subHeader}>Average Prices by Course</Text>
        <Text>Starters: R{calculateAverageByCourse("Starters")}</Text>
        <Text>Mains: R{calculateAverageByCourse("Mains")}</Text>
        <Text>Desserts: R{calculateAverageByCourse("Desserts")}</Text>
        <Text>Beverages: R{calculateAverageByCourse("Beverages")}</Text>
      </View>

      <FlatList
        data={menuItems}
        renderItem={({ item }) => <MenuCard item={item} />}
        keyExtractor={(item) => item.name}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  header: { fontSize: 22, fontWeight: "bold", marginBottom: 10 },
  subHeader: { fontSize: 16, fontWeight: "600", marginBottom: 5 },
  averageBox: { marginVertical: 15, padding: 10, backgroundColor: "#f2f2f2", borderRadius: 8 },
});
