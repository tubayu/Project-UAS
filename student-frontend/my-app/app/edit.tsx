import axios from "axios";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, Button, TextInput, View } from "react-native";

export default function EditStudent() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const [name, setName] = useState("");
  const [nim, setNim] = useState("");
  const [major, setMajor] = useState("");
  const [semester, setSemester] = useState("");

  useEffect(() => {
    axios.get(`http://10.0.2.2:5000/students`).then((res) => {
      const s = res.data.find((x: any) => x.id == id);
      setName(s.name);
      setNim(s.nim);
      setMajor(s.major);
      setSemester(String(s.semester));
    });
  }, []);

  const update = async () => {
    await axios.put(`http://10.0.2.2:5000/students/${id}`, {
      name,
      nim,
      major,
      semester: Number(semester),
    });

    Alert.alert("Success", "Student successfully updated", [{ text: "OK", onPress: () => router.back() }]);
  };

  return (
    <View style={{ padding: 20 }}>
      <TextInput value={name} onChangeText={setName} placeholder="Name" />
      <TextInput value={nim} onChangeText={setNim} placeholder="NIM" />
      <TextInput value={major} onChangeText={setMajor} placeholder="Major" />
      <TextInput value={semester} onChangeText={setSemester} placeholder="Semester" keyboardType="numeric" />
      <Button title="Update" onPress={update} />
    </View>
  );
}
