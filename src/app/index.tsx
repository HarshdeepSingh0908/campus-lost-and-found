import { colors, fontSize, fontWeight } from "@/theme";
import { StyleSheet, Text, View } from "react-native";
import Button from "../../components/Button";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lost Something on campus?</Text>
      <Button
        title="Press Me"
        onPress={() => {
          console.log("pressed");
        }}
      />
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
