import Button from "@/components/Button";
import StatusBadge from "@/components/StatusBadge";
import { colors, fontSize, fontWeight } from "@/theme";
import { StyleSheet, Text, View } from "react-native";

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
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.background,
  },
  title: {
    fontSize: fontSize.title,
    fontWeight: fontWeight.extrabold,
    color: colors.text,
  },
});
