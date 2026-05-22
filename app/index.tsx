import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
} from "react-native";
import { useRouter } from "expo-router";

export default function HomeScreen() {
  const router = useRouter();

  return (
    <ImageBackground
      source={require("../assets/images/1.jpg")}
      style={styles.image}
    >
      <View style={styles.overlay} />

      <View style={styles.textContainer}>
        <Text style={styles.title}>COOKSY</Text>
        <Text style={styles.subtitle}>
          The answer to "What's for dinner?"
        </Text>
      </View>

      <View style={styles.bottomContainer}>
        <TouchableOpacity
          style={styles.loginBtn}
          onPress={() => router.replace("/login")} // ✅ changed
        >
          <Text style={styles.loginText}>Login</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.signupBtn}
          onPress={() => router.replace("/signup")} 
        >
          <Text style={styles.signupText}>Sign Up</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  image: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.45)",
  },

  textContainer: {
    position: "absolute",
    top: "35%",
    alignItems: "center",
    paddingHorizontal: 35,
  },

  title: {
    fontSize: 60,
    fontWeight: "bold",
    color: "#ffffff",
    fontFamily: "Poppins_400Bold",
    letterSpacing: 3,
  },

  subtitle: {
    marginTop: 12,
    fontSize: 14,
    fontFamily: "Poppins_400Regular",
    color: "#EAEAEA",
    textAlign: "center",
    lineHeight: 22,
  },

  bottomContainer: {
    position: "absolute",
    bottom: 75,
    width: "100%",
    alignItems: "center",
    gap: 20,
  },

  loginBtn: {
    backgroundColor: "#ff9f96e1",
    width: "80%",
    paddingVertical: 15,
    borderRadius: 30,
    alignItems: "center",
    elevation: 5,
  },

  loginText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },

  signupBtn: {
    width: "80%",
    paddingVertical: 15,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: "#ff9f96e1",
    alignItems: "center",
  },

  signupText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "700",
  },
});