import { colors, fontSize, fontWeight, radius } from "@/theme";
import { StyleSheet, Text, View } from "react-native";

export type Status = "lost" | "found"|;

type StatusBadgeProps = {
  status: Status;
};

const palette: Record<Status, { bg: string; text: string; dot: string }> = {
  lost: { bg: colors.lostLight, text: colors.lostText, dot: colors.lost },
  found: { bg: colors.foundLight, text: colors.foundText, dot: colors.found },
};

const StatusBadge = ({ status }: StatusBadgeProps) => {
  const c = palette[status];

  return (
    <View style={[styles.parent, { backgroundColor: c.bg }]}>
      <View style={[styles.dot, { backgroundColor: c.dot }]} />
      <Text style={[styles.text, { color: c.text }]}>{status}</Text>
    </View>
  );
};

export default StatusBadge;

const styles = StyleSheet.create({
  parent: {
    borderRadius: radius.pill,
    alignSelf: "flex-start",
    paddingVertical: 3,
    paddingHorizontal: 8,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  text: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.bold,
    letterSpacing: 0.4,
    textTransform: "uppercase",
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
});
