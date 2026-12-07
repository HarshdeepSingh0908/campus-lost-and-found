import { colors, fontSize, fontWeight, radius, space } from "@/theme";
import { Item } from "@/types";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import StatusBadge from "./StatusBadge";
type ItemCard = {
  item: Item;
  onPress: () => void;
};
const ItemCard = ({ item, onPress }: ItemCard) => {
  return (
    <Pressable style={styles.parent} onPress={() => onPress}>
      <View style={styles.cube}>
        <Ionicons name={"cube"} size={30} color={colors.primary} />
      </View>
      <View style={styles.info}>
        <View style={styles.statusInfo}>
          <StatusBadge status={item.status} />
          <Text style={styles.catText}>{item.category}</Text>
        </View>
        <Text style={styles.itemName}>{item.title}</Text>
        <View style={styles.location}>
          <Ionicons name="location" size={14} color={colors.textMuted} />
          <Text style={styles.locationText} numberOfLines={1}>
            {item.location}
          </Text>
        </View>
        <View style={styles.date}>
          <Ionicons name="calendar" size={14} color={colors.textMuted} />
          <Text style={styles.locationText}>{item.date}</Text>
        </View>
      </View>
    </Pressable>
  );
};
export default ItemCard;
const styles = StyleSheet.create({
  parent: {
    width: 350,
    height: 108,
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    padding: space.md,
    flexDirection: "row",
    gap: space.md,
  },
  cube: {
    width: 84,
    height: 84,
    backgroundColor: colors.primaryLight,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radius.md,
  },
  info: {
    flex: 1,
    justifyContent: "center",
    gap: space.xs,
  },
  statusInfo: {
    flexDirection: "row",
    gap: space.sm,
  },
  itemName: {
    color: colors.text,
    fontWeight: fontWeight.bold,
    fontSize: fontSize.lg,
  },
  location: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  locationText: {
    fontSize: fontSize.sm,
    color: colors.textMuted,
  },
  date: {
    flexDirection: "row",
    alignItems: "center",
    gap: space.sm,
  },
  catText: {
    fontSize: fontSize.xs,
    color: colors.textMuted,
  },
});
