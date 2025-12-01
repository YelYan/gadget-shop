import { Link, Stack } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

const NotFoundScreen = () => {
  return (
    <>
      <Stack.Screen options={{ title: "Oops! This screen does not exist." }} />
      <View style={styles.container}>
        <View style={styles.btn}>
          <Link href={"/"} style={styles.link}>
            <Text style={styles.text}>Go to home screen</Text>
          </Link>
        </View>
      </View>
    </>
  );
};

export default NotFoundScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  btn: {
    backgroundColor: "green",
    borderRadius: 10,
    paddingTop: 5,
    paddingBottom: 5,
    paddingInline: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  link: {
    cursor: "pointer",
  },
  text: {
    color: "white",
    fontSize: 16,
  },
});
