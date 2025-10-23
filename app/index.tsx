import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View
      style={styles.container}
    >
      <Text style={styles.content}>Hello this is SATISH todo app.</Text>
      <Link href="/about" style={styles.link}>About</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, //flex work in column by default for row use flexDirection: "row"
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "red",
  },
  content: {
    fontSize: 52,
    fontWeight: "bold",
    color: "white",
  }
  ,
  link: {
    fontSize: 20,
    fontWeight: "bold",
    color: "white",
    textDecorationLine: "underline",
  },
});
