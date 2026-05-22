import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

import {
  collection,
  addDoc,
  updateDoc,
  doc,
  onSnapshot,
  getDoc,
} from "firebase/firestore";

import { db, auth } from "../config/firebase";

type Recipe = {
  id: string;
  title: string;
  description: string;
  instructions: string;
  time: string;
  difficulty: string;
  category: string[];
  image: string;

  userId: string;
  username: string;
  userImage: string;

  isSeeded?: boolean;
};

type RecipeContextType = {
  recipes: Recipe[];
  favorites: string[];
  loading: boolean;
  addRecipe: (
    recipe: Omit<Recipe, "id" | "userId" | "username" | "userImage">
  ) => Promise<Recipe>;
  updateRecipe: (
    id: string,
    updated: Omit<Recipe, "id" | "userId" | "username" | "userImage">
  ) => Promise<void>;
  toggleFavorite: (id: string) => void;
};

const RecipeContext = createContext<RecipeContextType | undefined>(undefined);

export function RecipeProvider({ children }: { children: ReactNode }) {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadFavorites = async () => {
      const stored = await AsyncStorage.getItem("favorites");
      if (stored) setFavorites(JSON.parse(stored));
    };
    loadFavorites();
  }, []);

  useEffect(() => {
    AsyncStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    const colRef = collection(db, "recipes");

    const unsubscribe = onSnapshot(colRef, (snapshot) => {
      const data = snapshot.docs.map((docItem) => ({
        id: docItem.id,
        ...docItem.data(),
      })) as Recipe[];

      setRecipes(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // ➕ ADD
  const addRecipe = async (recipe: any) => {
    const user = auth.currentUser;
    if (!user) throw new Error("User not logged in");

    const userRef = doc(db, "users", user.uid);
    const snap = await getDoc(userRef);

    const userData = snap.exists() ? snap.data() : {};

    const username = userData.username || "user";
    const userImage = userData.image || "";

    const newRecipe = {
      ...recipe,
      userId: user.uid,
      username,
      userImage,
    };

    const docRef = await addDoc(collection(db, "recipes"), newRecipe);

    return {
      ...newRecipe,
      id: docRef.id,
    };
  };

  // ✏️ UPDATE (FIXED)
  const updateRecipe = async (id: string, updated: any) => {
    try {
      const ref = doc(db, "recipes", id);
      await updateDoc(ref, updated);

      // 🔥 IMPORTANT FIX: update local state instantly
      setRecipes((prev) =>
        prev.map((recipe) =>
          recipe.id === id
            ? { ...recipe, ...updated }
            : recipe
        )
      );
    } catch (err) {
      console.log("Update error:", err);
    }
  };

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id)
        ? prev.filter((f) => f !== id)
        : [...prev, id]
    );
  };

  return (
    <RecipeContext.Provider
      value={{
        recipes,
        favorites,
        loading,
        addRecipe,
        updateRecipe,
        toggleFavorite,
      }}
    >
      {children}
    </RecipeContext.Provider>
  );
}

export function useRecipes() {
  const context = useContext(RecipeContext);
  if (!context) throw new Error("Wrap app with RecipeProvider");
  return context;
}