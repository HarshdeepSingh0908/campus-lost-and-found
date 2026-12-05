import { Pressable, StyleSheet, Text } from "react-native";
import { colors, fontSize, fontWeight, radius } from "../../src/theme";

const Button = (props: ButtonProps) => {
  return (
    <Pressable style={styles.parent}>
      <Text style={styles.text} onPress={props.onPress}>
        {props.title}
      </Text>
    </Pressable>
  );
};
type ButtonProps = {
  title: string;
  onPress: () => void;
};
export default Button;

const styles = StyleSheet.create({
  parent: {
    height: 52,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    color: colors.white,
    fontSize: fontSize.lg,
    fontWeight: fontWeight.semibold,
  },
});
