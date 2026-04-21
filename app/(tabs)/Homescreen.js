import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from "react-native";

export default function HomeScreen() {

  const handleContact = () => {
    Alert.alert("Contact", "Thanks for reaching out! 💌");
  };

  const handleHire = () => {
    Alert.alert("Hire Me", "Let's work together! 🚀");
  };

  return (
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

      {/* PORTFOLIO */}
      <View style={styles.section}>
        <Text style={styles.title}>Portfolio</Text>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>📱 My Mobile App</Text>
          <Text style={styles.text}>A simple portfolio app built using Expo.</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>🎨 UI Design</Text>
          <Text style={styles.text}>Designed using Figma with aesthetic layouts.</Text>
        </View>
      </View>

      {/* INPUT */}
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

        <TouchableOpacity style={styles.button} onPress={handleHire}>
          <Text style={styles.buttonText}>Hire Me 🚀</Text>
        </TouchableOpacity>
      </View>

    </ScrollView>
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

  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 15,
    marginBottom: 10,
    elevation: 3,
  },

  cardTitle: {
    fontWeight: "bold",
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
});