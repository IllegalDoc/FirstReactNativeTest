import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
export default function Profile() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}> Anes Bendjaballah </Text>
      <Text style={styles.text}>Web Developper </Text>
      <Text style={styles.text}> 25 Years Old </Text>
      <Text style={styles.text}> Algeria </Text>
      <Text style={styles.text}> JS,REACT , REACT NATIVE </Text>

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
