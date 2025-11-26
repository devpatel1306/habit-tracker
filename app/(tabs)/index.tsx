import { Link } from "expo-router";
import { Text, View } from "react-native";
import { StyleSheet } from "react-native";

export default function Index() {
  return (
    <View style = {styles.view}
    >
      <Text>Edit app/index.tsx to edit this screen.</Text>
      {/* <Link style= {styles.loginbutton} href= "/login"> Login Page </Link> */}
    </View>
  );
}

const styles = StyleSheet.create({
  view: {
    flex : 1,
    justifyContent: "center",
    alignItems: "center"
  },

  loginbutton: {
    width: 100,
    height: 20,
    color: "yellow",
    backgroundColor: "green"

  }

})




