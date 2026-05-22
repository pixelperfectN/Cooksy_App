import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Switch,
} from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";

import { useTheme } from "../context/ThemeContext"; // ✅ ADDED

export default function Settings() {
  const router = useRouter();

  const { dark, toggleTheme, colors } = useTheme(); // ✅ FIXED

  const [privateAccount, setPrivateAccount] = useState(false);

  const handleLogout = () => {
    router.replace("/");
  };

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <Text style={[styles.heading, { color: colors.text }]}>
        Settings
      </Text>

      <View style={[styles.card, { backgroundColor: colors.card }]}>

        {/* PROFILE */}
        <TouchableOpacity
          style={styles.item}
          onPress={() => router.push("/profile")}
        >
          <Text style={[styles.itemText, { color: colors.text }]}>
            Profile
          </Text>
        </TouchableOpacity>

        {/* DARK MODE */}
        <View style={styles.itemRow}>
          <Text style={[styles.itemText, { color: colors.text }]}>
            Dark Mode
          </Text>
          <Switch
            value={dark}              // ✅ FIXED
            onValueChange={toggleTheme} // ✅ FIXED
          />
        </View>

        {/* PRIVATE ACCOUNT */}
        <View style={styles.itemRow}>
          <Text style={[styles.itemText, { color: colors.text }]}>
            Private Account
          </Text>
          <Switch
            value={privateAccount}
            onValueChange={setPrivateAccount}
          />
        </View>

        {/* ABOUT */}
        <TouchableOpacity
          style={styles.item}
          onPress={() => router.push("/about")}
        >
          <Text style={[styles.itemText, { color: colors.text }]}>
            About Us
          </Text>
        </TouchableOpacity>

        {/* LOGOUT */}
        <TouchableOpacity
          style={[styles.item, styles.logout]}
          onPress={handleLogout}
        >
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>

      </View>

      <Text style={[styles.version, { color: colors.subText }]}>
        Cooksy Version 1.0.0
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },

  heading: {
    fontSize: 26,
    fontFamily: "Poppins_700Bold",
    marginBottom: 15,
  },

  card: {
    borderRadius: 15,
    overflow: "hidden",
  },

  item: {
    padding: 15,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },

  itemRow: {
    padding: 15,
    borderBottomWidth: 1,
    borderColor: "#eee",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  itemText: {
    fontFamily: "Poppins_500Medium",
  },

  logout: {
    borderBottomWidth: 0,
  },

  logoutText: {
    color: "#C0392B",
    fontFamily: "Poppins_600SemiBold",
  },

  version: {
    marginTop: 20,
    textAlign: "center",
    fontFamily: "Poppins_400Regular",
  },
});