import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useRecipes } from "../context/RecipeContext";
import { auth } from "../config/firebase";

import { useTheme } from "../context/ThemeContext"; // ✅ ADDED

export default function RecipeDetail() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { colors } = useTheme(); // ✅ ADDED

  const id = Array.isArray(params.id) ? params.id[0] : params.id;

  const { recipes, toggleFavorite, favorites } = useRecipes();
  const recipe = recipes.find((r) => r.id === String(id));

  const currentUser = auth.currentUser;

  if (!recipe) {
    return (
      <Text style={{ padding: 20, color: colors.text }}>
        Recipe not found
      </Text>
    );
  }

  const ingredientsList = recipe.description
    .split("\n")
    .filter((item) => item.trim() !== "");

  const steps = recipe.instructions
    .split("\n")
    .filter((step) => step.trim() !== "");

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      {/* IMAGE + ❤️ */}
      <View>
        <Image source={{ uri: recipe.image }} style={styles.image} />

        <TouchableOpacity
          style={[styles.heart, { backgroundColor: colors.card }]}
          onPress={() => toggleFavorite(recipe.id)}
        >
          <Text style={styles.heartText}>
            {favorites.includes(recipe.id) ? "❤️" : "🤍"}
          </Text>
        </TouchableOpacity>
      </View>

      {/* TITLE */}
      <Text style={[styles.title, { color: colors.text }]}>
        {recipe.title}
      </Text>

      {/* USERNAME */}
      <Text style={[styles.username, { color: colors.subText }]}>
        @{recipe.username || "user"}
      </Text>

      {/* EDIT BUTTON */}
      {recipe.userId === currentUser?.uid && (
        <TouchableOpacity
          style={styles.editBtn}
          onPress={() =>
            router.push({
              pathname: "/edit/[id]",
              params: { id: recipe.id },
            })
          }
        >
          <Text style={styles.editText}>✏️ Edit Recipe</Text>
        </TouchableOpacity>
      )}

      {/* META */}
      <View style={styles.metaRow}>
        <Text style={styles.meta}>⏱ {recipe.time}</Text>
        <Text style={styles.meta}>⭐ {recipe.difficulty}</Text>
      </View>

      {/* INGREDIENTS */}
      <Text style={[styles.sectionTitle, { color: colors.text }]}>
        Ingredients
      </Text>
      <View style={[styles.card, { backgroundColor: colors.card }]}>
        {ingredientsList.map((item, index) => (
          <Text key={index} style={[styles.bullet, { color: colors.text }]}>
            • {item}
          </Text>
        ))}
      </View>

      {/* INSTRUCTIONS */}
      <Text style={[styles.sectionTitle, { color: colors.text }]}>
        Instructions
      </Text>
      <View style={[styles.card, { backgroundColor: colors.card }]}>
        {steps.map((step, index) => (
          <View key={index} style={styles.stepRow}>
            <View style={styles.stepCircle}>
              <Text style={styles.stepNumber}>{index + 1}</Text>
            </View>
            <Text style={[styles.stepText, { color: colors.text }]}>
              {step}
            </Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  image: {
    width: "100%",
    height: 220,
  },

  heart: {
    position: "absolute",
    top: 15,
    right: 15,
    padding: 8,
    borderRadius: 25,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },

  heartText: {
    fontSize: 20,
  },

  title: {
    fontSize: 22,
    margin: 16,
    fontFamily: "Poppins_700Bold",
  },

  username: {
    marginHorizontal: 16,
    marginBottom: 6,
    fontFamily: "Poppins_400Regular",
  },

  editBtn: {
    marginHorizontal: 16,
    marginBottom: 8,
  },

  editText: {
    color: "#C0392B",
    fontFamily: "Poppins_600SemiBold",
  },

  metaRow: {
    flexDirection: "row",
    gap: 15,
    marginHorizontal: 16,
    marginBottom: 10,
  },

  meta: {
    color: "#C0392B",
    fontFamily: "Poppins_500Medium",
  },

  sectionTitle: {
    fontSize: 18,
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 8,
    fontFamily: "Poppins_600SemiBold",
  },

  card: {
    marginHorizontal: 16,
    padding: 15,
    borderRadius: 15,
    marginBottom: 16,
  },

  bullet: {
    marginBottom: 8,
    fontFamily: "Poppins_400Regular",
  },

  stepRow: {
    flexDirection: "row",
    marginBottom: 12,
    alignItems: "flex-start",
  },

  stepCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#C0392B",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },

  stepNumber: {
    color: "#fff",
    fontSize: 12,
    fontFamily: "Poppins_600SemiBold",
  },

  stepText: {
    flex: 1,
    fontFamily: "Poppins_400Regular",
  },
});