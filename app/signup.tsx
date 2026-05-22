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

import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "./config/firebase";
import { doc, setDoc } from "firebase/firestore";

import { useTheme } from "./context/ThemeContext"; // ✅ ADDED

export default function Signup() {
  const router = useRouter();
  const { colors } = useTheme(); // ✅ ADDED

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSignup = async () => {
    if (!name || !email || !password || !confirmPassword) {
      Alert.alert("Enter all fields");
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Passwords do not match");
      return;
    }

    try {
      const userCred = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      const uid = userCred.user.uid;

      await setDoc(doc(db, "users", uid), {
        name,
        email,
        username: name.toLowerCase().replace(/\s/g, ""),
        dob: "",
        followers: [],
        following: [],
      });

      router.replace("/(tabs)");
    } catch (error) {
      console.log(error);
      Alert.alert("Signup failed");
    }
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      showsVerticalScrollIndicator={false}
    >
      <Image
        source={require("../assets/images/signup.jpg")}
        style={styles.image}
      />

      <View style={styles.form}>
        <Text style={[styles.label, { color: colors.text }]}>
          Name
        </Text>
        <TextInput
          placeholder="Enter your name"
          placeholderTextColor={colors.subText}
          style={[
            styles.input,
            {
              backgroundColor: colors.card,
              color: colors.text,
              borderColor: colors.subText,
            },
          ]}
          value={name}
          onChangeText={setName}
        />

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
          keyboardType="email-address"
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

        <Text style={[styles.label, { color: colors.text }]}>
          Confirm Password
        </Text>
        <TextInput
          placeholder="Re-enter your password"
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
          value={confirmPassword}
          onChangeText={setConfirmPassword}
        />

        <TouchableOpacity style={styles.button} onPress={handleSignup}>
          <Text style={styles.buttonText}>Create Account</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.replace("/login")}>
          <Text style={[styles.backText, { color: colors.primary }]}>
            Already have an account? Login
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

  form: {
    padding: 20,
  },

  label: {
    marginTop: 15,
    marginBottom: 5,
    fontSize: 14,
    fontWeight: "600",
  },

  input: {
    borderRadius: 12,
    padding: 15,
    borderWidth: 1,
  },

  button: {
    marginTop: 30,
    backgroundColor: "#C0392B",
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: "center",
    elevation: 4,
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },

  backText: {
    marginTop: 15,
    textAlign: "center",
    fontSize: 14,
  },
});