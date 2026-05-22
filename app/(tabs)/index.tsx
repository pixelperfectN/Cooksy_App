import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { useRouter } from "expo-router";
import { useRecipes } from "../context/RecipeContext";
import { auth } from "../config/firebase";
import { useTheme } from "../context/ThemeContext";

export default function Home() {
  const router = useRouter();
  const { recipes, favorites, toggleFavorite } = useRecipes();
  const currentUser = auth.currentUser;
  const { colors } = useTheme();

  // 🔥 IMPROVED TRENDING LOGIC
  const userRecipes = recipes.filter((r) => !r.isSeeded);
  const seededRecipes = recipes.filter((r) => r.isSeeded);

  const shuffledUser = [...userRecipes].sort(() => Math.random() - 0.5);
  const shuffledSeeded = [...seededRecipes].sort(() => Math.random() - 0.5);

  const trending = [...shuffledUser, ...shuffledSeeded].slice(0, 6);

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      showsVerticalScrollIndicator={false}
    >
      <Text style={[styles.heading, { color: colors.text }]}>
        Trending Recipes
      </Text>

      {recipes.length === 0 ? (
        <Text style={[styles.empty, { color: colors.subText }]}>
          No recipes yet 🍳
        </Text>
      ) : (
        trending.map((item) => (
          <View
            key={item.id}
            style={[styles.card, { backgroundColor: colors.card }]}
          >
            {/* USER ROW */}
            <TouchableOpacity
              style={styles.userRow}
              onPress={() =>
                router.push({
                  pathname: "/user/[id]",
                  params: { id: item.userId },
                })
              }
            >
              <Image
                source={{
                  uri:
                    item.userImage ||
                    "https://via.placeholder.com/100",
                }}
                style={styles.avatar}
              />
              <Text style={[styles.username, { color: colors.text }]}>
                @{item.username || "user"}
              </Text>
            </TouchableOpacity>

            {/* IMAGE */}
            <View>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() =>
                  router.push({
                    pathname: "/recipe/[id]",
                    params: { id: item.id },
                  })
                }
              >
                <Image source={{ uri: item.image }} style={styles.image} />
              </TouchableOpacity>

              {/* ❤️ */}
              <TouchableOpacity
                style={[styles.heart, { backgroundColor: colors.card }]}
                onPress={() => toggleFavorite(item.id)}
              >
                <Text style={styles.heartText}>
                  {favorites.includes(item.id) ? "❤️" : "🤍"}
                </Text>
              </TouchableOpacity>

              {/* ✏️ */}
              {item.userId === currentUser?.uid && (
                <TouchableOpacity
                  style={[styles.editIcon, { backgroundColor: colors.card }]}
                  onPress={() =>
                    router.push({
                      pathname: "/edit/[id]",
                      params: { id: item.id },
                    })
                  }
                >
                  <Text>✏️</Text>
                </TouchableOpacity>
              )}
            </View>

            {/* TEXT */}
            <View style={styles.cardContent}>
              <Text style={styles.title}>{item.title}</Text>

              <Text
                style={[styles.desc, { color: colors.subText }]}
                numberOfLines={2}
              >
                {item.description}
              </Text>

              <View style={styles.timeContainer}>
                <Text style={[styles.time, { color: colors.text }]}>
                  ⏱ {item.time}
                </Text>
              </View>
            </View>
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },

  heading: {
    fontSize: 26,
    fontFamily: "Poppins_700Bold",
    marginTop: 20,
    marginBottom: 16,
  },

  card: {
    borderRadius: 20,
    marginBottom: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },

  userRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
  },

  avatar: {
    width: 30,
    height: 30,
    borderRadius: 15,
    marginRight: 8,
  },

  username: {
    fontFamily: "Poppins_500Medium",
  },

  image: {
    width: "100%",
    height: 180,
  },

  heart: {
    position: "absolute",
    top: 12,
    right: 12,
    padding: 8,
    borderRadius: 25,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },

  editIcon: {
    position: "absolute",
    top: 12,
    right: 60,
    padding: 6,
    borderRadius: 20,
  },

  heartText: {
    fontSize: 18,
  },

  cardContent: {
    padding: 15,
  },

  title: {
    fontSize: 18,
    fontFamily: "Poppins_600SemiBold",
    color: "#C0392B",
  },

  desc: {
    marginTop: 6,
    fontSize: 14,
    fontFamily: "Poppins_400Regular",
    lineHeight: 20,
  },

  timeContainer: {
    marginTop: 10,
  },

  time: {
    fontSize: 13,
    fontFamily: "Poppins_500Medium",
  },

  empty: {
    marginTop: 60,
    textAlign: "center",
    fontSize: 15,
    fontFamily: "Poppins_400Regular",
  },
});