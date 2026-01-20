import axios from "axios";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function AddStudent() {
  const [name, setName] = useState("");
  const [nim, setNim] = useState("");
  const [major, setMajor] = useState("");
  const [semester, setSemester] = useState("");
  const router = useRouter();

  const saveStudent = async () => {
    await axios.post("http://10.0.2.2:5000/students", {
      name,
      nim,
      major,
      semester,
    });

    Alert.alert("Success", "Student successfully added", [{ text: "OK", onPress: () => router.back() }]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add Student</Text>

      <TextInput style={styles.input} placeholder="Name" onChangeText={setName} />
      <TextInput style={styles.input} placeholder="NIM" onChangeText={setNim} />
      <TextInput style={styles.input} placeholder="Major" onChangeText={setMajor} />
      <TextInput style={styles.input} placeholder="Semester" keyboardType="numeric" onChangeText={setSemester} />

      <TouchableOpacity style={styles.button} onPress={saveStudent}>
        <Text style={styles.buttonText}>Save</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
  },
  button: {
    backgroundColor: "#2196F3",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
});
