import { useRouter, useLocalSearchParams } from "expo-router";
import { collection, getDocs, query, where } from "firebase/firestore";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Alert,
} from "react-native";
import { auth, db } from "../../firebase";
import { Ionicons } from "@expo/vector-icons";

export default function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const router = useRouter();
  const params = useLocalSearchParams();

  useEffect(() => {
    const fetchTasks = async () => {
      setLoading(true);
      setErrorMsg("");
      try {
        const user = auth.currentUser;
        if (!user) {
          setErrorMsg("User not logged in.");
          setTasks([]);
          setLoading(false);
          return;
        }
        const q = query(collection(db, "tasks"), where("userId", "==", user.uid));
        const snapshot = await getDocs(q);
        const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        setTasks(data);
      } catch (error) {
        setErrorMsg("Failed to load tasks.");
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();

    if (params.success === "true") {
      Alert.alert("✅ Success", "Task added successfully!");
    }
  }, []);

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.item}
      activeOpacity={0.8}
      onPress={() =>
        router.push({ pathname: "/task/edit", params: { id: item.id } })
      }
    >
      <View style={styles.itemHeader}>
        <Ionicons name="checkbox-outline" size={22} color="#4B7BEC" />
        <Text style={styles.title}>{item.title}</Text>
      </View>
      {item.description ? (
        <Text style={styles.desc}>{item.description}</Text>
      ) : (
        <Text style={styles.noDesc}>No description</Text>
      )}
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>📋 My Tasks</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#4B7BEC" style={styles.loading} />
      ) : errorMsg ? (
        <Text style={styles.error}>{errorMsg}</Text>
      ) : tasks.length === 0 ? (
        <Text style={styles.emptyText}>✨ You have no tasks yet. Add one to get started!</Text>
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 40 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#eef2ff",
    padding: 20,
    paddingTop: 40,
  },
  heading: {
    fontSize: 26,
    fontWeight: "700",
    color: "#2e3a59",
    marginBottom: 20,
    textAlign: "center",
  },
  item: {
    backgroundColor: "#fff",
    padding: 18,
    marginBottom: 14,
    borderRadius: 14,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  itemHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1e2d55",
    marginLeft: 8,
  },
  desc: {
    fontSize: 14,
    color: "#6b7a99",
    marginTop: 4,
  },
  noDesc: {
    fontSize: 13,
    color: "#aaa",
    fontStyle: "italic",
    marginTop: 4,
  },
  loading: {
    marginTop: 40,
  },
  error: {
    color: "red",
    fontSize: 16,
    textAlign: "center",
    marginTop: 30,
  },
  emptyText: {
    fontSize: 16,
    color: "#6b7a99",
    textAlign: "center",
    marginTop: 30,
  },
});
