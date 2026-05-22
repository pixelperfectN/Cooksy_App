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
import { useRouter, useLocalSearchParams } from "expo-router";
import { useRecipes } from "../context/RecipeContext";
import * as ImagePicker from "expo-image-picker";

const categories = [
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

export default function EditRecipe() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;

  const { recipes, updateRecipe } = useRecipes();
  const recipe = recipes.find((r) => r.id === id);

  const [title, setTitle] = useState(recipe?.title || "");
  const [ingredients, setIngredients] = useState(recipe?.description || "");
  const [instructions, setInstructions] = useState(recipe?.instructions || "");
  const [time, setTime] = useState(recipe?.time || "");
  const [difficulty, setDifficulty] = useState(recipe?.difficulty || "Easy");

  // ✅ FIX: category is ARRAY
  const [category, setCategory] = useState<string[]>(
    Array.isArray(recipe?.category)
      ? recipe.category
      : recipe?.category
      ? [recipe.category]
      : []
  );

  const [image, setImage] = useState<string | null>(recipe?.image || null);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  // ✅ toggle category (multi-select)
  const toggleCategory = (cat: string) => {
    if (category.includes(cat)) {
      setCategory(category.filter((c) => c !== cat));
    } else {
      setCategory([...category, cat]);
    }
  };

  const handleUpdate = () => {
    if (!recipe) return;

    updateRecipe(recipe.id, {
      title,
      description: ingredients,
      instructions,
      time,
      difficulty,
      category: category.length > 0 ? category : ["main course"], // ✅ safe fallback
      image: image || "",
    });

    router.replace({
      pathname: "/recipe/[id]",
      params: { id: recipe.id },
    });
  };

  if (!recipe)
    return <Text style={{ padding: 20 }}>Recipe not found</Text>;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Edit Recipe</Text>

      {/* Title */}
      <Text style={styles.label}>Recipe Title</Text>
      <TextInput
        style={styles.input}
        value={title}
        onChangeText={setTitle}
      />

      {/* Image */}
      <Text style={styles.label}>Recipe Image</Text>
      <TouchableOpacity style={styles.uploadBox} onPress={pickImage}>
        {image ? (
          <Image source={{ uri: image }} style={styles.preview} />
        ) : (
          <Text style={styles.uploadText}>Upload Image</Text>
        )}
      </TouchableOpacity>

      {/* Ingredients */}
      <Text style={styles.label}>Ingredients</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        value={ingredients}
        onChangeText={setIngredients}
        multiline
      />

      {/* Instructions */}
      <Text style={styles.label}>Instructions</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        value={instructions}
        onChangeText={setInstructions}
        multiline
      />

      {/* Time */}
      <Text style={styles.label}>Cooking Time</Text>
      <TextInput
        style={styles.input}
        value={time}
        onChangeText={setTime}
      />

      {/* 🔥 CATEGORY SELECT */}
      <Text style={styles.label}>Categories</Text>
      <View style={styles.categoryContainer}>
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[
              styles.chip,
              {
                backgroundColor: category.includes(cat)
                  ? "#C0392B"
                  : "#eee",
              },
            ]}
            onPress={() => toggleCategory(cat)}
          >
            <Text
              style={{
                color: category.includes(cat) ? "#fff" : "#333",
                fontSize: 12,
              }}
            >
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.button} onPress={handleUpdate}>
        <Text style={styles.buttonText}>Update Recipe</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#F7F5F3",
  },

  heading: {
    fontSize: 24,
    fontFamily: "Poppins_700Bold",
    marginBottom: 20,
  },

  label: {
    marginTop: 12,
    marginBottom: 6,
    fontFamily: "Poppins_500Medium",
  },

  input: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#eee",
    fontFamily: "Poppins_400Regular",
  },

  textArea: {
    height: 100,
  },

  uploadBox: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 15,
    alignItems: "center",
    marginBottom: 16,
  },

  uploadText: {
    fontFamily: "Poppins_400Regular",
  },

  preview: {
    width: "100%",
    height: 150,
    borderRadius: 15,
  },

  categoryContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 5,
  },

  chip: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
  },

  button: {
    marginTop: 20,
    backgroundColor: "#C0392B",
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: "center",

    shadowColor: "#C0392B",
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },

  buttonText: {
    color: "#fff",
    fontFamily: "Poppins_600SemiBold",
    fontSize: 16,
  },
});