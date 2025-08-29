import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        {" "}
        It reduces data duplication by keeping all information in a unified
        platform. Managers can make better decisions with built-in analytics and
        reporting tools. The system is modular, allowing businesses to adopt
        only the features they need. It enhances collaboration by connecting
        different departments in real time. The application is scalable,
        adapting easily as the company grows. It improves productivity by
        automating repetitive and manual tasks. Employees gain role-based access
        to ensure security and data integrity. The solution can integrate with
        third-party applications for extended functionality. It is accessible
        from both desktop and mobile, ensuring flexibility. Customization
        options allow businesses to align the ERP with their unique workflows.{" "}
      </Text>
      <Link style={styles.text} href={"/about"}>
        AboutUS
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
});
