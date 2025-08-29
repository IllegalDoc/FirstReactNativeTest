import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
export default function Editprofile() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}> Anes Bendjaballah Edit </Text>
      <Text style={styles.text}>Web Developper Edit</Text>
      <Text style={styles.text}> 25 Years Old Edit</Text>
      <Text style={styles.text}> Algeria Edit </Text>
      <Text style={styles.text}> JS,REACT , REACT NATIVE Edit </Text>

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
