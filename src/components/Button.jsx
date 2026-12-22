import { colors, fontSize, fontWeight, radius } from "@/theme";
import { Pressable, StyleSheet, Text } from "react-native";

// Props:
//   title   - the text shown on the button
//   onPress - the function to run when the button is tapped
const Button = (props) => {
  return (
    <Pressable style={styles.parent} onPress={props.onPress}>
      <Text style={styles.text}>{props.title}</Text>
    </Pressable>
  );
};

export default Button;

const styles = StyleSheet.create({
  parent: {
    height: 52,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "stretch",
  },
  text: {
    color: colors.white,
    fontSize: fontSize.lg,
    fontWeight: fontWeight.semibold,
  },
});
