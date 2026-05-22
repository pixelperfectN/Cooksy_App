import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";

export default function Success() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const id = Array.isArray(params.id) ? params.id[0] : params.id;

  const handleViewRecipe = () => {
    if (!id) {
      router.replace("/(tabs)");
      return;
    }

    router.push({
      pathname: "/recipe/[id]",
      params: { id: id },
    });
  };

  return (
    <View style={styles.container}>
      
      <Text style={styles.icon}>✔</Text>

      <Text style={styles.heading}>Recipe Posted Successfully!</Text>

      <Text style={styles.subText}>
        Your delicious recipe has been shared with the Cooksy community
      </Text>

      <TouchableOpacity
        style={styles.primaryBtn}
        onPress={() => router.replace("/(tabs)")}
      >
        <Text style={styles.primaryText}>Go to Home</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.secondaryBtn}
        onPress={handleViewRecipe}
      >
        <Text style={styles.secondaryText}>View Your Recipe</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F5F3",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  icon: {
    fontSize: 60,
    color: "#C0392B",
    marginBottom: 15,
  },

  heading: {
    fontSize: 26,
    fontFamily: "Poppins_700Bold", // ✅ FIX
    marginBottom: 15,
    color: "#222",
    textAlign: "center",
  },

  subText: {
    marginTop: 10,
    textAlign: "center",
    color: "#666",
    marginBottom: 30,
    fontFamily: "Poppins_400Regular", // ✅ FIX
  },

  primaryBtn: {
    backgroundColor: "#C0392B",
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 30,
    marginBottom: 15,
  },

  primaryText: {
    color: "#fff",
    fontFamily: "Poppins_600SemiBold", // ✅ FIX
  },

  secondaryBtn: {
    borderWidth: 2,
    borderColor: "#C0392B",
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 30,
  },

  secondaryText: {
    color: "#C0392B",
    fontFamily: "Poppins_600SemiBold", // ✅ FIX
  },
});