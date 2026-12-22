import Button from "@/components/Button";
import ItemCard from "@/components/ItemCard";
import StatusBadge from "@/components/StatusBadge";
import { colors, fontSize, fontWeight, space } from "@/theme";
import { StyleSheet, Text, View } from "react-native";
// Every item looks like this:
// { id, status: "lost" | "found", category, title, location, date }
const testItems = [
  {
    id: "1",
    status: "lost",
    category: "Other",
    title: "Milton tiffin box",
    location: "Cafeteria, ground floor",
    date: "24 Nov 2026",
  },
  {
    id: "2",
    status: "found",
    category: "Electronics",
    title: "JBL headphones",
    location: "Library, 2nd floor",
    date: "3 Dec 2026",
  },
  {
    id: "3",
    status: "found",
    category: "Electronics",
    title: "iPhone 15 Pro Max",
    location:
      "MCA 501, B Block MCA 501, B Block MCA 501, B Block MCA 501, B Block",
    date: "3 Dec 2026",
  },
];
export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lost something on campus?</Text>
      <Button
        title="Press Me"
        onPress={() => {
          console.log("pressed");
        }}
      />
      <StatusBadge status="lost" />
      <StatusBadge status="found" />
      <ItemCard item={testItems[0]} onPress={() => console.log("tapped1")} />
      <ItemCard item={testItems[1]} onPress={() => console.log("tapped2")} />

      <ItemCard item={testItems[2]} onPress={() => console.log("tapped3")} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: space.lg,
    gap: space.md,
  },
  title: {
    fontSize: fontSize.title,
    fontWeight: fontWeight.extrabold,
    color: colors.text,
  },
});
