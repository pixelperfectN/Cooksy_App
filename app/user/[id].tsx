import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router"; // ✅ ADDED useRouter
import { useEffect, useState } from "react";

import { auth, db } from "../config/firebase";
import {
  doc,
  getDoc,
  collection,
  getDocs,
} from "firebase/firestore";

import { toggleFollow } from "../utils/follow";
import { useTheme } from "../context/ThemeContext";

export default function UserProfile() {
  const { id } = useLocalSearchParams();
  const router = useRouter(); // ✅ ADDED
  const currentUser = auth.currentUser;
  const { colors } = useTheme();

  const [user, setUser] = useState<any>(null);
  const [recipes, setRecipes] = useState<any[]>([]);

  const fetchUser = async () => {
    const snap = await getDoc(doc(db, "users", String(id)));
    if (snap.exists()) {
      setUser(snap.data());
    }
  };

  const fetchRecipes = async () => {
    const snap = await getDocs(collection(db, "recipes"));

    const list: any[] = [];

    snap.forEach((doc) => {
      const data = doc.data();

      if (data.userId === id) {
        list.push({ id: doc.id, ...data });
      }
    });

    setRecipes(list);
  };

  useEffect(() => {
    fetchUser();
    fetchRecipes();
  }, []);

  if (!user) return null;

  const isFollowing =
    Array.isArray(user.followers) &&
    user.followers.includes(currentUser?.uid);

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <View style={styles.profile}>
        <Image
          source={{
            uri: user.image || "https://via.placeholder.com/150",
          }}
          style={styles.avatar}
        />

        <Text style={[styles.name, { color: colors.text }]}>
          {user.name}
        </Text>

        <Text style={[styles.username, { color: colors.subText }]}>
          @{user.username}
        </Text>

        <View style={styles.stats}>
          <Text style={{ color: colors.text }}>
            {user.followers?.length || 0} Followers
          </Text>
          <Text style={{ color: colors.text }}>
            {user.following?.length || 0} Following
          </Text>
        </View>

        <TouchableOpacity
          style={styles.btn}
          onPress={async () => {
            await toggleFollow(String(id));
            await fetchUser();
          }}
        >
          <Text style={styles.btnText}>
            {isFollowing ? "Unfollow" : "Follow"}
          </Text>
        </TouchableOpacity>
      </View>

      {/* USER RECIPES */}
      <View style={{ padding: 15 }}>
        <Text style={[styles.section, { color: colors.text }]}>
          Recipes
        </Text>

        {recipes.length === 0 ? (
          <Text style={{ color: colors.subText }}>
            No recipes yet
          </Text>
        ) : (
          recipes.map((item) => (
            <TouchableOpacity   // ✅ FIX HERE
              key={item.id}
              style={[
                styles.recipeCard,
                { backgroundColor: colors.card },
              ]}
              onPress={() =>
                router.push({
                  pathname: "/recipe/[id]",
                  params: { id: item.id },
                })
              }
            >
              <Image
                source={{ uri: item.image }}
                style={styles.recipeImage}
              />
              <Text style={{ color: colors.text }}>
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
  container: { flex: 1 },

  profile: {
    alignItems: "center",
    marginTop: 40,
  },

  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },

  name: {
    fontSize: 18,
    fontWeight: "700",
    marginTop: 10,
  },

  username: {},

  stats: {
    flexDirection: "row",
    gap: 20,
    marginTop: 10,
  },

  btn: {
    marginTop: 20,
    backgroundColor: "#C0392B",
    padding: 10,
    borderRadius: 20,
  },

  btnText: {
    color: "#fff",
  },

  section: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 10,
  },

  recipeCard: {
    marginBottom: 10,
    padding: 10,
    borderRadius: 10,
  },

  recipeImage: {
    width: "100%",
    height: 120,
    borderRadius: 10,
  },
});