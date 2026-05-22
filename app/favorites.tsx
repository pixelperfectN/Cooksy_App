import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
} from "react-native";
import { useRouter } from "expo-router";
import { useRecipes } from "./context/RecipeContext";

export default function Favorites() {
  const router = useRouter();
  const { recipes, favorites } = useRecipes();

  const favoriteRecipes = recipes.filter((r) =>
    favorites.includes(r.id)
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Your Favorites ❤️</Text>

      {favoriteRecipes.length === 0 ? (
        <Text style={styles.empty}>No favorites yet 😔</Text>
      ) : (
        <FlatList
          data={favoriteRecipes}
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
              {item.image ? (
                <Image source={{ uri: item.image }} style={styles.image} />
              ) : (
                <View style={styles.imagePlaceholder} />
              )}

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
    fontWeight: "700",
    marginBottom: 15,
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

  imagePlaceholder: {
    width: "100%",
    height: 180,
    backgroundColor: "#ddd",
  },

  content: {
    padding: 15,
  },

  title: {
    fontSize: 18,
    fontWeight: "700",
    color: "#C0392B",
  },

  desc: {
    marginTop: 6,
    color: "#555",
    fontSize: 14,
    lineHeight: 20,
  },

  meta: {
    marginTop: 8,
    fontSize: 12,
    color: "#777",
  },

  empty: {
    marginTop: 60,
    textAlign: "center",
    color: "#888",
    fontSize: 15,
  },
});