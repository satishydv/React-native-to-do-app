import { StyleSheet, Text, View } from "react-native";

const About = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.content}>This is about screen.</Text>
        </View>
    );
};

export default About;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "blue",
    },
    content: {
        fontSize: 52,
        fontWeight: "bold",
        color: "white",
    },
});