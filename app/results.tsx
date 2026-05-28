import { 
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { useRecipes } from "./context/RecipeContext";

export default function Results() {
  const { recipes: localRecipes } = useRecipes();
  const router = useRouter();
  const params = useLocalSearchParams();

  const [recipes, setRecipes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const getIngredients = () => {
    try {
      return params.ingredients
        ? JSON.parse(params.ingredients as string)
        : [];
    } catch {
      return [];
    }
  };

  const fetchRecipes = async () => {
    try {
      const parsedIngredients = getIngredients();

      const query =
        parsedIngredients.length > 0
          ? parsedIngredients.join(",")
          : "egg";

      // ✅ LOCAL RECIPES
      const matchedLocalRecipes = localRecipes.filter((r) =>
        parsedIngredients.some((ing: string) =>
          r.description.toLowerCase().includes(ing.toLowerCase())
        )
      );

      let apiRecipes: any[] = [];

      // ✅ API FETCH
      try {
        const res = await fetch(
          `https://api.spoonacular.com/recipes/findByIngredients?ingredients=${query}&number=10&apiKey=11e56a93b45d4b939f66b15671c7a311`
        );

        const data = await res.json();

        apiRecipes = Array.isArray(data) ? data : [];
      } catch (err) {
        console.log("API fetch failed");
      }

      // ✅ MERGE LOCAL + API
      const combined = [
  ...matchedLocalRecipes.map((r) => {
    const usedCount = parsedIngredients.filter((ing: string) =>
      r.description.toLowerCase().includes(ing.toLowerCase())
    ).length;

    return {
      ...r,
      isLocal: true,
      usedIngredientCount: usedCount,
      missedIngredientCount:
        parsedIngredients.length - usedCount,
    };
  }),

  ...apiRecipes,
];

      setRecipes(combined);
    } catch (err) {
      console.log("API error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecipes();
  }, [params.ingredients]);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Results</Text>

      {loading ? (
        <Text style={styles.empty}>Loading...</Text>
      ) : recipes.length === 0 ? (
        <Text style={styles.empty}>No recipes found 😔</Text>
      ) : (
        <FlatList
          data={recipes}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => {
            const used = item.usedIngredientCount || 0;
            const missed = item.missedIngredientCount || 0;
            const total = used + missed;

            const matchPercent =
              total > 0 ? Math.round((used / total) * 100) : 0;

            return (
              <TouchableOpacity
                style={styles.card}
                onPress={() =>
                  item.isLocal
                    ? router.push({
                        pathname: "/recipe/[id]",
                        params: { id: item.id },
                      })
                    : router.push({
                        pathname: "/external/[id]",
                        params: { id: item.id },
                      })
                }
              >
                <Image
                  source={{
                    uri:
                      item.image ||
                      "https://via.placeholder.com/200",
                  }}
                  style={styles.image}
                />

                <View style={styles.content}>
                  <Text style={styles.title}>{item.title}</Text>

                  {/* ✅ YOUR RECIPE LABEL */}
                  {item.isLocal && (
                    <Text style={styles.localLabel}>
                      Your Recipe
                    </Text>
                  )}

                  <Text style={styles.desc}>
                    Used: {used} | Missing: {missed}
                  </Text>

                  <Text style={styles.match}>
                    🔥 Match: {matchPercent}%
                  </Text>
                </View>
              </TouchableOpacity>
            );
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F5F3",
    padding: 15,
  },

  heading: {
    fontSize: 26,
    fontFamily: "Poppins_700Bold",
    marginBottom: 12,
    color: "#222",
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    marginBottom: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },

  image: {
    width: "100%",
    height: 180,
  },

  content: {
    padding: 15,
  },

  title: {
    fontSize: 18,
    fontFamily: "Poppins_600SemiBold",
    color: "#C0392B",
  },

  localLabel: {
    color: "#27AE60",
    fontSize: 11,
    marginTop: 4,
    fontFamily: "Poppins_500Medium",
  },

  desc: {
    marginTop: 6,
    color: "#555",
    fontSize: 14,
    lineHeight: 20,
    fontFamily: "Poppins_400Regular",
  },

  match: {
    marginTop: 5,
    fontSize: 12,
    color: "#777",
    fontFamily: "Poppins_400Regular",
  },

  empty: {
    marginTop: 60,
    textAlign: "center",
    color: "#888",
    fontSize: 15,
    fontFamily: "Poppins_400Regular",
  },
});