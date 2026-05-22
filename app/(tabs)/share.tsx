import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
} from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";
import { useRecipes } from "../context/RecipeContext";
import * as ImagePicker from "expo-image-picker";

import { useTheme } from "../context/ThemeContext";

// 🔥 UPDATED CATEGORIES (API COMPATIBLE)
const categories = [
  "Main Course",
  "Dessert",
  "Snack",
  "Breakfast",
  "Soup",
  "Salad",
  "Drink",
  "Vegetarian",
];

const uploadImageToCloudinary = async (imageUri: string) => {
  const formData = new FormData();

  formData.append("file", {
    uri: imageUri,
    type: "image/jpeg",
    name: "photo.jpg",
  } as any);

  formData.append("upload_preset", "cooksy_preset");

  try {
    const response = await fetch(
      "https://api.cloudinary.com/v1_1/dvkehbaet/image/upload",
      {
        method: "POST",
        headers: {
          "Content-Type": "multipart/form-data",
        },
        body: formData,
      }
    );

    const data = await response.json();

    if (data.error) return null;

    return data.secure_url;
  } catch {
    return null;
  }
};

export default function ShareRecipe() {
  const router = useRouter();
  const { addRecipe } = useRecipes();
  const { colors } = useTheme();

  const [title, setTitle] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [instructions, setInstructions] = useState("");
  const [time, setTime] = useState("");
  const [difficulty, setDifficulty] = useState("Easy");

  // 🔥 UPDATED DEFAULT CATEGORY
  const [category, setCategory] = useState("Main Course");

  const [image, setImage] = useState<string | null>(null);

  const pickImage = async () => {
    const permission =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      alert("Permission required");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const handlePost = async () => {
    if (!title || !ingredients || !instructions || !image) {
      alert("Please fill all required fields and select image");
      return;
    }

    const imageUrl = await uploadImageToCloudinary(image);
    if (!imageUrl) {
      alert("Image upload failed");
      return;
    }

    const newRecipe = await addRecipe({
      title,
      description: ingredients,
      instructions,
      time,
      difficulty,
      category, // ✅ already correct
      image: imageUrl,
    });

    router.replace({
      pathname: "/success",
      params: { id: newRecipe.id },
    });

    setTitle("");
    setIngredients("");
    setInstructions("");
    setTime("");
    setDifficulty("Easy");
    setCategory("Main Course"); // 🔥 UPDATED RESET
    setImage(null);
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <Text style={[styles.heading, { color: colors.text }]}>
        Share Your Recipe
      </Text>

      <Text style={[styles.label, { color: colors.text }]}>
        Recipe Title
      </Text>
      <TextInput
        placeholder="Enter recipe name"
        placeholderTextColor={colors.subText}
        style={[
          styles.input,
          { backgroundColor: colors.card, color: colors.text },
        ]}
        value={title}
        onChangeText={setTitle}
      />

      <Text style={[styles.label, { color: colors.text }]}>
        Recipe Image
      </Text>
      <TouchableOpacity
        style={[styles.uploadBox, { backgroundColor: colors.card }]}
        onPress={pickImage}
      >
        {image ? (
          <Image source={{ uri: image }} style={styles.preview} />
        ) : (
          <Text style={[styles.uploadText, { color: colors.subText }]}>
            Click to upload food image{"\n"}PNG, JPG up to 5MB
          </Text>
        )}
      </TouchableOpacity>

      <Text style={[styles.label, { color: colors.text }]}>
        Ingredients
      </Text>
      <TextInput
        placeholder="List all ingredients"
        placeholderTextColor={colors.subText}
        style={[
          styles.input,
          styles.textArea,
          { backgroundColor: colors.card, color: colors.text },
        ]}
        multiline
        value={ingredients}
        onChangeText={setIngredients}
      />

      <Text style={[styles.label, { color: colors.text }]}>
        Instructions
      </Text>
      <TextInput
        placeholder="Add instructions"
        placeholderTextColor={colors.subText}
        style={[
          styles.input,
          styles.textArea,
          { backgroundColor: colors.card, color: colors.text },
        ]}
        multiline
        value={instructions}
        onChangeText={setInstructions}
      />

      {/* CATEGORY */}
      <Text style={[styles.label, { color: colors.text }]}>
        Category
      </Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat}
            onPress={() => setCategory(cat)}
            style={[
              styles.chip,
              {
                backgroundColor:
                  category === cat ? colors.primary : colors.card,
              },
            ]}
          >
            <Text
              style={{
                color: category === cat ? "#fff" : colors.text,
              }}
            >
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* TIME + DIFFICULTY */}
      <View style={styles.row}>
        <View style={{ flex: 1 }}>
          <Text style={[styles.label, { color: colors.text }]}>
            Cooking Time
          </Text>
          <TextInput
            placeholder="in mins"
            placeholderTextColor={colors.subText}
            style={[
              styles.input,
              { backgroundColor: colors.card, color: colors.text },
            ]}
            value={time}
            onChangeText={setTime}
          />
        </View>

        <View style={{ flex: 1 }}>
          <Text style={[styles.label, { color: colors.text }]}>
            Difficulty
          </Text>
          <TouchableOpacity
            style={[styles.dropdown, { backgroundColor: colors.card }]}
            onPress={() =>
              setDifficulty(
                difficulty === "Easy"
                  ? "Medium"
                  : difficulty === "Medium"
                  ? "Hard"
                  : "Easy"
              )
            }
          >
            <Text style={{ color: colors.text }}>{difficulty}</Text>
          </TouchableOpacity>
        </View>
      </View>

      <TouchableOpacity style={styles.button} onPress={handlePost}>
        <Text style={styles.buttonText}>Post Recipe</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },

  heading: { fontSize: 26, fontWeight: "700", marginBottom: 15 },

  label: { marginTop: 10, marginBottom: 5 },

  input: {
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#eee",
  },

  textArea: { height: 100 },

  uploadBox: {
    padding: 30,
    borderRadius: 12,
    alignItems: "center",
  },

  uploadText: { textAlign: "center" },

  preview: { width: "100%", height: 150, borderRadius: 10 },

  row: { flexDirection: "row", gap: 10 },

  dropdown: {
    padding: 15,
    borderRadius: 15,
    alignItems: "center",
  },

  chip: {
    padding: 10,
    borderRadius: 20,
    marginRight: 10,
  },

  button: {
    marginTop: 20,
    backgroundColor: "#C0392B",
    padding: 15,
    borderRadius: 25,
    alignItems: "center",
  },

  buttonText: { color: "#fff", fontWeight: "600" },
});