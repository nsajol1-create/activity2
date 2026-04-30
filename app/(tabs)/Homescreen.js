import { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Animated,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function HomeScreen() {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  // ACTIVITY 2 STATES
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();

    // Initial Load Simulation
    setTimeout(() => {
      setStudents([
        { id: "1", name: "Kane Sajol", active: true },
        { id: "2", name: "Justin Bieber", active: false },
        { id: "3", name: "Baby Jack Blues", active: false },
      ]);
      setLoading(false);
    }, 1200);
  }, []);

  // ➕ ADD STUDENT
  const addStudent = () => {
    if (!name.trim()) return;
    setIsSaving(true);
    setTimeout(() => {
      const newStudent = { id: Date.now().toString(), name, active: true };
      setStudents((prev) => [...prev, newStudent]);
      setName("");
      setIsSaving(false);
      setModalVisible(false);
    }, 800);
  };

  // 🗑 DELETE WITH ALERT (Works on Web & Mobile)
  const deleteStudent = (id) => {
    const performDelete = () => {
      setStudents((prev) => prev.filter((item) => item.id !== id));
    };

    if (Platform.OS === "web") {
      // Browser Alert
      if (window.confirm("Are you sure you want to delete this student?")) {
        performDelete();
      }
    } else {
      // Native Mobile Alert
      Alert.alert(
        "Delete Student",
        "Are you sure you want to remove this record?",
        [
          { text: "Cancel", style: "cancel" },
          { text: "Delete", style: "destructive", onPress: performDelete },
        ]
      );
    }
  };

  const toggleActive = (id) => {
    setStudents((prev) =>
      prev.map((item) => (item.id === id ? { ...item, active: !item.active } : item))
    );
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === "ios" ? "padding" : "height"} 
      style={{ flex: 1, backgroundColor: "#13111d" }}
    >
      <Animated.View style={{ flex: 1, opacity: fadeAnim }}>
        <ScrollView contentContainerStyle={styles.container}>
          
          <View style={styles.header}>
            <Text style={styles.dashboardTitle}>🎀 Student Dashboard</Text>
            <Text style={styles.activityLabel}>Activity 2 </Text>
          </View>

          <View style={styles.section}>
            {loading ? (
              <ActivityIndicator color="#ff69b4" size="large" style={{ marginTop: 50 }} />
            ) : (
              <View style={styles.listContainer}>
                {students.map((item) => (
                  <View key={item.id} style={styles.card}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.cardText}>{item.name}</Text>
                      <View style={styles.statusBadge}>
                        <View style={[styles.dot, { backgroundColor: item.active ? "#00ff88" : "#888" }]} />
                        <Text style={styles.statusText}>{item.active ? "Active" : "Inactive"}</Text>
                      </View>
                    </View>

                    <View style={styles.cardActions}>
                      <Switch
                        value={item.active}
                        onValueChange={() => toggleActive(item.id)}
                        trackColor={{ false: "#444", true: "#ff69b4" }}
                        thumbColor="#fff"
                      />
                      <TouchableOpacity 
                        style={styles.deleteBtn} 
                        onPress={() => deleteStudent(item.id)}
                      >
                        <Text style={styles.deleteBtnText}>Delete</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                ))}
              </View>
            )}

            <TouchableOpacity
              style={styles.addButton}
              onPress={() => setModalVisible(true)}
            >
              <Text style={styles.buttonText}>+ Add New Student 💕</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>

        {/* ADD STUDENT MODAL */}
        <Modal visible={modalVisible} transparent animationType="fade">
          <View style={styles.modalOverlay}>
            <View style={styles.modalBox}>
              <Text style={styles.modalTitle}>Add Student</Text>
              <TextInput
                placeholder="Enter Full Name"
                placeholderTextColor="#666"
                value={name}
                onChangeText={setName}
                style={styles.modalInput}
              />
              {isSaving ? (
                <ActivityIndicator color="#ff69b4" size="large" style={{ marginVertical: 10 }} />
              ) : (
                <View style={styles.modalActions}>
                  <TouchableOpacity style={[styles.modalBtn, { backgroundColor: "#ff69b4" }]} onPress={addStudent}>
                    <Text style={styles.buttonText}>Save</Text>
                  </TouchableOpacity>
                  <TouchableOpacity 
                    style={[styles.modalBtn, { backgroundColor: "#333" }]} 
                    onPress={() => { setModalVisible(false); setName(""); }}
                  >
                    <Text style={styles.buttonText}>Cancel</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          </View>
        </Modal>

      </Animated.View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    paddingBottom: 40,
  },
  header: {
    padding: 40,
    paddingTop: 60,
    backgroundColor: "#ff69b4",
    borderBottomRightRadius: 40,
    marginBottom: 20,
  },
  dashboardTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
  },
  activityLabel: {
    color: "#fff",
    opacity: 0.8,
    fontWeight: "600",
    marginTop: 5,
  },
  section: {
    paddingHorizontal: 20,
  },
  listContainer: {
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#1e1b2e",
    padding: 15,
    borderRadius: 15,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#2a2640",
  },
  cardText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    marginRight: 5,
  },
  statusText: {
    color: "#aaa",
    fontSize: 11,
  },
  cardActions: {
    flexDirection: "row",
    alignItems: "center",
  },
  deleteBtn: {
    backgroundColor: "#ff4d6d",
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 8,
    marginLeft: 10,
  },
  deleteBtnText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "bold",
  },
  addButton: {
    backgroundColor: "#ff69b4",
    padding: 18,
    borderRadius: 15,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.85)",
    padding: 25,
  },
  modalBox: {
    backgroundColor: "#1e1b2e",
    padding: 25,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#ff69b4",
  },
  modalTitle: {
    color: "#ff69b4",
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  modalInput: {
    backgroundColor: "#13111d",
    color: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,
    fontSize: 16,
  },
  modalActions: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  modalBtn: {
    flex: 0.46,
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
});