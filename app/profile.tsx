import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  FlatList,
  Dimensions,
} from "react-native";
import { useRouter } from "expo-router";
import { useRecipes } from "./context/RecipeContext";

import { auth, db } from "./config/firebase";
import { doc, getDoc } from "firebase/firestore";
import { useState, useCallback } from "react";

import { useFocusEffect } from "@react-navigation/native";
import { useTheme } from "./context/ThemeContext"; // ✅ ADDED

const screenWidth = Dimensions.get("window").width;
const itemSize = screenWidth / 3 - 10;

export default function Profile() {
  const { recipes, favorites } = useRecipes();
  const router = useRouter();
  const { colors } = useTheme(); // ✅ ADDED

  const user = auth.currentUser;
  const [profile, setProfile] = useState<any>(null);

  useFocusEffect(
    useCallback(() => {
      const fetchProfile = async () => {
        if (!user) return;

        const snap = await getDoc(doc(db, "users", user.uid));
        if (snap.exists()) setProfile(snap.data());
      };

      fetchProfile();
    }, [])
  );

  const userRecipes = recipes.filter(
    (r) => r.userId === user?.uid
  );

  const favoriteRecipes = recipes.filter((r) =>
    favorites.includes(r.id)
  );

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      
      {/* HEADER */}
      <View style={[styles.header, { backgroundColor: colors.card }]}>
        <Image
          source={{
            uri: profile?.image || "https://via.placeholder.com/150",
          }}
          style={styles.avatar}
        />

        <Text style={[styles.name, { color: colors.text }]}>
          {profile?.name || "User"}
        </Text>

        <Text style={[styles.username, { color: colors.subText }]}>
          @{profile?.username || "user"}
        </Text>

        {/* STATS */}
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>
              {userRecipes.length}
            </Text>
            <Text style={[styles.statLabel, { color: colors.subText }]}>
              Recipes
            </Text>
          </View>

          <View style={styles.statBox}>
            <Text style={styles.statNumber}>
              {profile?.followers?.length || 0}
            </Text>
            <Text style={[styles.statLabel, { color: colors.subText }]}>
              Followers
            </Text>
          </View>

          <View style={styles.statBox}>
            <Text style={styles.statNumber}>
              {profile?.following?.length || 0}
            </Text>
            <Text style={[styles.statLabel, { color: colors.subText }]}>
              Following
            </Text>
          </View>
        </View>

        {/* EDIT BUTTON */}
        <TouchableOpacity
          style={styles.editBtn}
          onPress={() => router.push("/edit")}
        >
          <Text style={styles.editText}>Edit Profile</Text>
        </TouchableOpacity>
      </View>

      {/* RECIPES GRID */}
      <View style={[styles.section, { backgroundColor: colors.card }]}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          My Recipes
        </Text>

        {userRecipes.length === 0 ? (
          <Text style={[styles.empty, { color: colors.subText }]}>
            No recipes yet 🍳
          </Text>
        ) : (
          <FlatList
            data={userRecipes}
            numColumns={3}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
            renderItem={({ item }) => (
              <TouchableOpacity
                onPress={() =>
                  router.push({
                    pathname: "/recipe/[id]",
                    params: { id: item.id },
                  })
                }
              >
                <Image
                  source={{ uri: item.image }}
                  style={styles.gridImage}
                />
              </TouchableOpacity>
            )}
          />
        )}
      </View>

      {/* FAVORITES */}
      <View style={[styles.section, { backgroundColor: colors.card }]}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Favorites
        </Text>

        {favoriteRecipes.length === 0 ? (
          <Text style={[styles.empty, { color: colors.subText }]}>
            No favorites yet ❤️
          </Text>
        ) : (
          favoriteRecipes.slice(0, 3).map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.favoriteItem}
              onPress={() =>
                router.push({
                  pathname: "/recipe/[id]",
                  params: { id: item.id },
                })
              }
            >
              <Image
                source={{ uri: item.image }}
                style={styles.favoriteImage}
              />
              <Text style={[styles.favoriteTitle, { color: colors.text }]}>
                {item.title}
              </Text>
            </TouchableOpacity>
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  header: {
    alignItems: "center",
    paddingVertical: 20,
    marginBottom: 10,
  },

  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },

  name: {
    fontSize: 20,
    fontWeight: "700",
    marginTop: 10,
  },

  username: {},

  statsRow: {
    flexDirection: "row",
    marginTop: 15,
  },

  statBox: {
    alignItems: "center",
    marginHorizontal: 15,
  },

  statNumber: {
    fontSize: 18,
    fontWeight: "700",
    color: "#C0392B",
  },

  statLabel: {
    fontSize: 12,
  },

  editBtn: {
    marginTop: 15,
    backgroundColor: "#C0392B",
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 25,
  },

  editText: {
    color: "#fff",
    fontWeight: "600",
  },

  section: {
    padding: 15,
    marginBottom: 10,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 10,
  },

  gridImage: {
    width: itemSize,
    height: itemSize,
    margin: 3,
    borderRadius: 10,
  },

  favoriteItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },

  favoriteImage: {
    width: 50,
    height: 50,
    borderRadius: 10,
    marginRight: 10,
  },

  favoriteTitle: {
    fontWeight: "500",
  },

  empty: {
    marginTop: 10,
  },
});