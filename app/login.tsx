import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  Alert,
} from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";

import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "./config/firebase";

import { useTheme } from "./context/ThemeContext"; 

export default function Login() {
  const router = useRouter();
  const { colors } = useTheme(); // ✅ ADDED

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Enter email and password");
      return;
    }

    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.replace("/(tabs)");
    } catch (error: any) {
      console.log("LOGIN ERROR:", error.code, error.message);
      Alert.alert(error.message);
    }
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      showsVerticalScrollIndicator={false}
    >
      <Image
        source={require("../assets/images/login.jpg")}
        style={styles.image}
      />

      <View style={styles.form}>
        <Text style={[styles.label, { color: colors.text }]}>
          Email
        </Text>
        <TextInput
          placeholder="Enter your email"
          placeholderTextColor={colors.subText}
          style={[
            styles.input,
            {
              backgroundColor: colors.card,
              color: colors.text,
              borderColor: colors.subText,
            },
          ]}
          value={email}
          onChangeText={setEmail}
        />

        <Text style={[styles.label, { color: colors.text }]}>
          Password
        </Text>
        <TextInput
          placeholder="Enter your password"
          placeholderTextColor={colors.subText}
          secureTextEntry
          style={[
            styles.input,
            {
              backgroundColor: colors.card,
              color: colors.text,
              borderColor: colors.subText,
            },
          ]}
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity>
          <Text style={styles.forgotText}>Forgot Password?</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={handleLogin}
        >
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/signup")}>
          <Text style={[styles.signupText, { color: colors.subText }]}>
            Don't have an account?{" "}
            <Text style={styles.link}>Sign Up</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },

  image: {
    width: "90%",
    height: 180,
    borderRadius: 20,
    alignSelf: "center",
    marginTop: 40,
  },

  form: { padding: 20 },

  label: {
    marginTop: 15,
    marginBottom: 5,
    fontWeight: "600",
  },

  input: {
    borderRadius: 12,
    padding: 15,
    borderWidth: 1,
  },

  forgotText: {
    marginTop: 10,
    textAlign: "right",
    color: "#C0392B",
  },

  button: {
    marginTop: 25,
    backgroundColor: "#C0392B",
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: "center",
  },

  buttonText: { color: "#fff", fontWeight: "600" },

  signupText: {
    marginTop: 20,
    textAlign: "center",
  },

  link: { color: "#C0392B", fontWeight: "600" },
});