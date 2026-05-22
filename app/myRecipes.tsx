import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
} from "react-native";
import { useRouter } from "expo-router";
import { useRecipes } from "./context/RecipeContext"; // ✅ FIX

export default function MyRecipes() {
  const { recipes, favorites, toggleFavorite } = useRecipes();
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>My Recipes</Text>

      {recipes.length === 0 ? (
        <Text style={styles.empty}>No recipes yet 🍳</Text>
      ) : (
        <FlatList
          data={recipes}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() =>
                router.push({
                  pathname: "/recipe/[id]",
                  params: { id: item.id },
                })
              }
            >
              {/* IMAGE + ❤️ */}
              <View>
                {item.image ? (
                  <Image source={{ uri: item.image }} style={styles.image} />
                ) : (
                  <View style={styles.imagePlaceholder} />
                )}

                <TouchableOpacity
                  style={styles.heart}
                  onPress={() => toggleFavorite(item.id)}
                >
                  <Text style={styles.heartText}>
                    {favorites.includes(item.id) ? "❤️" : "🤍"}
                  </Text>
                </TouchableOpacity>
              </View>

              <View style={styles.content}>
                <Text style={styles.title}>{item.title}</Text>

                <Text style={styles.desc} numberOfLines={2}>
                  {item.description}
                </Text>

                <Text style={styles.meta}>
                  ⏱ {item.time || "N/A"}
                </Text>
              </View>
            </TouchableOpacity>
          )}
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
    fontFamily: "Poppins_700Bold", // ✅ FIX
    marginBottom: 15,
    color: "#222",
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    marginBottom: 16,
    overflow: "hidden",

    shadowColor: "#000", // ✅ FIX
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },

  image: {
    width: "100%",
    height: 160,
  },

  imagePlaceholder: {
    width: "100%",
    height: 160,
    backgroundColor: "#ddd",
  },

  heart: {
    position: "absolute",
    top: 12,
    right: 12,
    backgroundColor: "#fff",
    padding: 8,
    borderRadius: 25,

    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },

  heartText: {
    fontSize: 18,
  },

  content: {
    padding: 15,
  },

  title: {
    fontSize: 18,
    fontFamily: "Poppins_600SemiBold", // ✅ FIX
    color: "#C0392B",
  },

  desc: {
    marginTop: 6,
    color: "#555",
    fontSize: 14,
    lineHeight: 20,
    fontFamily: "Poppins_400Regular", // ✅ FIX
  },

  meta: {
    marginTop: 8,
    fontSize: 12,
    color: "#777",
    fontFamily: "Poppins_500Medium", // ✅ FIX
  },

  empty: {
    marginTop: 60,
    textAlign: "center",
    color: "#888",
    fontSize: 15,
    fontFamily: "Poppins_400Regular", // ✅ FIX
  },
});