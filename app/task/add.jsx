import { useRouter } from "expo-router";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { useState } from "react";
import { 
  StyleSheet, 
  Text, 
  TextInput, 
  View, 
  TouchableOpacity, 
  Alert 
} from "react-native";
import { auth, db } from "../../firebase";

export default function AddTask() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const router = useRouter();

  const handleAdd = async () => {
    if (!title.trim()) {
      return Alert.alert("Validation", "Title is required");
    }

    try {
      await addDoc(collection(db, "tasks"), {
        userId: auth.currentUser.uid,
        title,
        description,
        createdAt: serverTimestamp(),
      });

      setTitle("");
      setDescription("");

      router.replace("/task/list");
    } catch (error) {
      Alert.alert("Error", error.message);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.heading}>➕ Add New Taskify</Text>

        <TextInput
          placeholder="Enter task title..."
          value={title}
          onChangeText={setTitle}
          style={styles.input}
          placeholderTextColor="#999"
        />

        <TextInput
          placeholder="Enter task description..."
          value={description}
          onChangeText={setDescription}
          style={[styles.input, styles.textArea]}
          placeholderTextColor="#999"
          multiline
        />

        <TouchableOpacity style={styles.button} onPress={handleAdd}>
          <Text style={styles.buttonText}>ADD TASK</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#eef2ff",
    padding: 20,
  },
  card: {
    width: "100%",
    maxWidth: 400,
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 24,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },
  heading: {
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 20,
    color: "#1e2d55",
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 14,
    marginBottom: 14,
    fontSize: 16,
    backgroundColor: "#fafafa",
  },
  textArea: {
    height: 100,
    textAlignVertical: "top",
  },
  button: {
    backgroundColor: "#4B7BEC",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    shadowColor: "#4B7BEC",
    shadowOpacity: 0.3,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    letterSpacing: 1,
  },
});
