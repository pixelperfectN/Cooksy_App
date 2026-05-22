import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
} from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";

import { useTheme } from "../context/ThemeContext"; 

const TIME_OPTIONS = ["Any", "< 15 min", "15–30 min", "30–60 min", "> 60 min"];

// 🔥 UPDATED CATEGORIES (API COMPATIBLE)
const CATEGORY_OPTIONS = [
  "All",
  "Main Course",
  "Dessert",
  "Snack",
  "Breakfast",
  "Soup",
  "Salad",
  "Drink",
  "Vegetarian",
];

export default function FindRecipe() {
  const router = useRouter();
  const { colors } = useTheme(); 

  const [ingredientInput, setIngredientInput] = useState("");
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [time, setTime] = useState("Any");
  const [category, setCategory] = useState("All");

  const addIngredient = () => {
    const value = ingredientInput.trim();
    if (!value) return;

    if (ingredients.includes(value.toLowerCase())) {
      setIngredientInput("");
      return;
    }

    setIngredients([...ingredients, value.toLowerCase()]);
    setIngredientInput("");
  };

  const removeIngredient = (item: string) => {
    setIngredients(ingredients.filter((i) => i !== item));
  };

  const onFind = () => {
    if (ingredients.length === 0) {
      alert("Add at least one ingredient");
      return;
    }

    router.push({
      pathname: "/results",
      params: {
        ingredients: JSON.stringify(ingredients),
        time,
        category,
      },
    });
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.heading, { color: colors.text }]}>
        Find Recipe by Ingredients
      </Text>

      {/* Input */}
      <TextInput
        placeholder="Enter ingredient"
        placeholderTextColor={colors.subText}
        style={[
          styles.input,
          {
            backgroundColor: colors.card,
            color: colors.text,
            borderColor: colors.subText,
          },
        ]}
        value={ingredientInput}
        onChangeText={setIngredientInput}
        onSubmitEditing={addIngredient}
        returnKeyType="done"
      />

      {/* Add */}
      <TouchableOpacity onPress={addIngredient}>
        <Text style={styles.addText}>+ Add Ingredient</Text>
      </TouchableOpacity>

      {/* Ingredient List */}
      <FlatList
        data={ingredients}
        keyExtractor={(item) => item}
        renderItem={({ item }) => (
          <View style={[styles.tag, { backgroundColor: colors.card }]}>
            <Text style={{ color: colors.text }}>{item}</Text>
            <TouchableOpacity onPress={() => removeIngredient(item)}>
              <Text style={styles.remove}>✕</Text>
            </TouchableOpacity>
          </View>
        )}
        horizontal
        showsHorizontalScrollIndicator={false}
      />

      {/* Cooking Time */}
      <Text style={[styles.label, { color: colors.text }]}>
        Cooking Time
      </Text>
      <View style={styles.row}>
        {TIME_OPTIONS.map((t) => {
          const selected = time === t;
          return (
            <TouchableOpacity
              key={t}
              style={[
                styles.option,
                {
                  backgroundColor: selected
                    ? colors.primary
                    : colors.card,
                },
              ]}
              onPress={() => setTime(t)}
            >
              <Text style={{ color: selected ? "#fff" : colors.text }}>
                {t}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Category */}
      <Text style={[styles.label, { color: colors.text }]}>
        Category
      </Text>
      <View style={styles.row}>
        {CATEGORY_OPTIONS.map((c) => {
          const selected = category === c;
          return (
            <TouchableOpacity
              key={c}
              style={[
                styles.option,
                {
                  backgroundColor: selected
                    ? colors.primary
                    : colors.card,
                },
              ]}
              onPress={() => setCategory(c)}
            >
              <Text style={{ color: selected ? "#fff" : colors.text }}>
                {c}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Button */}
      <TouchableOpacity style={styles.button} onPress={onFind}>
        <Text style={styles.buttonText}>Find Recipe</Text>
      </TouchableOpacity>
    </View>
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
    marginBottom: 15,
  },

  input: {
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    fontFamily: "Poppins_400Regular",
  },

  addText: {
    color: "#C0392B",
    marginVertical: 10,
    fontFamily: "Poppins_500Medium",
  },

  tag: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    marginRight: 8,
  },

  remove: {
    marginLeft: 8,
    color: "red",
  },

  label: {
    marginTop: 15,
    marginBottom: 5,
    fontFamily: "Poppins_500Medium",
  },

  row: {
    flexDirection: "row",
    flexWrap: "wrap",
  },

  option: {
    padding: 10,
    borderRadius: 20,
    margin: 5,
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