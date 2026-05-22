import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  ActivityIndicator,
} from "react-native";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";

export default function ExternalRecipe() {
  const { id } = useLocalSearchParams();

  const [recipe, setRecipe] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const API_KEY = "11e56a93b45d4b939f66b15671c7a311";

  // 🔥 FETCH FULL RECIPE
  const fetchRecipe = async () => {
    try {
      const res = await fetch(
        `https://api.spoonacular.com/recipes/${id}/information?apiKey=${API_KEY}`
      );

      const data = await res.json();
      setRecipe(data);
    } catch (err) {
      console.log("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecipe();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#C0392B" />
      </View>
    );
  }

  if (!recipe) {
    return (
      <View style={styles.center}>
        <Text>Recipe not found</Text>
      </View>
    );
  }

  // 🔥 FORMAT DATA
  const ingredients =
    recipe.extendedIngredients
      ?.map((i: any) => i.original)
      .join("\n")
      .split("\n") || [];

  const steps =
    recipe.analyzedInstructions?.[0]?.steps?.map((s: any) => s.step) || [];

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: recipe.image }} style={styles.image} />

      <Text style={styles.title}>{recipe.title}</Text>

      {/* ✅ API LABEL */}
      <Text style={styles.apiLabel}>
        🔎 Recipe from Spoonacular API
      </Text>

      {/* INGREDIENTS */}
      <Text style={styles.section}>Ingredients</Text>

      {ingredients.length === 0 ? (
        <Text>No ingredients available</Text>
      ) : (
        ingredients.map((item: string, i: number) => (
          <Text key={i} style={styles.item}>
            • {item}
          </Text>
        ))
      )}

      {/* INSTRUCTIONS */}
      <Text style={styles.section}>Instructions</Text>

      {steps.length === 0 ? (
        <Text>No instructions available</Text>
      ) : (
        steps.map((step: string, i: number) => (
          <Text key={i} style={styles.item}>
            {i + 1}. {step}
          </Text>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F5F3",
    padding: 15,
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  image: {
    width: "100%",
    height: 200,
    borderRadius: 15,
  },

  title: {
    fontSize: 20,
    fontWeight: "700",
    marginVertical: 10,
  },

  apiLabel: {
    color: "#777",
    fontSize: 12,
    marginBottom: 10,
  },

  section: {
    fontSize: 18,
    fontWeight: "600",
    marginTop: 15,
    marginBottom: 8,
  },

  item: {
    marginBottom: 6,
    color: "#333",
  },
});