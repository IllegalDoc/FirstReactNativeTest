import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}> Our Application is a Sort of ERP </Text>
      <Link style={styles.link} href={"/about"}>
        More
      </Link>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "black",
  },
  text: { color: "white" },
  link: { textDecorationLine: "underline", color: "white" },
});
