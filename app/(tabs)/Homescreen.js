import { useEffect, useRef } from "react";
import {
    Alert,
    Animated,
    Image,
    Linking,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from "react-native";

export default function HomeScreen() {

  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1200,
      useNativeDriver: true,
    }).start();
  }, []);

  // 💌 CONTACT → ONLY EMAIL SHOWS
  const handleContact = () => {
  if (typeof window !== "undefined") {
    window.alert("kane@gmail.com");
  } else {
    Alert.alert("Contact Email", "kane@gmail.com");
  }
};
  // 🎬 FAVORITE CARTOONS → OPENS LINK
  const handleCartoons = () => {
    Linking.openURL("https://www.google.com/search?q=famous+cartoons");
  };

  return (
    <Animated.View style={{ flex: 1, opacity: fadeAnim }}>

      <ScrollView style={styles.container}>

        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.name}>Hi, I'm Kane 💖</Text>
          <Text style={styles.subtitle}>
            Mobile App Developer | Student
          </Text>
        </View>

        {/* ABOUT */}
        <View style={styles.section}>
          <Text style={styles.title}>About Me</Text>
          <Text style={styles.text}>
            I am a passionate student who loves designing and building mobile apps using React Native.
          </Text>
        </View>

        {/* SKILLS */}
        <View style={styles.section}>
          <Text style={styles.title}>Skills</Text>
          <Text style={styles.skill}>• React Native</Text>
          <Text style={styles.skill}>• JavaScript</Text>
          <Text style={styles.skill}>• UI/UX Design</Text>
          <Text style={styles.skill}>• Figma</Text>
        </View>

        {/* 🎨 CARTOON SECTION */}
        <View style={styles.section}>
          <Text style={styles.title}>My Favorite Cartoons 🎨</Text>

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>

            <View style={styles.cartoonCard}>
              <Image
                source={{ uri: "https://upload.wikimedia.org/wikipedia/en/3/3e/SpongeBob_SquarePants_characters.png" }}
                style={styles.cartoonImage}
              />
              <Text style={styles.cartoonText}>SpongeBob</Text>
            </View>

            <View style={styles.cartoonCard}>
              <Image
                source={{ uri: "https://upload.wikimedia.org/wikipedia/en/0/0b/Ben_10_2005_series_logo.png" }}
                style={styles.cartoonImage}
              />
              <Text style={styles.cartoonText}>Ben 10</Text>
            </View>

            <View style={styles.cartoonCard}>
              <Image
                source={{ uri: "https://upload.wikimedia.org/wikipedia/en/3/3d/Tom_and_Jerry_logo.svg" }}
                style={styles.cartoonImage}
              />
              <Text style={styles.cartoonText}>Tom & Jerry</Text>
            </View>

          </ScrollView>
        </View>

        {/* CONTACT INPUT */}
        <View style={styles.section}>
          <Text style={styles.title}>Contact Me</Text>

          <TextInput
            placeholder="Enter your email..."
            style={styles.input}
          />
        </View>

        {/* BUTTONS */}
        <View style={styles.buttonContainer}>

          <TouchableOpacity style={styles.button} onPress={handleContact}>
            <Text style={styles.buttonText}>Contact Me 💌</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.button} onPress={handleCartoons}>
            <Text style={styles.buttonText}>My Favorite Cartoons 🎬</Text>
          </TouchableOpacity>

        </View>

      </ScrollView>

      {/* 💗 FLOATING BUTTON */}
      <View style={styles.floatingContainer}>
        <TouchableOpacity
          style={styles.floatingButton}
          onPress={() => Alert.alert("Hi 💖")}
        >
          <Text style={styles.floatingText}>💌</Text>
        </TouchableOpacity>
      </View>

    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffe4ec",
  },

  header: {
    padding: 30,
    alignItems: "center",
    backgroundColor: "#ffb6c1",
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },

  name: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#fff",
  },

  subtitle: {
    fontSize: 16,
    color: "#fff",
    marginTop: 5,
  },

  section: {
    padding: 20,
  },

  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#d63384",
  },

  text: {
    fontSize: 14,
    color: "#333",
  },

  skill: {
    fontSize: 14,
    marginBottom: 5,
  },

  input: {
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 10,
    marginTop: 10,
  },

  buttonContainer: {
    padding: 20,
  },

  button: {
    backgroundColor: "#ff69b4",
    padding: 15,
    borderRadius: 15,
    alignItems: "center",
    marginBottom: 10,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },

  cartoonCard: {
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 15,
    marginRight: 10,
    alignItems: "center",
    width: 120,
    elevation: 4,
  },

  cartoonImage: {
    width: 100,
    height: 80,
    borderRadius: 10,
  },

  cartoonText: {
    marginTop: 5,
    fontWeight: "bold",
    color: "#d63384",
  },

  floatingContainer: {
    position: "absolute",
    bottom: 30,
    right: 20,
  },

  floatingButton: {
    backgroundColor: "#ff69b4",
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
  },

  floatingText: {
    fontSize: 25,
    color: "#fff",
  },
});