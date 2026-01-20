import axios from "axios";
import { Link, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";

import { Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function HomeScreen() {
  const [students, setStudents] = useState([]);

  const loadStudents = async () => {
    const res = await axios.get("http://10.0.2.2:5000/students");
    setStudents(res.data);
  };

  useFocusEffect(
    useCallback(() => {
      loadStudents();
    }, []),
  );

  const renderItem = ({ item }: any) => (
    <View style={styles.card}>
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.info}>NIM: {item.nim}</Text>
      <Text style={styles.info}>Major: {item.major}</Text>
      <Text style={styles.info}>Semester: {item.semester}</Text>

      <View style={styles.row}>
        <Link href={`/edit?id=${item.id}`} asChild>
          <TouchableOpacity style={styles.editBtn}>
            <Text style={styles.btnText}>Edit</Text>
          </TouchableOpacity>
        </Link>

        <TouchableOpacity
          style={styles.deleteBtn}
          onPress={() => {
            Alert.alert("Delete Student", "Are you sure you want to delete this student?", [
              {
                text: "No",
                style: "cancel",
              },
              {
                text: "Yes",
                onPress: async () => {
                  await axios.delete(`http://10.0.2.2:5000/students/${item.id}`);
                  loadStudents();
                },
              },
            ]);
          }}
        >
          <Text style={styles.btnText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Student Manager</Text>

      <Link href="/add" asChild>
        <TouchableOpacity style={styles.addButton}>
          <Text style={styles.addText}>+ Add Student</Text>
        </TouchableOpacity>
      </Link>

      <FlatList data={students} keyExtractor={(item: any) => item.id.toString()} renderItem={renderItem} onRefresh={loadStudents} refreshing={false} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "#f2f2f2",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 10,
  },
  addButton: {
    backgroundColor: "#4CAF50",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 10,
  },
  addText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
  card: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 2,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
  },
  info: {
    fontSize: 14,
    color: "#555",
  },

  row: {
    flexDirection: "row",
    marginTop: 10,
    justifyContent: "space-between",
  },
  editBtn: {
    backgroundColor: "#FFC107",
    padding: 10,
    borderRadius: 6,
    width: "48%",
    alignItems: "center",
  },
  deleteBtn: {
    backgroundColor: "#F44336",
    padding: 10,
    borderRadius: 6,
    width: "48%",
    alignItems: "center",
  },
  btnText: {
    color: "white",
    fontWeight: "bold",
  },
});
