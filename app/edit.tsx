import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  Image,
} from "react-native";
import { useState, useEffect } from "react";
import { useRouter } from "expo-router";

import * as ImagePicker from "expo-image-picker";

import { auth, db } from "./config/firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";

import { useTheme } from "./context/ThemeContext"; // ✅ ADDED

export default function EditProfile() {
  const router = useRouter();
  const user = auth.currentUser;
  const { colors } = useTheme(); // ✅ ADDED

  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [dob, setDob] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [imageUrl, setImageUrl] = useState("");

  useEffect(() => {
    const loadProfile = async () => {
      if (!user) return;

      const snap = await getDoc(doc(db, "users", user.uid));
      const data = snap.data();

      if (data) {
        setName(data.name || "");
        setUsername(data.username || "");
        setDob(data.dob || "");
        setImageUrl(data.image || "");
      }
    };

    loadProfile();
  }, []);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const uploadImage = async (uri: string) => {
    try {
      const data = new FormData();

      data.append("file", {
        uri,
        type: "image/jpeg",
        name: "profile.jpg",
      } as any);

      data.append("upload_preset", "cooksy_preset");

      const res = await fetch(
        "https://api.cloudinary.com/v1_1/dvkehbaet/image/upload",
        {
          method: "POST",
          body: data,
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      const json = await res.json();

      if (!json.secure_url) throw new Error("Upload failed");

      return json.secure_url;
    } catch (error) {
      console.log("Upload error:", error);
      throw error;
    }
  };

  const handleSave = async () => {
    if (!user) return;

    if (!name || !username) {
      Alert.alert("Name and username required");
      return;
    }

    try {
      let finalImageUrl = imageUrl;

      if (image) {
        try {
          finalImageUrl = await uploadImage(image);
        } catch {
          Alert.alert("Image upload failed");
          return;
        }
      }

      await setDoc(
        doc(db, "users", user.uid),
        {
          name,
          username,
          dob,
          email: user.email,
          image: finalImageUrl,
        },
        { merge: true }
      );

      router.back();
    } catch (error) {
      console.log(error);
      Alert.alert("Update failed");
    }
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <Text style={[styles.heading, { color: colors.text }]}>
        Edit Profile
      </Text>

      {/* IMAGE */}
      <TouchableOpacity onPress={pickImage} style={styles.imageContainer}>
        <Image
          source={{
            uri:
              image ||
              imageUrl ||
              "https://via.placeholder.com/150",
          }}
          style={styles.avatar}
        />
        <Text style={{ textAlign: "center", marginTop: 5, color: colors.subText }}>
          Change Photo
        </Text>
      </TouchableOpacity>

      <View style={styles.form}>
        <Text style={[styles.label, { color: colors.text }]}>Name</Text>
        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: colors.card,
              color: colors.text,
              borderColor: colors.subText,
            },
          ]}
          value={name}
          onChangeText={setName}
        />

        <Text style={[styles.label, { color: colors.text }]}>Username</Text>
        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: colors.card,
              color: colors.text,
              borderColor: colors.subText,
            },
          ]}
          value={username}
          onChangeText={setUsername}
        />

        <Text style={[styles.label, { color: colors.text }]}>
          Date of Birth
        </Text>
        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: colors.card,
              color: colors.text,
              borderColor: colors.subText,
            },
          ]}
          value={dob}
          onChangeText={setDob}
        />

        <TouchableOpacity style={styles.button} onPress={handleSave}>
          <Text style={styles.buttonText}>Save Changes</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },

  heading: { fontSize: 22, fontWeight: "700", marginBottom: 10 },

  imageContainer: { alignItems: "center", marginVertical: 20 },

  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },

  label: { marginTop: 15, marginBottom: 5, fontWeight: "600" },

  input: {
    borderRadius: 12,
    padding: 15,
    borderWidth: 1,
  },

  button: {
    marginTop: 30,
    backgroundColor: "#C0392B",
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: "center",
  },

  buttonText: { color: "#fff", fontWeight: "600" },
});