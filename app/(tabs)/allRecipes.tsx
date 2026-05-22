import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
} from "react-native";

import { useState } from "react";
import { useRouter } from "expo-router";
import { useRecipes } from "../context/RecipeContext";
import { useTheme } from "../context/ThemeContext";

const categories = [
  "All",
  "main course",
  "side dish",
  "dessert",
  "appetizer",
  "salad",
  "bread",
  "breakfast",
  "soup",
  "beverage",
  "sauce",
  "marinade",
  "snack",
  "drink",
];

export default function AllRecipes() {
  const { recipes, toggleFavorite, favorites } = useRecipes();
  const router = useRouter();
  const { colors } = useTheme();

  const [selected, setSelected] = useState("All");
  const [search, setSearch] = useState("");

  const filteredRecipes = recipes.filter((r) => {
    const recipeCategories = Array.isArray(r.category)
      ? r.category.map((c: string) => c.toLowerCase())
      : r.category
      ? [r.category.toLowerCase()]
      : [];

    const matchesCategory =
      selected === "All" ||
      recipeCategories.includes(selected.toLowerCase());

    const matchesSearch = r.title
      ?.toLowerCase()
      .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      showsVerticalScrollIndicator={false}
    >
      <Text style={[styles.heading, { color: colors.text }]}>
        All Recipes
      </Text>

      {/* 🔍 SEARCH */}
      <View
        style={[
          styles.searchContainer,
          { backgroundColor: colors.card },
        ]}
      >
        <TextInput
          placeholder="Search recipes..."
          placeholderTextColor={colors.subText}
          value={search}
          onChangeText={setSearch}
          style={[styles.searchInput, { color: colors.text }]}
        />

        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch("")}>
            <Text style={[styles.clear, { color: colors.subText }]}>
              ✕
            </Text>
          </TouchableOpacity>
        )}
      </View>

      {/* 🔘 CATEGORY */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 10 }}
      >
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat}
            onPress={() => setSelected(cat)}
            style={[
              styles.chip,
              {
                backgroundColor:
                  selected === cat ? colors.primary : colors.card,
              },
            ]}
          >
            <Text
              style={[
                styles.chipText,
                {
                  color:
                    selected === cat
                      ? "#fff"
                      : colors.text,
                },
              ]}
            >
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* 📋 RECIPES */}
      {filteredRecipes.length === 0 ? (
        <Text style={[styles.empty, { color: colors.subText }]}>
          No recipes found 😔
        </Text>
      ) : (
        filteredRecipes.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={[styles.card, { backgroundColor: colors.card }]}
            activeOpacity={0.8}
            onPress={() =>
              router.push({
                pathname: "/recipe/[id]",
                params: { id: item.id },
              })
            }
          >
            {/* IMAGE */}
            <View>
              <Image source={{ uri: item.image }} style={styles.image} />

              {/* ❤️ */}
              <TouchableOpacity
                style={[styles.heart, { backgroundColor: colors.card }]}
                onPress={() => toggleFavorite(item.id)}
              >
                <Text style={styles.heartText}>
                  {favorites.includes(item.id) ? "❤️" : "🤍"}
                </Text>
              </TouchableOpacity>
            </View>

            <View style={styles.cardContent}>
              <Text style={styles.title}>{item.title}</Text>

              <Text
                style={[styles.desc, { color: colors.subText }]}
                numberOfLines={2}
              >
                {item.description || "No description"}
              </Text>

              <View style={styles.metaRow}>
                <Text style={[styles.meta, { color: colors.text }]}>
                  ⏱ {item.time || "N/A"}
                </Text>
                <Text style={[styles.meta, { color: colors.text }]}>
                  ⭐ {item.difficulty || "Medium"}
                </Text>

                {/* ✅ FIXED CATEGORY DISPLAY */}
                <Text style={[styles.meta, { color: colors.text }]}>
                  🍽{" "}
                  {Array.isArray(item.category)
                    ? item.category[0]
                    : item.category || "Other"}
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        ))
      )}
    </ScrollView>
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
    marginBottom: 16,
  },

  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 16,
  },

  searchInput: {
    flex: 1,
    paddingVertical: 10,
    fontFamily: "Poppins_400Regular",
  },

  clear: {
    fontSize: 16,
  },

  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
  },

  chipText: {
    fontFamily: "Poppins_500Medium",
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
    lineHeight: 20,
    fontFamily: "Poppins_400Regular",
  },

  metaRow: {
    flexDirection: "row",
    marginTop: 10,
    gap: 10,
  },

  meta: {
    fontSize: 12,
    fontFamily: "Poppins_500Medium",
  },

  empty: {
    marginTop: 60,
    textAlign: "center",
    fontSize: 15,
    fontFamily: "Poppins_400Regular",
  },
});