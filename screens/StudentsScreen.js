import React, { useContext } from "react";
import { View, Text, Button, ScrollView } from "react-native";
import { StudentContext } from "../context/StudentContext";

export default function StudentsScreen() {
  const {
    students,
    isLoading,
    addStudent,
    deleteStudent,
    loadSampleData,
    clearAllData,
  } = useContext(StudentContext);

  const handleAddStudent = () => {
    const newStudent = {
      id: Date.now().toString(),
      name: "Test Student",
      studentId: "S" + Math.floor(Math.random() * 10000),
      age: 20,
      gpa: 3.1,
      major: "Computer Science",
      units: 12,
      graduationYear: 2027,
      unpaidDues: 0,
    };

    addStudent(newStudent);
  };

  if (isLoading) {
    return (
      <View style={{ padding: 20 }}>
        <Text>Loading students...</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <Button title="Add Test Student" onPress={handleAddStudent} />
      <View style={{ height: 10 }} />
      <Button title="Load Sample Data" onPress={loadSampleData} />
      <View style={{ height: 10 }} />
      <Button title="Clear All Data" onPress={clearAllData} />

      <View style={{ marginTop: 20 }}>
        {students.length === 0 ? (
          <Text>No students found.</Text>
        ) : (
          students.map((student) => (
            <View
              key={student.id}
              style={{
                borderWidth: 1,
                borderRadius: 8,
                padding: 12,
                marginBottom: 12,
              }}
            >
              <Text>Name: {student.name}</Text>
              <Text>Student ID: {student.studentId}</Text>
              <Text>Age: {student.age}</Text>
              <Text>GPA: {student.gpa}</Text>
              <Text>Major: {student.major}</Text>
              <Text>Units: {student.units}</Text>
              <Text>Graduation Year: {student.graduationYear}</Text>
              <Text>Unpaid Dues: ${student.unpaidDues}</Text>

              <View style={{ marginTop: 10 }}>
                <Button
                  title="Delete"
                  onPress={() => deleteStudent(student.id)}
                />
              </View>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}