import { colors, fontSize, fontWeight, radius, space } from "@/theme";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import StatusBadge from "./StatusBadge";
// Props:
//   item    - one item: { id, status, category, title, location, date }
//   onPress - the function to run when the card is tapped
const ItemCard = ({ item, onPress }) => {
  return (
    <Pressable style={styles.parent} onPress={onPress}>
      <View style={styles.cube}>
        <Ionicons name={"cube-outline"} size={30} color={colors.primary} />
      </View>
      <View style={styles.info}>
        <View style={styles.statusInfo}>
          <StatusBadge status={item.status} />
          <Text style={styles.catText} numberOfLines={1}>
            {item.category}
          </Text>
        </View>
        <Text style={styles.itemName} numberOfLines={1}>
          {item.title}
        </Text>
        <View style={styles.metaRow}>
          <Ionicons
            name="location-outline"
            size={14}
            color={colors.textMuted}
          />
          <Text style={styles.metaText} numberOfLines={1}>
            {item.location}
          </Text>
        </View>
        <View style={styles.metaRow}>
          <Ionicons
            name="calendar-outline"
            size={14}
            color={colors.textMuted}
          />
          <Text style={styles.metaText} numberOfLines={1}>
            {item.date}
          </Text>
        </View>
      </View>
    </Pressable>
  );
};
export default ItemCard;
const styles = StyleSheet.create({
  parent: {
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    padding: space.md,
    flexDirection: "row",
    gap: space.md,
    alignItems: "center",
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
    alignItems: "center",
  },
  itemName: {
    color: colors.text,
    fontWeight: fontWeight.bold,
    fontSize: fontSize.lg,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  metaText: {
    fontSize: fontSize.sm,
    color: colors.textMuted,
  },

  catText: {
    fontSize: fontSize.xs,
    color: colors.textMuted,
  },
});
