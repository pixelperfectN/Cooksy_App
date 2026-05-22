import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ImageBackground,
} from "react-native";

export default function About() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      
      {/* HERO */}
      <ImageBackground
        source={{
          uri: "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
        }}
        style={styles.hero}
        imageStyle={{ borderRadius: 20 }}
      >
        <View style={styles.overlay}>
          <Text style={styles.heroTitle}>
            Healthy, hearty meals await.
          </Text>
        </View>
      </ImageBackground>

      {/* CONTENT */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>About Cooksy</Text>

        <Text style={styles.text}>
          Cooksy is a community-driven recipe platform where anyone can share
          their favourite dishes and discover new ones.
        </Text>

        <Text style={styles.text}>
          Our main feature helps you discover recipes based on the ingredients
          you already have — turning leftovers into creative meals.
        </Text>

        <Text style={styles.text}>
          We believe cooking shouldn’t be complicated — just smart and enjoyable.
        </Text>

        <Text style={styles.text}>
          Cooksy was created as a college project that combines our love for
          food, sustainability, and simple tech solutions for everyday life.
        </Text>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F5F3", // ✅ FIX
    padding: 15,
  },

  hero: {
    height: 200,
    borderRadius: 20,
    overflow: "hidden",
    justifyContent: "flex-end",
    marginBottom: 16,
  },

  overlay: {
    backgroundColor: "rgba(0,0,0,0.4)",
    padding: 15,
  },

  heroTitle: {
    color: "#fff",
    fontSize: 20,
    fontFamily: "Poppins_600SemiBold", // ✅ FIX
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
  },

  sectionTitle: {
    fontSize: 24,
    fontFamily: "Poppins_700Bold", // ✅ FIX
    marginBottom: 10,
    color: "#222",
  },

  text: {
    color: "#555",
    marginBottom: 10,
    lineHeight: 20,
    fontFamily: "Poppins_400Regular", // ✅ FIX
  },
});