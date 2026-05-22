import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  TextInput,
} from "react-native";
import { useEffect, useState } from "react";
import { useRouter } from "expo-router";

import { collection, getDocs } from "firebase/firestore";
import { auth, db } from "../config/firebase";
import { toggleFollow } from "../utils/follow";

import { useTheme } from "../context/ThemeContext"; // ✅ ADDED

export default function Explore() {
  const router = useRouter();
  const { colors } = useTheme(); // ✅ ADDED

  const [users, setUsers] = useState<any[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<any[]>([]);
  const [search, setSearch] = useState("");

  const currentUser = auth.currentUser;

  const fetchUsers = async () => {
    const snap = await getDocs(collection(db, "users"));
    const list: any[] = [];

    snap.forEach((doc) => {
      if (doc.id !== currentUser?.uid) {
        list.push({ id: doc.id, ...doc.data() });
      }
    });

    setUsers(list);
    setFilteredUsers(list);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    if (!search.trim()) {
      setFilteredUsers(users);
      return;
    }

    const filtered = users.filter(
      (u) =>
        u.name?.toLowerCase().includes(search.toLowerCase()) ||
        u.username?.toLowerCase().includes(search.toLowerCase())
    );

    setFilteredUsers(filtered);
  }, [search, users]);

  const renderItem = ({ item }: any) => {
    const isFollowing =
      Array.isArray(item.followers) &&
      item.followers.includes(currentUser?.uid);

    return (
      <View style={[styles.card, { backgroundColor: colors.card }]}>
        <View style={styles.row}>
          
          <TouchableOpacity
            style={{ flexDirection: "row", flex: 1, alignItems: "center" }}
            onPress={() =>
              router.push({
                pathname: "/user/[id]",
                params: { id: item.id },
              })
            }
          >
            <Image
              source={{
                uri: item.image || "https://via.placeholder.com/100",
              }}
              style={styles.avatar}
            />

            <View>
              <Text style={[styles.name, { color: colors.text }]}>
                {item.name}
              </Text>
              <Text style={[styles.username, { color: colors.subText }]}>
                @{item.username}
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.followBtn}
            onPress={async () => {
              await toggleFollow(item.id);
              await fetchUsers();
            }}
          >
            <Text style={styles.followText}>
              {isFollowing ? "Unfollow" : "Follow"}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      
      <View style={styles.searchContainer}>
        <TextInput
          placeholder="Search users..."
          placeholderTextColor={colors.subText} // ✅ IMPORTANT
          value={search}
          onChangeText={setSearch}
          style={[
            styles.searchInput,
            {
              backgroundColor: colors.card,
              color: colors.text,
              borderColor: colors.subText,
            },
          ]}
        />
      </View>

      <FlatList
        data={filteredUsers}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 15 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  searchContainer: { padding: 15 },

  searchInput: {
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
  },

  card: {
    padding: 15,
    borderRadius: 15,
    marginBottom: 10,
  },

  row: { flexDirection: "row", alignItems: "center" },

  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 10,
  },

  name: {
    fontWeight: "600",
    fontSize: 16,
  },

  username: {
    fontSize: 13,
  },

  followBtn: {
    backgroundColor: "#C0392B",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },

  followText: {
    color: "#fff",
    fontWeight: "600",
  },
});